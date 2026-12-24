import type { Language, TRANSLATIONS } from "@/lib/i18n/translations";
import type { Application, ApplicationHighlight } from "@/types/product";

export interface LocalizedAppFields {
  category: string;
  shortDescription: string;
  fullDescription: string;
  features: string[];
  highlights: ApplicationHighlight[];
}

export function getLocalizedApp(
  app: Application,
  lang: Language,
  t: (typeof TRANSLATIONS)[Language]
): LocalizedAppFields {
  const builtin = t.products[app.slug as keyof typeof t.products];
  const category =
    t.categoryNames[app.categorySlug as keyof typeof t.categoryNames] ??
    (builtin ? builtin.category : app.categoryName);

  if (lang === "en") {
    return {
      category,
      shortDescription:
        app.en?.shortDescription ||
        builtin?.short ||
        app.shortDescription,
      fullDescription:
        app.en?.fullDescription ||
        builtin?.full ||
        app.fullDescription,
      features:
        app.en?.features && app.en.features.length > 0
          ? app.en.features
          : builtin
            ? [...builtin.features]
            : app.features,
      highlights:
        app.en?.highlights && app.en.highlights.length > 0
          ? app.en.highlights
          : builtin
            ? [...builtin.highlights]
            : app.highlights,
    };
  }

  // Bahasa Indonesia ("id")
  return {
    category,
    shortDescription: builtin?.short || app.shortDescription,
    fullDescription: builtin?.full || app.fullDescription,
    features:
      app.features.length > 0
        ? app.features
        : builtin
          ? [...builtin.features]
          : [],
    highlights:
      app.highlights.length > 0
        ? app.highlights
        : builtin
          ? [...builtin.highlights]
          : [],
  };
}
