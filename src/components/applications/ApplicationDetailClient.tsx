"use client";

import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Download,
  ExternalLink,
  Layers,
  Package,
  RefreshCw,
  Smartphone,
  X,
} from "lucide-react";
import { Container } from "@/components/layout/Container";
import { AppIconBadge } from "@/components/applications/AppIconBadge";
import { SatinRibbon } from "@/components/ui/SatinRibbon";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { getLocalizedApp } from "@/lib/i18n/app-locale";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import type { Application, ApplicationScreenshot } from "@/types/product";

/**
 * Formats long product descriptions cleanly: preserves author line breaks
 * and breaks inline bullet markers (" • ") onto neat separate lines.
 */
function formatDescription(raw: string): string {
  return raw
    .replace(/\s+•\s+/g, "\n• ")
    .trim();
}

export function ApplicationDetailClient({ app }: { app: Application }) {
  const { lang, t } = useLanguage();
  const loc = getLocalizedApp(app, lang, t);
  const hasPlayStore = Boolean(app.storeUrl);
  const canDownload = app.hasApkBinary && app.status === "available";

  const [lightboxIdx, setLightboxIdx] = useState<number | null>(null);
  const [dragOffset, setDragOffset] = useState({ x: 0, y: 0 });
  const dragStartRef = useRef<{ x: number; y: number } | null>(null);
  const isDraggingRef = useRef(false);

  const features = loc.features;
  const highlights = loc.highlights;
  const fullDescription = formatDescription(loc.fullDescription);

  const screenshots: ApplicationScreenshot[] = app.screenshots ?? [];
  const allPreviewItems = [
    ...screenshots.map((s) => ({
      id: s.id,
      url: s.imageUrl,
      orientation: s.orientation,
      caption: s.caption || app.name,
    })),
    ...(app.heroImageUrl
      ? [
          {
            id: "hero-banner",
            url: app.heroImageUrl,
            orientation: "horizontal" as const,
            caption: `${app.name} Banner`,
          },
        ]
      : []),
  ];

  useEffect(() => {
    if (lightboxIdx === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setLightboxIdx(null);
      if (e.key === "ArrowRight" && allPreviewItems.length > 0) {
        setLightboxIdx((i) =>
          i === null ? null : (i + 1) % allPreviewItems.length
        );
      }
      if (e.key === "ArrowLeft" && allPreviewItems.length > 0) {
        setLightboxIdx((i) =>
          i === null
            ? null
            : (i - 1 + allPreviewItems.length) % allPreviewItems.length
        );
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIdx, allPreviewItems.length]);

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
        {!app.heroImageUrl && (
          <Link
            href="/applications"
            className="inline-flex min-h-[40px] items-center gap-[8px] font-sans text-[13px] font-medium text-text-secondary transition-colors hover:text-text-primary"
          >
            <ArrowLeft className="h-[15px] w-[15px]" aria-hidden="true" />
            <span>{t.detail.back}</span>
          </Link>
        )}

        {/* Main 2-Column Layout: Left Description & Download | Right Features & Advantages */}
        <div className="mt-[20px] grid grid-cols-1 items-start gap-[32px] lg:grid-cols-12 lg:gap-[40px]">
          {/* Left Column */}
          <div
            className={
              features.length > 0 || highlights.length > 0
                ? "lg:col-span-7"
                : "lg:col-span-12"
            }
          >
            {app.heroImageUrl ? (
              <>
                <Link
                  href="/applications"
                  className="mb-[12px] inline-flex min-h-[36px] items-center gap-[8px] font-sans text-[13px] font-medium text-text-secondary transition-colors hover:text-text-primary sm:hidden"
                >
                  <ArrowLeft className="h-[15px] w-[15px]" aria-hidden="true" />
                  <span>{t.detail.back}</span>
                </Link>

                <div className="relative overflow-hidden rounded-[20px] border border-white/[0.08] bg-[#0B0C10] sm:p-[28px]">
                  {/* Mobile: crisp 16:9 cover banner cleanly above content */}
                  <div className="relative aspect-[16/9] w-full overflow-hidden border-b border-white/[0.08] sm:hidden">
                    <Image
                      src={app.heroImageUrl}
                      alt={`${app.name} banner`}
                      fill
                      priority
                      sizes="100vw"
                      className="object-cover"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0B0C10] via-transparent to-transparent opacity-60"
                    />
                  </div>

                  {/* Desktop/Tablet: horizontal banner backdrop with dark scrim */}
                  <div className="hidden sm:block">
                    <Image
                      src={app.heroImageUrl}
                      alt=""
                      fill
                      priority
                      sizes="(max-width: 1023px) 100vw, 760px"
                      className="pointer-events-none select-none object-cover opacity-50"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#080808]/95 via-[#080808]/75 to-[#080808]/35"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#080808]/85 via-transparent to-[#080808]/40"
                    />
                  </div>

                  <div className="relative z-10 p-[18px] sm:p-0">
                    <Link
                      href="/applications"
                      className="mb-[18px] hidden min-h-[36px] items-center gap-[8px] font-sans text-[13px] font-medium text-text-secondary transition-colors hover:text-text-primary sm:inline-flex"
                    >
                      <ArrowLeft className="h-[15px] w-[15px]" aria-hidden="true" />
                      <span>{t.detail.back}</span>
                    </Link>

                    <div className="flex items-start gap-[14px] sm:gap-[18px]">
                      <AppIconBadge
                        slug={app.slug}
                        name={app.name}
                        iconUrl={app.iconUrl}
                        size="xl"
                        className="h-[64px] w-[64px] sm:h-[88px] sm:w-[88px]"
                      />
                      <div className="min-w-0 flex-1">
                        <h1 className="font-display text-[26px] font-bold leading-[1.15] tracking-[-0.025em] text-text-primary sm:type-page-title">
                          {app.name}
                        </h1>
                        <div className="mt-[8px] flex flex-wrap items-center gap-[8px] sm:mt-[12px]">
                          <span className="inline-flex items-center rounded-full border border-white/[0.12] bg-white/[0.05] px-[10px] py-[3px] font-sans text-[11.5px] font-medium text-text-secondary sm:bg-black/50 sm:px-[12px] sm:py-[4px] sm:text-[12px]">
                            {loc.category}
                          </span>
                          <StatusBadge status={app.status} variant="pill" />
                        </div>
                        <p className="mt-[12px] hidden max-w-[520px] font-sans text-[15px] leading-[1.6] text-text-secondary sm:block">
                          {loc.shortDescription}
                        </p>
                      </div>
                    </div>

                    <p className="mt-[14px] font-sans text-[13.5px] leading-[1.6] text-text-secondary sm:hidden">
                      {loc.shortDescription}
                    </p>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex items-start gap-[18px]">
                <AppIconBadge
                  slug={app.slug}
                  name={app.name}
                  iconUrl={app.iconUrl}
                  size="xl"
                />
                <div className="min-w-0">
                  <h1 className="type-page-title text-text-primary">
                    {app.name}
                  </h1>
                  <p className="mt-[8px] max-w-[520px] font-sans text-[15px] leading-[1.6] text-text-secondary">
                    {loc.shortDescription}
                  </p>
                  <div className="mt-[14px] flex flex-wrap items-center gap-[10px]">
                    <span className="inline-flex items-center rounded-full border border-white/[0.08] bg-white/[0.04] px-[12px] py-[4px] font-sans text-[12px] font-medium text-text-secondary">
                      {loc.category}
                    </span>
                    <StatusBadge status={app.status} variant="pill" />
                  </div>
                </div>
              </div>
            )}

            {/* Technical info row */}
            <dl className="mt-[26px] grid grid-cols-2 gap-x-[16px] gap-y-[16px] border-y border-white/[0.08] py-[18px] sm:grid-cols-4">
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

            {/* Download Actions */}
            <div className="mt-[24px]">
              <div className="flex flex-col gap-[10px] sm:flex-row sm:flex-wrap sm:items-center sm:gap-[12px]">
                {hasPlayStore && app.storeUrl ? (
                  <a
                    href={app.storeUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-pill-primary inline-flex h-[48px] w-full items-center justify-center gap-[10px] rounded-full px-[28px] font-sans text-[14px] font-semibold text-white transition-colors sm:w-auto"
                  >
                    <span>{t.detail.downloadPlayStore}</span>
                    <ExternalLink className="h-[15px] w-[15px]" aria-hidden="true" />
                  </a>
                ) : canDownload ? (
                  <a
                    href={`/api/download/${app.slug}`}
                    className="btn-pill-primary inline-flex h-[48px] w-full items-center justify-center gap-[10px] rounded-full px-[28px] font-sans text-[14px] font-semibold text-white transition-colors sm:w-auto"
                  >
                    <span>{t.detail.downloadApk}</span>
                    <Download className="h-[16px] w-[16px]" aria-hidden="true" />
                  </a>
                ) : (
                  <button
                    type="button"
                    disabled
                    aria-disabled="true"
                    className="inline-flex h-[48px] w-full cursor-not-allowed items-center justify-center gap-[10px] rounded-full border border-white/[0.1] bg-white/[0.04] px-[28px] font-sans text-[14px] font-semibold text-white/55 sm:w-auto"
                  >
                    <span>{t.detail.downloadPlayStore}</span>
                    <ExternalLink className="h-[15px] w-[15px]" aria-hidden="true" />
                  </button>
                )}

                {hasPlayStore && canDownload && (
                  <a
                    href={`/api/download/${app.slug}`}
                    className="inline-flex h-[48px] w-full items-center justify-center gap-[8px] rounded-full border border-white/[0.12] bg-white/[0.03] px-[22px] font-sans text-[14px] font-medium text-text-primary transition-colors hover:border-white/25 hover:bg-white/[0.07] sm:w-auto"
                  >
                    <span>{t.detail.downloadApk}</span>
                    <Download className="h-[15px] w-[15px]" aria-hidden="true" />
                  </a>
                )}

                <Link
                  href="/contact?topic=custom"
                  className="inline-flex h-[48px] w-full items-center justify-center gap-[8px] rounded-full border border-white/[0.12] bg-white/[0.03] px-[22px] font-sans text-[14px] font-medium text-text-primary transition-colors hover:border-white/25 hover:bg-white/[0.07] sm:w-auto"
                >
                  <span>{t.detail.contactStudio}</span>
                  <ArrowRight className="h-[15px] w-[15px]" aria-hidden="true" />
                </Link>
              </div>

              {hasPlayStore ? (
                <p className="mt-[10px] font-sans text-[12px] text-text-muted">
                  {t.detail.playStoreNote}
                </p>
              ) : (
                !canDownload && (
                  <p className="mt-[10px] font-sans text-[12px] text-text-muted">
                    {app.status === "in_development"
                      ? t.detail.notReleasedNote
                      : t.detail.pendingUploadNote}
                  </p>
                )
              )}
            </div>

            {/* Compact Swipeable Screenshot Strip (Right Below Download CTA) */}
            {screenshots.length > 0 && (
              <div className="mt-[22px]">
                <div className="flex snap-x snap-mandatory gap-[10px] overflow-x-auto pb-[4px] [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
                  {screenshots.map((shot, idx) => (
                    <button
                      key={shot.id}
                      type="button"
                      onClick={() => setLightboxIdx(idx)}
                      aria-label={`Preview ${shot.caption || app.name}`}
                      className={`group relative h-[148px] shrink-0 snap-start overflow-hidden rounded-[12px] border border-white/[0.1] bg-[#101116] transition-colors hover:border-[#4263EB]/60 sm:h-[164px] ${
                        shot.orientation === "horizontal"
                          ? "aspect-[16/9]"
                          : "aspect-[9/16]"
                      }`}
                    >
                      <Image
                        src={shot.imageUrl}
                        alt={shot.caption || `${app.name} preview ${idx + 1}`}
                        fill
                        sizes="280px"
                        className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Clean Formatted Full Description */}
            <div className="surface-card mt-[28px] rounded-[20px] p-[24px] md:p-[28px]">
              <p className="type-technical text-text-muted">
                {lang === "id" ? "TENTANG APLIKASI" : "ABOUT APPLICATION"}
              </p>
              <div className="mt-[14px] whitespace-pre-line font-sans text-[14px] leading-[1.75] text-text-secondary md:text-[15px]">
                {fullDescription}
              </div>
            </div>
          </div>

          {/* Right Column: Features & Advantages */}
          {(features.length > 0 || highlights.length > 0) && (
            <div className="space-y-[18px] lg:col-span-5">
              {/* Key Features Card */}
              {features.length > 0 && (
                <div className="surface-card rounded-[20px] p-[24px]">
                  <p className="type-technical text-[#7E95FF]">
                    {lang === "id" ? "FITUR" : "FEATURES"}
                  </p>
                  <h2 className="mt-[6px] font-display text-[20px] font-semibold text-text-primary">
                    {t.detail.keyFeatures}
                  </h2>

                  <ul className="mt-[16px] space-y-[12px]">
                    {features.map((feature) => (
                      <li
                        key={feature}
                        className="flex items-start gap-[10px] font-sans text-[14px] leading-[1.5] text-text-secondary"
                      >
                        <CheckCircle2
                          className="mt-[2px] h-[16px] w-[16px] shrink-0 text-[#5275FF]"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Advantages / Highlights Card */}
              {highlights.length > 0 && (
                <div className="surface-card rounded-[20px] p-[24px]">
                  <p className="type-technical text-[#7E95FF]">
                    {lang === "id" ? "KEUNGGULAN" : "ADVANTAGES"}
                  </p>
                  <h2 className="mt-[6px] font-display text-[20px] font-semibold text-text-primary">
                    {lang === "id"
                      ? "Mengapa Memilih Aplikasi Ini"
                      : "Why It Stands Out"}
                  </h2>

                  <div className="mt-[16px] space-y-[12px]">
                    {highlights.map((item) => (
                      <div
                        key={item.title}
                        className="rounded-[12px] border border-white/[0.07] bg-[#0B0C10] p-[14px]"
                      >
                        <div className="flex items-center gap-[8px]">
                          <Layers
                            className="h-[14px] w-[14px] shrink-0 text-[#5275FF]"
                            aria-hidden="true"
                          />
                          <p className="font-display text-[15px] font-semibold text-text-primary">
                            {item.title}
                          </p>
                        </div>
                        {item.caption && (
                          <p className="mt-[4px] pl-[22px] font-sans text-[13px] leading-[1.5] text-text-secondary">
                            {item.caption}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

      </Container>

      {/* Lightbox Modal rendered in document.body Portal so it always centers in viewport */}
      {lightboxIdx !== null &&
        allPreviewItems[lightboxIdx] &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            onClick={() => {
              if (!isDraggingRef.current) setLightboxIdx(null);
            }}
            onPointerDown={(e) => {
              dragStartRef.current = { x: e.clientX, y: e.clientY };
              isDraggingRef.current = false;
              setDragOffset({ x: 0, y: 0 });
            }}
            onPointerMove={(e) => {
              if (!dragStartRef.current) return;
              const dx = e.clientX - dragStartRef.current.x;
              const dy = e.clientY - dragStartRef.current.y;
              if (Math.abs(dx) > 6 || Math.abs(dy) > 6) {
                isDraggingRef.current = true;
              }
              setDragOffset({ x: dx, y: dy });
            }}
            onPointerUp={() => {
              if (!dragStartRef.current) return;
              const { x: dx, y: dy } = dragOffset;
              dragStartRef.current = null;
              setDragOffset({ x: 0, y: 0 });

              if (
                allPreviewItems.length > 1 &&
                Math.abs(dx) > 45 &&
                Math.abs(dx) > Math.abs(dy)
              ) {
                setLightboxIdx((i) => {
                  if (i === null) return null;
                  return dx < 0
                    ? (i + 1) % allPreviewItems.length
                    : (i - 1 + allPreviewItems.length) % allPreviewItems.length;
                });
              } else if (dy > 90 && Math.abs(dy) > Math.abs(dx)) {
                setLightboxIdx(null);
              }
              window.setTimeout(() => {
                isDraggingRef.current = false;
              }, 50);
            }}
            onPointerCancel={() => {
              dragStartRef.current = null;
              isDraggingRef.current = false;
              setDragOffset({ x: 0, y: 0 });
            }}
            className="fixed inset-0 z-[100] flex touch-none select-none items-center justify-center bg-black/90 p-[16px] backdrop-blur-sm sm:p-[24px]"
          >
            <button
              type="button"
              onPointerDown={(e) => e.stopPropagation()}
              onClick={(e) => {
                e.stopPropagation();
                setLightboxIdx(null);
              }}
              aria-label="Close preview"
              className="absolute right-[16px] top-[16px] z-20 inline-flex h-[42px] w-[42px] items-center justify-center rounded-full border border-white/20 bg-black/75 text-white hover:bg-white/15 sm:right-[20px] sm:top-[20px]"
            >
              <X className="h-[20px] w-[20px]" />
            </button>

            {allPreviewItems.length > 1 && (
              <>
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx(
                      (lightboxIdx - 1 + allPreviewItems.length) %
                        allPreviewItems.length
                    );
                  }}
                  aria-label="Previous image"
                  className="absolute left-[12px] top-1/2 z-20 inline-flex h-[42px] w-[42px] -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white hover:bg-white/15 sm:left-[20px] sm:h-[44px] sm:w-[44px]"
                >
                  <ChevronLeft className="h-[22px] w-[22px]" />
                </button>
                <button
                  type="button"
                  onPointerDown={(e) => e.stopPropagation()}
                  onClick={(e) => {
                    e.stopPropagation();
                    setLightboxIdx((lightboxIdx + 1) % allPreviewItems.length);
                  }}
                  aria-label="Next image"
                  className="absolute right-[12px] top-1/2 z-20 inline-flex h-[42px] w-[42px] -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-black/75 text-white hover:bg-white/15 sm:right-[20px] sm:h-[44px] sm:w-[44px]"
                >
                  <ChevronRight className="h-[22px] w-[22px]" />
                </button>
              </>
            )}

            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                transform: `translate3d(${dragOffset.x * 0.45}px, ${
                  Math.max(0, dragOffset.y) * 0.35
                }px, 0)`,
              }}
              className="relative z-10 flex max-h-[88dvh] w-full max-w-[960px] flex-col items-center transition-transform duration-150 ease-out"
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={allPreviewItems[lightboxIdx].url}
                alt={allPreviewItems[lightboxIdx].caption}
                draggable={false}
                className="mx-auto max-h-[74dvh] max-w-full w-auto cursor-grab rounded-[14px] object-contain active:cursor-grabbing"
              />
              <p className="mt-[12px] text-center font-sans text-[13px] text-text-secondary">
                {allPreviewItems[lightboxIdx].caption} ({lightboxIdx + 1}/
                {allPreviewItems.length})
              </p>
              {allPreviewItems.length > 1 && (
                <div
                  onPointerDown={(e) => e.stopPropagation()}
                  className="mt-[10px] flex items-center gap-[6px]"
                >
                  {allPreviewItems.map((item, idx) => (
                    <button
                      key={item.id}
                      type="button"
                      aria-label={`View image ${idx + 1}`}
                      onClick={(e) => {
                        e.stopPropagation();
                        setLightboxIdx(idx);
                      }}
                      className={`h-[6px] rounded-full transition-all ${
                        idx === lightboxIdx
                          ? "w-[18px] bg-[#4263EB]"
                          : "w-[6px] bg-white/30 hover:bg-white/60"
                      }`}
                    />
                  ))}
                </div>
              )}
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
