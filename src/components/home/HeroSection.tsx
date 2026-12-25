"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { HeroPhoneShowcase } from "@/components/home/HeroPhoneShowcase";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export function HeroSection() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-bg-primary">
      <Container className="relative z-10 py-[44px] md:py-[56px] lg:py-[68px]">
        <div className="grid grid-cols-1 items-center gap-[40px] lg:grid-cols-12 lg:gap-[32px]">
          {/* Left Headline & CTA */}
          <div className="lg:col-span-6">
            <div className="animate-hero-rise mb-[18px] inline-flex items-center gap-[10px]">
              <span
                aria-hidden="true"
                className="inline-block h-[6px] w-[6px] shrink-0 bg-accent"
              />
              <span className="type-technical text-text-secondary">
                {t.hero.eyebrow}
              </span>
            </div>

            <h1
              style={{ animationDelay: "70ms" }}
              className="animate-hero-rise type-hero text-text-primary"
            >
              {t.hero.line1}
              <br />
              {t.hero.line2}
              <br />
              <span className="text-gradient-brand">{t.hero.accent}</span>
            </h1>

            <p
              style={{ animationDelay: "140ms" }}
              className="animate-hero-rise type-body-large mt-[22px] max-w-[460px] text-text-secondary"
            >
              {t.hero.subtitle}
            </p>

            <div
              style={{ animationDelay: "210ms" }}
              className="animate-hero-rise mt-[32px] flex flex-wrap items-center gap-[14px]"
            >
              <Link
                href="/applications"
                className="btn-pill-primary group inline-flex h-[48px] min-h-[44px] items-center gap-[10px] rounded-full px-[28px] font-sans text-[14px] font-semibold text-white transition-colors duration-200"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowRight
                  className="h-[16px] w-[16px] transition-transform duration-200 group-hover:translate-x-[3px]"
                  aria-hidden="true"
                />
              </Link>

              <Link
                href="/about"
                className="inline-flex h-[48px] min-h-[44px] items-center gap-[8px] rounded-full border border-white/[0.12] bg-white/[0.03] px-[24px] font-sans text-[14px] font-medium text-text-primary transition-colors duration-200 hover:border-white/25 hover:bg-white/[0.07]"
              >
                <span>{t.hero.ctaSecondary}</span>
              </Link>
            </div>
          </div>

          {/* Right 3D Phone Showcase */}
          <div className="lg:col-span-6">
            <HeroPhoneShowcase />
          </div>
        </div>
      </Container>
    </section>
  );
}
