import { AdminShell } from "@/components/admin/AdminShell";
import {
  CategoriesManager,
  type AdminCategoryItem,
} from "@/components/admin/CategoriesManager";
import { requireAdmin } from "@/lib/supabase/auth";
import { createSupabaseAdminClient } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

export default async function AdminCategoriesPage() {
  const session = await requireAdmin();
  let categories: AdminCategoryItem[] = [];

  if (session.configured) {
    const admin = createSupabaseAdminClient();
    if (admin) {
      const { data } = await admin
        .from("categories")
        .select("id, name, slug, description, sort_order")
        .order("sort_order", { ascending: true });
      if (data) categories = data;
    }
  }

  return (
    <AdminShell configured={session.configured} userEmail={session.user?.email}>
      <p className="type-technical text-[#7E95FF]">TAXONOMY</p>
      <h1 className="mt-[6px] mb-[24px] font-display text-[28px] font-bold text-text-primary">
        Categories
      </h1>
      <CategoriesManager initialCategories={categories} />
    </AdminShell>
  );
}
