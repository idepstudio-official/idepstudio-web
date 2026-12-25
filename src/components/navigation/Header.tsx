"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ArrowUpRight,
  Briefcase,
  ChevronRight,
  Compass,
  Home,
  LayoutGrid,
  Mail,
  Search,
} from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Container } from "@/components/layout/Container";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { cn } from "@/lib/utils/cn";

export function Header() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    {
      label: t.nav.home,
      href: "/",
      icon: Home,
      desc:
        lang === "id"
          ? "Ringkasan studio & unggulan"
          : "Studio overview & featured work",
    },
    {
      label: t.nav.applications,
      href: "/applications",
      icon: LayoutGrid,
      desc:
        lang === "id"
          ? "Katalog aplikasi & unduhan APK"
          : "App catalog & APK downloads",
    },
    {
      label: t.nav.ventures,
      href: "/ventures",
      icon: Briefcase,
      desc:
        lang === "id"
          ? "NEX Media Indonesia & sistem bisnis"
          : "NEX Media Indonesia & custom systems",
    },
    {
      label: t.nav.about,
      href: "/about",
      icon: Compass,
      desc:
        lang === "id"
          ? "Profil, visi & filosofi studio"
          : "Profile, vision & studio philosophy",
    },
    {
      label: t.nav.contact,
      href: "/contact",
      icon: Mail,
      desc:
        lang === "id"
          ? "Diskusi ide & kolaborasi"
          : "Project inquiries & collaboration",
    },
  ] as const;

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  useEffect(() => {
    if (!menuOpen) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <>
      <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#080808]">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-[20px] focus:top-[14px] focus:z-50 focus:rounded-full focus:bg-accent focus:px-[16px] focus:py-[8px] focus:font-sans focus:text-[13px] focus:font-medium focus:text-white"
      >
        {t.nav.skip}
      </a>

      <Container className="flex h-[68px] items-center justify-between lg:h-[76px]">
        <Link
          href="/"
          aria-label="IDEP Studio Home"
          className="inline-flex items-center rounded-sm focus-visible:outline focus-visible:outline-2 focus-visible:outline-accent"
        >
          <BrandLogo variant="wordmark" priority />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-[24px] md:flex lg:gap-[32px]">
          <nav
            aria-label="Primary Navigation"
            className="flex items-center gap-[26px] lg:gap-[32px]"
          >
            {navItems.map((item) => {
              const active = isActive(item.href);
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? "page" : undefined}
                  className={cn(
                    "relative inline-flex h-[44px] items-center font-sans text-[14px] transition-colors duration-200",
                    active
                      ? "font-medium text-text-primary"
                      : "font-normal text-text-secondary hover:text-text-primary"
                  )}
                >
                  <span>{item.label}</span>
                  {active && (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-[6px] left-0 right-0 h-[2px] rounded-full bg-accent"
                    />
                  )}
                </Link>
              );
            })}
          </nav>

          <span aria-hidden="true" className="h-[16px] w-[1px] bg-white/[0.1]" />

          {/* Language Switcher (ID / EN) */}
          <div
            role="group"
            aria-label="Language"
            className="inline-flex items-center rounded-full border border-white/[0.1] bg-[#101116] p-[3px]"
          >
            <button
              type="button"
              onClick={() => setLang("id")}
              aria-pressed={lang === "id"}
              className={cn(
                "rounded-full px-[10px] py-[4px] font-mono text-[11px] font-medium transition-colors",
                lang === "id"
                  ? "bg-[#4263EB] text-white"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={cn(
                "rounded-full px-[10px] py-[4px] font-mono text-[11px] font-medium transition-colors",
                lang === "en"
                  ? "bg-[#4263EB] text-white"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              EN
            </button>
          </div>

          <Link
            href="/applications#search"
            aria-label={t.nav.searchAria}
            className="inline-flex h-[40px] w-[40px] items-center justify-center rounded-full text-text-secondary transition-colors duration-200 hover:bg-white/[0.06] hover:text-text-primary"
          >
            <Search className="h-[17px] w-[17px]" aria-hidden="true" />
          </Link>
        </div>

        {/* Mobile Actions */}
        <div className="flex items-center gap-[8px] md:hidden">
          <div
            role="group"
            aria-label="Language"
            className="inline-flex h-[36px] items-center rounded-full border border-white/[0.09] bg-[#111217] p-[3px]"
          >
            <button
              type="button"
              onClick={() => setLang("id")}
              aria-pressed={lang === "id"}
              className={cn(
                "h-[28px] min-w-[32px] rounded-full px-[9px] font-sans text-[11px] font-semibold tracking-[0.02em] transition-colors",
                lang === "id"
                  ? "bg-[#4263EB] text-white"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={cn(
                "h-[28px] min-w-[32px] rounded-full px-[9px] font-sans text-[11px] font-semibold tracking-[0.02em] transition-colors",
                lang === "en"
                  ? "bg-[#4263EB] text-white"
                  : "text-text-secondary hover:text-text-primary"
              )}
            >
              EN
            </button>
          </div>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className={cn(
              "relative inline-flex h-[36px] items-center gap-[8px] rounded-full border px-[13px] font-sans text-[12.5px] font-medium transition-all duration-200 after:absolute after:-inset-y-[4px] after:inset-x-0",
              menuOpen
                ? "border-[#4263EB]/55 bg-[#4263EB]/15 text-white"
                : "border-white/[0.1] bg-[#111217] text-text-primary hover:border-white/[0.2] hover:bg-[#171921]"
            )}
          >
            <span
              aria-hidden="true"
              className="relative flex h-[14px] w-[15px] items-center justify-center"
            >
              <span
                className={cn(
                  "absolute h-[1.5px] w-[15px] rounded-full bg-current transition-transform duration-200 ease-out",
                  menuOpen ? "translate-y-0 rotate-45" : "-translate-y-[3.25px]"
                )}
              />
              <span
                className={cn(
                  "absolute h-[1.5px] rounded-full bg-current transition-all duration-200 ease-out",
                  menuOpen
                    ? "w-[15px] translate-x-0 translate-y-0 -rotate-45"
                    : "w-[10px] translate-x-[2.5px] translate-y-[3.25px]"
                )}
              />
            </span>
            <span>
              {menuOpen ? (lang === "id" ? "Tutup" : "Close") : "Menu"}
            </span>
          </button>
        </div>
      </Container>
      </header>

      {/* Mobile Navigation Popover anchored below burger button */}
      {menuOpen && (
        <>
          <div
            aria-hidden="true"
            onClick={() => setMenuOpen(false)}
            className="fixed inset-0 top-[68px] z-40 bg-black/45 backdrop-blur-[2px] md:hidden"
          />
          <div
            id="mobile-navigation"
            role="dialog"
            aria-modal="true"
            aria-label="Mobile Navigation"
            className="animate-menu-pop fixed right-[16px] top-[76px] z-50 w-[min(320px,calc(100vw-32px))] origin-top-right rounded-[20px] border border-white/[0.1] bg-[#101116] p-[8px] shadow-[0_24px_64px_-12px_rgba(0,0,0,0.9)] md:hidden"
          >
            <Link
              href="/applications#search"
              onClick={() => setMenuOpen(false)}
              className="mb-[6px] flex h-[40px] items-center justify-between rounded-[13px] border border-white/[0.07] bg-[#161820] px-[12px] font-sans text-[13px] text-text-secondary transition-colors hover:border-white/[0.14] hover:text-text-primary"
            >
              <span className="flex items-center gap-[8px]">
                <Search className="h-[14px] w-[14px] text-text-muted" aria-hidden="true" />
                <span>
                  {lang === "id" ? "Cari aplikasi..." : "Search applications..."}
                </span>
              </span>
              <span className="rounded-[6px] bg-white/[0.05] px-[6px] py-[2px] font-sans text-[10px] font-medium text-text-muted">
                {lang === "id" ? "Katalog" : "Catalog"}
              </span>
            </Link>

            <nav
              aria-label="Mobile Primary Navigation"
              className="flex flex-col gap-[3px]"
            >
              {navItems.map((item) => {
                const active = isActive(item.href);
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "group flex min-h-[54px] items-center justify-between gap-[12px] rounded-[13px] px-[10px] py-[8px] transition-colors duration-150",
                      active
                        ? "bg-[#4263EB]/12 text-text-primary"
                        : "text-text-primary hover:bg-white/[0.04]"
                    )}
                  >
                    <span
                      className={cn(
                        "flex h-[36px] w-[36px] shrink-0 items-center justify-center rounded-[10px] border transition-colors",
                        active
                          ? "border-[#4263EB]/40 bg-[#4263EB] text-white"
                          : "border-white/[0.06] bg-[#161820] text-text-secondary group-hover:border-white/[0.12] group-hover:text-text-primary"
                      )}
                    >
                      <Icon className="h-[16px] w-[16px]" aria-hidden="true" />
                    </span>
                    <span className="flex min-w-0 flex-1 flex-col">
                      <span className="font-sans text-[14px] font-semibold leading-[1.25] tracking-[-0.01em] text-text-primary">
                        {item.label}
                      </span>
                      <span className="truncate font-sans text-[11.5px] leading-[1.35] text-text-muted">
                        {item.desc}
                      </span>
                    </span>
                    <span className="flex shrink-0 items-center gap-[6px]">
                      {active && (
                        <span
                          aria-hidden="true"
                          className="h-[6px] w-[6px] rounded-full bg-[#4263EB]"
                        />
                      )}
                      <ChevronRight
                        aria-hidden="true"
                        className={cn(
                          "h-[15px] w-[15px] transition-transform duration-150 group-hover:translate-x-[2px]",
                          active
                            ? "text-[#6C84FF]"
                            : "text-text-muted/70 group-hover:text-text-secondary"
                        )}
                      />
                    </span>
                  </Link>
                );
              })}
            </nav>

            <div className="mt-[6px] border-t border-white/[0.06] pt-[8px]">
              <Link
                href="/applications"
                onClick={() => setMenuOpen(false)}
                className="btn-pill-primary flex h-[40px] items-center justify-center gap-[6px] rounded-[12px] font-sans text-[13px] font-semibold text-white transition-colors"
              >
                <span>{t.hero.ctaPrimary}</span>
                <ArrowUpRight className="h-[14px] w-[14px]" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </>
      )}
    </>
  );
}
