import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { applicationSchema } from "@/lib/validation/schemas";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json({ error: "Admin client unavailable" }, { status: 503 });
  }

  const { data, error } = await admin
    .from("applications")
    .select("*, categories(name, slug)")
    .order("sort_order", { ascending: true });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ data });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const body = await request.json().catch(() => null);
  const parsed = applicationSchema.safeParse(body);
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
    ...appFields
  } = body || {};

  const payload = {
    ...parsed.data,
    icon_url: parsed.data.icon_url || null,
    hero_image_url: parsed.data.hero_image_url || null,
    store_url: parsed.data.store_url || null,
  };

  // Avoid passing unknown columns if body had extra fields
  void appFields;

  const { data, error } = await admin
    .from("applications")
    .insert(payload)
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  if (data && (Array.isArray(features) || Array.isArray(highlights) || en)) {
    await admin.from("site_settings").upsert(
      {
        setting_key: `app_meta_${data.id}`,
        setting_value: {
          features: Array.isArray(features) ? features : [],
          highlights: Array.isArray(highlights) ? highlights : [],
          en: en && typeof en === "object" ? en : undefined,
        },
      },
      { onConflict: "setting_key" }
    );
  }

  if (data && typeof version_number === "string" && version_number.trim()) {
    await admin.from("application_versions").insert({
      application_id: data.id,
      version_number: version_number.trim(),
      file_path:
        typeof apk_file_path === "string" && apk_file_path.trim()
          ? apk_file_path.trim()
          : null,
      file_size:
        typeof file_size === "string" && file_size.trim()
          ? file_size.trim()
          : null,
      release_date:
        typeof release_date === "string" && release_date.trim()
          ? release_date.trim()
          : new Date().toISOString().slice(0, 10),
      is_latest: true,
      is_available: true,
    });
  }

  return NextResponse.json({ data }, { status: 201 });
}
