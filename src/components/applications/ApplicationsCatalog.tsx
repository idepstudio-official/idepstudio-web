"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { ArrowRight, Check, ChevronDown, Search, X } from "lucide-react";
import { AppIconBadge } from "@/components/applications/AppIconBadge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getLocalizedApp } from "@/lib/i18n/app-locale";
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
  const { lang, t } = useLanguage();
  const searchParams = useSearchParams();
  const initialCategory =
    lockedCategorySlug || searchParams.get("category") || "all";

  const [selectedCategory, setSelectedCategory] =
    useState<string>(initialCategory);
  const [query, setQuery] = useState<string>("");
  const [sortBy, setSortBy] = useState<SortMode>("featured");
  const [sortOpen, setSortOpen] = useState(false);
  const sortRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!sortOpen) return;
    const handleClickOutside = (event: MouseEvent) => {
      if (sortRef.current && !sortRef.current.contains(event.target as Node)) {
        setSortOpen(false);
      }
    };
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setSortOpen(false);
    };
    window.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [sortOpen]);

  const sortOptions: Array<{ value: SortMode; label: string }> = [
    { value: "featured", label: t.catalog.sortFeatured },
    { value: "updated", label: t.catalog.sortUpdated },
    { value: "newest", label: t.catalog.sortNewest },
    { value: "alpha", label: t.catalog.sortAlpha },
  ];
  const currentSortLabel =
    sortOptions.find((opt) => opt.value === sortBy)?.label ??
    t.catalog.sortFeatured;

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
            className="-mx-[20px] flex flex-nowrap items-center gap-[8px] overflow-x-auto px-[20px] pb-[4px] [-ms-overflow-style:none] [scrollbar-width:none] md:mx-0 md:flex-wrap md:overflow-visible md:px-0 md:pb-0 [&::-webkit-scrollbar]:hidden"
          >
            <button
              type="button"
              role="tab"
              aria-selected={selectedCategory === "all"}
              onClick={() => setSelectedCategory("all")}
              className={cn(
                "inline-flex min-h-[38px] shrink-0 whitespace-nowrap items-center rounded-full px-[18px] font-sans text-[13px] font-medium transition-colors duration-200",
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
                    "inline-flex min-h-[38px] shrink-0 whitespace-nowrap items-center rounded-full px-[18px] font-sans text-[13px] font-medium transition-colors duration-200",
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
              className="inline-flex min-h-[38px] shrink-0 whitespace-nowrap items-center gap-[4px] rounded-full border border-white/[0.08] bg-transparent px-[14px] font-sans text-[12px] font-medium text-text-muted transition-colors hover:border-white/20 hover:text-text-primary"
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

          <div ref={sortRef} className="relative w-full sm:w-auto">
            <button
              type="button"
              aria-label={t.catalog.sortLabel}
              aria-haspopup="listbox"
              aria-expanded={sortOpen}
              onClick={() => setSortOpen((prev) => !prev)}
              className="flex h-[42px] w-full items-center justify-between gap-[12px] rounded-full border border-white/[0.1] bg-bg-surface px-[16px] font-sans text-[13px] text-text-secondary transition-colors hover:border-white/[0.2] hover:text-text-primary focus:border-[#4263EB] focus:outline-none sm:min-w-[164px]"
            >
              <span className="truncate">{currentSortLabel}</span>
              <ChevronDown
                aria-hidden="true"
                className={cn(
                  "h-[15px] w-[15px] shrink-0 text-text-muted transition-transform duration-150",
                  sortOpen && "rotate-180"
                )}
              />
            </button>

            {sortOpen && (
              <div
                role="listbox"
                aria-label={t.catalog.sortLabel}
                className="absolute right-0 top-[48px] z-30 w-full min-w-[190px] rounded-[14px] border border-white/[0.12] bg-[#101116] p-[6px] shadow-[0_18px_40px_rgba(0,0,0,0.85)]"
              >
                {sortOptions.map((option) => {
                  const active = sortBy === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      role="option"
                      aria-selected={active}
                      onClick={() => {
                        setSortBy(option.value);
                        setSortOpen(false);
                      }}
                      className={cn(
                        "flex min-h-[38px] w-full items-center justify-between rounded-[9px] px-[12px] text-left font-sans text-[13px] transition-colors",
                        active
                          ? "bg-[#4263EB]/18 font-medium text-white"
                          : "text-text-secondary hover:bg-white/[0.05] hover:text-text-primary"
                      )}
                    >
                      <span>{option.label}</span>
                      {active && (
                        <Check
                          aria-hidden="true"
                          className="h-[14px] w-[14px] text-[#6C84FF]"
                        />
                      )}
                    </button>
                  );
                })}
              </div>
            )}
          </div>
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
            const loc = getLocalizedApp(app, lang, t);
            return (
              <article
                key={app.id}
                className="surface-card surface-card-interactive group flex flex-col justify-between overflow-hidden rounded-[20px] p-[20px] hover:border-[#4263EB]/50 sm:p-[24px] md:p-[28px]"
              >
                <div>
                  <div className="flex items-start gap-[14px] sm:gap-[16px]">
                    <AppIconBadge
                      slug={app.slug}
                      name={app.name}
                      iconUrl={app.iconUrl}
                      size="lg"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center justify-between gap-x-[10px] gap-y-[6px]">
                        <h2 className="type-product-title text-text-primary">
                          <Link
                            href={`/applications/${app.slug}`}
                            className="transition-colors hover:text-white"
                          >
                            {app.name}
                          </Link>
                        </h2>
                        <StatusBadge status={app.status} className="shrink-0" />
                      </div>
                      <div className="mt-[8px]">
                        <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.04] px-[10px] py-[3px] font-sans text-[11.5px] font-medium text-text-secondary">
                          {loc.category}
                        </span>
                      </div>
                    </div>
                  </div>

                  <p className="mt-[14px] font-sans text-[14px] leading-[1.6] text-text-secondary">
                    {loc.shortDescription}
                  </p>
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
