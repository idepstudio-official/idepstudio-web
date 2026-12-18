import type { Metadata } from "next";
import { ReleaseNotesClient } from "@/components/applications/ReleaseNotesClient";
import { fetchPublishedApplications } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Release Notes",
  description:
    "Version history, update changelogs, and release status for IDEP Studio products.",
};

export default async function ReleaseNotesPage() {
  const applications = await fetchPublishedApplications();
  return <ReleaseNotesClient applications={applications} />;
}
