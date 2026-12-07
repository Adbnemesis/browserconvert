import React from "react";
import type { Metadata } from "next";
import { siteConfig } from "@/lib/config/site";
import { HomeView } from "@/components/views/HomeView";
import { getHreflangAlternates } from "@/i18n";

const TITLE = "Free Online Audio Converter & Video to MP3 – BrowserConvert";
const DESCRIPTION =
  "Convert MP3, WAV, M4A, FLAC and more, or extract audio from MP4, MOV and MKV video, free in your browser. Files never upload. No sign-up, no daily limits.";

export const metadata: Metadata = {
  title: { absolute: TITLE },
  description: DESCRIPTION,
  alternates: {
    canonical: siteConfig.url,
    languages: getHreflangAlternates(""),
  },
  openGraph: {
    title: TITLE,
    description: DESCRIPTION,
    url: siteConfig.url,
    images: [`${siteConfig.url}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: TITLE,
    description: DESCRIPTION,
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function HomePage() {
  return <HomeView locale="en" />;
}
