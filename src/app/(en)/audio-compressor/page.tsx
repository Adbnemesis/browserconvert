import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AudioCompressorTool } from "@/components/tools/AudioCompressorTool";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { Minimize2, ShieldCheck, CheckCircle2, HelpCircle } from "lucide-react";

import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Audio Compressor Online",
  description:
    "Compress audio files online for free. Shrink MP3, WAV, FLAC and M4A files with four bitrate presets, from 64 to 160 kbps. Runs in your browser, no upload.",
  alternates: {
    canonical: `${siteConfig.url}/audio-compressor`,
    languages: getHreflangAlternates("/audio-compressor"),
  },
  openGraph: {
    title: "Audio Compressor Online",
    description: "Shrink MP3, WAV and FLAC audio files in your browser. Files are never uploaded.",
    url: `${siteConfig.url}/audio-compressor`,
    images: [`${siteConfig.url}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Audio Compressor Online",
    description: "Make audio files smaller with simple bitrate presets. Files stay on your device.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function AudioCompressorPage() {
  const faqs = [
    {
      q: "How does audio compression work on BrowserConvert?",
      a: "It re-encodes your file at a lower bitrate. You choose one of four presets (64, 96, 128 or 160 kbps) and an output format: MP3, OPUS or M4A (AAC). A WAV or FLAC file usually shrinks by 85% or more; an MP3 that's already compressed shrinks less, depending on its original bitrate.",
    },
    {
      q: "Will compression make my audio sound muffled or robotic?",
      a: "That depends on the preset. 128 and 160 kbps sound good for music. 96 kbps is fine for speech and podcasts, and 64 kbps is meant for voice only; music at 64 kbps MP3 will sound noticeably duller. OPUS holds up best at the lowest bitrates.",
    },
    {
      q: "Can I compress audio to email it or send via messaging apps?",
      a: "Yes. Many email services, including Gmail, limit attachments to 25 MB. A 60 MB WAV file (about 6 minutes of CD-quality audio) comes out at roughly 4 to 7 MB with the 96 to 160 kbps presets, which is easy to attach.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        title="Online Audio Compressor - Reduce File Size"
        description="Compress MP3, WAV and FLAC audio files for free. Files are processed in your browser and never uploaded."
        url="/audio-compressor"
        breadcrumbs={[{ label: "Audio Tools", href: "/audio-converter" }, { label: "Audio Compressor", href: "/audio-compressor" }]}
        faqs={faqs}
        howTo={{
          name: "How to Compress Audio Files Online",
          description: "Make an audio file smaller in three steps.",
          steps: [
            {
              name: "Add an Audio File",
              text: "Choose an MP3, WAV, FLAC or M4A file from your computer or phone.",
            },
            {
              name: "Choose a Preset",
              text: "Pick a preset from High compression (64 kbps) to Mild compression (160 kbps), and an output format.",
            },
            {
              name: "Compress & Save",
              text: "Click Compress audio file, check the before and after sizes, and download the result.",
            },
          ],
        }}
      />

      <Breadcrumbs items={[{ label: "Audio Tools", href: "/audio-converter" }, { label: "Audio Compressor", href: "/audio-compressor" }]} />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 border border-brand-200 mb-3">
          <Minimize2 className="h-3.5 w-3.5" />
          <span>File Size Reduction</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Free Online Audio Compressor
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          Make audio files small enough to email, send in a chat or put on the web.
          Pick a preset, compress, and see the before and after sizes.
        </p>
      </div>

      <DirectAnswer
        question="How can I make an audio file smaller without it sounding bad?"
        answer="Open the file in the Audio Compressor and choose the 128 or 160 kbps preset. These lower the bitrate while keeping voices and instruments clear on most speakers and headphones. Some quality is always lost, but a WAV file typically ends up around 85 to 90% smaller. Everything is processed in your browser."
      />

      <AudioCompressorTool />

      <AdSlot position="headerBanner" />

      {/* Guide */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs space-y-6 max-w-4xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
          How to Compress Audio Files Online
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-slate-600">
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">1. Add a file</h3>
            <p>Choose an MP3, WAV, FLAC or M4A file from your device.</p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">2. Pick a preset</h3>
            <p>Choose 160 kbps (mild), 128 kbps (balanced), 96 kbps (medium) or 64 kbps (high compression).</p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">3. Compress and save</h3>
            <p>Click &ldquo;Compress audio file&rdquo;, then download the smaller file.</p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2 text-xs">
          <Link href="/audio-bitrate-changer" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            Bitrate Changer
          </Link>
          <Link href="/audio-cutter" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            Audio Cutter
          </Link>
          <Link href="/wav-to-mp3" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            WAV to MP3
          </Link>
        </div>
      </section>

      {/* FAQs */}
      <section className="space-y-4 max-w-4xl mx-auto">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 text-center mb-6">
          Frequently Asked Questions About Audio Compression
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
