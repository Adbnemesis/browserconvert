import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AudioCutterTool } from "@/components/tools/AudioCutterTool";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { Scissors, HelpCircle } from "lucide-react";

import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Audio Cutter Online",
  description:
    "Free online audio cutter. Trim MP3, WAV, M4A, FLAC and OGG files in half-second steps and preview the clip before saving. Runs in your browser, no upload.",
  alternates: {
    canonical: `${siteConfig.url}/audio-cutter`,
    languages: getHreflangAlternates("/audio-cutter"),
  },
  openGraph: {
    title: "Audio Cutter Online",
    description: "Free online audio cutter. Trim MP3, WAV, M4A and FLAC files in your browser and preview the clip before saving.",
    url: `${siteConfig.url}/audio-cutter`,
    images: [`${siteConfig.url}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Audio Cutter Online",
    description: "Trim audio in half-second steps with a playback preview. Files stay on your device.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function AudioCutterPage() {
  const faqs = [
    {
      q: "How does the Audio Cutter work without uploading my files?",
      a: "Everything happens in your browser. Your browser plays the file for the preview, and FFmpeg (compiled to WebAssembly) cuts it between the start and end times you set, all in your device's memory. Nothing is uploaded.",
    },
    {
      q: "Can I cut audio on mobile devices?",
      a: "Yes. The cutter works in mobile browsers such as Safari on iOS and Chrome on Android, with touch-friendly sliders and number fields. Long files may be slow on older phones.",
    },
    {
      q: "What audio formats can I trim, and what do I get back?",
      a: "You can trim MP3, WAV, M4A, FLAC, OGG and AAC files. WAV and M4A files are saved in the same format; everything else is saved as MP3. The clip is re-encoded, so cuts from WAV stay uncompressed, while MP3 and M4A clips go through one more round of lossy encoding.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SeoSchema
        title="Online Audio Cutter & Trimmer"
        description="Cut and trim MP3, WAV, M4A and FLAC audio with a playback preview. Files are processed in your browser and never uploaded."
        url="/audio-cutter"
        breadcrumbs={[{ label: "Audio Tools", href: "/audio-converter" }, { label: "Audio Cutter", href: "/audio-cutter" }]}
        faqs={faqs}
        howTo={{
          name: "How to Cut and Trim Audio Online",
          description: "Trim an audio file with a playback preview in three steps.",
          steps: [
            {
              name: "Add an Audio File",
              text: "Choose an MP3, WAV, M4A, FLAC or OGG file from your device.",
            },
            {
              name: "Set Start & End",
              text: "Drag the sliders or type the start and end in seconds (half-second steps), and play the preview to check.",
            },
            {
              name: "Cut & Download",
              text: "Click Cut & save audio, then download the trimmed clip.",
            },
          ],
        }}
      />

      <Breadcrumbs items={[{ label: "Audio tools", href: "/audio-converter" }, { label: "Audio cutter", href: "/audio-cutter" }]} />

      <div className="text-center max-w-2xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300 mb-3">
          <Scissors className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span className="font-mono text-[11px]">Trim audio</span>
        </div>
        <h1 className="text-2xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Audio cutter and trimmer
        </h1>
        <p className="mt-2.5 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Set the start and end of a track, preview it, and save the clip.
          Good for ringtones, highlights and voice snippets. Runs in your browser.
        </p>
      </div>

      <DirectAnswer
        question="How do I cut an audio file online for free without uploading it to a server?"
        answer="Open your file in the Audio Cutter below. Set the start and end with the sliders or type the times in seconds, play the preview to check the selection, and click Cut & save audio. The file is trimmed in your browser's memory and never uploaded."
      />

      <AudioCutterTool />

      <AdSlot position="headerBanner" />

      <section className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121215] p-5 sm:p-6 space-y-4 max-w-3xl mx-auto">
        <h2 className="text-base font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          How to cut audio files
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600 dark:text-zinc-400">
          <div className="space-y-1">
            <h3 className="font-medium text-slate-800 dark:text-zinc-200">1. Select track</h3>
            <p>Open an MP3, WAV, M4A, FLAC or OGG file from your computer or phone.</p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-medium text-slate-800 dark:text-zinc-200">2. Set markers</h3>
            <p>Drag the sliders or type the start and end in seconds to pick your section.</p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-medium text-slate-800 dark:text-zinc-200">3. Save clip</h3>
            <p>Click Cut & save audio, then download the trimmed clip.</p>
          </div>
        </div>

        <div className="pt-3 border-t border-slate-100 dark:border-white/5 flex flex-wrap gap-2 text-xs">
          <Link href="/audio-merger" className="rounded-lg bg-slate-50 dark:bg-white/5 px-2.5 py-1 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white border border-slate-200/80 dark:border-white/10 transition-colors">
            Audio merger
          </Link>
          <Link href="/audio-compressor" className="rounded-lg bg-slate-50 dark:bg-white/5 px-2.5 py-1 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white border border-slate-200/80 dark:border-white/10 transition-colors">
            Audio compressor
          </Link>
          <Link href="/audio-converter" className="rounded-lg bg-slate-50 dark:bg-white/5 px-2.5 py-1 text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white border border-slate-200/80 dark:border-white/10 transition-colors">
            All audio converters
          </Link>
        </div>
      </section>

      {/* FAQs */}
      <section className="space-y-3 max-w-3xl mx-auto">
        <h2 className="text-base font-medium tracking-tight text-slate-900 dark:text-zinc-100 text-center mb-4">
          Frequently asked questions
        </h2>
        {faqs.map((faq) => (
          <div key={faq.q} className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121215] p-4">
            <h3 className="text-xs sm:text-sm font-medium text-slate-900 dark:text-zinc-100 flex items-start gap-2">
              <HelpCircle className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400 shrink-0 mt-0.5" />
              <span>{faq.q}</span>
            </h3>
            <p className="mt-1.5 text-xs text-slate-600 dark:text-zinc-400 leading-relaxed pl-5.5">
              {faq.a}
            </p>
          </div>
        ))}
      </section>
    </div>
  );
}
