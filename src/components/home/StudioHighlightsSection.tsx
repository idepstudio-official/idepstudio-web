"use client";

import { Container } from "@/components/layout/Container";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { Application } from "@/types/product";

export interface StudioHighlightsSectionProps {
  applications: Application[];
}

export function StudioHighlightsSection({
  applications,
}: StudioHighlightsSectionProps) {
  const { t } = useLanguage();

  const items = [
    {
      value: String(applications.length).padStart(2, "0"),
      label: t.home.highlights[0].label,
    },
    {
      value: t.home.highlights[1].value,
      label: t.home.highlights[1].label,
    },
    {
      value: t.home.highlights[2].value,
      label: t.home.highlights[2].label,
    },
  ] as const;

  return (
    <section className="border-t border-white/[0.07] bg-bg-primary py-[36px] lg:py-[44px]">
      <Container>
        <div className="grid grid-cols-1 gap-[24px] md:grid-cols-3 md:gap-0 md:divide-x md:divide-white/[0.08]">
          {items.map((item, idx) => (
            <div
              key={item.label}
              className={idx === 0 ? "md:pr-[32px]" : "md:px-[32px]"}
            >
              <p className="font-display text-[28px] font-bold tracking-[-0.03em] text-text-primary md:text-[32px]">
                {item.value}
              </p>
              <p className="mt-[4px] font-sans text-[13px] text-text-secondary">
                {item.label}
              </p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
