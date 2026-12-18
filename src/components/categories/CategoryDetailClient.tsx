"use client";

import { Suspense } from "react";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SatinRibbon } from "@/components/ui/SatinRibbon";
import { ApplicationsCatalog } from "@/components/applications/ApplicationsCatalog";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { Application, Category } from "@/types/product";

export function CategoryDetailClient({
  category,
  applications,
  categories,
}: {
  category: Category;
  applications: Application[];
  categories: Category[];
}) {
  const { t } = useLanguage();
  const label =
    t.categoryNames[category.slug as keyof typeof t.categoryNames] ??
    category.name;

  return (
    <section className="relative overflow-hidden bg-bg-primary pb-[72px] pt-[40px] lg:pb-[96px] lg:pt-[56px]">
      <SatinRibbon />

      <Container className="relative z-10">
        <Link
          href="/categories"
          className="inline-flex min-h-[40px] items-center gap-[8px] font-sans text-[13px] font-medium text-text-secondary transition-colors hover:text-text-primary"
        >
          <ArrowLeft className="h-[15px] w-[15px]" aria-hidden="true" />
          <span>{t.categories.backToCategories}</span>
        </Link>

        <div className="mt-[20px] max-w-[640px]">
          <p className="type-technical text-[#7E95FF]">{t.categories.eyebrow}</p>
          <h1 className="type-page-title mt-[10px] text-text-primary">{label}</h1>
          <p className="type-body-large mt-[12px] text-text-secondary">
            {category.description}
          </p>
        </div>

        <Suspense fallback={null}>
          <ApplicationsCatalog
            applications={applications}
            categories={categories}
            lockedCategorySlug={category.slug}
          />
        </Suspense>
      </Container>
    </section>
  );
}
