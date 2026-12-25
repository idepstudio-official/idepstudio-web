import { AdminShell } from "@/components/admin/AdminShell";
import {
  fetchSiteAnalytics,
  type SiteAnalyticsData,
} from "@/lib/analytics/site-analytics";
import { requireAdmin } from "@/lib/supabase/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminAnalyticsPage() {
  const session = await requireAdmin();
  let totalDownloads = 0;
  let perApp: Array<{ name: string; count: number }> = [];
  let siteAnalytics: SiteAnalyticsData = {
    totalViews: 0,
    totalSessions: 0,
    byPath: {},
    byDay: {},
  };

  if (session.configured) {
    const admin = createSupabaseAdminClient();
    if (admin) {
      const [{ data: events }, loadedAnalytics] = await Promise.all([
        admin
          .from("download_events")
          .select("application_id, applications(name)"),
        fetchSiteAnalytics(),
      ]);

      siteAnalytics = loadedAnalytics;

      if (events) {
        totalDownloads = events.length;
        const map = new Map<string, number>();
        for (const ev of events as Array<{
          application_id: string;
          applications: { name: string } | { name: string }[] | null;
        }>) {
          const appObj = Array.isArray(ev.applications)
            ? ev.applications[0]
            : ev.applications;
          const name = appObj?.name || ev.application_id;
          map.set(name, (map.get(name) || 0) + 1);
        }
        perApp = Array.from(map.entries())
          .map(([name, count]) => ({ name, count }))
          .sort((a, b) => b.count - a.count);
      }
    }
  }

  const todayKey = new Date().toISOString().slice(0, 10);
  const todayViews = siteAnalytics.byDay[todayKey] || 0;

  const topPages = Object.entries(siteAnalytics.byPath)
    .map(([path, views]) => ({ path, views }))
    .sort((a, b) => b.views - a.views)
    .slice(0, 15);
  const maxPageViews = Math.max(1, ...topPages.map((p) => p.views));

  const dailyRows = Object.entries(siteAnalytics.byDay)
    .map(([date, views]) => ({ date, views }))
    .sort((a, b) => b.date.localeCompare(a.date))
    .slice(0, 14);
  const maxDailyViews = Math.max(1, ...dailyRows.map((d) => d.views));

  return (
    <AdminShell configured={session.configured} userEmail={session.user?.email}>
      <p className="type-technical text-[#7E95FF]">TELEMETRY</p>
      <h1 className="mt-[6px] mb-[24px] font-display text-[28px] font-bold text-text-primary">
        Visitor &amp; Download Analytics
      </h1>

      {/* Top KPI Grid */}
      <div className="mb-[24px] grid grid-cols-2 gap-[14px] lg:grid-cols-4">
        <div className="surface-card rounded-[12px] p-[20px]">
          <p className="type-technical text-text-muted">TOTAL PAGE VIEWS</p>
          <p className="mt-[10px] font-display text-[32px] font-bold text-text-primary">
            {siteAnalytics.totalViews}
          </p>
          <p className="mt-[4px] font-sans text-[11px] text-text-muted">
            Total klik / kunjungan halaman
          </p>
        </div>

        <div className="surface-card rounded-[12px] p-[20px]">
          <p className="type-technical text-text-muted">VISITOR SESSIONS</p>
          <p className="mt-[10px] font-display text-[32px] font-bold text-text-primary">
            {siteAnalytics.totalSessions}
          </p>
          <p className="mt-[4px] font-sans text-[11px] text-text-muted">
            Sesi pengunjung unik
          </p>
        </div>

        <div className="surface-card rounded-[12px] p-[20px]">
          <p className="type-technical text-text-muted">TODAY&apos;S VIEWS</p>
          <p className="mt-[10px] font-display text-[32px] font-bold text-[#6C84FF]">
            {todayViews}
          </p>
          <p className="mt-[4px] font-mono text-[11px] text-text-muted">
            {todayKey}
          </p>
        </div>

        <div className="surface-card rounded-[12px] p-[20px]">
          <p className="type-technical text-text-muted">TOTAL DOWNLOADS</p>
          <p className="mt-[10px] font-display text-[32px] font-bold text-text-primary">
            {totalDownloads}
          </p>
          <p className="mt-[4px] font-sans text-[11px] text-text-muted">
            Unduhan aplikasi tercatat
          </p>
        </div>
      </div>

      {/* Top Visited Pages + Daily Traffic */}
      <div className="mb-[24px] grid grid-cols-1 gap-[20px] lg:grid-cols-12">
        <div className="surface-card rounded-[12px] p-[22px] lg:col-span-7">
          <h2 className="mb-[14px] font-display text-[17px] font-semibold text-text-primary">
            Most Visited Pages
          </h2>
          {topPages.length === 0 ? (
            <p className="py-[24px] text-[13px] text-text-muted">
              Belum ada kunjungan halaman publik yang tercatat. Kunjungi halaman depan atau katalog untuk mulai merekam.
            </p>
          ) : (
            <ul className="space-y-[12px]">
              {topPages.map((row) => {
                const pct = Math.max(4, Math.round((row.views / maxPageViews) * 100));
                return (
                  <li key={row.path} className="space-y-[6px]">
                    <div className="flex items-center justify-between gap-[12px] text-[13px]">
                      <span className="truncate font-mono text-text-primary">
                        {row.path}
                      </span>
                      <span className="shrink-0 font-mono text-text-secondary">
                        {row.views} views
                      </span>
                    </div>
                    <div className="h-[6px] w-full overflow-hidden rounded-full bg-white/[0.06]">
                      <div
                        className="h-full rounded-full bg-[#4263EB]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>

        <div className="surface-card rounded-[12px] p-[22px] lg:col-span-5">
          <h2 className="mb-[14px] font-display text-[17px] font-semibold text-text-primary">
            Daily Views (Last 14 Days)
          </h2>
          {dailyRows.length === 0 ? (
            <p className="py-[24px] text-[13px] text-text-muted">
              Belum ada data kunjungan harian.
            </p>
          ) : (
            <ul className="divide-y divide-white/[0.06]">
              {dailyRows.map((row) => {
                const pct = Math.max(6, Math.round((row.views / maxDailyViews) * 100));
                return (
                  <li
                    key={row.date}
                    className="flex items-center justify-between gap-[12px] py-[10px] text-[13px]"
                  >
                    <span className="font-mono text-text-secondary">
                      {row.date}
                    </span>
                    <div className="flex flex-1 items-center gap-[10px]">
                      <div className="h-[5px] flex-1 overflow-hidden rounded-full bg-white/[0.06]">
                        <div
                          className="h-full rounded-full bg-[#6C84FF]"
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                      <span className="w-[40px] text-right font-mono text-text-primary">
                        {row.views}
                      </span>
                    </div>
                  </li>
                );
              })}
            </ul>
          )}
        </div>
      </div>

      {/* Downloads by Application */}
      <div className="surface-card rounded-[12px] p-[22px]">
        <h2 className="mb-[14px] font-display text-[17px] font-semibold text-text-primary">
          Downloads by Application
        </h2>
        {perApp.length === 0 ? (
          <p className="py-[24px] text-[13px] text-text-muted">
            No download events recorded yet.
          </p>
        ) : (
          <ul className="divide-y divide-white/[0.06]">
            {perApp.map((row) => (
              <li
                key={row.name}
                className="flex items-center justify-between py-[12px] text-[14px]"
              >
                <span className="text-text-primary">{row.name}</span>
                <span className="font-mono text-text-secondary">
                  {row.count}
                </span>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AdminShell>
  );
}
