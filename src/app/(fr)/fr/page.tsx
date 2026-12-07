import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import { HomeView } from "@/components/views/HomeView";
import { getHreflangAlternates } from "@/i18n";

const TITLE = "Convertisseur Audio Gratuit & Vidéo en MP3 – BrowserConvert";
const DESCRIPTION = "Convertissez MP3, WAV, M4A et FLAC ou extrayez l’audio de vidéos MP4 et MOV gratuitement dans votre navigateur. Sans envoi, sans compte, sans limite.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: `${siteConfig.url}/fr`,
    languages: getHreflangAlternates(""),
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteConfig.url}/fr`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function FrenchHomePage() {
  return <HomeView locale="fr" />;
}
