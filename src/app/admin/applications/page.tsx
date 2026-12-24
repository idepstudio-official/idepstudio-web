import Link from "next/link";
import { Plus } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { DeleteApplicationButton } from "@/components/admin/DeleteApplicationButton";
import { requireAdmin } from "@/lib/supabase/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminApplicationsPage() {
  const session = await requireAdmin();

  let apps: Array<{
    id: string;
    name: string;
    slug: string;
    status: string;
    is_published: boolean;
    is_featured: boolean;
    platform: string;
  }> = [];

  if (session.configured) {
    const admin = createSupabaseAdminClient();
    if (admin) {
      const { data } = await admin
        .from("applications")
        .select("id, name, slug, status, is_published, is_featured, platform")
        .order("sort_order", { ascending: true });
      if (data) apps = data;
    }
  }

  return (
    <AdminShell configured={session.configured} userEmail={session.user?.email}>
      <div className="flex flex-wrap items-center justify-between gap-[16px]">
        <div>
          <p className="type-technical text-[#7E95FF]">CATALOG</p>
          <h1 className="mt-[6px] font-display text-[28px] font-bold text-text-primary">
            Applications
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

      <div className="surface-card mt-[24px] overflow-x-auto rounded-[12px]">
        {apps.length === 0 ? (
          <div className="p-[40px] text-center">
            <p className="font-sans text-[14px] text-text-secondary">
              No applications in database yet.
            </p>
          </div>
        ) : (
          <table className="w-full text-left font-sans text-[13px]">
            <thead className="border-b border-white/[0.08] font-mono text-[11px] uppercase text-text-muted">
              <tr>
                <th className="px-[18px] py-[14px]">Name</th>
                <th className="px-[18px] py-[14px]">Status</th>
                <th className="px-[18px] py-[14px]">Published</th>
                <th className="px-[18px] py-[14px]">Platform</th>
                <th className="px-[18px] py-[14px] text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {apps.map((app) => (
                <tr key={app.id}>
                  <td className="px-[18px] py-[14px] font-medium text-text-primary">
                    {app.name}
                    <span className="ml-[8px] font-mono text-[11px] text-text-muted">
                      /{app.slug}
                    </span>
                  </td>
                  <td className="px-[18px] py-[14px] text-text-secondary">
                    {app.status}
                  </td>
                  <td className="px-[18px] py-[14px]">
                    {app.is_published ? "Yes" : "Draft"}
                  </td>
                  <td className="px-[18px] py-[14px] text-text-secondary">
                    {app.platform}
                  </td>
                  <td className="px-[18px] py-[14px] text-right">
                    <div className="inline-flex items-center gap-[8px]">
                      <Link
                        href={`/admin/applications/${app.id}`}
                        className="rounded-[6px] border border-white/[0.1] px-[12px] py-[6px] text-[12px] text-text-primary hover:bg-white/[0.06]"
                      >
                        Edit
                      </Link>
                      <DeleteApplicationButton id={app.id} name={app.name} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </AdminShell>
  );
}
