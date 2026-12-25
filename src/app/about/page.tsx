"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Code2, Palette, Sparkles } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { useLanguage } from "@/components/i18n/LanguageProvider";

const ROLE_ICONS = [Code2, Palette, Sparkles] as const;

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <section className="bg-bg-primary pb-[72px] pt-[36px] lg:pb-[96px] lg:pt-[48px]">
      <Container className="space-y-[20px]">
        {/* Intro card with monochrome architectural photo */}
        <div className="surface-card relative overflow-hidden rounded-[28px]">
          <div className="relative z-10 max-w-[560px] px-[24px] py-[40px] md:px-[48px] md:py-[64px]">
            <p className="type-technical text-[#7E95FF]">{t.about.eyebrow}</p>
            <h1 className="type-page-title mt-[10px] text-text-primary">
              {t.about.title}
            </h1>
            <p className="mt-[18px] font-display text-[22px] font-semibold tracking-[-0.02em] text-text-primary md:text-[26px]">
              {t.about.greeting}
            </p>
            <p className="type-body-large mt-[12px] max-w-[460px] text-text-secondary">
              {t.about.intro}
            </p>

            <Link
              href="/contact"
              className="btn-pill-primary group mt-[28px] inline-flex h-[46px] items-center gap-[8px] rounded-full px-[26px] font-sans text-[14px] font-semibold text-white transition-colors"
            >
              <span>{t.about.cta}</span>
              <ArrowRight
                className="h-[15px] w-[15px] transition-transform duration-200 group-hover:translate-x-[3px]"
                aria-hidden="true"
              />
            </Link>
          </div>

          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 right-0 w-full [mask-image:linear-gradient(90deg,transparent_0%,black_55%)] md:w-[62%] md:[mask-image:linear-gradient(90deg,transparent_0%,black_50%)]"
          >
            <Image
              src="/images/hero/hero-editorial.webp"
              alt=""
              fill
              priority
              sizes="(max-width: 767px) 100vw, 58vw"
              className="object-cover opacity-45 md:opacity-80"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,rgba(16,17,22,0.55)_0%,rgba(16,17,22,0.1)_100%)]" />
          </div>
        </div>

        {/* Journey card */}
        <div className="surface-card grid grid-cols-1 overflow-hidden rounded-[28px] md:grid-cols-12">
          <div className="relative min-h-[260px] md:col-span-5 md:min-h-[340px]">
            <Image
              src="/images/studio/about-editorial.webp"
              alt="Monochrome brutalist concrete architecture"
              fill
              sizes="(max-width: 767px) 100vw, 40vw"
              className="object-cover"
            />
            <div className="absolute inset-0 bg-[linear-gradient(90deg,transparent_60%,rgba(16,17,22,0.75)_100%)]" />
          </div>

          <div className="flex flex-col justify-center p-[28px] md:col-span-7 md:p-[44px]">
            <h2 className="type-section-title text-text-primary">
              {t.about.journeyTitle}
            </h2>
            <p className="type-body mt-[12px] max-w-[440px] text-text-secondary">
              {t.about.journeyDesc}
            </p>

            <ul className="mt-[24px] space-y-[12px]">
              {t.about.roles.map((label, idx) => {
                const Icon = ROLE_ICONS[idx] ?? Code2;
                return (
                  <li
                    key={label}
                    className="flex items-center gap-[12px] font-sans text-[14px] text-text-primary"
                  >
                    <span className="flex h-[32px] w-[32px] items-center justify-center rounded-[10px] border border-white/[0.09] bg-white/[0.04]">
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
        </div>

        {/* Independent status & partnership opportunities */}
        <div className="surface-card rounded-[28px] p-[28px] md:p-[44px]">
          <p className="type-technical text-[#7E95FF]">
            {t.about.partnerEyebrow}
          </p>
          <h2 className="type-section-title mt-[10px] max-w-[680px] text-text-primary">
            {t.about.partnerTitle}
          </h2>
          <p className="type-body-large mt-[14px] max-w-[740px] text-text-secondary">
            {t.about.partnerDesc}
          </p>
          <p className="type-body mt-[12px] max-w-[740px] text-text-secondary">
            {t.about.partnerNote}
          </p>

          <div className="mt-[26px] flex flex-wrap gap-[10px]">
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
      </Container>
    </section>
  );
}
