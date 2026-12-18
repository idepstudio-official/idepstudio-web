import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5 MB
const MAX_APK_BYTES = 150 * 1024 * 1024; // 150 MB

const ALLOWED_IMAGE_MIME = new Set([
  "image/png",
  "image/webp",
  "image/jpeg",
]);

const ALLOWED_APK_MIME = new Set([
  "application/vnd.android.package-archive",
  "application/octet-stream",
  "application/zip",
]);

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const formData = await request.formData().catch(() => null);
  if (!formData) {
    return NextResponse.json({ error: "Invalid form data" }, { status: 400 });
  }

  const file = formData.get("file");
  const kind = String(formData.get("kind") || "image"); // "image" | "apk"
  const folder = String(formData.get("folder") || "general").replace(
    /[^a-z0-9-_]/gi,
    "-"
  );

  if (!(file instanceof File)) {
    return NextResponse.json({ error: "No file provided" }, { status: 400 });
  }

  const originalName = file.name.toLowerCase();
  const safeBase = originalName.replace(/[^a-z0-9._-]/g, "-");

  if (kind === "apk") {
    if (!originalName.endsWith(".apk")) {
      return NextResponse.json(
        { error: "Only .apk files are allowed for APK uploads" },
        { status: 400 }
      );
    }
    if (file.type && !ALLOWED_APK_MIME.has(file.type)) {
      return NextResponse.json(
        { error: "Invalid APK MIME type" },
        { status: 400 }
      );
    }
    if (file.size > MAX_APK_BYTES) {
      return NextResponse.json(
        { error: "APK exceeds 150 MB limit" },
        { status: 400 }
      );
    }

    const admin = createSupabaseAdminClient();
    if (!admin) {
      return NextResponse.json({ error: "Storage unavailable" }, { status: 503 });
    }

    const path = `${folder}/${Date.now()}-${safeBase}`;
    const buffer = Buffer.from(await file.arrayBuffer());
    const { error } = await admin.storage
      .from("private-apks")
      .upload(path, buffer, {
        contentType: "application/vnd.android.package-archive",
        upsert: false,
      });

    if (error) {
      return NextResponse.json({ error: error.message }, { status: 400 });
    }

    return NextResponse.json({
      bucket: "private-apks",
      path,
      sizeBytes: file.size,
    });
  }

  // Public image upload
  if (!/\.(png|webp|jpe?g)$/.test(originalName) || !ALLOWED_IMAGE_MIME.has(file.type)) {
    return NextResponse.json(
      { error: "Only PNG, WebP, or JPEG images are allowed" },
      { status: 400 }
    );
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return NextResponse.json(
      { error: "Image exceeds 5 MB limit" },
      { status: 400 }
    );
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json({ error: "Storage unavailable" }, { status: 503 });
  }

  const path = `${folder}/${Date.now()}-${safeBase}`;
  const buffer = Buffer.from(await file.arrayBuffer());
  const { error } = await admin.storage
    .from("public-assets")
    .upload(path, buffer, {
      contentType: file.type,
      upsert: false,
    });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  const { data: pub } = admin.storage.from("public-assets").getPublicUrl(path);

  return NextResponse.json({
    bucket: "public-assets",
    path,
    publicUrl: pub.publicUrl,
  });
}
