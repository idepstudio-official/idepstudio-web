import Link from "next/link";
import { Plus } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { DeleteApplicationButton } from "@/components/admin/DeleteApplicationButton";
import { fetchSiteAnalytics } from "@/lib/analytics/site-analytics";
import { requireAdmin } from "@/lib/supabase/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage() {
  const session = await requireAdmin();

  let totalApps = 0;
  let publishedApps = 0;
  let inDevApps = 0;
  let totalDownloads = 0;
  let totalViews = 0;
  let totalSessions = 0;
  let recentApps: Array<{
    id: string;
    name: string;
    slug: string;
    status: string;
    is_published: boolean;
    updated_at: string;
  }> = [];

  if (session.configured) {
    const admin = createSupabaseAdminClient();
    if (admin) {
      const { data: apps } = await admin
        .from("applications")
        .select("id, name, slug, status, is_published, updated_at")
        .order("updated_at", { ascending: false });

      if (apps) {
        totalApps = apps.length;
        publishedApps = apps.filter((a) => a.is_published).length;
        inDevApps = apps.filter((a) => a.status === "in_development").length;
        recentApps = apps.slice(0, 5);
      }

      const [{ count }, analytics] = await Promise.all([
        admin
          .from("download_events")
          .select("*", { count: "exact", head: true }),
        fetchSiteAnalytics(),
      ]);
      totalDownloads = count || 0;
      totalViews = analytics.totalViews;
      totalSessions = analytics.totalSessions;
    }
  }

  const stats = [
    { label: "Total Applications", value: totalApps },
    { label: "Published Applications", value: publishedApps },
    { label: "In Development", value: inDevApps },
    { label: "Page Views", value: totalViews },
    { label: "Visitor Sessions", value: totalSessions },
    { label: "Total Downloads", value: totalDownloads },
  ];

  return (
    <AdminShell configured={session.configured} userEmail={session.user?.email}>
      <div className="flex flex-wrap items-center justify-between gap-[16px]">
        <div>
          <p className="type-technical text-[#7E95FF]">DASHBOARD</p>
          <h1 className="mt-[6px] font-display text-[28px] font-bold tracking-[-0.02em] text-text-primary">
            Overview
          </h1>
        </div>

        <Link
          href="/admin/applications/new"
          className="btn-pill-primary inline-flex h-[42px] items-center gap-[8px] rounded-[8px] px-[18px] font-sans text-[13px] font-semibold text-white"
        >
          <Plus className="h-[16px] w-[16px]" aria-hidden="true" />
          <span>New Application</span>
        </Link>
      </div>

      {/* Real Database Metrics */}
      <div className="mt-[24px] grid grid-cols-2 gap-[14px] sm:grid-cols-3 xl:grid-cols-6">
        {stats.map((s) => (
          <div key={s.label} className="surface-card rounded-[12px] p-[20px]">
            <p className="type-technical text-text-muted">{s.label}</p>
            <p className="mt-[10px] font-display text-[30px] font-bold text-text-primary">
              {s.value}
            </p>
          </div>
        ))}
      </div>

      {/* Recent Applications */}
      <div className="surface-card mt-[28px] rounded-[12px] p-[22px]">
        <div className="flex items-center justify-between border-b border-white/[0.08] pb-[14px]">
          <h2 className="font-display text-[17px] font-semibold text-text-primary">
            Recent Applications
          </h2>
          <Link
            href="/admin/applications"
            className="font-sans text-[13px] text-[#6C84FF] hover:text-white"
          >
            Manage all →
          </Link>
        </div>

        {recentApps.length === 0 ? (
          <div className="py-[40px] text-center">
            <p className="font-sans text-[14px] text-text-secondary">
              No database records loaded yet.
            </p>
            <p className="mt-[6px] font-sans text-[12px] text-text-muted">
              Statistics and recent updates appear automatically once Supabase is connected and seeded.
            </p>
          </div>
        ) : (
          <ul className="divide-y divide-white/[0.06]">
            {recentApps.map((app) => (
              <li
                key={app.id}
                className="flex items-center justify-between py-[14px]"
              >
                <div>
                  <p className="font-sans text-[14px] font-medium text-text-primary">
                    {app.name}
                  </p>
                  <p className="font-mono text-[11px] text-text-muted">
                    /{app.slug} · {app.status}
                  </p>
                </div>
                <div className="flex items-center gap-[8px]">
                  <Link
                    href={`/admin/applications/${app.id}`}
                    className="rounded-[6px] border border-white/[0.1] px-[12px] py-[6px] font-sans text-[12px] text-text-secondary hover:text-text-primary"
                  >
                    Edit
                  </Link>
                  <DeleteApplicationButton id={app.id} name={app.name} />
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </AdminShell>
  );
}
