import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import { HomeView } from "@/components/views/HomeView";
import { getHreflangAlternates } from "@/i18n";

const TITLE = "Convertitore Audio Gratis & Video in MP3 – BrowserConvert";
const DESCRIPTION = "Converti MP3, WAV, M4A e FLAC o estrai l’audio da video MP4 e MOV gratis nel browser. Nessun caricamento, nessuna registrazione, nessun limite giornaliero.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: `${siteConfig.url}/it`,
    languages: getHreflangAlternates(""),
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteConfig.url}/it`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "it_IT",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function ItalianHomePage() {
  return <HomeView locale="it" />;
}
