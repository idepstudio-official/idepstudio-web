import type { Metadata } from "next";
import type { ReactNode } from "react";

export const metadata: Metadata = {
  title: "Katalog Aplikasi Android Resmi | Kamera Timestamp GPS & Utilitas",
  description:
    "Jelajahi seluruh aplikasi Android resmi buatan IDEP Studio seperti ZioCamStamp (aplikasi kamera lokasi GPS, peta & timestamp manual), Nex Keyboard, dan Nextube.",
  keywords: [
    "aplikasi kamera lokasi",
    "aplikasi kamera timestamp",
    "aplikasi GPS kamera proyek",
    "ZioCamStamp",
    "aplikasi android IDEP Studio",
  ],
  alternates: { canonical: "/applications" },
  openGraph: {
    title: "Katalog Aplikasi Resmi | IDEP Studio",
    description:
      "Kumpulan aplikasi Android resmi dari IDEP Studio termasuk ZioCamStamp untuk kamera lokasi & timestamp.",
    url: "/applications",
  },
};

export default function ApplicationsLayout({ children }: { children: ReactNode }) {
  return children;
}
