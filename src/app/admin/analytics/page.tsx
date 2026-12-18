import { AdminShell } from "@/components/admin/AdminShell";
import { requireAdmin } from "@/lib/supabase/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminAnalyticsPage() {
  const session = await requireAdmin();
  let totalDownloads = 0;
  let perApp: Array<{ name: string; count: number }> = [];

  if (session.configured) {
    const admin = createSupabaseAdminClient();
    if (admin) {
      const { data: events } = await admin
        .from("download_events")
        .select("application_id, applications(name)");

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

  return (
    <AdminShell configured={session.configured} userEmail={session.user?.email}>
      <p className="type-technical text-[#7E95FF]">TELEMETRY</p>
      <h1 className="mt-[6px] mb-[24px] font-display text-[28px] font-bold text-text-primary">
        Download Analytics
      </h1>

      <div className="surface-card mb-[24px] rounded-[12px] p-[22px]">
        <p className="type-technical text-text-muted">TOTAL RECORDED DOWNLOADS</p>
        <p className="mt-[10px] font-display text-[36px] font-bold text-text-primary">
          {totalDownloads}
        </p>
      </div>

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
