"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Download,
  Maximize2,
  Package,
  RefreshCw,
  Smartphone,
  X,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { AppIconBadge } from "@/components/applications/AppIconBadge";
import { PhoneRender } from "@/components/applications/PhoneRender";
import { SatinRibbon } from "@/components/ui/SatinRibbon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { Application, ApplicationScreenshot } from "@/types/product";

export function ApplicationDetailClient({ app }: { app: Application }) {
  const { lang, t } = useLanguage();
  const localized = t.products[app.slug as keyof typeof t.products];
  const canDownload = app.hasApkBinary && app.status === "available";

  const [lightbox, setLightbox] = useState<{
    url: string;
    caption: string;
  } | null>(null);

  useEffect(() => {
    if (!lightbox) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightbox(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [lightbox]);

  const features = localized ? localized.features : app.features;
  const highlights = localized ? localized.highlights : app.highlights;
  const screenshots: ApplicationScreenshot[] = app.screenshots ?? [];
  const horizontalShots = screenshots.filter(
    (s) => s.orientation === "horizontal"
  );
  const verticalShots = screenshots.filter((s) => s.orientation === "vertical");

  const meta = [
    { icon: Smartphone, label: t.detail.platform, value: app.platform },
    { icon: Package, label: t.detail.version, value: app.version ?? "TBA" },
    { icon: Download, label: t.detail.size, value: app.fileSize ?? "TBA" },
    { icon: RefreshCw, label: t.detail.updated, value: app.updatedAt ?? "TBA" },
  ];

  return (
    <section className="relative overflow-hidden bg-bg-primary pb-[72px] pt-[28px] lg:pb-[96px] lg:pt-[40px]">
      <SatinRibbon />

      <Container className="relative z-10">
        <Link
          href="/applications"
          className="inline-flex min-h-[40px] items-center gap-[8px] font-sans text-[13px] font-medium text-text-secondary transition-colors hover:text-text-primary"
        >
          <ArrowLeft className="h-[15px] w-[15px]" aria-hidden="true" />
          <span>{t.detail.back}</span>
        </Link>

        <div className="mt-[20px] grid grid-cols-1 items-start gap-[32px] lg:grid-cols-12 lg:gap-[40px]">
          {/* Left: product info */}
          <div className="lg:col-span-6">
            <div className="flex items-start gap-[18px]">
              <AppIconBadge
                slug={app.slug}
                name={app.name}
                iconUrl={app.iconUrl}
                size="xl"
              />
              <div className="min-w-0">
                <h1 className="type-page-title text-text-primary">{app.name}</h1>
                <p className="mt-[8px] max-w-[420px] font-sans text-[15px] leading-[1.55] text-text-secondary">
                  {localized ? localized.short : app.shortDescription}
                </p>
                <div className="mt-[14px] flex flex-wrap items-center gap-[10px]">
                  <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.04] px-[12px] py-[4px] font-sans text-[12px] font-medium text-text-secondary">
                    {localized ? localized.category : app.categoryName}
                  </span>
                  <StatusBadge status={app.status} variant="pill" />
                </div>
              </div>
            </div>

            <p className="mt-[26px] max-w-[560px] font-sans text-[14px] leading-[1.7] text-text-secondary md:text-[15px]">
              {localized ? localized.full : app.fullDescription}
            </p>

            {/* Technical info row */}
            <dl className="mt-[24px] grid grid-cols-2 gap-x-[16px] gap-y-[16px] sm:grid-cols-4">
              {meta.map((item) => {
                const Icon = item.icon;
                return (
                  <div key={item.label} className="flex items-center gap-[10px]">
                    <Icon
                      className="h-[16px] w-[16px] shrink-0 text-text-muted"
                      aria-hidden="true"
                    />
                    <div>
                      <dt className="text-[11px] text-text-muted">{item.label}</dt>
                      <dd className="font-sans text-[13px] font-medium text-text-primary">
                        {item.value}
                      </dd>
                    </div>
                  </div>
                );
              })}
            </dl>

            {/* Download */}
            <div className="mt-[26px]">
              <div className="flex flex-wrap items-center gap-[12px]">
                {canDownload ? (
                  <a
                    href={`/api/download/${app.slug}`}
                    className="btn-pill-primary inline-flex h-[48px] items-center gap-[10px] rounded-full px-[28px] font-sans text-[14px] font-semibold text-white transition-colors"
                  >
                    <span>{t.detail.downloadApk}</span>
                    <Download className="h-[16px] w-[16px]" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="inline-flex h-[48px] cursor-not-allowed items-center gap-[10px] rounded-full border border-white/[0.1] bg-white/[0.04] px-[28px] font-sans text-[14px] font-semibold text-white/55"
                  >
                    <span>{t.detail.downloadApk}</span>
                    <Download className="h-[16px] w-[16px]" aria-hidden="true" />
                  </button>
                )}

                <Link
                  href="/contact"
                  className="inline-flex h-[48px] items-center gap-[8px] rounded-full border border-white/[0.12] bg-white/[0.03] px-[22px] font-sans text-[14px] font-medium text-text-primary transition-colors hover:border-white/25 hover:bg-white/[0.07]"
                >
                  <span>{t.detail.contactStudio}</span>
                  <ArrowRight className="h-[15px] w-[15px]" aria-hidden="true" />
                </Link>
              </div>

              {!canDownload && (
                <p className="mt-[12px] font-sans text-[12px] text-text-muted">
                  {app.status === "in_development"
                    ? t.detail.notReleasedNote
                    : t.detail.pendingUploadNote}
                </p>
              )}
            </div>

            {highlights.length > 0 && (
              <div className="mt-[30px] grid grid-cols-1 gap-[12px] sm:grid-cols-3">
                {highlights.map((item) => (
                  <div
                    key={item.title}
                    className="surface-card relative h-[142px] overflow-hidden rounded-[16px] p-[16px]"
                  >
                    <p className="font-display text-[14px] font-semibold text-text-primary">
                      {item.title}
                    </p>
                    <p className="mt-[4px] max-w-[140px] font-sans text-[12px] leading-[1.45] text-text-secondary">
                      {item.caption}
                    </p>
                    <div
                      aria-hidden="true"
                      className="absolute -bottom-[34px] right-[14px] h-[90px] w-[60px] rotate-[8deg] rounded-[12px] border border-white/[0.09] bg-[#161822]"
                    >
                      <div className="mx-auto mt-[6px] h-[4px] w-[16px] rounded-full bg-black/70" />
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right: phone + features */}
          <div className="lg:col-span-6">
            <div className="surface-card relative overflow-hidden rounded-[28px] px-[8px] pt-[8px]">
              <PhoneRender
                priority
                className="max-w-[460px]"
                icon={
                  <AppIconBadge
                    slug={app.slug}
                    name={app.name}
                    iconUrl={app.iconUrl}
                    size="fluid"
                  />
                }
              />
            </div>

            {features.length > 0 && (
              <div className="surface-card mt-[18px] rounded-[20px] p-[22px]">
                <h2 className="font-display text-[17px] font-semibold text-text-primary">
                  {t.detail.keyFeatures}
                </h2>
                <ul className="mt-[14px] grid grid-cols-1 gap-[10px] sm:grid-cols-2">
                  {features.map((feature) => (
                    <li
                      key={feature}
                      className="flex items-start gap-[10px] font-sans text-[13px] leading-[1.45] text-text-secondary"
                    >
                      <CheckCircle2
                        className="mt-[1px] h-[16px] w-[16px] shrink-0 text-[#5275FF]"
                        aria-hidden="true"
                      />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>

        {/* Horizontal Banner & Vertical/Horizontal Previews Gallery */}
        {(app.heroImageUrl || screenshots.length > 0) && (
          <div className="mt-[56px] border-t border-white/[0.08] pt-[40px]">
            <p className="type-technical text-[#7E95FF]">
              {lang === "id" ? "TAMPILAN APLIKASI" : "APPLICATION PREVIEWS"}
            </p>
            <h2 className="type-section-title mt-[8px] text-text-primary">
              {lang === "id"
                ? `Gambaran ${app.name}`
                : `Inside ${app.name}`}
            </h2>

            {/* Horizontal Banner (Hero Image) */}
            {app.heroImageUrl && (
              <button
                type="button"
                onClick={() =>
                  setLightbox({
                    url: app.heroImageUrl!,
                    caption: `${app.name} Banner`,
                  })
                }
                className="group relative mt-[24px] block aspect-[16/9] w-full overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#101116]"
              >
                <Image
                  src={app.heroImageUrl}
                  alt={`${app.name} horizontal banner`}
                  fill
                  sizes="(max-width: 1023px) 100vw, 1320px"
                  className="object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                />
                <span className="absolute bottom-[14px] right-[14px] inline-flex items-center gap-[6px] rounded-full border border-white/15 bg-black/70 px-[12px] py-[6px] font-sans text-[12px] text-white opacity-90">
                  <Maximize2 className="h-[13px] w-[13px]" />
                  <span>{lang === "id" ? "Perbesar" : "Expand"}</span>
                </span>
              </button>
            )}

            {/* Additional Horizontal Banners */}
            {horizontalShots.length > 0 && (
              <div className="mt-[20px] grid grid-cols-1 gap-[18px] md:grid-cols-2">
                {horizontalShots.map((shot) => (
                  <button
                    key={shot.id}
                    type="button"
                    onClick={() =>
                      setLightbox({
                        url: shot.imageUrl,
                        caption: shot.caption || app.name,
                      })
                    }
                    className="group relative aspect-[16/9] w-full overflow-hidden rounded-[16px] border border-white/[0.08] bg-[#101116]"
                  >
                    <Image
                      src={shot.imageUrl}
                      alt={shot.caption || `${app.name} landscape preview`}
                      fill
                      sizes="(max-width: 767px) 100vw, 50vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.01]"
                    />
                  </button>
                ))}
              </div>
            )}

            {/* Vertical Mobile Screenshots (9:16) */}
            {verticalShots.length > 0 && (
              <div className="mt-[24px] flex gap-[16px] overflow-x-auto pb-[8px] md:grid md:grid-cols-3 md:overflow-visible lg:grid-cols-4">
                {verticalShots.map((shot) => (
                  <button
                    key={shot.id}
                    type="button"
                    onClick={() =>
                      setLightbox({
                        url: shot.imageUrl,
                        caption: shot.caption || app.name,
                      })
                    }
                    className="group relative aspect-[9/16] w-[210px] shrink-0 overflow-hidden rounded-[22px] border border-white/[0.1] bg-[#101116] md:w-full"
                  >
                    <Image
                      src={shot.imageUrl}
                      alt={shot.caption || `${app.name} mobile preview`}
                      fill
                      sizes="(max-width: 767px) 210px, 25vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-[1.015]"
                    />
                    {shot.caption && (
                      <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/80 to-transparent px-[14px] py-[12px] text-left font-sans text-[12px] text-white">
                        {shot.caption}
                      </span>
                    )}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}
      </Container>

      {/* Lightbox Modal */}
      {lightbox && (
        <div
          role="dialog"
          aria-modal="true"
          onClick={() => setLightbox(null)}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-[20px] backdrop-blur-sm"
        >
          <button
            type="button"
            onClick={() => setLightbox(null)}
            aria-label="Close preview"
            className="absolute right-[20px] top-[20px] inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-white/20 bg-black/70 text-white hover:bg-white/15"
          >
            <X className="h-[20px] w-[20px]" />
          </button>
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[86vh] w-full max-w-[1000px]"
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={lightbox.url}
              alt={lightbox.caption}
              className="mx-auto max-h-[82vh] w-auto rounded-[12px] object-contain"
            />
            {lightbox.caption && (
              <p className="mt-[10px] text-center font-sans text-[13px] text-text-secondary">
                {lightbox.caption}
              </p>
            )}
          </div>
        </div>
      )}
    </section>
  );
}
