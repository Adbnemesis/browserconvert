import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AudioBitrateChangerTool } from "@/components/tools/AudioBitrateChangerTool";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { Gauge, ShieldCheck, CheckCircle2, HelpCircle } from "lucide-react";

import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Audio Bitrate Changer Online",
  description:
    "Change audio bitrate online for free. Re-encode a file at 64 to 320 kbps and save it as MP3, M4A, AAC or OGG. Runs in your browser, so nothing is uploaded.",
  alternates: {
    canonical: `${siteConfig.url}/audio-bitrate-changer`,
    languages: getHreflangAlternates("/audio-bitrate-changer"),
  },
  openGraph: {
    title: "Audio Bitrate Changer Online",
    description: "Re-encode audio at 64 to 320 kbps as MP3, M4A, AAC or OGG, right in your browser.",
    url: `${siteConfig.url}/audio-bitrate-changer`,
    images: [`${siteConfig.url}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Audio Bitrate Changer Online",
    description: "Re-encode audio files at the bitrate you need. Files stay on your device.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function AudioBitrateChangerPage() {
  const faqs = [
    {
      q: "What does audio bitrate mean?",
      a: "Bitrate is how many kilobits of data are used for each second of audio (kbps). Higher bitrates such as 320 kbps keep more detail; lower ones such as 128 or 64 kbps give smaller files that work well for voice notes and streaming on mobile data.",
    },
    {
      q: "Can increasing the bitrate of a 128 kbps MP3 to 320 kbps improve quality?",
      a: "No. Raising the bitrate of an already compressed file can't bring back detail lost when it was first encoded; you just get a bigger file. It's still useful when a podcast host, radio station or DJ platform asks for files at a specific bitrate such as 192 or 320 kbps.",
    },
    {
      q: "What bitrate is recommended for podcasts and speech?",
      a: "For speech, interviews and podcasts, 96 to 128 kbps in mono or 128 to 160 kbps in stereo sounds clear and keeps files small.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        title="Online Audio Bitrate Changer - Adjust kbps"
        description="Change audio bitrate to anything from 64 to 320 kbps for free. Files are processed in your browser and never uploaded."
        url="/audio-bitrate-changer"
        breadcrumbs={[{ label: "Audio Tools", href: "/audio-converter" }, { label: "Bitrate Changer", href: "/audio-bitrate-changer" }]}
        faqs={faqs}
        howTo={{
          name: "How to Change Audio Bitrate Online",
          description: "Change the bitrate of an audio file in three steps.",
          steps: [
            {
              name: "Add an Audio File",
              text: "Choose an MP3, M4A or WAV file from your device.",
            },
            {
              name: "Choose a Bitrate",
              text: "Pick 64, 96, 128, 160, 192, 256 or 320 kbps, and an output format.",
            },
            {
              name: "Re-Encode & Download",
              text: "Click Change bitrate. The file is re-encoded in your browser, then you can download it.",
            },
          ],
        }}
      />

      <Breadcrumbs items={[{ label: "Audio Tools", href: "/audio-converter" }, { label: "Bitrate Changer", href: "/audio-bitrate-changer" }]} />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 border border-brand-200 mb-3">
          <Gauge className="h-3.5 w-3.5" />
          <span>Change Bitrate</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Audio Bitrate Changer Online
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          Re-encode audio at any bitrate from 64 kbps to 320 kbps to control file size
          and quality for podcasts, music and streaming.
        </p>
      </div>

      <DirectAnswer
        question="How do I change the bitrate of an MP3 audio file online?"
        answer="Open the file in the Bitrate Changer below. Pick a bitrate, from 64 kbps for small speech files up to 320 kbps for the highest MP3 quality, and click Change bitrate. The file is re-encoded on your device and never uploaded."
      />

      <AudioBitrateChangerTool />

      <AdSlot position="headerBanner" />

      {/* Guide */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs space-y-6 max-w-4xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
          How to change audio bitrate
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-slate-600">
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">1. Add a file</h3>
            <p>Choose an MP3, WAV or M4A file from your device.</p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">2. Choose a bitrate</h3>
            <p>For example 64 kbps for speech, 128 kbps for everyday listening, 192 kbps for good music quality, or 320 kbps for the best MP3 quality.</p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">3. Re-encode and save</h3>
            <p>Click &ldquo;Change bitrate&rdquo;, then download the re-encoded file.</p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2 text-xs">
          <Link href="/audio-compressor" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            Audio Compressor
          </Link>
          <Link href="/audio-cutter" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            Audio Cutter
          </Link>
          <Link href="/audio-converter" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            All Audio Converters
          </Link>
        </div>
      </section>

      {/* FAQs */}
      <section className="space-y-4 max-w-4xl mx-auto">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 text-center mb-6">
          Frequently Asked Questions About Audio Bitrates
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
