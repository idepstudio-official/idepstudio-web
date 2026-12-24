import { NextResponse } from "next/server";
import { z } from "zod";
import { requireAdminApi } from "@/lib/supabase/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

const screenshotSchema = z.object({
  application_id: z.string().uuid(),
  image_url: z.string().trim().url(),
  orientation: z.enum(["vertical", "horizontal"]).default("vertical"),
  caption: z.string().trim().max(160).default(""),
  sort_order: z.coerce.number().int().min(0).max(999).default(0),
});

export async function POST(request: Request) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const body = await request.json().catch(() => null);
  const parsed = screenshotSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json(
      { error: parsed.error.issues[0]?.message || "Invalid screenshot payload" },
      { status: 400 }
    );
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json({ error: "Admin client unavailable" }, { status: 503 });
  }

  // Encode orientation cleanly inside alt_text prefix ("vertical|..." or "horizontal|...")
  // so no schema migration is required on live Supabase instances.
  const encodedAlt = `${parsed.data.orientation}|${parsed.data.caption}`;

  const { data, error } = await admin
    .from("application_screenshots")
    .insert({
      application_id: parsed.data.application_id,
      image_url: parsed.data.image_url,
      alt_text: encodedAlt,
      sort_order: parsed.data.sort_order,
    })
    .select()
    .single();

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ data }, { status: 201 });
}

export async function DELETE(request: Request) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const id = new URL(request.url).searchParams.get("id");
  if (!id) {
    return NextResponse.json({ error: "Missing screenshot id" }, { status: 400 });
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json({ error: "Admin client unavailable" }, { status: 503 });
  }

  const { error } = await admin
    .from("application_screenshots")
    .delete()
    .eq("id", id);

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }

  return NextResponse.json({ ok: true });
}

const reorderSchema = z.object({
  items: z.array(
    z.object({
      id: z.string().uuid(),
      sort_order: z.number().int().min(0),
    })
  ),
});

export async function PATCH(request: Request) {
  const auth = await requireAdminApi();
  if (auth.error) return auth.error;

  const body = await request.json().catch(() => null);
  const parsed = reorderSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: "Invalid reorder payload" }, { status: 400 });
  }

  const admin = createSupabaseAdminClient();
  if (!admin) {
    return NextResponse.json({ error: "Admin client unavailable" }, { status: 503 });
  }

  await Promise.all(
    parsed.data.items.map((item) =>
      admin
        .from("application_screenshots")
        .update({ sort_order: item.sort_order })
        .eq("id", item.id)
    )
  );

  return NextResponse.json({ ok: true });
}
