import {
  INITIAL_APPLICATIONS,
  INITIAL_CATEGORIES,
} from "@/lib/data/initial-products";
import {
  createSupabaseServerClient,
  isSupabaseConfigured,
} from "@/lib/supabase/server";
import type { Application, Category, ProductStatus } from "@/types/product";

interface DbAppRow {
  id: string;
  name: string;
  slug: string;
  short_description: string;
  full_description: string;
  icon_url: string | null;
  hero_image_url: string | null;
  status: ProductStatus;
  platform: string;
  release_year: number;
  store_url: string | null;
  is_featured: boolean;
  is_published: boolean;
  sort_order: number;
  seo_title: string | null;
  seo_description: string | null;
  categories: { name: string; slug: string } | { name: string; slug: string }[] | null;
  application_versions?: Array<{
    version_number: string;
    file_path: string | null;
    file_size: string | null;
    release_date: string;
    is_latest: boolean;
    is_available: boolean;
  }>;
  application_screenshots?: Array<{
    id: string;
    image_url: string;
    alt_text: string;
    sort_order: number;
  }>;
}

function parseScreenshot(row: {
  id: string;
  image_url: string;
  alt_text: string;
  sort_order: number;
}) {
  const raw = row.alt_text || "";
  if (raw.startsWith("horizontal|")) {
    return {
      id: row.id,
      imageUrl: row.image_url,
      orientation: "horizontal" as const,
      caption: raw.slice("horizontal|".length),
      sortOrder: row.sort_order,
    };
  }
  if (raw.startsWith("vertical|")) {
    return {
      id: row.id,
      imageUrl: row.image_url,
      orientation: "vertical" as const,
      caption: raw.slice("vertical|".length),
      sortOrder: row.sort_order,
    };
  }
  return {
    id: row.id,
    imageUrl: row.image_url,
    orientation: "vertical" as const,
    caption: raw,
    sortOrder: row.sort_order,
  };
}

interface AppMetaValue {
  features?: string[];
  highlights?: { title: string; caption: string }[];
  en?: {
    shortDescription?: string;
    fullDescription?: string;
    features?: string[];
    highlights?: { title: string; caption: string }[];
  };
}

function mapDbApp(
  row: DbAppRow,
  index: number,
  metaMap: Map<string, AppMetaValue>
): Application {
  const catObj = Array.isArray(row.categories)
    ? row.categories[0]
    : row.categories;

  const availableVersions = (row.application_versions || []).filter(
    (v) => v.is_available
  );
  const latest =
    availableVersions.find((v) => v.is_latest) || availableVersions[0];

  const fallback = INITIAL_APPLICATIONS.find((a) => a.slug === row.slug);
  const customMeta = metaMap.get(`app_meta_${row.id}`);

  return {
    id: row.id,
    indexLabel: String(index + 1).padStart(2, "0"),
    name: row.name,
    slug: row.slug,
    shortDescription: row.short_description,
    fullDescription: row.full_description || row.short_description,
    categoryName: catObj?.name || fallback?.categoryName || "Other",
    categorySlug: catObj?.slug || fallback?.categorySlug || "other",
    iconUrl: row.icon_url,
    heroImageUrl: row.hero_image_url,
    expectedIconAsset:
      fallback?.expectedIconAsset || `public/images/apps/${row.slug}/icon.webp`,
    expectedHeroAsset:
      fallback?.expectedHeroAsset || `public/images/apps/${row.slug}/hero.webp`,
    hasSuppliedVisual: Boolean(row.hero_image_url),
    hasApkBinary: Boolean(latest?.file_path),
    status: row.status,
    platform: row.platform,
    version: latest?.version_number ?? null,
    fileSize: latest?.file_size ?? null,
    updatedAt: latest?.release_date ?? null,
    releaseYear: row.release_year,
    storeUrl: row.store_url ?? null,
    isFeatured: row.is_featured,
    isPublished: row.is_published,
    sortOrder: row.sort_order,
    features:
      customMeta?.features && customMeta.features.length > 0
        ? customMeta.features
        : fallback?.features || [],
    highlights:
      customMeta?.highlights && customMeta.highlights.length > 0
        ? customMeta.highlights
        : fallback?.highlights || [],
    en: customMeta?.en,
    screenshots: (row.application_screenshots || [])
      .slice()
      .sort((a, b) => a.sort_order - b.sort_order)
      .map(parseScreenshot),
    seoTitle: row.seo_title || `${row.name} — IDEP Studio`,
    seoDescription: row.seo_description || row.short_description,
  };
}

export async function fetchPublishedApplications(): Promise<Application[]> {
  if (!isSupabaseConfigured()) {
    return INITIAL_APPLICATIONS.filter((a) => a.isPublished);
  }

  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return INITIAL_APPLICATIONS.filter((a) => a.isPublished);

    const [{ data, error }, { data: metaRows }] = await Promise.all([
      supabase
        .from("applications")
        .select(
          "id, name, slug, short_description, full_description, icon_url, hero_image_url, status, platform, release_year, store_url, is_featured, is_published, sort_order, seo_title, seo_description, categories(name, slug), application_versions(version_number, file_path, file_size, release_date, is_latest, is_available), application_screenshots(id, image_url, alt_text, sort_order)"
        )
        .eq("is_published", true)
        .order("sort_order", { ascending: true }),
      supabase
        .from("site_settings")
        .select("setting_key, setting_value")
        .like("setting_key", "app_meta_%"),
    ]);

    if (error || !data) {
      return INITIAL_APPLICATIONS.filter((a) => a.isPublished);
    }

    const metaMap = new Map<string, AppMetaValue>();
    if (metaRows) {
      for (const m of metaRows) {
        if (m.setting_key && m.setting_value) {
          metaMap.set(m.setting_key, m.setting_value as AppMetaValue);
        }
      }
    }

    return (data as unknown as DbAppRow[]).map((row, idx) =>
      mapDbApp(row, idx, metaMap)
    );
  } catch {
    return INITIAL_APPLICATIONS.filter((a) => a.isPublished);
  }
}

export async function fetchApplicationBySlug(
  slug: string
): Promise<Application | undefined> {
  const all = await fetchPublishedApplications();
  return all.find((a) => a.slug === slug);
}

export async function fetchCategories(): Promise<Category[]> {
  if (!isSupabaseConfigured()) {
    return INITIAL_CATEGORIES;
  }

  try {
    const supabase = await createSupabaseServerClient();
    if (!supabase) return INITIAL_CATEGORIES;

    const { data, error } = await supabase
      .from("categories")
      .select("id, name, slug, description, sort_order")
      .order("sort_order", { ascending: true });

    if (error || !data || data.length === 0) {
      return INITIAL_CATEGORIES;
    }

    return data.map((c) => {
      const fallback = INITIAL_CATEGORIES.find((fc) => fc.slug === c.slug);
      return {
        id: c.id,
        name: c.name,
        slug: c.slug,
        description: c.description || fallback?.description || "",
        accentColor: fallback?.accentColor || "#4263EB",
        sortOrder: c.sort_order,
      };
    });
  } catch {
    return INITIAL_CATEGORIES;
  }
}
