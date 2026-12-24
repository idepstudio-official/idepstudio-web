import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { applicationSchema } from "@/lib/validation/schemas";

export async function PATCH(
  request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  const body = await request.json().catch(() => null);
  const parsed = applicationSchema.partial().safeParse(body);

  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid payload" },
      { status: 400 }
    );
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json({ error: "Admin client unavailable" }, { status: 503 });
  }

  const {
    features,
    highlights,
    en,
    version_number,
    file_size,
    release_date,
    apk_file_path,
  } = body || {};

  const { data, error } = await admin
    .from("applications")
    .update(parsed.data)
    .eq("id", id)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  if (Array.isArray(features) || Array.isArray(highlights) || en) {
    await admin.from("site_settings").upsert(
      {
        setting_key: `app_meta_${id}`,
        setting_value: {
          features: Array.isArray(features) ? features : [],
          highlights: Array.isArray(highlights) ? highlights : [],
          en: en && typeof en === "object" ? en : undefined,
        },
      },
      { onConflict: "setting_key" }
    );
  }

  if (typeof version_number === "string" && version_number.trim()) {
    const cleanVer = version_number.trim();
    const cleanSize =
      typeof file_size === "string" && file_size.trim()
        ? file_size.trim()
        : null;
    const cleanDate =
      typeof release_date === "string" && release_date.trim()
        ? release_date.trim()
        : new Date().toISOString().slice(0, 10);

    await admin
      .from("application_versions")
      .update({ is_latest: false })
      .eq("application_id", id);

    const versionRow: Record<string, unknown> = {
      application_id: id,
      version_number: cleanVer,
      file_size: cleanSize,
      release_date: cleanDate,
      is_latest: true,
      is_available: true,
    };

    if (typeof apk_file_path === "string" && apk_file_path.trim()) {
      versionRow.file_path = apk_file_path.trim();
    }

    await admin.from("application_versions").upsert(versionRow, {
      onConflict: "application_id,version_number",
    });
  }

  return NextResponse.json({ data });
}

export async function DELETE(
  _request: Request,
  context: { params: Promise<{ id: string }> }
) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const { id } = await context.params;
  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json({ error: "Admin client unavailable" }, { status: 503 });
  }

  const { error } = await admin.from("applications").delete().eq("id", id);
  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}
