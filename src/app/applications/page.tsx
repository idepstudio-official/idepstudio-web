import type { Metadata } from "next";
import { ApplicationsPageClient } from "@/components/applications/ApplicationsPageClient";
import {
  fetchCategories,
  fetchPublishedApplications,
} from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Applications",
  description:
    "Explore applications and digital products created by IDEP Studio.",
};

export default async function ApplicationsPage() {
  const [applications, categories] = await Promise.all([
    fetchPublishedApplications(),
    fetchCategories(),
  ]);

  return (
    <ApplicationsPageClient
      applications={applications}
      categories={categories}
    />
  );
}
