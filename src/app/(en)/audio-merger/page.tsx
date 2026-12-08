import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AudioMergerTool } from "@/components/tools/AudioMergerTool";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { Layers, ShieldCheck, CheckCircle2, HelpCircle } from "lucide-react";

import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Audio Merger Online",
  description:
    "Free online audio merger. Join two or more MP3, WAV or M4A files into one track, set the order, and save as MP3, WAV or M4A. Runs in your browser, no upload.",
  alternates: {
    canonical: `${siteConfig.url}/audio-merger`,
    languages: getHreflangAlternates("/audio-merger"),
  },
  openGraph: {
    title: "Audio Merger Online",
    description: "Join several MP3, WAV and M4A files into one track, right in your browser.",
    url: `${siteConfig.url}/audio-merger`,
    images: [`${siteConfig.url}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Audio Merger Online",
    description: "Join several audio tracks into one file. Files stay on your device.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function AudioMergerPage() {
  const faqs = [
    {
      q: "Can I combine audio files of different formats?",
      a: "Yes. You can mix an MP3, a WAV and an M4A in the same list. FFmpeg decodes each one, joins them, and encodes the result in the format you pick: MP3 (192 kbps), WAV (16-bit) or M4A (AAC, 192 kbps).",
    },
    {
      q: "Does the merger add a gap or silence between tracks?",
      a: "No. Each track starts right where the previous one ends. Any silence that's already at the start or end of a file is kept, so trim it first with the Audio Cutter if you want a tighter join.",
    },
    {
      q: "Can I change the order of the tracks before joining them?",
      a: "Yes. Use the up and down arrows next to each track in the list to put them in the order you want.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        title="Online Audio Merger & Joiner"
        description="Join several audio tracks into a single file for free. Files are processed in your browser and never uploaded."
        url="/audio-merger"
        breadcrumbs={[{ label: "Audio Tools", href: "/audio-converter" }, { label: "Audio Merger", href: "/audio-merger" }]}
        faqs={faqs}
        howTo={{
          name: "How to Merge Multiple Audio Files Online",
          description: "Join several audio tracks into one file in three steps.",
          steps: [
            {
              name: "Add Audio Tracks",
              text: "Add two or more audio files (MP3, WAV, M4A and others) to join.",
            },
            {
              name: "Reorder & Choose Format",
              text: "Put the tracks in the order you want and choose MP3, WAV or M4A as the output.",
            },
            {
              name: "Merge & Download",
              text: "Click Merge to join the tracks in your browser, then download the combined file.",
            },
          ],
        }}
      />

      <Breadcrumbs items={[{ label: "Audio Tools", href: "/audio-converter" }, { label: "Audio Merger", href: "/audio-merger" }]} />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 border border-brand-200 mb-3">
          <Layers className="h-3.5 w-3.5" />
          <span>Join Audio Tracks</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Free Online Audio Merger
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          Join several audio tracks into one file, one after another.
          Reorder them, then save as MP3, WAV or M4A. Nothing is uploaded.
        </p>
      </div>

      <DirectAnswer
        question="How do I join multiple audio files into a single track online?"
        answer="Add your files to the Audio Merger below, put them in order with the up and down arrows, choose MP3, WAV or M4A, and click Merge. The tracks are joined end to end in your browser and the files are never uploaded."
      />

      <AudioMergerTool />

      <AdSlot position="headerBanner" />

      {/* Guide */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs space-y-6 max-w-4xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
          How to Combine Audio Files Online
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-slate-600">
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">1. Add files</h3>
            <p>Choose two or more MP3, WAV or M4A files from your device.</p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">2. Set the order</h3>
            <p>Use the up and down arrows to arrange the tracks.</p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">3. Merge and download</h3>
            <p>Click the Merge button, then download the combined file.</p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2 text-xs">
          <Link href="/audio-cutter" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            Audio Cutter
          </Link>
          <Link href="/audio-compressor" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            Audio Compressor
          </Link>
          <Link href="/audio-converter" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            All Audio Converters
          </Link>
        </div>
      </section>

      {/* FAQs */}
      <section className="space-y-4 max-w-4xl mx-auto">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 text-center mb-6">
          Frequently Asked Questions About Audio Merging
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
