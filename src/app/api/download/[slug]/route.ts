import { NextResponse } from "next/server";
import {
  createSupabaseAdminClient,
  isSupabaseAdminConfigured,
} from "@/lib/supabase/server";

export async function GET(
  request: Request,
  context: { params: Promise<{ slug: string }> }
) {
  const { slug } = await context.params;
  const url = new URL(request.url);
  const requestedVersion = url.searchParams.get("version");

  if (!isSupabaseAdminConfigured()) {
    return NextResponse.json(
      { error: "Download storage is not configured yet." },
      { status: 503 }
    );
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json(
      { error: "Storage client unavailable." },
      { status: 503 }
    );
  }

  // 1. Validate published application
  const { data: app, error: appError } = await admin
    .from("applications")
    .select("id, name, slug, status, is_published")
    .eq("slug", slug)
    .eq("is_published", true)
    .single();

  if (appError || !app || app.status !== "available") {
    return NextResponse.json(
      { error: "Application is not available for download." },
      { status: 404 }
    );
  }

  // 2. Find target available version
  let versionQuery = admin
    .from("application_versions")
    .select("id, version_number, file_path, is_latest, is_available")
    .eq("application_id", app.id)
    .eq("is_available", true);

  if (requestedVersion) {
    versionQuery = versionQuery.eq("version_number", requestedVersion);
  } else {
    versionQuery = versionQuery
      .order("is_latest", { ascending: false })
      .order("release_date", { ascending: false })
      .limit(1);
  }

  const { data: versions, error: versionError } = await versionQuery;
  const version = versions?.[0];

  if (versionError || !version || !version.file_path) {
    return NextResponse.json(
      { error: "APK release file is not available." },
      { status: 404 }
    );
  }

  // 3. Create short-lived signed URL (60 seconds) from private-apks bucket
  const safeName = `${app.slug}-v${version.version_number.replace(/[^a-zA-Z0-9._-]/g, "")}.apk`;
  const { data: signed, error: signError } = await admin.storage
    .from("private-apks")
    .createSignedUrl(version.file_path, 60, {
      download: safeName,
    });

  if (signError || !signed?.signedUrl) {
    return NextResponse.json(
      { error: "Could not locate APK file in private storage." },
      { status: 404 }
    );
  }

  // 4. Register download event only after storage validation succeeded
  await admin.from("download_events").insert({
    application_id: app.id,
    version_id: version.id,
    source: "web",
  });

  return NextResponse.redirect(signed.signedUrl, { status: 302 });
}
