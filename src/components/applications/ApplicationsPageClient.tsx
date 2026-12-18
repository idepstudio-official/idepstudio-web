"use client";

import { Suspense } from "react";
import { Container } from "@/components/layout/Container";
import { SatinRibbon } from "@/components/ui/SatinRibbon";
import { ApplicationsCatalog } from "@/components/applications/ApplicationsCatalog";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { Application, Category } from "@/types/product";

export function ApplicationsPageClient({
  applications,
  categories,
}: {
  applications: Application[];
  categories: Category[];
}) {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-bg-primary pb-[72px] pt-[48px] lg:pb-[96px] lg:pt-[64px]">
      <SatinRibbon />

      <Container className="relative z-10">
        <div className="max-w-[640px]">
          <p className="type-technical text-[#7E95FF]">{t.catalog.eyebrow}</p>
          <h1 className="type-page-title mt-[10px] text-text-primary">
            {t.catalog.title}
          </h1>
          <p className="type-body-large mt-[12px] text-text-secondary">
            {t.catalog.subtitle}
          </p>
        </div>

        <Suspense
          fallback={
            <div className="mt-[32px] h-[220px] rounded-[20px] border border-white/[0.08] bg-bg-secondary" />
          }
        >
          <ApplicationsCatalog
            applications={applications}
            categories={categories}
          />
        </Suspense>
      </Container>
    </section>
  );
}
