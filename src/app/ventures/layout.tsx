import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Rekam Jejak & Bisnis | NEX MEDIA INDONESIA & Sistem Perusahaan",
  description:
    "Rekam jejak Indra Dwiky Ekamay Putra: Founder NEX MEDIA INDONESIA (Jakarta), pengalaman Business Development & Lead Content Monitoring (Nonolive, FuyaLive, MamoLive), serta pembangunan aplikasi POS stok gudang Welindo Sukses Bersama dan sistem Payroll & Absensi.",
  keywords: [
    "NEX MEDIA INDONESIA",
    "Indra Dwiky Ekamay Putra",
    "Indra Dwiky",
    "aplikasi POS dan stok gudang",
    "sistem payroll absensi perusahaan",
    "jasa pembuatan software bisnis",
  ],
  alternates: { canonical: "/ventures" },
  openGraph: {
    title: "Rekam Jejak & Bisnis | Indra Dwiky Ekamay Putra",
    description:
      "NEX MEDIA INDONESIA, pengalaman platform live streaming, serta sistem POS, stok gudang, dan HR payroll.",
    url: "/ventures",
  },
};

export default function VenturesLayout({ children }: { children: ReactNode }) {
  return children;
}
