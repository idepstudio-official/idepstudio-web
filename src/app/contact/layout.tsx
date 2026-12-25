import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Kontak & Kerja Sama | Pembuatan Aplikasi, Kemitraan & Investor",
  description:
    "Hubungi Indra Dwiky Ekamay Putra dan IDEP Studio untuk pemesanan aplikasi atau software bisnis kustom, kerja sama media digital, maupun diskusi pendirian perusahaan bersama investor.",
  alternates: { canonical: "/contact" },
};

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
