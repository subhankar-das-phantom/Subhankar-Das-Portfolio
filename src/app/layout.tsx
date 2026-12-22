import type { Metadata, Viewport } from "next";
import {
  Big_Shoulders,
  Cormorant_Garamond,
  IBM_Plex_Mono,
  Manrope,
} from "next/font/google";
import "./globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { MainOffset } from "@/components/layout/MainOffset";
import { RouteScrollReset } from "@/components/layout/RouteScrollReset";
import { HeroThemeProvider } from "@/lib/hero-theme";
import { HeroIntroOverlay } from "@/components/hero/HeroIntroOverlay";
import { defaultMetadata, generatePersonJsonLd, generateWebSiteJsonLd } from "@/lib/metadata";

const manropeSans = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
});

const cormorantSerif = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  style: ["normal", "italic"],
});

const ibmPlexMono = IBM_Plex_Mono({
  variable: "--font-ibm-plex-mono",
  subsets: ["latin"],
  weight: ["400", "500"],
});

const bigShouldersDisplay = Big_Shoulders({
  variable: "--font-big-shoulders",
  subsets: ["latin"],
  adjustFontFallback: false,
  fallback: ["Impact", "Arial Narrow", "sans-serif"],
});

export const metadata: Metadata = defaultMetadata;

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: "#080c0a",
  colorScheme: "dark",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const personJsonLd = generatePersonJsonLd();
  const websiteJsonLd = generateWebSiteJsonLd();

  return (
    <html
      lang="en"
      data-hero="loki"
      suppressHydrationWarning
      className={`${manropeSans.variable} ${cormorantSerif.variable} ${ibmPlexMono.variable} ${bigShouldersDisplay.variable} dark`}
    >
      <head>
        <script
          dangerouslySetInnerHTML={{
            __html: `
              (function() {
                try {
                  var hero = localStorage.getItem('hero-theme');
                  if (hero !== 'loki' && hero !== 'wolverine' && hero !== 'hulk') {
                    hero = 'loki';
                  }
                  document.documentElement.dataset.hero = hero;
                  document.documentElement.classList.add('dark');
                  var p = window.location.pathname;
                  var h = window.location.hash;
                  var isHome = p === '/' || p === '';
                  var hasSectionHash = Boolean(h && h !== '#' && h !== '#hero');
                  var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                  if (isHome && !hasSectionHash && !reduced) {
                    document.documentElement.dataset.introCurtain = 'true';
                  }
                } catch (e) {
                  document.documentElement.dataset.hero = 'loki';
                  document.documentElement.classList.add('dark');
                }
              })();
            `,
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
      </head>
      <body className="min-h-[100svh] flex flex-col bg-canvas text-ink font-sans antialiased selection:bg-brand-soft selection:text-brand">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 z-[80] px-4 py-2 bg-brand text-inverse-fg font-mono text-xs rounded-[4px]"
        >
          Skip to main content
        </a>
        <HeroThemeProvider>
          <RouteScrollReset />
          <HeroIntroOverlay />
          <Navbar />
          <MainOffset>{children}</MainOffset>
          <Footer />
        </HeroThemeProvider>
      </body>
    </html>
  );
}
