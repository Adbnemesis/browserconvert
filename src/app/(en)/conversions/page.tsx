import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { siteConfig } from "@/lib/config/site";
import { ALL_CONVERSIONS, groupConversions, type ConversionLink } from "@/lib/seo/conversions";
import { CONTENT_LAST_UPDATED_ISO } from "@/lib/seo/freshness";

const TITLE = "All Audio & Video to Audio Conversions";
const DESCRIPTION =
  "Every free BrowserConvert converter in one place: video to MP3, WAV, FLAC, M4A, OGG, OPUS and more. Each conversion runs in your browser with no upload.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}/conversions` },
  openGraph: {
    title: `${TITLE} | ${siteConfig.name}`,
    description: DESCRIPTION,
    url: `${siteConfig.url}/conversions`,
    images: [`${siteConfig.url}/og-image.png`],
  },
};

const GROUP_META: { key: keyof ReturnType<typeof groupConversions>; title: string; blurb: string }[] = [
  { key: "video", title: "Video to audio", blurb: "Extract the soundtrack from MP4, MOV, MKV, WEBM, AVI and other video files." },
  { key: "toMp3", title: "Audio to MP3", blurb: "Make any audio file play on every phone, car stereo and app." },
  { key: "lossless", title: "To WAV, FLAC & lossless", blurb: "Decode to uncompressed or lossless audio for editing, DAWs and archiving." },
  { key: "other", title: "Other audio conversions", blurb: "M4A, AAC, OGG and OPUS outputs for Apple devices, games and the web." },
];

function LinkGrid({ items }: { items: ConversionLink[] }) {
  return (
    <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
      {items.map((c) => (
        <li key={c.slug}>
          <Link
            href={`/${c.slug}`}
            className="block rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121216] px-3 py-2.5 text-sm font-medium text-slate-800 dark:text-zinc-200 hover:border-brand-400 hover:text-brand-600 transition-colors"
          >
            {c.label} <span className="sr-only">converter</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}

export default function ConversionsHubPage() {
  const groups = groupConversions();
  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SeoSchema
        pageType="website"
        title={TITLE}
        description={DESCRIPTION}
        url="/conversions"
        breadcrumbs={[{ label: "Conversions", href: "/conversions" }]}
        dateModified={CONTENT_LAST_UPDATED_ISO}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: TITLE,
            numberOfItems: ALL_CONVERSIONS.length,
            itemListElement: ALL_CONVERSIONS.map((c, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: `${c.label} converter`,
              url: `${siteConfig.url}/${c.slug}`,
            })),
          }),
        }}
      />
      <Breadcrumbs items={[{ label: "Conversions", href: "/conversions" }]} />
      <header className="max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          All audio conversions
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
          {ALL_CONVERSIONS.length} free converters, each preconfigured for one job. Every one runs FFmpeg inside your
          browser, so files up to 1 GB convert without uploading, signing up or hitting a daily limit. Not sure which
          format you need? Read the{" "}
          <Link href="/format-guide" className="text-brand-700 dark:text-brand-300 underline underline-offset-2">
            audio format guide
          </Link>
          .
        </p>
      </header>
      {GROUP_META.map((g) =>
        groups[g.key].length > 0 ? (
          <section key={g.key} className="space-y-3">
            <div>
              <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">{g.title}</h2>
              <p className="text-sm text-slate-500 dark:text-zinc-400">{g.blurb}</p>
            </div>
            <LinkGrid items={groups[g.key]} />
          </section>
        ) : null
      )}
      <section className="space-y-3">
        <h2 className="text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">Audio editing tools</h2>
        <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2 text-sm">
          {[
            ["/audio-converter", "Audio Converter (any format)"],
            ["/audio-cutter", "Audio Cutter / MP3 Cutter"],
            ["/audio-merger", "Audio Merger / Joiner"],
            ["/audio-compressor", "Audio Compressor"],
            ["/audio-bitrate-changer", "Bitrate Changer"],
            ["/audio-speed-changer", "Speed Changer"],
            ["/audio-volume-adjuster", "Volume Booster"],
          ].map(([href, label]) => (
            <li key={href}>
              <Link
                href={href}
                className="block rounded-lg border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121216] px-3 py-2.5 font-medium text-slate-800 dark:text-zinc-200 hover:border-brand-400 hover:text-brand-600 transition-colors"
              >
                {label}
              </Link>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
