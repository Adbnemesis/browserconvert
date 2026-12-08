import React from "react";
import { RelatedConversions } from "@/components/seo/RelatedConversions";
import type { Metadata } from "next";
import Link from "next/link";
import { Converter } from "@/components/converter/Converter";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { ComparisonTable } from "@/components/seo/ComparisonTable";
import { FileAudio, HelpCircle, CheckCircle2 } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "FLAC to MP3 Converter",
  description:
    "Convert FLAC to MP3 free in your browser. Turn lossless FLAC albums into 320 or 192 kbps MP3s for phones and car stereos. Files are never uploaded.",
  alternates: {
    canonical: `${siteConfig.url}/flac-to-mp3`,
    languages: getHreflangAlternates("/flac-to-mp3"),
  },
  openGraph: {
    title: "FLAC to MP3 Converter",
    description: "Turn lossless FLAC albums into 320 kbps MP3 files, right in your browser.",
    url: `${siteConfig.url}/flac-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "FLAC to MP3 Converter",
    description: "Turn lossless FLAC albums into 320 kbps MP3 files. Files stay on your device.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function FlacToMp3Page() {
  const faqs = [
    {
      q: "Why convert FLAC to MP3?",
      a: "FLAC is lossless, but the files are large (often 20 to 40 MB per song), and some car stereos, older phones and Apple's Music app don't support it. A 320 kbps MP3 is roughly 60 to 70% smaller and still sounds very good; a 192 kbps MP3 saves even more space.",
    },
    {
      q: "What bitrate should I choose for FLAC to MP3?",
      a: "Since FLAC is a clean, lossless source, it's worth using 256 or 320 kbps if storage allows. Note that the converter defaults to 192 kbps, so change it in Advanced Settings. 192 kbps is still a sensible choice if you want smaller files.",
    },
    {
      q: "Will batch converting a whole album work?",
      a: "Yes. Select or drag all the FLAC tracks into BrowserConvert at once. They are converted one at a time to keep memory use under control, and when they're done you can save them all as a single ZIP file.",
    },
  ];

  const comparisonRows = [
    {
      feature: "Compression Standard",
      sourceValue: "Lossless (FLAC)",
      targetValue: "Lossy (MP3)",
    },
    {
      feature: "Typical Bitrate",
      sourceValue: "About 700–1,100 kbps for CD-quality audio",
      targetValue: "320 kbps or 192 kbps (constant)",
    },
    {
      feature: "Average Album Size",
      sourceValue: "Roughly 250 MB – 400 MB (CD quality)",
      targetValue: "About 70 MB – 120 MB at 192–320 kbps",
    },
    {
      feature: "Apple Ecosystem Support",
      sourceValue: "Can't be imported into the Apple Music app",
      targetValue: "Supported on iPhone, Mac, Apple Watch and CarPlay",
    },
    {
      feature: "Sound Quality",
      sourceValue: "Identical to the source it was made from",
      targetValue: "Lossy, but hard to tell apart on everyday gear at 320 kbps",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        title="FLAC to MP3 Converter - Lossless FLAC to 320kbps MP3"
        description="Convert FLAC to MP3 for free. Files are processed in your browser and never uploaded."
        url="/flac-to-mp3"
        breadcrumbs={[{ label: "FLAC to MP3", href: "/flac-to-mp3" }]}
        faqs={faqs}
        howTo={{
          name: "How to Convert FLAC to 320kbps MP3",
          description: "Convert FLAC albums into 320kbps MP3 in three steps.",
          steps: [
            {
              name: "Add FLAC Tracks",
              text: "Select or drag your FLAC songs, or a whole album, into the converter.",
            },
            {
              name: "Set Bitrate to 320 kbps",
              text: "MP3 is already selected. Open Advanced Settings and change the bitrate from 192 to 320 kbps.",
            },
            {
              name: "Convert & Download ZIP",
              text: "Click Convert. When all tracks are done, click Save all as ZIP to download the album.",
            },
          ],
        }}
      />

      <Breadcrumbs items={[{ label: "FLAC to MP3", href: "/flac-to-mp3" }]} />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-purple-50 px-3 py-1 text-xs font-semibold text-purple-700 border border-purple-200 mb-3">
          <FileAudio className="h-3.5 w-3.5" />
          <span>Lossless to MP3</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Convert FLAC to MP3 Online Free
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          Convert lossless FLAC files to MP3 at up to 320 kbps, so your music collection fits on and plays
          on iPhones, Android phones and car stereos.
        </p>
      </div>

      <DirectAnswer
        question="What's the best way to convert FLAC to MP3 and keep good quality?"
        answer="Convert to 320 kbps MP3 with the LAME encoder, which BrowserConvert uses. MP3 is lossy, so the result isn't identical to the FLAC, but at 320 kbps most people can't hear a difference on ordinary headphones or in the car. Files end up roughly 60 to 70% smaller and play on iPhone, Android and car stereos. Everything is processed in your browser."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="mp3"
          acceptTypes="audio/flac,.flac"
          dropzoneHeadline="Drop your FLAC audio files here to convert to MP3"
          dropzoneSubheadline="MP3 at up to 320 kbps • Processed in your browser"
        />
      </div>

      <AdSlot position="headerBanner" />

      {/* Comparison Table */}
      <ComparisonTable
        sourceName="FLAC (Lossless)"
        targetName="MP3 (320 kbps)"
        rows={comparisonRows}
        caption="Lossless FLAC vs. 320 kbps MP3"
      />

      {/* Guide */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
          FLAC vs MP3: quality vs. portability
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          FLAC (Free Lossless Audio Codec) is a popular archiving format because it shrinks audio the way a ZIP file
          does, without throwing any of it away. Even so, a large FLAC library can take up dozens of gigabytes on a
          phone. Converting to MP3 gives you much smaller files that play on almost any player, old or new.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="rounded-lg bg-slate-50 p-4 border border-slate-200">
            <h3 className="text-xs font-bold text-slate-900">Smaller files</h3>
            <p className="mt-1 text-[11px] text-slate-500">
              A 30 MB FLAC song becomes roughly a 10 MB MP3 at 320 kbps.
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4 border border-slate-200">
            <h3 className="text-xs font-bold text-slate-900">Works with Apple Music</h3>
            <p className="mt-1 text-[11px] text-slate-500">
              The Music app on Mac and iPhone imports and syncs MP3 without any third-party player.
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4 border border-slate-200">
            <h3 className="text-xs font-bold text-slate-900">LAME encoder</h3>
            <p className="mt-1 text-[11px] text-slate-500">
              MP3s are made with LAME, the widely used open-source MP3 encoder.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2 text-xs">
          <Link href="/wav-to-mp3" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            WAV to MP3 Converter
          </Link>
          <Link href="/audio-compressor" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            Audio Compressor
          </Link>
          <Link href="/format-guide" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            Audio Format Guide
          </Link>
        </div>
      </section>

      <RelatedConversions from="flac" to="mp3" currentSlug="flac-to-mp3" />

      {/* FAQs */}
      <section className="space-y-4 max-w-4xl mx-auto">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 text-center mb-6">
          Frequently Asked Questions About FLAC to MP3
        </h2>
        {faqs.map((faq) => (
          <div key={faq.q} className="rounded-xl border border-slate-200 bg-white p-5 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 flex items-start gap-2.5">
              <HelpCircle className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" />
              <span>{faq.q}</span>
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed pl-6.5">
              {faq.a}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
