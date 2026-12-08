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
  title: "M4A to MP3 Converter",
  description:
    "Convert M4A to MP3 free in your browser. Turn iPhone Voice Memos and iTunes M4A files into MP3s that play almost anywhere. Nothing is uploaded, no sign-up.",
  alternates: {
    canonical: `${siteConfig.url}/m4a-to-mp3`,
    languages: getHreflangAlternates("/m4a-to-mp3"),
  },
  openGraph: {
    title: "M4A to MP3 Converter",
    description: "Convert iPhone Voice Memos and iTunes M4A files to MP3, right in your browser.",
    url: `${siteConfig.url}/m4a-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "M4A to MP3 Converter",
    description: "Convert iPhone Voice Memos and iTunes M4A files to MP3. Files stay on your device.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function M4aToMp3Page() {
  const faqs = [
    {
      q: "Why won't my M4A file play on some devices?",
      a: "M4A is an MPEG-4 audio file, usually holding AAC (or sometimes Apple Lossless). Apple devices, current Windows versions and most Android phones play it, but many older car stereos, USB players, some editing tools and transcription services only accept MP3.",
    },
    {
      q: "Can I convert iPhone Voice Memos with BrowserConvert?",
      a: "Yes. Share or save the Voice Memo from your iPhone (via AirDrop, the Files app or a cloud drive) as an .m4a file, drop it into BrowserConvert and convert it to MP3. Short memos usually take a few seconds.",
    },
    {
      q: "Will converting M4A to MP3 degrade sound quality?",
      a: "Slightly. AAC and MP3 are both lossy, so converting from one to the other (transcoding) adds a small amount of extra loss. At 192 or 320 kbps most listeners won't notice it, but the MP3 won't sound better than the original. If your M4A is Apple Lossless, the result is simply a normal lossy MP3.",
    },
  ];

  const comparisonRows = [
    {
      feature: "Audio Stream Codec",
      sourceValue: "Usually AAC (sometimes Apple Lossless)",
      targetValue: "MP3",
    },
    {
      feature: "Native iOS / macOS Support",
      sourceValue: "Yes (default Voice Memos format)",
      targetValue: "Yes",
    },
    {
      feature: "Windows & Android Playback",
      sourceValue: "Supported on current versions; some older apps fail",
      targetValue: "Supported almost everywhere",
    },
    {
      feature: "Car Stereos & Hardware USBs",
      sourceValue: "Not supported by many older units",
      targetValue: "Supported by nearly every head unit",
    },
    {
      feature: "Recommended Transcode Bitrate",
      sourceValue: "Original (typically 128 kbps to 256 kbps)",
      targetValue: "192 kbps or 320 kbps to keep extra loss small",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        title="M4A to MP3 Converter - Apple Voice Memos to MP3"
        description="Convert Apple Voice Memos and M4A audio files to MP3 for free. Files are processed in your browser and never uploaded."
        url="/m4a-to-mp3"
        breadcrumbs={[{ label: "M4A to MP3", href: "/m4a-to-mp3" }]}
        faqs={faqs}
        howTo={{
          name: "How to Convert M4A Voice Memos to MP3",
          description: "Convert Apple Voice Memos and iTunes M4A tracks to MP3 in three steps.",
          steps: [
            {
              name: "Add M4A or Voice Memo",
              text: "Select or drag your .m4a recording into the converter box.",
            },
            {
              name: "Choose a bitrate",
              text: "MP3 is already selected. 192 kbps works well for both speech and music.",
            },
            {
              name: "Convert & Download",
              text: "Click Convert. The file is processed on your device, then you can download the MP3.",
            },
          ],
        }}
      />

      <Breadcrumbs items={[{ label: "M4A to MP3", href: "/m4a-to-mp3" }]} />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-blue-50 px-3 py-1 text-xs font-semibold text-blue-700 border border-blue-200 mb-3">
          <FileAudio className="h-3.5 w-3.5" />
          <span>Apple Audio to MP3</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Convert M4A to MP3 Online Free
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          Turn iPhone Voice Memos and DRM-free iTunes music from M4A into MP3.
          Nothing to install, and your files are processed in your browser.
        </p>
      </div>

      <DirectAnswer
        question="How do I convert an Apple iPhone Voice Memo (.m4a) to MP3?"
        answer="Save the recording from the Voice Memos app as an .m4a file and drop it into BrowserConvert. MP3 is preselected; choose 192 kbps or 320 kbps and click Convert. The AAC audio is converted to MP3 inside your browser, so your recordings are never sent to a server."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="mp3"
          acceptTypes="audio/mp4,audio/x-m4a,audio/m4a,.m4a"
          dropzoneHeadline="Drop your M4A audio files here to convert to MP3"
          dropzoneSubheadline="iPhone Voice Memos, iTunes M4A and AAC files • Processed in your browser"
        />
      </div>

      <AdSlot position="headerBanner" />

      {/* Comparison Table */}
      <ComparisonTable
        sourceName="M4A (Apple AAC Audio)"
        targetName="MP3 (Universal Audio)"
        rows={comparisonRows}
        caption="Apple M4A vs. MP3"
      />

      {/* Guide */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
          What M4A is and why it sometimes won't play
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          <code>.m4a</code> is the extension for audio-only MPEG-4 files. Apple made it popular through iTunes and the
          Voice Memos app, because AAC sounds better than MP3 at the same bitrate. Outside Apple's ecosystem, though,
          M4A still runs into a few compatibility problems:
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
          <div className="rounded-lg bg-slate-50 p-4 border border-slate-200">
            <h3 className="text-xs font-bold text-slate-900">Car Audio & USBs</h3>
            <p className="mt-1 text-[11px] text-slate-500">
              Many older car stereos and USB players only read MP3 files and skip M4A tracks.
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4 border border-slate-200">
            <h3 className="text-xs font-bold text-slate-900">Audio Editing Software</h3>
            <p className="mt-1 text-[11px] text-slate-500">
              Some older audio editors and transcription tools won't open M4A files.
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4 border border-slate-200">
            <h3 className="text-xs font-bold text-slate-900">Web & Android Apps</h3>
            <p className="mt-1 text-[11px] text-slate-500">
              Some Android apps and web players handle M4A inconsistently.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2 text-xs">
          <Link href="/audio-converter" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            All Audio Converters
          </Link>
          <Link href="/wav-to-mp3" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            WAV to MP3
          </Link>
          <Link href="/audio-cutter" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            Trim Audio Files
          </Link>
        </div>
      </section>

      <RelatedConversions from="m4a" to="mp3" currentSlug="m4a-to-mp3" />

      {/* FAQs */}
      <section className="space-y-4 max-w-4xl mx-auto">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 text-center mb-6">
          Frequently Asked Questions About M4A to MP3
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
