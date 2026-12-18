"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Search, X } from "lucide-react";
import { AppIconBadge } from "@/components/applications/AppIconBadge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { cn } from "@/lib/utils/cn";
import type { Application, Category } from "@/types/product";

type SortMode = "featured" | "updated" | "newest" | "alpha";

export interface ApplicationsCatalogProps {
  applications: Application[];
  categories: Category[];
  lockedCategorySlug?: string;
}

export function ApplicationsCatalog({
  applications,
  categories,
  lockedCategorySlug,
}: ApplicationsCatalogProps) {
  const { t } = useLanguage();
  const searchParams = useSearchParams();
  const initialCategory =
    lockedCategorySlug || searchParams.get("category") || "all";

  const [selectedCategory, setSelectedCategory] =
    useState<string>(initialCategory);
  const [query, setQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortMode>("featured");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    const list = applications.filter((app) => {
      const matchesCategory =
        selectedCategory === "all" || app.categorySlug === selectedCategory;
      if (!matchesCategory) return false;

      if (!q) return true;
      const localized = t.products[app.slug as keyof typeof t.products];
      return (
        app.name.toLowerCase().includes(q) ||
        app.shortDescription.toLowerCase().includes(q) ||
        (localized && localized.short.toLowerCase().includes(q)) ||
        app.categoryName.toLowerCase().includes(q)
      );
    });

    return list.slice().sort((a, b) => {
      if (sortBy === "alpha") return a.name.localeCompare(b.name);
      if (sortBy === "newest") return b.releaseYear - a.releaseYear || a.sortOrder - b.sortOrder;
      if (sortBy === "updated") {
        const aDate = a.updatedAt ? Date.parse(a.updatedAt) || 0 : 0;
        const bDate = b.updatedAt ? Date.parse(b.updatedAt) || 0 : 0;
        return bDate - aDate || a.sortOrder - b.sortOrder;
      }
      // featured
      if (a.isFeatured !== b.isFeatured) return a.isFeatured ? -1 : 1;
      return a.sortOrder - b.sortOrder;
    });
  }, [applications, selectedCategory, query, sortBy, t]);

  const clearFilters = () => {
    if (!lockedCategorySlug) setSelectedCategory("all");
    setQuery("");
  };

  return (
    <div>
      {/* Filter Pills + Search + Sort */}
      <div className="mt-[28px] flex flex-col justify-between gap-[16px] lg:flex-row lg:items-center">
        {!lockedCategorySlug ? (
          <div
            role="tablist"
            aria-label="Filter applications by category"
            className="flex flex-wrap items-center gap-[8px]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "inline-flex min-h-[38px] items-center rounded-full px-[18px] font-sans text-[13px] font-medium transition-colors duration-200",
                selectedCategory === "all"
                  ? "bg-[#4263EB] text-white"
                  : "border border-white/[0.08] bg-bg-surface text-text-secondary hover:border-white/20 hover:text-text-primary"
              )}
            >
              {t.catalog.all}
            </button>

            {categories.map((cat) => {
              const active = selectedCategory === cat.slug;
              const catLabel =
                t.categoryNames[cat.slug as keyof typeof t.categoryNames] ??
                cat.name;
              return (
                <button
                  key={cat.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelectedCategory(cat.slug)}
                  className={cn(
                    "inline-flex min-h-[38px] items-center rounded-full px-[18px] font-sans text-[13px] font-medium transition-colors duration-200",
                    active
                      ? "bg-[#4263EB] text-white"
                      : "border border-white/[0.08] bg-bg-surface text-text-secondary hover:border-white/20 hover:text-text-primary"
                  )}
                >
                  {catLabel}
                </button>
              );
            })}

            <Link
              href="/categories"
              className="inline-flex min-h-[38px] items-center gap-[4px] rounded-full border border-white/[0.08] bg-transparent px-[14px] font-sans text-[12px] font-medium text-text-muted transition-colors hover:border-white/20 hover:text-text-primary"
            >
              <span>{t.catalog.browseCategories}</span>
              <ArrowRight className="h-[13px] w-[13px]" aria-hidden="true" />
            </Link>
          </div>
        ) : (
          <div />
        )}

        {/* Search + Sort */}
        <div className="flex flex-col gap-[10px] sm:flex-row sm:items-center">
          <div className="relative w-full sm:w-[240px]">
            <Search
              className="pointer-events-none absolute left-[16px] top-1/2 h-[16px] w-[16px] -translate-y-1/2 text-text-muted"
              aria-hidden="true"
            />
            <input
              id="search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder={t.catalog.searchPlaceholder}
              aria-label={t.catalog.searchPlaceholder}
              className="h-[42px] w-full rounded-full border border-white/[0.1] bg-bg-surface pl-[42px] pr-[36px] font-sans text-[13px] text-text-primary placeholder:text-text-muted focus:border-[#4263EB] focus:outline-none"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery("")}
                aria-label="Clear search"
                className="absolute right-[10px] top-1/2 inline-flex h-[28px] w-[28px] -translate-y-1/2 items-center justify-center rounded-full text-text-muted hover:bg-white/[0.08] hover:text-text-primary"
              >
                <X className="h-[14px] w-[14px]" aria-hidden="true" />
              </button>
            )}
          </div>

          <select
            aria-label={t.catalog.sortLabel}
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value as SortMode)}
            className="h-[42px] rounded-full border border-white/[0.1] bg-bg-surface px-[16px] font-sans text-[13px] text-text-secondary focus:border-[#4263EB] focus:outline-none"
          >
            <option value="featured">{t.catalog.sortFeatured}</option>
            <option value="updated">{t.catalog.sortUpdated}</option>
            <option value="newest">{t.catalog.sortNewest}</option>
            <option value="alpha">{t.catalog.sortAlpha}</option>
          </select>
        </div>
      </div>

      {/* Results Grid or Empty State */}
      {filtered.length === 0 ? (
        <div className="surface-card mt-[36px] flex flex-col items-center justify-center rounded-[20px] px-[24px] py-[64px] text-center">
          <p className="font-display text-[22px] font-semibold text-text-primary">
            {lockedCategorySlug && !query
              ? t.categories.emptyCategory
              : t.catalog.emptyTitle}
          </p>
          <p className="mt-[8px] font-sans text-[14px] text-text-secondary">
            {t.catalog.emptyDesc}
          </p>
          {(query || (!lockedCategorySlug && selectedCategory !== "all")) && (
            <button
              type="button"
              onClick={clearFilters}
              className="mt-[20px] inline-flex min-h-[42px] items-center rounded-full border border-white/[0.12] bg-white/[0.06] px-[20px] font-sans text-[13px] font-medium text-text-primary transition-colors hover:bg-white/[0.12]"
            >
              {t.catalog.clearFilters}
            </button>
          )}
        </div>
      ) : (
        <div className="mt-[32px] grid grid-cols-1 gap-[20px] md:grid-cols-2">
          {filtered.map((app) => {
            const localized =
              t.products[app.slug as keyof typeof t.products];
            return (
              <article
                key={app.id}
                className="surface-card group flex flex-col justify-between rounded-[20px] p-[24px] transition-colors duration-200 hover:border-[#4263EB]/50 md:p-[28px]"
              >
                <div>
                  <div className="flex items-start justify-between gap-[16px]">
                    <div className="flex items-start gap-[16px]">
                      <AppIconBadge
                        slug={app.slug}
                        name={app.name}
                        iconUrl={app.iconUrl}
                        size="lg"
                      />
                      <div>
                        <h2 className="type-product-title text-text-primary">
                          <Link
                            href={`/applications/${app.slug}`}
                            className="transition-colors hover:text-white"
                          >
                            {app.name}
                          </Link>
                        </h2>
                        <p className="mt-[6px] font-sans text-[14px] leading-[1.55] text-text-secondary">
                          {localized ? localized.short : app.shortDescription}
                        </p>
                      </div>
                    </div>

                    <StatusBadge status={app.status} className="shrink-0" />
                  </div>

                  <div className="mt-[18px]">
                    <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.04] px-[12px] py-[4px] font-sans text-[12px] font-medium text-text-secondary">
                      {localized ? localized.category : app.categoryName}
                    </span>
                  </div>
                </div>

                <div className="mt-[22px] flex items-center justify-between border-t border-white/[0.07] pt-[16px]">
                  <span className="font-mono text-[12px] text-text-muted">
                    {app.platform} · {app.releaseYear}
                  </span>

                  <Link
                    href={`/applications/${app.slug}`}
                    className="inline-flex min-h-[38px] items-center gap-[8px] rounded-full border border-white/[0.1] bg-white/[0.04] px-[18px] font-sans text-[13px] font-medium text-text-primary transition-colors duration-200 group-hover:border-[#4263EB] group-hover:bg-[#4263EB] group-hover:text-white"
                  >
                    <span>{t.catalog.viewDetails}</span>
                    <ArrowRight className="h-[14px] w-[14px]" aria-hidden="true" />
                  </Link>
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
