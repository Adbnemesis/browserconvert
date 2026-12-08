import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AudioVolumeTool } from "@/components/tools/AudioVolumeTool";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { Volume2, ShieldCheck, CheckCircle2, HelpCircle } from "lucide-react";

import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Audio Volume Adjuster Online",
  description:
    "Adjust audio volume online for free. Boost quiet recordings up to 200% (+6 dB) or turn loud tracks down to as low as 10%. Runs in your browser, no upload.",
  alternates: {
    canonical: `${siteConfig.url}/audio-volume-adjuster`,
    languages: getHreflangAlternates("/audio-volume-adjuster"),
  },
  openGraph: {
    title: "Audio Volume Adjuster Online",
    description: "Make quiet recordings louder (up to 200%) or loud tracks quieter, right in your browser.",
    url: `${siteConfig.url}/audio-volume-adjuster`,
    images: [`${siteConfig.url}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Audio Volume Adjuster Online",
    description: "Make quiet audio louder or loud audio quieter. Files stay on your device.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function AudioVolumeAdjusterPage() {
  const faqs = [
    {
      q: "Can I make quiet voice notes or meeting recordings louder?",
      a: "Yes. Phone recordings and Zoom files are often recorded at a low level. You can raise the volume up to 200% (about +6 dB), which makes speech easier to hear on phone and laptop speakers.",
    },
    {
      q: "Does boosting the volume cause distortion or clipping?",
      a: "It can. The tool applies a fixed gain and doesn't limit peaks, so if a recording already has loud parts, a big boost can push them past the maximum level and cause clipping. For recordings that aren't very quiet, stick to 125% or 150% and listen to the result.",
    },
    {
      q: "Can I soften or attenuate overly loud or piercing audio?",
      a: "Yes. Choose 50% or 75%, or use the slider to go as low as 10%, to bring harsh or loud recordings down to a comfortable level.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        title="Online Audio Volume Adjuster - Boost or Reduce"
        description="Make quiet audio louder or loud audio quieter, from 10% to 200% volume. Files are processed in your browser and never uploaded."
        url="/audio-volume-adjuster"
        breadcrumbs={[{ label: "Audio Tools", href: "/audio-converter" }, { label: "Volume Adjuster", href: "/audio-volume-adjuster" }]}
        faqs={faqs}
        howTo={{
          name: "How to Adjust Audio Volume Online",
          description: "Make an audio recording louder or quieter in three steps.",
          steps: [
            {
              name: "Add an Audio File",
              text: "Choose an MP3, WAV or M4A file from your device.",
            },
            {
              name: "Set the Volume",
              text: "Pick a preset from 50% (quieter) to 200% (louder), or use the slider for anything from 10% to 200%.",
            },
            {
              name: "Process & Save",
              text: "Click the Apply button. The audio is re-encoded in your browser, then you can download it.",
            },
          ],
        }}
      />

      <Breadcrumbs items={[{ label: "Audio Tools", href: "/audio-converter" }, { label: "Volume Adjuster", href: "/audio-volume-adjuster" }]} />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 border border-brand-200 mb-3">
          <Volume2 className="h-3.5 w-3.5" />
          <span>Volume Adjustment</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Audio Volume Adjuster Online
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          Make quiet voice recordings, lectures and music louder (up to 200%), or turn loud audio
          down before sharing it. Processed in your browser.
        </p>
      </div>

      <DirectAnswer
        question="How do I increase or decrease the volume of an audio file online for free?"
        answer="Open your file in the Volume Adjuster below. Pick a level, from 10% to turn it down up to 200% to make quiet speech louder, and click Apply. The volume is changed on your device and the file is never uploaded. Large boosts can clip loud passages, so check the result."
      />

      <AudioVolumeTool />

      <AdSlot position="headerBanner" />

      {/* Guide */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs space-y-6 max-w-4xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
          How to change audio volume
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-slate-600">
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">1. Add a file</h3>
            <p>Choose a quiet or loud audio file from your device.</p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">2. Set the level</h3>
            <p>Pick a preset (50%, 75%, 125%, 150% or 200%) or drag the slider.</p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">3. Apply and save</h3>
            <p>Click the Apply button, then download the adjusted audio.</p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2 text-xs">
          <Link href="/audio-speed-changer" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            Speed Changer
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
          Frequently Asked Questions About Volume Adjustment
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
