import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Indra Dwiky Ekamay Putra | Founder IDEP Studio & NEX MEDIA INDONESIA",
  description:
    "Profil Indra Dwiky Ekamay Putra (Indra Dwiky), Founder IDEP Studio dan NEX MEDIA INDONESIA di Jakarta. Pengembang aplikasi Android, sistem bisnis POS & payroll, serta mitra kerja sama venture baru.",
  keywords: [
    "Indra Dwiky Ekamay Putra",
    "Indra Dwiky",
    "Indra IDEP Studio",
    "Founder IDEP Studio",
    "Founder NEX MEDIA INDONESIA",
  ],
  alternates: { canonical: "/about" },
  openGraph: {
    title: "Indra Dwiky Ekamay Putra | Founder IDEP Studio",
    description:
      "Profil Indra Dwiky Ekamay Putra, pengembang aplikasi Android dan sistem digitalisasi perusahaan di Indonesia.",
    url: "/about",
    images: [{ url: "/images/studio/founder-indra.webp", alt: "Indra Dwiky Ekamay Putra" }],
  },
};

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}
