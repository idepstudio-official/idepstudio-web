"use client";

import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Code2,
  Layers,
  MapPin,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SatinRibbon } from "@/components/ui/SatinRibbon";
import { useLanguage } from "@/components/i18n/LanguageProvider";

const ROLE_ICONS = [Code2, Building2, Briefcase, Layers] as const;

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-bg-primary pb-[72px] pt-[36px] lg:pb-[96px] lg:pt-[52px]">
      <SatinRibbon />

      <Container className="relative z-10 space-y-[20px]">
        {/* Section 1: Asymmetric Founder Portrait + Studio Editorial Bio */}
        <div className="grid grid-cols-1 items-stretch gap-[20px] lg:grid-cols-12">
          {/* Founder Portrait (shown first on mobile, right column on desktop) */}
          <div className="surface-card relative aspect-[4/4.2] overflow-hidden rounded-[24px] sm:aspect-[16/11] lg:order-2 lg:col-span-5 lg:aspect-auto lg:min-h-[480px]">
            <Image
              src="/images/studio/founder-indra.webp"
              alt={t.about.founderName}
              fill
              priority
              sizes="(max-width: 1023px) 100vw, 40vw"
              className="object-cover object-[50%_18%]"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,transparent_54%,rgba(8,8,12,0.92)_100%)]"
            />
            <div className="absolute inset-x-0 bottom-0 p-[22px] sm:p-[28px]">
              <p className="font-mono text-[10px] font-medium tracking-[0.14em] text-[#7E95FF]">
                {t.about.founderRole}
              </p>
              <p className="mt-[4px] font-display text-[20px] font-semibold tracking-[-0.02em] text-white sm:text-[22px]">
                {t.about.founderName}
              </p>
              <div className="mt-[6px] inline-flex items-center gap-[6px] font-sans text-[12px] text-white/70">
                <MapPin className="h-[13px] w-[13px] text-[#7E95FF]" aria-hidden="true" />
                <span>{t.about.founderLocation}</span>
              </div>
            </div>
          </div>

          {/* Editorial Intro Card */}
          <div className="surface-card flex flex-col justify-between rounded-[24px] p-[24px] sm:p-[34px] lg:order-1 lg:col-span-7 lg:p-[44px]">
            <div>
              <p className="type-technical text-[#7E95FF]">{t.about.eyebrow}</p>
              <h1 className="type-page-title mt-[10px] text-text-primary">
                {t.about.title}
              </h1>

              <div className="mt-[22px] border-t border-white/[0.08] pt-[22px]">
                <p className="font-display text-[20px] font-semibold tracking-[-0.02em] text-text-primary sm:text-[24px]">
                  {t.about.greeting}
                </p>
                <p className="type-body-large mt-[12px] max-w-[560px] text-text-secondary">
                  {t.about.intro}
                </p>
              </div>
            </div>

            <div className="mt-[28px] flex flex-wrap gap-[10px]">
              <Link
                href="/contact?topic=investor"
                className="btn-pill-primary group inline-flex h-[46px] items-center gap-[8px] rounded-full px-[24px] font-sans text-[14px] font-semibold text-white transition-colors"
              >
                <span>{t.about.cta}</span>
                <ArrowRight
                  className="h-[15px] w-[15px] transition-transform duration-200 group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </Link>
              <Link
                href="/ventures"
                className="group inline-flex h-[46px] items-center gap-[8px] rounded-full border border-white/[0.14] bg-white/[0.04] px-[22px] font-sans text-[14px] font-medium text-text-primary transition-colors hover:border-white/25 hover:bg-white/[0.08]"
              >
                <span>{t.about.venturesCta}</span>
                <ArrowRight
                  className="h-[15px] w-[15px] transition-transform duration-200 group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </Link>
            </div>
          </div>
        </div>

        {/* Section 2: Journey & Expertise + Studio Approach Bento */}
        <Reveal delayMs={60}>
          <div className="grid grid-cols-1 gap-[20px] lg:grid-cols-12">
          {/* Roles & Focus */}
          <div className="surface-card rounded-[24px] p-[24px] sm:p-[32px] lg:col-span-7 lg:p-[40px]">
            <h2 className="type-section-title text-text-primary">
              {t.about.journeyTitle}
            </h2>
            <p className="type-body mt-[10px] max-w-[540px] text-text-secondary">
              {t.about.journeyDesc}
            </p>

            <ul className="mt-[24px] space-y-[10px]">
              {t.about.roles.map((label, idx) => {
                const Icon = ROLE_ICONS[idx] ?? Code2;
                return (
                  <li
                    key={label}
                    className="flex items-center gap-[14px] rounded-[14px] border border-white/[0.07] bg-bg-primary/60 px-[16px] py-[13px] font-sans text-[14px] font-medium text-text-primary"
                  >
                    <span className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-[10px] border border-white/[0.09] bg-white/[0.04]">
                      <Icon
                        className="h-[16px] w-[16px] text-[#7E95FF]"
                        aria-hidden="true"
                      />
                    </span>
                    <span>{label}</span>
                  </li>
                );
              })}
            </ul>
          </div>

          {/* Architectural Approach Card */}
          <div className="surface-card relative flex flex-col justify-between overflow-hidden rounded-[24px] p-[24px] sm:p-[32px] lg:col-span-5 lg:p-[40px]">
            <Image
              src="/images/studio/about-editorial.webp"
              alt=""
              fill
              sizes="(max-width: 1023px) 100vw, 38vw"
              className="pointer-events-none object-cover opacity-20"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 bg-[linear-gradient(180deg,rgba(16,17,22,0.75)_0%,rgba(16,17,22,0.92)_100%)]"
            />

            <div className="relative z-10">
              <p className="type-technical text-[#7E95FF]">
                {t.about.approachEyebrow}
              </p>
              <h2 className="mt-[8px] font-display text-[22px] font-semibold tracking-[-0.02em] text-text-primary sm:text-[24px]">
                {t.about.approachTitle}
              </h2>

              <ol className="mt-[22px] divide-y divide-white/[0.08] border-y border-white/[0.08]">
                {t.about.approachSteps.map((step) => (
                  <li
                    key={step.num}
                    className="flex items-center gap-[14px] py-[13px]"
                  >
                    <span className="font-mono text-[11px] font-medium tracking-[0.12em] text-[#7E95FF]">
                      {step.num}
                    </span>
                    <span className="font-sans text-[14px] font-medium text-text-primary">
                      {step.label}
                    </span>
                  </li>
                ))}
              </ol>
            </div>
          </div>
          </div>
        </Reveal>

        {/* Section 3: New Ventures & Partnership Opportunities */}
        <Reveal delayMs={80}>
          <div className="surface-card rounded-[24px] p-[24px] sm:p-[34px] lg:p-[44px]">
          <div className="grid grid-cols-1 gap-[24px] lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="type-technical text-[#7E95FF]">
                {t.about.partnerEyebrow}
              </p>
              <h2 className="type-section-title mt-[10px] text-text-primary">
                {t.about.partnerTitle}
              </h2>
            </div>

            <div className="lg:col-span-7">
              <p className="type-body-large text-text-secondary">
                {t.about.partnerDesc}
              </p>
              <p className="type-body mt-[12px] text-text-secondary">
                {t.about.partnerNote}
              </p>

              <div className="mt-[24px] flex flex-wrap gap-[10px]">
                {t.about.partnerCtas.map((cta, idx) => (
                  <Link
                    key={cta.topic}
                    href={`/contact?topic=${cta.topic}`}
                    className={
                      idx === 0
                        ? "btn-pill-primary inline-flex h-[44px] items-center gap-[8px] rounded-full px-[22px] font-sans text-[13px] font-semibold text-white transition-colors"
                        : "inline-flex h-[44px] items-center gap-[8px] rounded-full border border-white/[0.12] bg-white/[0.03] px-[20px] font-sans text-[13px] font-medium text-text-primary transition-colors hover:border-white/25 hover:bg-white/[0.07]"
                    }
                  >
                    <span>{cta.label}</span>
                    <ArrowRight className="h-[14px] w-[14px]" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>
          </div>
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
