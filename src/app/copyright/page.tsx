"use client";

import { Container } from "@/components/layout/Container";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export default function CopyrightPage() {
  const { t } = useLanguage();

  return (
    <section className="bg-bg-primary py-[56px] lg:py-[88px]">
      <Container className="max-w-[860px]">
        <p className="type-technical text-[#7E95FF]">{t.legal.eyebrow}</p>
        <h1 className="type-page-title mt-[12px] text-text-primary">
          {t.legal.copyrightTitle}
        </h1>
        <div className="mt-[32px] space-y-[18px] border-t border-white/[0.08] pt-[28px] type-body text-text-secondary">
          <p className="font-medium text-text-primary">
            {t.legal.copyrightLead}
          </p>
          <p>{t.legal.copyrightFounder}</p>
          <p>{t.legal.copyrightBody}</p>
        </div>
      </Container>
    </section>
  );
}
