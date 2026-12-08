import React from "react";
import type { Metadata, Viewport } from "next";
import Script from "next/script";
import "@/app/globals.css";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { siteConfig } from "@/lib/config/site";
import { ThemeProvider } from "@/components/theme/ThemeProvider";
import { KofiOverlay } from "@/components/common/KofiOverlay";
import { Analytics } from "@vercel/analytics/react";
import { SpeedInsights } from "@vercel/speed-insights/next";
import { PageViewTracker } from "@/components/analytics/PageViewTracker";
import { Locale, LOCALE_CONFIG } from "@/i18n/locales";

const GA_ID = process.env.NEXT_PUBLIC_GA_ID || "G-18DJT0466W";

const OG_LOCALE: Record<Locale, string> = {
  en: "en_US",
  es: "es_ES",
  pt: "pt_BR",
  fr: "fr_FR",
  de: "de_DE",
  it: "it_IT",
};

const DEFAULT_TITLE: Record<Locale, string> = {
  en: "Free Online Audio Converter & Video to MP3 (No Upload)",
  es: "Convertidor de Audio Online Gratis y Video a MP3",
  pt: "Conversor de Áudio Online Grátis e Vídeo para MP3",
  fr: "Convertisseur Audio en Ligne Gratuit & Vidéo en MP3",
  de: "Kostenloser Online-Audiokonverter & Video in MP3",
  it: "Convertitore Audio Online Gratuito & Video in MP3",
};

export const rootViewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#09090b" },
    { media: "(prefers-color-scheme: light)", color: "#f8fafc" },
  ],
};

/**
 * Site-wide default metadata shared by every locale root layout.
 * Individual pages override title/description/alternates.
 */
export function buildRootMetadata(locale: Locale): Metadata {
  const defaultTitle = `${DEFAULT_TITLE[locale]} | ${siteConfig.name}`;
  return {
    metadataBase: new URL(siteConfig.url),
    title: {
      default: defaultTitle,
      template: `%s | ${siteConfig.name}`,
    },
    description: siteConfig.description,
    applicationName: siteConfig.name,
    authors: [{ name: siteConfig.author, url: `${siteConfig.url}/about` }],
    creator: siteConfig.name,
    publisher: siteConfig.name,
    category: "technology",
    formatDetection: { email: false, address: false, telephone: false },
    verification: {
      google: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION || "8x2qKCX9HMMdvlQNdgflAxc0HOAb30SdibktwPY55S0",
      ...(process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION
        ? { other: { "msvalidate.01": process.env.NEXT_PUBLIC_BING_SITE_VERIFICATION } }
        : {}),
    },
    icons: {
      icon: [
        { url: "/favicon.ico", sizes: "any" },
        { url: "/icon.svg", type: "image/svg+xml" },
        { url: "/icons/icon-48.png", sizes: "48x48", type: "image/png" },
        { url: "/icons/icon-96.png", sizes: "96x96", type: "image/png" },
        { url: "/icons/icon-192.png", sizes: "192x192", type: "image/png" },
        { url: "/icons/icon-512.png", sizes: "512x512", type: "image/png" },
      ],
      apple: [{ url: "/apple-touch-icon.png", sizes: "180x180", type: "image/png" }],
    },
    manifest: "/manifest.webmanifest",
    openGraph: {
      type: "website",
      locale: OG_LOCALE[locale],
      alternateLocale: Object.entries(OG_LOCALE)
        .filter(([l]) => l !== locale)
        .map(([, v]) => v),
      siteName: siteConfig.name,
      title: defaultTitle,
      description: siteConfig.description,
      images: [
        {
          url: `${siteConfig.url}/og-image.png`,
          width: 1200,
          height: 630,
          alt: `${siteConfig.name} – free private audio converter that runs in your browser`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: defaultTitle,
      description: siteConfig.description,
      images: [`${siteConfig.url}/og-image.png`],
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
  };
}

export function RootShell({ locale, children }: { locale: Locale; children: React.ReactNode }) {
  const htmlLang = LOCALE_CONFIG[locale]?.htmlLang ?? "en-US";
  return (
    <html lang={htmlLang} className="h-full scroll-smooth" suppressHydrationWarning>
      <head>
        <meta httpEquiv="content-language" content={htmlLang} />
        <script
          dangerouslySetInnerHTML={{
            __html: `
              try {
                var stored = localStorage.getItem('theme');
                if (stored === 'light') {
                  document.documentElement.classList.remove('dark');
                } else {
                  document.documentElement.classList.add('dark');
                }
                var accent = localStorage.getItem('accent') || 'aurora';
                document.documentElement.setAttribute('data-theme', accent);
                document.documentElement.setAttribute('data-accent', accent);
              } catch (e) {}
            `,
          }}
        />
        {GA_ID && (
          <>
            <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
            <Script id="google-analytics" strategy="afterInteractive">
              {`
                window.dataLayer = window.dataLayer || [];
                function gtag(){dataLayer.push(arguments);}
                gtag('js', new Date());
                gtag('config', '${GA_ID}', {
                  page_path: window.location.pathname,
                });
              `}
            </Script>
          </>
        )}
      </head>
      <body className="flex min-h-screen flex-col bg-slate-50 dark:bg-[#09090b] text-slate-900 dark:text-zinc-100 selection:bg-brand-500 selection:text-white antialiased transition-colors duration-150">
        <ThemeProvider>
          <Navbar />
          <main id="main-content" className="flex-1">
            {children}
          </main>
          <Footer />
          <KofiOverlay />
        </ThemeProvider>
        <Analytics />
        <SpeedInsights />
        <PageViewTracker />
      </body>
    </html>
  );
}
