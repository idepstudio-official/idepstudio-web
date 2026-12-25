import type { Application, Category } from "@/types/product";

export const INITIAL_CATEGORIES: Category[] = [
  {
    id: "cat-productivity",
    name: "Productivity",
    slug: "productivity",
    description:
      "Tools engineered for focused writing, communication, and everyday digital workflows.",
    accentColor: "#635BFF",
    sortOrder: 1,
  },
  {
    id: "cat-entertainment",
    name: "Entertainment",
    slug: "entertainment",
    description:
      "Media applications crafted around clarity, compact design, and comfortable viewing.",
    accentColor: "#3B82F6",
    sortOrder: 2,
  },
  {
    id: "cat-utilities",
    name: "Utilities",
    slug: "utilities",
    description:
      "Lightweight everyday utilities focused on reliability and speed.",
    accentColor: "#A855F7",
    sortOrder: 3,
  },
  {
    id: "cat-tools",
    name: "Tools",
    slug: "tools",
    description:
      "Practical tools that make specific tasks faster and simpler.",
    accentColor: "#14B8A6",
    sortOrder: 4,
  },
  {
    id: "cat-experimental",
    name: "Experimental",
    slug: "experimental",
    description:
      "Early concepts and explorations of new ideas and technologies.",
    accentColor: "#F59E0B",
    sortOrder: 5,
  },
  {
    id: "cat-other",
    name: "Other",
    slug: "other",
    description:
      "Cross-disciplinary digital products that do not fit elsewhere.",
    accentColor: "#687083",
    sortOrder: 6,
  },
];

/**
 * Strictly reflects the two real initial products specified in Blueprint Section 25.
 * No fictional products, fake statistics, or fabricated screenshots are included.
 */
export const INITIAL_APPLICATIONS: Application[] = [
  {
    id: "app-nex-keyboard",
    indexLabel: "01",
    name: "Nex Keyboard",
    slug: "nex-keyboard",
    shortDescription:
      "A keyboard application designed to make everyday communication more flexible through translation and customizable communication styles.",
    fullDescription:
      "Nex Keyboard is an independent productivity application built by IDEP Studio to make everyday typing more adaptable, combining built-in translation with customizable communication styles in a clean, responsive Android keyboard.",
    categoryName: "Productivity",
    categorySlug: "productivity",
    iconUrl: null,
    heroImageUrl: null,
    expectedIconAsset: "public/images/apps/nex-keyboard/icon.webp",
    expectedHeroAsset: "public/images/apps/nex-keyboard/hero.webp",
    hasSuppliedVisual: false,
    hasApkBinary: false,
    status: "available",
    platform: "Android",
    version: null,
    fileSize: null,
    updatedAt: null,
    releaseYear: 2026,
    isFeatured: true,
    isPublished: true,
    sortOrder: 1,
    features: [
      "Built-in Everyday Translation",
      "Customizable Communication Styles",
      "Clean, Responsive Typing Layout",
      "Lightweight On-Device Experience",
    ],
    highlights: [
      {
        title: "Flexible Translation",
        caption: "Switch languages smoothly while typing.",
      },
      {
        title: "Style Presets",
        caption: "Adapt tone for casual or formal messages.",
      },
      {
        title: "Clean Ergonomics",
        caption: "Designed for daily mobile comfort.",
      },
    ],
    seoTitle: "Nex Keyboard — IDEP Studio",
    seoDescription:
      "A keyboard application designed to make everyday communication more flexible through translation and customizable communication styles.",
  },
  {
    id: "app-nextube",
    indexLabel: "02",
    name: "Nextube",
    slug: "nextube",
    shortDescription:
      "A modern video application focused on simplicity, compact design, and a comfortable viewing experience.",
    fullDescription:
      "Nextube is a modern Android video application in active development at IDEP Studio, crafted around visual simplicity, a compact interface footprint, and distraction-free viewing comfort.",
    categoryName: "Entertainment",
    categorySlug: "entertainment",
    iconUrl: null,
    heroImageUrl: null,
    expectedIconAsset: "public/images/apps/nextube/icon.webp",
    expectedHeroAsset: "public/images/apps/nextube/hero.webp",
    hasSuppliedVisual: false,
    hasApkBinary: false,
    status: "in_development",
    platform: "Android",
    version: null,
    fileSize: null,
    updatedAt: null,
    releaseYear: 2026,
    isFeatured: true,
    isPublished: true,
    sortOrder: 2,
    features: [
      "Compact & Distraction-Free Interface",
      "Smooth Playback Controls",
      "Comfortable Dark Viewing Mode",
      "Focused Navigation Architecture",
    ],
    highlights: [
      {
        title: "Compact Design",
        caption: "Uncluttered layout built for clarity.",
      },
      {
        title: "Viewing Comfort",
        caption: "Deep obsidian surface tuned for dark rooms.",
      },
      {
        title: "In Development",
        caption: "Actively refined at IDEP Studio.",
      },
    ],
    seoTitle: "Nextube — IDEP Studio",
    seoDescription:
      "A modern video application focused on simplicity, compact design, and a comfortable viewing experience.",
  },
];

export function getFeaturedApplications(): Application[] {
  return INITIAL_APPLICATIONS.filter((app) => app.isPublished && app.isFeatured)
    .slice()
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getPublishedApplications(): Application[] {
  return INITIAL_APPLICATIONS.filter((app) => app.isPublished)
    .slice()
    .sort((a, b) => a.sortOrder - b.sortOrder);
}

export function getApplicationBySlug(slug: string): Application | undefined {
  return INITIAL_APPLICATIONS.find(
    (app) => app.isPublished && app.slug === slug
  );
}

export function getCategoryCounts(): Record<string, number> {
  const counts: Record<string, number> = {};
  for (const app of getPublishedApplications()) {
    counts[app.categorySlug] = (counts[app.categorySlug] || 0) + 1;
  }
  return counts;
}
