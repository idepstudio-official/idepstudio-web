import Link from "next/link";
import { Plus } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import {
  ApplicationsTable,
  type AdminAppRow,
} from "@/components/admin/ApplicationsTable";
import { requireAdmin } from "@/lib/supabase/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminApplicationsPage() {
  const session = await requireAdmin();

  let apps: AdminAppRow[] = [];

  if (session.configured) {
    const admin = createSupabaseAdminClient();
    if (admin) {
      const { data } = await admin
        .from("applications")
        .select(
          "id, name, slug, status, is_published, is_featured, platform, sort_order"
        )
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
        <ApplicationsTable initialApps={apps} />
      </div>
    </AdminShell>
  );
}
