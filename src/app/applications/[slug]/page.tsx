import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ApplicationDetailClient } from "@/components/applications/ApplicationDetailClient";
import { fetchApplicationBySlug } from "@/lib/supabase/queries";

export const dynamic = "force-dynamic";

interface ApplicationDetailPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ApplicationDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const app = await fetchApplicationBySlug(slug);
  if (!app) return { title: "Application Not Found" };

  return {
    title: app.seoTitle || app.name,
    description: app.seoDescription || app.shortDescription,
  };
}

export default async function ApplicationDetailPage({
  params,
}: ApplicationDetailPageProps) {
  const { slug } = await params;
  const app = await fetchApplicationBySlug(slug);

  if (!app) {
    notFound();
  }

  return <ApplicationDetailClient app={app} />;
}
