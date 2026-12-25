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

  const title = app.seoTitle || app.name;
  const description = app.seoDescription || app.shortDescription;
  const image = app.heroImageUrl || app.iconUrl || "/brand/og-image.webp";

  return {
    title,
    description,
    keywords: [
      app.name,
      `${app.name} APK`,
      app.categoryName,
      "IDEP Studio",
      "Indra Dwiky Ekamay Putra",
      ...(app.slug === "ziocamstamp"
        ? [
            "aplikasi kamera lokasi",
            "aplikasi timestamp GPS",
            "kamera timestamp proyek",
            "watermark foto lokasi",
          ]
        : []),
    ],
    alternates: {
      canonical: `/applications/${app.slug}`,
    },
    openGraph: {
      title,
      description,
      url: `/applications/${app.slug}`,
      type: "website",
      images: [{ url: image, alt: app.name }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },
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

  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://idepstudio.com";
  const softwareJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: app.name,
    description: app.seoDescription || app.shortDescription,
    applicationCategory: app.categoryName,
    operatingSystem: app.platform || "Android",
    softwareVersion: app.version || "1.0.0",
    url: `${baseUrl}/applications/${app.slug}`,
    image: app.heroImageUrl || app.iconUrl || `${baseUrl}/brand/og-image.webp`,
    ...(app.storeUrl ? { installUrl: app.storeUrl } : {}),
    author: {
      "@type": "Person",
      name: "Indra Dwiky Ekamay Putra",
      url: `${baseUrl}/about`,
    },
    publisher: {
      "@type": "Organization",
      name: "IDEP Studio",
      url: baseUrl,
    },
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(softwareJsonLd) }}
      />
      <ApplicationDetailClient app={app} />
    </>
  );
}
