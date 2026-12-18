import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { AdminShell } from "@/components/admin/AdminShell";
import { ApplicationForm } from "@/components/admin/ApplicationForm";
import { requireAdmin } from "@/lib/supabase/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminNewApplicationPage() {
  const session = await requireAdmin();
  let categories: Array<{ id: string; name: string }> = [];

  if (session.configured) {
    const admin = createSupabaseAdminClient();
    if (admin) {
      const { data } = await admin
        .from("categories")
        .select("id, name")
        .order("sort_order", { ascending: true });
      if (data) categories = data;
    }
  }

  return (
    <AdminShell configured={session.configured} userEmail={session.user?.email}>
      <Link
        href="/admin/applications"
        className="inline-flex items-center gap-[8px] font-sans text-[13px] text-text-secondary hover:text-text-primary"
      >
        <ArrowLeft className="h-[15px] w-[15px]" />
        <span>Back to Applications</span>
      </Link>

      <h1 className="mt-[16px] mb-[24px] font-display text-[28px] font-bold text-text-primary">
        New Application
      </h1>

      <ApplicationForm categories={categories} />
    </AdminShell>
  );
}
