"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, Search, X } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Container } from "@/components/layout/Container";
import { useLanguage } from "@/components/i18n/LanguageProvider";
import { cn } from "@/lib/utils/cn";

export function Header() {
  const pathname = usePathname();
  const { lang, setLang, t } = useLanguage();
  const [menuOpen, setMenuOpen] = useState(false);

  const navItems = [
    { label: t.nav.home, href: "/" },
    { label: t.nav.applications, href: "/applications" },
    { label: t.nav.about, href: "/about" },
    { label: t.nav.contact, href: "/contact" },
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
    <header className="sticky top-0 z-50 border-b border-white/[0.08] bg-[#080808]/95 backdrop-blur-sm">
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
            className="inline-flex items-center rounded-full border border-white/[0.1] bg-[#101116] p-[2px]"
          >
            <button
              type="button"
              onClick={() => setLang("id")}
              aria-pressed={lang === "id"}
              className={cn(
                "rounded-full px-[8px] py-[4px] font-mono text-[10px] font-medium transition-colors",
                lang === "id" ? "bg-[#4263EB] text-white" : "text-text-secondary"
              )}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLang("en")}
              aria-pressed={lang === "en"}
              className={cn(
                "rounded-full px-[8px] py-[4px] font-mono text-[10px] font-medium transition-colors",
                lang === "en" ? "bg-[#4263EB] text-white" : "text-text-secondary"
              )}
            >
              EN
            </button>
          </div>

          <Link
            href="/applications#search"
            aria-label={t.nav.searchAria}
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-full text-text-secondary transition-colors duration-200 hover:bg-white/[0.06] hover:text-text-primary"
          >
            <Search className="h-[18px] w-[18px]" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-expanded={menuOpen}
            aria-controls="mobile-navigation"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            className="inline-flex h-[44px] w-[44px] items-center justify-center rounded-xl border border-white/[0.08] bg-bg-surface text-text-primary transition-colors duration-200 hover:border-white/20"
          >
            {menuOpen ? (
              <X className="h-[18px] w-[18px]" aria-hidden="true" />
            ) : (
              <Menu className="h-[18px] w-[18px]" aria-hidden="true" />
            )}
          </button>
        </div>
      </Container>

      {/* Mobile Navigation Drawer */}
      {menuOpen && (
        <div
          id="mobile-navigation"
          role="dialog"
          aria-modal="true"
          aria-label="Mobile Navigation"
          className="fixed inset-x-0 top-[69px] bottom-0 z-40 flex flex-col justify-between border-t border-white/[0.08] bg-[#080808] md:hidden"
        >
          <Container className="flex flex-1 flex-col justify-between py-[28px]">
            <nav aria-label="Mobile Primary Navigation" className="flex flex-col gap-[8px]">
              {navItems.map((item) => {
                const active = isActive(item.href);
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setMenuOpen(false)}
                    className={cn(
                      "flex min-h-[56px] items-center justify-between rounded-xl border px-[18px] py-[14px] transition-colors duration-200",
                      active
                        ? "border-[#4263EB]/45 bg-[#4263EB]/10 text-text-primary"
                        : "border-white/[0.06] bg-bg-secondary/60 text-text-primary"
                    )}
                  >
                    <span className="font-display text-[20px] font-semibold tracking-[-0.02em]">
                      {item.label}
                    </span>
                    <span className="type-technical text-text-muted">→</span>
                  </Link>
                );
              })}
            </nav>

            <div className="border-t border-white/[0.08] pt-[20px]">
              <p className="type-technical text-text-muted">
                IDEP STUDIO — INDEPENDENT DIGITAL STUDIO
              </p>
              <p className="mt-[6px] type-caption text-text-secondary">
                {t.nav.tagline}
              </p>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
