import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import ScrollProgress from "@/components/layout/ScrollProgress";
import CustomCursor from "@/components/layout/CustomCursor";
import PageTransition from "@/components/layout/PageTransition";
import { profile } from "@/lib/data";
import { siteUrl } from "@/lib/site";

const metaDescription = `Portofolio resmi ${profile.name} (${profile.digitalName}), mahasiswa Sistem Informasi yang tertarik pada pengembangan aplikasi web, mobile, dan teknologi digital.`;
const metaTitle = `${profile.name} | ${profile.digitalName} — Portofolio`;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  "@id": `${siteUrl}/#person`,
  name: profile.name,
  alternateName: profile.digitalName,
  url: siteUrl,
  jobTitle: profile.title,
  description: metaDescription,
  sameAs: [profile.github],
};

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: metaTitle,
    template: `%s | ${profile.digitalName}`,
  },
  description: metaDescription,
  alternates: {
    canonical: "/",
  },
  keywords: [
    "Davin Yoga Ardiyansyah",
    "DapinKecapManis",
    "Information Systems Student",
    "UINSA Surabaya",
    "Web Developer",
    "Mobile Developer",
    "Flutter Developer",
    "Portfolio",
  ],
  authors: [{ name: profile.name, url: siteUrl }],
  creator: profile.name,
  openGraph: {
    type: "website",
    locale: "id_ID",
    url: siteUrl,
    title: metaTitle,
    description: metaDescription,
    siteName: profile.digitalName,
    images: [
      {
        url: "/images/og-image.svg",
        width: 1200,
        height: 630,
        alt: `${profile.name} — ${profile.digitalName}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: metaTitle,
    description: metaDescription,
    images: ["/images/og-image.svg"],
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      {
        url: "/favicon.ico",
        sizes: "16x16 32x32 48x48",
        type: "image/x-icon",
      },
      {
        url: "/favicon-48x48.png",
        sizes: "48x48",
        type: "image/png",
      },
      { url: "/favicon.svg", type: "image/svg+xml" },
    ],
    apple: [
      {
        url: "/apple-touch-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  },
};

export const viewport: Viewport = {
  themeColor: "#050816",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        {/* eslint-disable-next-line @next/next/no-page-custom-font */}
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="font-sans antialiased selection:bg-primary/70">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:rounded-lg focus:bg-primary focus:px-4 focus:py-2 focus:text-white"
        >
          Skip to main content
        </a>
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10 bg-grid-pattern bg-grid opacity-30"
        />
        <div
          aria-hidden
          className="pointer-events-none fixed inset-0 -z-10 bg-radial-glow"
        />
        <CustomCursor />
        <ScrollProgress />
        <Navbar />
        <PageTransition>
          <main id="main-content">{children}</main>
        </PageTransition>
        <Footer />
      </body>
    </html>
  );
}
