import { NextResponse } from "next/server";
import { z } from "zod";
import {
  ANALYTICS_SETTING_KEY,
  normalizeAnalytics,
} from "@/lib/analytics/site-analytics";
import {
  createSupabaseAdminClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";

const trackSchema = z.object({
  path: z
    .string()
    .trim()
    .min(1)
    .max(160)
    .regex(/^\/[^\s]*$/),
  isNewSession: z.boolean().optional(),
});

const BOT_PATTERN = /bot|crawler|spider|slurp|facebookexternalhit|whatsapp|headless/i;

export async function POST(request: Request) {
  try {
    const ua = request.headers.get("user-agent") || "";
    if (BOT_PATTERN.test(ua)) {
      return NextResponse.json({ ok: true, ignored: true });
    }

    const body = await request.json().catch(() => null);
    const parsed = trackSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json({ ok: false }, { status: 400 });
    }

    const cleanPath = parsed.data.path.split("?")[0] || "/";
    if (cleanPath.startsWith("/admin") || cleanPath.startsWith("/api")) {
      return NextResponse.json({ ok: true, ignored: true });
    }

    if (!isSupabaseConfigured()) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    const admin = createSupabaseAdminClient();
    if (!admin) {
      return NextResponse.json({ ok: true, skipped: true });
    }

    const { data: existing } = await admin
      .from("site_settings")
      .select("setting_value")
      .eq("setting_key", ANALYTICS_SETTING_KEY)
      .single();

    const current = normalizeAnalytics(existing?.setting_value);
    const todayKey = new Date().toISOString().slice(0, 10);

    current.totalViews += 1;
    if (parsed.data.isNewSession) {
      current.totalSessions += 1;
    }
    current.byPath[cleanPath] = (current.byPath[cleanPath] || 0) + 1;
    current.byDay[todayKey] = (current.byDay[todayKey] || 0) + 1;

    // Keep only the most recent 30 days to keep site_settings compact
    const sortedDays = Object.keys(current.byDay).sort();
    if (sortedDays.length > 30) {
      for (const oldDay of sortedDays.slice(0, sortedDays.length - 30)) {
        delete current.byDay[oldDay];
      }
    }

    await admin.from("site_settings").upsert(
      {
        setting_key: ANALYTICS_SETTING_KEY,
        setting_value: current,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "setting_key" }
    );

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ ok: false }, { status: 500 });
  }
}
