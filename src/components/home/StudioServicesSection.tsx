"use client";

import Link from "next/link";
import { ArrowRight, Code2, Handshake, Rocket } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { useLanguage } from "@/components/i18n/LanguageProvider";

const SERVICE_ICONS = [Code2, Handshake, Rocket] as const;

export function StudioServicesSection() {
  const { t } = useLanguage();

  return (
    <section
      id="services"
      className="scroll-mt-[76px] border-t border-white/[0.07] bg-bg-primary py-[52px] lg:py-[68px]"
    >
      <Container>
        <div className="flex flex-col justify-between gap-[16px] md:flex-row md:items-end">
          <div className="max-w-[620px]">
            <p className="type-technical text-[#7E95FF]">
              {t.services.eyebrow}
            </p>
            <h2 className="type-section-title mt-[8px] text-text-primary">
              {t.services.title}
            </h2>
            <p className="type-body mt-[10px] text-text-secondary">
              {t.services.subtitle}
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-[16px] shrink-0">
            <Link
              href="/ventures"
              className="group inline-flex min-h-[44px] items-center gap-[6px] rounded-full border border-white/[0.12] bg-white/[0.03] px-[16px] font-sans text-[13px] font-medium text-text-primary transition-colors hover:border-white/25 hover:bg-white/[0.07]"
            >
              <span>{t.about.venturesCta}</span>
              <ArrowRight
                className="h-[14px] w-[14px] transition-transform duration-200 group-hover:translate-x-[2px]"
                aria-hidden="true"
              />
            </Link>
            <Link
              href="/contact?topic=custom"
              className="group inline-flex min-h-[44px] items-center gap-[6px] font-sans text-[14px] font-medium text-[#6C84FF] transition-colors duration-200 hover:text-white"
            >
              <span>{t.services.cta}</span>
              <ArrowRight
                className="h-[15px] w-[15px] transition-transform duration-200 group-hover:translate-x-[2px]"
                aria-hidden="true"
              />
            </Link>
          </div>
        </div>

        <Reveal>
          <div className="mt-[28px] grid grid-cols-1 divide-y divide-white/[0.08] overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#101116] md:grid-cols-3 md:divide-x md:divide-y-0">
          {t.services.items.map((item, idx) => {
            const Icon = SERVICE_ICONS[idx] ?? Code2;
            return (
              <div
                key={item.code}
                className="flex flex-col justify-between p-[24px] lg:p-[28px]"
              >
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-[38px] w-[38px] items-center justify-center rounded-[10px] border border-white/[0.08] bg-white/[0.04]">
                      <Icon
                        className="h-[17px] w-[17px] text-[#7E95FF]"
                        aria-hidden="true"
                      />
                    </span>
                    <span className="font-mono text-[11px] tracking-[0.12em] text-text-muted">
                      {item.code}
                    </span>
                  </div>

                  <h3 className="mt-[18px] font-display text-[19px] font-semibold tracking-[-0.02em] text-text-primary">
                    {item.title}
                  </h3>
                  <p className="mt-[8px] font-sans text-[14px] leading-[1.6] text-text-secondary">
                    {item.desc}
                  </p>
                </div>

                <Link
                  href={`/contact?topic=${item.topic}`}
                  className="group mt-[22px] inline-flex w-fit items-center gap-[6px] font-sans text-[13px] font-medium text-text-primary transition-colors hover:text-[#6C84FF]"
                >
                  <span>{item.cta}</span>
                  <ArrowRight
                    className="h-[14px] w-[14px] text-text-muted transition-all duration-150 group-hover:translate-x-[2px] group-hover:text-[#6C84FF]"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            );
          })}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
