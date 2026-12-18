"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/layout/Container";
import { SatinRibbon } from "@/components/ui/SatinRibbon";
import { AppIconBadge } from "@/components/applications/AppIconBadge";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { Application } from "@/types/product";

export function ReleaseNotesClient({
  applications,
}: {
  applications: Application[];
}) {
  const { t } = useLanguage();

  return (
    <section className="relative overflow-hidden bg-bg-primary pb-[72px] pt-[48px] lg:pb-[96px] lg:pt-[64px]">
      <SatinRibbon />

      <Container className="relative z-10">
        <div className="max-w-[640px]">
          <p className="type-technical text-[#7E95FF]">
            {t.releaseNotes.eyebrow}
          </p>
          <h1 className="type-page-title mt-[10px] text-text-primary">
            {t.releaseNotes.title}
          </h1>
          <p className="type-body-large mt-[12px] text-text-secondary">
            {t.releaseNotes.subtitle}
          </p>
        </div>

        <div className="mt-[36px] space-y-[16px]">
          {applications.map((app) => (
            <div
              key={app.id}
              className="surface-card flex flex-col justify-between gap-[16px] rounded-[20px] p-[24px] sm:flex-row sm:items-center"
            >
              <div className="flex items-start gap-[16px]">
                <AppIconBadge
                  slug={app.slug}
                  name={app.name}
                  iconUrl={app.iconUrl}
                  size="md"
                />
                <div>
                  <div className="flex flex-wrap items-center gap-[10px]">
                    <h2 className="font-display text-[19px] font-semibold text-text-primary">
                      {app.name}
                    </h2>
                    <StatusBadge status={app.status} variant="pill" />
                  </div>
                  <p className="mt-[6px] font-sans text-[13px] text-text-secondary">
                    {app.version
                      ? `${t.detail.version} ${app.version} · ${app.updatedAt ?? ""}`
                      : t.releaseNotes.noVersions}
                  </p>
                </div>
              </div>

              <Link
                href={`/applications/${app.slug}`}
                className="inline-flex min-h-[40px] shrink-0 items-center gap-[8px] rounded-full border border-white/[0.1] bg-white/[0.04] px-[18px] font-sans text-[13px] font-medium text-text-primary transition-colors hover:border-[#4263EB] hover:bg-[#4263EB] hover:text-white"
              >
                <span>{t.releaseNotes.viewApp}</span>
                <ArrowRight className="h-[14px] w-[14px]" aria-hidden="true" />
              </Link>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
