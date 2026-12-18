import type { Metadata } from "next";
import { CategoriesPageClient } from "@/components/categories/CategoriesPageClient";
import {
  fetchCategories,
  fetchPublishedApplications,
} from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Categories",
  description: "Browse IDEP Studio applications by category.",
};

export default async function CategoriesPage() {
  const [categories, applications] = await Promise.all([
    fetchCategories(),
    fetchPublishedApplications(),
  ]);

  const counts: Record<string, number> = {};
  for (const app of applications) {
    counts[app.categorySlug] = (counts[app.categorySlug] || 0) + 1;
  }

  return <CategoriesPageClient categories={categories} counts={counts} />;
}
