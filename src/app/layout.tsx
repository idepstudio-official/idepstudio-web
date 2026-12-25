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
    default: "IDEP Studio | Aplikasi Android, Timestamp GPS & Software Kustom",
    template: "%s | IDEP Studio",
  },
  description:
    "IDEP Studio oleh Indra Dwiky Ekamay Putra. Studio digital independen pengembang ZioCamStamp (aplikasi kamera lokasi GPS & timestamp), sistem bisnis POS & payroll, serta layanan pembuatan aplikasi.",
  keywords: [
    "IDEP Studio",
    "Indra Dwiky Ekamay Putra",
    "Indra Dwiky",
    "ZioCamStamp",
    "aplikasi kamera lokasi",
    "aplikasi kamera timestamp GPS",
    "aplikasi foto timestamp lokasi",
    "aplikasi android kustom",
    "jasa pembuatan aplikasi dan software",
    "NEX MEDIA INDONESIA",
  ],
  authors: [{ name: "Indra Dwiky Ekamay Putra", url: `${siteUrl}/about` }],
  creator: "Indra Dwiky Ekamay Putra",
  publisher: "IDEP Studio",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  openGraph: {
    title: "IDEP Studio | Aplikasi Android, Kamera Timestamp GPS & Software Bisnis",
    description:
      "Studio digital independen oleh Indra Dwiky Ekamay Putra. Unduh aplikasi resmi IDEP Studio seperti ZioCamStamp serta konsultasi pembuatan aplikasi & sistem perusahaan.",
    url: "/",
    siteName: "IDEP Studio",
    images: [
      {
        url: "/brand/og-image.webp",
        width: 1200,
        height: 630,
        alt: "IDEP Studio - Building useful things for the digital world",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "IDEP Studio | Aplikasi Android & Software Bisnis",
    description:
      "Studio digital independen oleh Indra Dwiky Ekamay Putra. Pengembang ZioCamStamp dan sistem operasional bisnis.",
    images: ["/brand/og-image.webp"],
  },
};

const STRUCTURED_DATA = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "WebSite",
      "@id": `${siteUrl}/#website`,
      url: siteUrl,
      name: "IDEP Studio",
      inLanguage: ["id-ID", "en-US"],
    },
    {
      "@type": "Organization",
      "@id": `${siteUrl}/#organization`,
      name: "IDEP Studio",
      url: siteUrl,
      logo: `${siteUrl}/brand/idep-monogram.png`,
      email: "digital.idepstudio@gmail.com",
      founder: { "@id": `${siteUrl}/#person` },
    },
    {
      "@type": "Person",
      "@id": `${siteUrl}/#person`,
      name: "Indra Dwiky Ekamay Putra",
      alternateName: ["Indra Dwiky", "Indra"],
      jobTitle: "Founder & Software Builder",
      image: `${siteUrl}/images/studio/founder-indra.webp`,
      url: `${siteUrl}/about`,
      worksFor: [
        { "@id": `${siteUrl}/#organization` },
        {
          "@type": "Organization",
          name: "NEX MEDIA INDONESIA",
          url: "https://nexmediaindonesia.web.app/",
        },
      ],
      sameAs: ["https://nexmediaindonesia.web.app/", `${siteUrl}/about`, `${siteUrl}/ventures`],
    },
  ],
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
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(STRUCTURED_DATA) }}
        />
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
