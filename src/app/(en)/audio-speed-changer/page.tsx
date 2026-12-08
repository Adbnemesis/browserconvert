import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AudioSpeedTool } from "@/components/tools/AudioSpeedTool";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { FastForward, ShieldCheck, CheckCircle2, HelpCircle } from "lucide-react";

import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Audio Speed Changer Online",
  description:
    "Speed up or slow down audio online. Pick a speed from 0.5x to 2.0x and keep the original pitch. Works with MP3, WAV and M4A, right in your browser, no upload.",
  alternates: {
    canonical: `${siteConfig.url}/audio-speed-changer`,
    languages: getHreflangAlternates("/audio-speed-changer"),
  },
  openGraph: {
    title: "Audio Speed Changer Online",
    description: "Speed up or slow down audio from 0.5x to 2.0x without changing the pitch, right in your browser.",
    url: `${siteConfig.url}/audio-speed-changer`,
    images: [`${siteConfig.url}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Audio Speed Changer Online",
    description: "Change audio speed while keeping the original pitch. Files stay on your device.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function AudioSpeedChangerPage() {
  const faqs = [
    {
      q: "Does changing the speed change the pitch (the chipmunk effect)?",
      a: "No. BrowserConvert uses FFmpeg's atempo filter, which changes the tempo while keeping the original pitch, so voices don't sound like chipmunks when sped up or deep when slowed down. At 0.5x and 2.0x you may hear some slight artifacts, especially on music.",
    },
    {
      q: "Which speeds can I choose?",
      a: "There are six presets: 0.5x (half speed, handy for transcribing or learning a guitar part), 0.75x, 1.0x, 1.25x, 1.5x and 2.0x (double speed, for getting through podcasts and lectures faster).",
    },
    {
      q: "Can I adjust speed on voice recordings or lectures?",
      a: "Yes. Add an MP3, WAV or M4A file, choose 1.25x, 1.5x or 2.0x, and download the faster version. WAV files are saved as WAV; other formats are saved as MP3.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        title="Online Audio Speed Changer - Keep the Pitch"
        description="Speed up or slow down audio from 0.5x to 2.0x without changing the pitch. Files are processed in your browser and never uploaded."
        url="/audio-speed-changer"
        breadcrumbs={[{ label: "Audio Tools", href: "/audio-converter" }, { label: "Speed Changer", href: "/audio-speed-changer" }]}
        faqs={faqs}
        howTo={{
          name: "How to Change Audio Speed Online",
          description: "Speed up or slow down an audio file in three steps.",
          steps: [
            {
              name: "Add an Audio File",
              text: "Choose an MP3, WAV or M4A recording from your computer or phone.",
            },
            {
              name: "Choose a Speed",
              text: "Pick a speed preset: 0.5x, 0.75x, 1.25x, 1.5x or 2.0x.",
            },
            {
              name: "Process & Download",
              text: "Click the Apply button. The speed is changed in your browser, then you can download the file.",
            },
          ],
        }}
      />

      <Breadcrumbs items={[{ label: "Audio Tools", href: "/audio-converter" }, { label: "Speed Changer", href: "/audio-speed-changer" }]} />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 border border-brand-200 mb-3">
          <FastForward className="h-3.5 w-3.5" />
          <span>Tempo & Speed</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Audio Speed Changer Online
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          Speed up speech or slow down music anywhere from 0.5x to 2.0x, without changing the pitch.
          Processed in your browser, so your files aren't uploaded.
        </p>
      </div>

      <DirectAnswer
        question="How do I speed up or slow down an audio file without changing its pitch?"
        answer="Open your file in the Audio Speed Changer below, choose a speed between 0.5x and 2.0x, and click Apply. FFmpeg's atempo filter changes the tempo on your device while keeping the pitch the same, so voices still sound natural. Nothing is uploaded."
      />

      <AudioSpeedTool />

      <AdSlot position="headerBanner" />

      {/* Guide */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs space-y-6 max-w-4xl mx-auto">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
          How to Change Audio Playback Speed
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-slate-600">
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">1. Add a file</h3>
            <p>Choose an audio file (MP3, WAV, M4A and others) from your device.</p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">2. Pick a speed</h3>
            <p>Choose 0.5x or 0.75x (slower), 1.25x or 1.5x (faster), or 2.0x (double speed).</p>
          </div>
          <div className="space-y-1.5">
            <h3 className="font-bold text-slate-900">3. Apply and save</h3>
            <p>Click the Apply button, then download the adjusted audio.</p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2 text-xs">
          <Link href="/audio-volume-adjuster" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            Volume Adjuster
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
          Frequently Asked Questions About Audio Speed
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
