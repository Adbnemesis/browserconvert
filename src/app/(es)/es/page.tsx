import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import { HomeView } from "@/components/views/HomeView";
import { getHreflangAlternates } from "@/i18n";

const TITLE = "Convertidor de Audio Gratis y Video a MP3 – BrowserConvert";
const DESCRIPTION = "Convierte MP3, WAV, M4A y FLAC o extrae el audio de videos MP4 y MOV gratis en tu navegador. Sin subir archivos, sin registro y sin límite diario.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: `${siteConfig.url}/es`,
    languages: getHreflangAlternates(""),
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteConfig.url}/es`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function SpanishHomePage() {
  return <HomeView locale="es" />;
}
