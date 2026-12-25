"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { AppIconBadge } from "@/components/applications/AppIconBadge";
import { Reveal } from "@/components/ui/Reveal";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getLocalizedApp } from "@/lib/i18n/app-locale";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { Application } from "@/types/product";

export interface SelectedApplicationsSectionProps {
  applications: Application[];
}

function CardMiniSilhouette({ slug }: { slug: string }) {
  if (slug === "nex-keyboard") {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none hidden w-[126px] shrink-0 rotate-[-8deg] translate-y-[10px] rounded-[16px] border border-white/[0.1] bg-[#0B0C10] p-[8px] transition-transform duration-300 group-hover:rotate-[-5deg] group-hover:translate-y-[4px] sm:block"
      >
        <div className="rounded-[10px] bg-[#13151C] p-[8px]">
          <div className="mb-[8px] h-[16px] rounded-[5px] bg-white/[0.06]" />
          <div className="grid grid-cols-4 gap-[4px]">
            {Array.from({ length: 12 }).map((_, i) => (
              <div key={i} className="h-[10px] rounded-[3px] bg-white/[0.09]" />
            ))}
          </div>
          <div className="mt-[4px] h-[10px] rounded-[3px] bg-[#4263EB]/45" />
        </div>
      </div>
    );
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none hidden w-[126px] shrink-0 rotate-[-8deg] translate-y-[10px] rounded-[16px] border border-white/[0.1] bg-[#0B0C10] p-[8px] transition-transform duration-300 group-hover:rotate-[-5deg] group-hover:translate-y-[4px] sm:block"
    >
      <div className="rounded-[10px] bg-[#13151C] p-[8px]">
        <div className="flex aspect-video items-center justify-center rounded-[5px] bg-[#182247]">
          <div className="h-[12px] w-[12px] rounded-full bg-white/80" />
        </div>
        <div className="mt-[8px] h-[5px] w-3/4 rounded-full bg-white/[0.14]" />
        <div className="mt-[5px] h-[4px] w-1/2 rounded-full bg-white/[0.07]" />
      </div>
    </div>
  );
}

export function SelectedApplicationsSection({
  applications,
}: SelectedApplicationsSectionProps) {
  const { t, lang } = useLanguage();

  return (
    <section id="work" className="scroll-mt-[76px] bg-bg-primary pb-[48px] pt-[8px]">
      <Container>
        <div className="flex items-center justify-between gap-[16px]">
          <h2 className="font-display text-[20px] font-semibold tracking-[-0.02em] text-text-primary md:text-[22px]">
            {t.home.featuredTitle}
          </h2>
          <Link
            href="/applications"
            className="group inline-flex min-h-[44px] items-center gap-[6px] font-sans text-[14px] font-medium text-[#6C84FF] transition-colors duration-200 hover:text-white"
          >
            <span>{t.home.viewAll}</span>
            <ArrowRight
              className="h-[15px] w-[15px] transition-transform duration-200 group-hover:translate-x-[2px]"
              aria-hidden="true"
            />
          </Link>
        </div>

        <div className="mt-[18px] grid grid-cols-1 gap-[20px] md:grid-cols-2">
          {applications.map((app, idx) => {
            const loc = getLocalizedApp(app, lang, t);
            return (
              <Reveal key={app.id} delayMs={idx * 80}>
                <Link
                  href={`/applications/${app.slug}`}
                  className="surface-card surface-card-interactive group relative flex h-full items-center justify-between gap-[16px] overflow-hidden rounded-[18px] p-[22px] hover:border-[#4263EB]/50 md:p-[26px]"
                >
                <div className="flex min-w-0 flex-1 flex-col gap-[14px]">
                  <div className="flex items-start gap-[16px]">
                    <AppIconBadge
                      slug={app.slug}
                      name={app.name}
                      iconUrl={app.iconUrl}
                      size="lg"
                    />
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-x-[10px] gap-y-[4px]">
                        <h3 className="font-display text-[19px] font-semibold tracking-[-0.02em] text-text-primary md:text-[21px]">
                          {app.name}
                        </h3>
                        <StatusBadge status={app.status} />
                      </div>
                      <p className="mt-[6px] line-clamp-2 font-sans text-[13px] leading-[1.55] text-text-secondary md:text-[14px]">
                        {loc.shortDescription}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center gap-[10px]">
                    <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.04] px-[12px] py-[4px] font-sans text-[12px] font-medium text-text-secondary">
                      {loc.category}
                    </span>
                    <span className="font-mono text-[11px] text-text-muted">
                      {app.platform}
                    </span>
                  </div>
                </div>

                <CardMiniSilhouette slug={app.slug} />

                <span
                  aria-hidden="true"
                  className="inline-flex h-[32px] w-[32px] shrink-0 items-center justify-center self-end rounded-full text-text-secondary transition-colors duration-200 group-hover:bg-white/[0.08] group-hover:text-white"
                >
                  <ArrowRight className="h-[16px] w-[16px]" />
                </span>
                </Link>
              </Reveal>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
