import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import { HomeView } from "@/components/views/HomeView";
import { getHreflangAlternates } from "@/i18n";

const TITLE = "Conversor de Áudio Grátis e Vídeo para MP3 – BrowserConvert";
const DESCRIPTION = "Converta MP3, WAV, M4A e FLAC ou extraia o áudio de vídeos MP4 e MOV grátis no navegador. Sem upload de arquivos, sem cadastro e sem limite diário.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: `${siteConfig.url}/pt`,
    languages: getHreflangAlternates(""),
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: `${siteConfig.url}/pt`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function PortugueseHomePage() {
  return <HomeView locale="pt" />;
}
