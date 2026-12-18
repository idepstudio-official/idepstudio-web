"use client";

import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { Container } from "@/components/layout/Container";
import { useLanguage } from "@/components/i18n/LanguageProvider";

export function Footer() {
  const { t } = useLanguage();

  const footerLinks = [
    { label: t.footer.privacy, href: "/privacy-policy" },
    { label: t.footer.terms, href: "/terms-of-service" },
    { label: t.footer.contact, href: "/contact" },
  ] as const;

  return (
    <footer className="border-t border-white/[0.08] bg-[#080808]">
      <Container className="py-[28px] lg:py-[32px]">
        <div className="flex flex-col justify-between gap-[20px] md:flex-row md:items-center">
          <div className="flex flex-wrap items-center gap-x-[18px] gap-y-[8px]">
            <Link
              href="/"
              aria-label="IDEP Studio Home"
              className="inline-flex items-center rounded-sm"
            >
              <BrandLogo variant="wordmark" />
            </Link>
            <span
              aria-hidden="true"
              className="hidden h-[14px] w-[1px] bg-white/[0.12] sm:inline-block"
            />
            <p className="type-caption text-text-secondary">{t.footer.rights}</p>
          </div>

          <nav
            aria-label="Footer Navigation"
            className="flex flex-wrap items-center gap-x-[22px] gap-y-[6px]"
          >
            {footerLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="inline-flex min-h-[36px] items-center font-sans text-[13px] text-text-secondary transition-colors duration-200 hover:text-text-primary"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </Container>
    </footer>
  );
}
