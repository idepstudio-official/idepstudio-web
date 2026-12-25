"use client";

import { Suspense } from "react";
import { Mail, MapPin } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SatinRibbon } from "@/components/ui/SatinRibbon";
import { ContactForm } from "@/components/contact/ContactForm";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { OFFICIAL_EMAIL } from "@/lib/i18n/translations";

export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-bg-primary pb-[72px] pt-[48px] lg:pb-[96px] lg:pt-[64px]">
      <SatinRibbon />

      <Container className="relative z-10">
        <div className="max-w-[600px]">
          <p className="type-technical text-[#7E95FF]">{t.contact.eyebrow}</p>
          <h1 className="type-page-title mt-[10px] text-text-primary">
            {t.contact.title}
          </h1>
          <p className="type-body-large mt-[12px] text-text-secondary">
            {t.contact.subtitle}
          </p>
        </div>

        <div className="mt-[36px] grid grid-cols-1 items-start gap-[28px] lg:grid-cols-12">
          <Reveal delayMs={60} className="lg:col-span-7">
            <Suspense
              fallback={
                <div className="surface-card h-[420px] rounded-[20px] p-[24px] lg:p-[32px]" />
              }
            >
              <ContactForm />
            </Suspense>
          </Reveal>

          <Reveal delayMs={120} className="space-y-[16px] lg:col-span-5">
            <div className="surface-card flex items-start gap-[16px] rounded-[18px] p-[22px]">
              <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[12px] border border-white/[0.08] bg-white/[0.04]">
                <Mail
                  className="h-[18px] w-[18px] text-[#6C84FF]"
                  aria-hidden="true"
                />
              </div>
              <div>
                <p className="type-technical text-text-muted">
                  {t.contact.emailLabel}
                </p>
                <a
                  href={`mailto:${OFFICIAL_EMAIL}`}
                  className="mt-[6px] block font-sans text-[15px] font-medium text-text-primary transition-colors hover:text-[#6C84FF]"
                >
                  {OFFICIAL_EMAIL}
                </a>
              </div>
            </div>

            <div className="surface-card surface-card-interactive flex items-start gap-[16px] rounded-[18px] p-[22px]">
              <div className="flex h-[42px] w-[42px] shrink-0 items-center justify-center rounded-[12px] border border-white/[0.08] bg-white/[0.04]">
                <MapPin
                  className="h-[18px] w-[18px] text-[#6C84FF]"
                  aria-hidden="true"
                />
              </div>
              <div>
                <p className="type-technical text-text-muted">
                  {t.contact.locationLabel}
                </p>
                <p className="mt-[6px] font-sans text-[15px] font-medium text-text-primary">
                  {t.contact.locationValue}
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
