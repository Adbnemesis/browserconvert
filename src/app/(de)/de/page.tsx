import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import { HomeView } from "@/components/views/HomeView";
import { getHreflangAlternates } from "@/i18n";

const TITLE = "Kostenloser Audio-Konverter & Video in MP3 – BrowserConvert";
const DESCRIPTION = "MP3, WAV, M4A und FLAC umwandeln oder Ton aus MP4- und MOV-Videos extrahieren – kostenlos im Browser. Kein Upload, keine Anmeldung, kein Tageslimit.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: `${siteConfig.url}/de`,
    languages: getHreflangAlternates(""),
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteConfig.url}/de`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "de_DE",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function GermanHomePage() {
  return <HomeView locale="de" />;
}
