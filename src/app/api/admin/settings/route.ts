import { NextResponse } from "next/server";
import { requireAdminApi } from "@/lib/supabase/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";
import { siteSettingSchema } from "@/lib/validation/schemas";

export async function GET() {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json({ error: "Admin client unavailable" }, { status: 503 });
  }

  const { data, error } = await admin
    .from("site_settings")
    .select("*")
    .eq("setting_key", "homepage_hero")
    .single();

  if (error) return NextResponse.json({ data: null });
  return NextResponse.json({ data });
}

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const body = await request.json().catch(() => null);
  const parsed = siteSettingSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid settings" },
      { status: 400 }
    );
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json({ error: "Admin client unavailable" }, { status: 503 });
  }

  const { data, error } = await admin
    .from("site_settings")
    .upsert(
      { setting_key: "homepage_hero", setting_value: parsed.data },
      { onConflict: "setting_key" }
    )
    .select()
    .single();

  if (error) return NextResponse.json({ error: error.message }, { status: 400 });
  return NextResponse.json({ data });
}
