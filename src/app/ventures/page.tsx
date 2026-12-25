"use client";

import Link from "next/link";
import {
  ArrowRight,
  Building2,
  ExternalLink,
  Layers,
  PackageCheck,
  Radio,
  Tv,
  Users,
  Workflow,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SatinRibbon } from "@/components/ui/SatinRibbon";
import { useLanguage } from "@/components/i18n/LanguageProvider";

const NEX_ICONS = [Tv, Users, Radio] as const;
const SYSTEM_ICONS = [PackageCheck, Workflow] as const;

export default function VenturesPage() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-bg-primary pb-[72px] pt-[40px] lg:pb-[96px] lg:pt-[56px]">
      <SatinRibbon />

      <Container className="relative z-10 space-y-[24px]">
        {/* Hero */}
        <div className="max-w-[760px]">
          <p className="type-technical text-[#7E95FF]">{t.ventures.eyebrow}</p>
          <h1 className="type-page-title mt-[10px] text-text-primary">
            {t.ventures.title}
          </h1>
          <p className="type-body-large mt-[14px] text-text-secondary">
            {t.ventures.subtitle}
          </p>
        </div>

        {/* Venture Highlight: NEX MEDIA INDONESIA */}
        <Reveal delayMs={70}>
          <div className="surface-card surface-card-interactive rounded-[24px] p-[24px] md:p-[38px]">
          <div className="flex flex-col justify-between gap-[18px] border-b border-white/[0.08] pb-[24px] lg:flex-row lg:items-end">
            <div>
              <div className="inline-flex items-center gap-[8px] rounded-full border border-[#4263EB]/35 bg-[#4263EB]/12 px-[12px] py-[5px]">
                <Building2
                  className="h-[13px] w-[13px] text-[#7E95FF]"
                  aria-hidden="true"
                />
                <span className="font-mono text-[10px] font-medium tracking-[0.12em] text-[#7E95FF]">
                  {t.ventures.founderBadge}
                </span>
              </div>
              <h2 className="mt-[14px] font-display text-[28px] font-bold tracking-[-0.03em] text-text-primary md:text-[36px]">
                {t.ventures.nexTitle}
              </h2>
              <p className="mt-[4px] font-sans text-[15px] font-medium text-text-secondary">
                {t.ventures.nexSubtitle}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-[10px] shrink-0">
              <a
                href="https://nexmediaindonesia.web.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-pill-primary inline-flex h-[44px] items-center gap-[8px] rounded-full px-[22px] font-sans text-[13px] font-semibold text-white transition-colors"
              >
                <span>{t.ventures.nexVisitWeb}</span>
                <ExternalLink className="h-[14px] w-[14px]" aria-hidden="true" />
              </a>
              <Link
                href="/contact?topic=collab"
                className="group inline-flex h-[44px] items-center gap-[8px] rounded-full border border-white/[0.12] bg-white/[0.03] px-[20px] font-sans text-[13px] font-medium text-text-primary transition-colors hover:border-white/25 hover:bg-white/[0.07]"
              >
                <span>{t.ventures.nexCta}</span>
                <ArrowRight
                  className="h-[14px] w-[14px] transition-transform duration-200 group-hover:translate-x-[2px]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>

          <p className="type-body-large mt-[22px] max-w-[820px] text-text-secondary">
            {t.ventures.nexDesc}
          </p>

          <div className="mt-[26px] grid grid-cols-1 gap-[14px] md:grid-cols-3">
            {t.ventures.nexPillars.map((pillar, idx) => {
              const Icon = NEX_ICONS[idx] ?? Tv;
              return (
                <div
                  key={pillar.title}
                  className="rounded-[16px] border border-white/[0.07] bg-bg-primary/65 p-[20px]"
                >
                  <span className="flex h-[36px] w-[36px] items-center justify-center rounded-[10px] border border-white/[0.08] bg-white/[0.04]">
                    <Icon
                      className="h-[16px] w-[16px] text-[#7E95FF]"
                      aria-hidden="true"
                    />
                  </span>
                  <h3 className="mt-[14px] font-display text-[17px] font-semibold text-text-primary">
                    {pillar.title}
                  </h3>
                  <p className="mt-[6px] font-sans text-[13.5px] leading-[1.6] text-text-secondary">
                    {pillar.caption}
                  </p>
                </div>
              );
            })}
          </div>
          </div>
        </Reveal>

        {/* Prior Platform-Side Industry Experience */}
        <Reveal delayMs={90}>
          <div className="surface-card surface-card-interactive rounded-[24px] p-[24px] md:p-[34px]">
          <div className="flex flex-col justify-between gap-[16px] lg:flex-row lg:items-start">
            <div className="max-w-[720px]">
              <div className="flex items-center gap-[8px]">
                <Layers
                  className="h-[14px] w-[14px] text-[#7E95FF]"
                  aria-hidden="true"
                />
                <p className="type-technical text-[#7E95FF]">
                  {t.ventures.expEyebrow}
                </p>
              </div>
              <h2 className="mt-[10px] font-display text-[22px] font-semibold tracking-[-0.02em] text-text-primary md:text-[26px]">
                {t.ventures.expTitle}
              </h2>
              <p className="type-body mt-[10px] text-text-secondary">
                {t.ventures.expDesc}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-[8px] shrink-0 lg:pt-[4px]">
              {t.ventures.expPlatforms.map((platform) => (
                <span
                  key={platform}
                  className="rounded-full border border-white/[0.1] bg-white/[0.04] px-[14px] py-[6px] font-mono text-[11.5px] font-medium text-text-primary"
                >
                  {platform}
                </span>
              ))}
            </div>
          </div>
          </div>
        </Reveal>

        {/* Custom Business Systems & Enterprise Track Record */}
        <div className="pt-[12px]">
          <div className="max-w-[660px]">
            <p className="type-technical text-[#7E95FF]">
              {t.ventures.systemsEyebrow}
            </p>
            <h2 className="type-section-title mt-[8px] text-text-primary">
              {t.ventures.systemsTitle}
            </h2>
            <p className="type-body mt-[8px] text-text-secondary">
              {t.ventures.systemsSubtitle}
            </p>
          </div>

          <div className="mt-[20px] grid grid-cols-1 gap-[18px] md:grid-cols-2">
            {t.ventures.systems.map((sys, idx) => {
              const Icon = SYSTEM_ICONS[idx] ?? PackageCheck;
              return (
                <Reveal key={sys.title} delayMs={idx * 90}>
                  <article className="surface-card surface-card-interactive flex h-full flex-col justify-between rounded-[22px] p-[24px] md:p-[30px]">
                  <div>
                    <div className="flex items-center justify-between gap-[12px]">
                      <span className="font-mono text-[10.5px] font-medium tracking-[0.12em] text-[#7E95FF]">
                        {sys.badge}
                      </span>
                      <span className="flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] border border-white/[0.08] bg-white/[0.04]">
                        <Icon
                          className="h-[16px] w-[16px] text-[#7E95FF]"
                          aria-hidden="true"
                        />
                      </span>
                    </div>

                    <h3 className="mt-[16px] font-display text-[21px] font-semibold tracking-[-0.02em] text-text-primary">
                      {sys.title}
                    </h3>
                    <p className="mt-[10px] font-sans text-[14px] leading-[1.65] text-text-secondary">
                      {sys.desc}
                    </p>
                  </div>

                  <div className="mt-[22px] flex flex-wrap gap-[8px] border-t border-white/[0.07] pt-[16px]">
                    {sys.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-white/[0.08] bg-white/[0.03] px-[12px] py-[4px] font-sans text-[11.5px] text-text-secondary"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>

        {/* Bottom Collaboration CTA */}
        <Reveal>
          <div className="surface-card rounded-[24px] p-[26px] md:p-[38px]">
          <p className="type-technical text-[#7E95FF]">
            {t.ventures.ctaEyebrow}
          </p>
          <h2 className="type-section-title mt-[10px] max-w-[700px] text-text-primary">
            {t.ventures.ctaTitle}
          </h2>
          <p className="type-body-large mt-[10px] max-w-[740px] text-text-secondary">
            {t.ventures.ctaDesc}
          </p>

          <div className="mt-[24px] flex flex-wrap gap-[10px]">
            {t.ventures.ctaButtons.map((btn, idx) => (
              <Link
                key={btn.topic}
                href={`/contact?topic=${btn.topic}`}
                className={
                  idx === 0
                    ? "btn-pill-primary inline-flex h-[44px] items-center gap-[8px] rounded-full px-[22px] font-sans text-[13px] font-semibold text-white transition-colors"
                    : "inline-flex h-[44px] items-center gap-[8px] rounded-full border border-white/[0.12] bg-white/[0.03] px-[20px] font-sans text-[13px] font-medium text-text-primary transition-colors hover:border-white/25 hover:bg-white/[0.07]"
                }
              >
                <span>{btn.label}</span>
                <ArrowRight className="h-[14px] w-[14px]" aria-hidden="true" />
              </Link>
            ))}
          </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
