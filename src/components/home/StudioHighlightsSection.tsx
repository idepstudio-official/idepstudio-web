"use client";

import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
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
        <Reveal>
          <div className="grid grid-cols-3 divide-x divide-white/[0.08]">
          {items.map((item, idx) => (
            <div
              key={item.label}
              className={
                idx === 0
                  ? "pr-[12px] sm:pr-[24px] md:pr-[32px]"
                  : idx === 1
                    ? "px-[12px] sm:px-[24px] md:px-[32px]"
                    : "pl-[12px] sm:pl-[24px] md:pl-[32px]"
              }
            >
              <p className="font-display text-[20px] font-bold tracking-[-0.03em] text-text-primary sm:text-[26px] md:text-[32px]">
                {item.value}
              </p>
              <p className="mt-[4px] font-sans text-[11px] leading-[1.35] text-text-secondary sm:text-[13px]">
                {item.label}
              </p>
            </div>
          ))}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
