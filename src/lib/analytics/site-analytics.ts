import { createSupabaseAdminClient } from "@/lib/supabase/server";

export const ANALYTICS_SETTING_KEY = "site_analytics_v1";

export interface SiteAnalyticsData {
  totalViews: number;
  totalSessions: number;
  byPath: Record<string, number>;
  byDay: Record<string, number>;
}

const EMPTY_ANALYTICS: SiteAnalyticsData = {
  totalViews: 0,
  totalSessions: 0,
  byPath: {},
  byDay: {},
};

export function normalizeAnalytics(raw: unknown): SiteAnalyticsData {
  if (!raw || typeof raw !== "object") return { ...EMPTY_ANALYTICS, byPath: {}, byDay: {} };
  const obj = raw as Record<string, unknown>;
  return {
    totalViews: typeof obj.totalViews === "number" ? obj.totalViews : 0,
    totalSessions: typeof obj.totalSessions === "number" ? obj.totalSessions : 0,
    byPath:
      obj.byPath && typeof obj.byPath === "object"
        ? (obj.byPath as Record<string, number>)
        : {},
    byDay:
      obj.byDay && typeof obj.byDay === "object"
        ? (obj.byDay as Record<string, number>)
        : {},
  };
}

export async function fetchSiteAnalytics(): Promise<SiteAnalyticsData> {
  const admin = createSupabaseAdminClient();
  if (!admin) return { ...EMPTY_ANALYTICS, byPath: {}, byDay: {} };

  const { data } = await admin
    .from("site_settings")
    .select("setting_value")
    .eq("setting_key", ANALYTICS_SETTING_KEY)
    .single();

  return normalizeAnalytics(data?.setting_value);
}
