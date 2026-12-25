import type { MetadataRoute } from "next";
import {
  INITIAL_CATEGORIES,
  getPublishedApplications,
} from "@/lib/data/initial-products";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://idepstudio.com";
  const now = new Date();

  const staticRoutes = [
    "",
    "/applications",
    "/categories",
    "/ventures",
    "/about",
    "/contact",
    "/release-notes",
    "/privacy-policy",
    "/terms-of-service",
    "/copyright",
  ].map((route) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: route === "" ? 1 : 0.7,
  }));

  const appRoutes = getPublishedApplications().map((app) => ({
    url: `${baseUrl}/applications/${app.slug}`,
    lastModified: now,
    changeFrequency: "weekly" as const,
    priority: 0.8,
  }));

  const categoryRoutes = INITIAL_CATEGORIES.map((cat) => ({
    url: `${baseUrl}/categories/${cat.slug}`,
    lastModified: now,
    changeFrequency: "monthly" as const,
    priority: 0.6,
  }));

  return [...staticRoutes, ...appRoutes, ...categoryRoutes];
}
