import { AdminShell } from "@/components/admin/AdminShell";
import {
  VersionsManager,
  type AdminVersionRow,
} from "@/components/admin/VersionsManager";
import { requireAdmin } from "@/lib/supabase/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminVersionsPage() {
  const session = await requireAdmin();
  let apps: Array<{ id: string; name: string; slug: string }> = [];
  let versions: AdminVersionRow[] = [];

  if (session.configured) {
    const admin = createSupabaseAdminClient();
    if (admin) {
      const [{ data: appData }, { data: verData }] = await Promise.all([
        admin.from("applications").select("id, name, slug").order("name"),
        admin
          .from("application_versions")
          .select("*, applications(name, slug)")
          .order("created_at", { ascending: false }),
      ]);
      if (appData) apps = appData;
      if (verData) versions = verData as unknown as AdminVersionRow[];
    }
  }

  return (
    <AdminShell configured={session.configured} userEmail={session.user?.email}>
      <p className="type-technical text-[#7E95FF]">RELEASES</p>
      <h1 className="mt-[6px] mb-[24px] font-display text-[28px] font-bold text-text-primary">
        Version Management
      </h1>
      <VersionsManager apps={apps} versions={versions} />
    </AdminShell>
  );
}
