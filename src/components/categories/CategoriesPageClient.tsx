"use client";

import Link from "next/link";
import type { LucideIcon } from "lucide-react";
import {
  ArrowRight,
  Clapperboard,
  FlaskConical,
  Hammer,
  Keyboard,
  LayoutGrid,
  Layers,
  Wrench,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SatinRibbon } from "@/components/ui/SatinRibbon";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { Category } from "@/types/product";

const CATEGORY_ICON: Record<string, { icon: LucideIcon; color: string }> = {
  productivity: { icon: Keyboard, color: "text-[#6C84FF]" },
  entertainment: { icon: Clapperboard, color: "text-[#A78BFA]" },
  utilities: { icon: Wrench, color: "text-[#60A5FA]" },
  tools: { icon: Hammer, color: "text-[#34D399]" },
  experimental: { icon: FlaskConical, color: "text-[#FBBF24]" },
  other: { icon: Layers, color: "text-text-secondary" },
};

export function CategoriesPageClient({
  categories,
  counts,
}: {
  categories: Category[];
  counts: Record<string, number>;
}) {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-bg-primary pb-[72px] pt-[48px] lg:pb-[96px] lg:pt-[64px]">
      <SatinRibbon />

      <Container className="relative z-10">
        <div className="max-w-[600px]">
          <p className="type-technical text-[#7E95FF]">
            {t.categories.eyebrow}
          </p>
          <h1 className="type-page-title mt-[10px] text-text-primary">
            {t.categories.title}
          </h1>
          <p className="type-body-large mt-[12px] text-text-secondary">
            {t.categories.subtitle}
          </p>
        </div>

        <div className="mt-[40px] grid grid-cols-1 gap-[16px] sm:grid-cols-2 lg:grid-cols-3">
          {categories.map((cat) => {
            const count = counts[cat.slug] || 0;
            const style = CATEGORY_ICON[cat.slug] ?? CATEGORY_ICON.other;
            const Icon = style.icon;
            const label =
              t.categoryNames[cat.slug as keyof typeof t.categoryNames] ??
              cat.name;

            return (
              <Link
                key={cat.id}
                href={`/categories/${cat.slug}`}
                className="surface-card group flex items-center gap-[16px] rounded-[18px] p-[20px] transition-colors duration-200 hover:border-[#4263EB]/50"
              >
                <div className="flex h-[50px] w-[50px] shrink-0 items-center justify-center rounded-[14px] border border-white/[0.08] bg-[#161822]">
                  <Icon
                    className={`h-[22px] w-[22px] ${style.color}`}
                    aria-hidden="true"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-[17px] font-semibold text-text-primary">
                    {label}
                  </h2>
                  <p className="mt-[2px] font-sans text-[13px] text-text-secondary">
                    {count}{" "}
                    {count === 1
                      ? t.categories.appSingular
                      : t.categories.appPlural}
                  </p>
                </div>
                <ArrowRight
                  className="h-[16px] w-[16px] shrink-0 text-text-muted transition-transform duration-200 group-hover:translate-x-[3px] group-hover:text-text-primary"
                  aria-hidden="true"
                />
              </Link>
            );
          })}
        </div>

        <Link
          href="/applications"
          className="group mt-[16px] flex items-center justify-between gap-[16px] rounded-[18px] border border-dashed border-white/[0.14] bg-white/[0.02] p-[20px] transition-colors duration-200 hover:border-[#4263EB]/50 hover:bg-white/[0.04]"
        >
          <span className="flex items-center gap-[14px]">
            <span className="flex h-[44px] w-[44px] items-center justify-center rounded-[12px] border border-white/[0.1] bg-white/[0.04]">
              <LayoutGrid
                className="h-[20px] w-[20px] text-[#6C84FF]"
                aria-hidden="true"
              />
            </span>
            <span>
              <span className="block font-display text-[16px] font-semibold text-text-primary">
                {t.categories.browseAllTitle}
              </span>
              <span className="block font-sans text-[13px] text-text-secondary">
                {t.categories.browseAllDesc}
              </span>
            </span>
          </span>
          <ArrowRight
            className="h-[18px] w-[18px] text-[#6C84FF] transition-transform duration-200 group-hover:translate-x-[3px]"
            aria-hidden="true"
          />
        </Link>
      </Container>
    </section>
  );
}
