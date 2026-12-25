export type ProductStatus = "available" | "in_development" | "unavailable";

export interface Category {
  id: string;
  name: string;
  slug: string;
  description: string;
  accentColor: string;
  sortOrder: number;
}

export interface ApplicationHighlight {
  title: string;
  caption: string;
}

export interface ApplicationScreenshot {
  id: string;
  imageUrl: string;
  orientation: "vertical" | "horizontal";
  caption: string;
  sortOrder: number;
}

export interface Application {
  id: string;
  indexLabel: string;
  name: string;
  slug: string;
  shortDescription: string;
  fullDescription: string;
  categoryName: string;
  categorySlug: string;
  iconUrl: string | null;
  heroImageUrl: string | null;
  expectedIconAsset: string;
  expectedHeroAsset: string;
  hasSuppliedVisual: boolean;
  hasApkBinary: boolean;
  status: ProductStatus;
  platform: string;
  version: string | null;
  fileSize: string | null;
  updatedAt: string | null;
  releaseYear: number;
  storeUrl?: string | null;
  isFeatured: boolean;
  isPublished: boolean;
  sortOrder: number;
  features: string[];
  highlights: ApplicationHighlight[];
  en?: {
    shortDescription?: string;
    fullDescription?: string;
    features?: string[];
    highlights?: ApplicationHighlight[];
  };
  screenshots?: ApplicationScreenshot[];
  seoTitle: string;
  seoDescription: string;
}
