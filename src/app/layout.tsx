import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter, IBM_Plex_Mono } from "next/font/google";
import "./globals.css";
import { LanguageProvider } from "@/components/i18n/LanguageProvider";
import { PageViewTracker } from "@/components/analytics/PageViewTracker";
import { PageTransition } from "@/components/layout/PageTransition";
import { Header } from "@/components/navigation/Header";
import { Footer } from "@/components/footer/Footer";

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["500", "600", "700", "800"],
  variable: "--font-display",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const ibmPlexMono = IBM_Plex_Mono({
  weight: ["400", "500"],
  subsets: ["latin"],
  variable: "--font-ibm-plex-mono",
  display: "swap",
});

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://idepstudio.com";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "IDEP Studio — Independent Digital Studio",
    template: "%s — IDEP Studio",
  },
  description:
    "Studio digital independen oleh Indra Dwiky Ekamay Putra. Building useful things for the digital world.",
  openGraph: {
    title: "IDEP Studio — Independent Digital Studio",
    description:
      "Building useful things for the digital world. An independent digital studio by Indra Dwiky Ekamay Putra.",
    url: "/",
    siteName: "IDEP Studio",
    images: [
      {
        url: "/brand/og-image.webp",
        width: 1200,
        height: 630,
        alt: "IDEP Studio — Building useful things for the digital world",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IDEP Studio — Independent Digital Studio",
    description: "Building useful things for the digital world.",
    images: ["/brand/og-image.webp"],
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${plusJakartaSans.variable} ${inter.variable} ${ibmPlexMono.variable}`}
    >
      <body className="flex min-h-screen flex-col bg-bg-primary text-text-primary antialiased">
        <LanguageProvider>
          <PageViewTracker />
          <Header />
          <main id="main-content" className="flex-1 overflow-x-clip">
            <PageTransition>{children}</PageTransition>
          </main>
          <Footer />
        </LanguageProvider>
      </body>
    </html>
  );
}
