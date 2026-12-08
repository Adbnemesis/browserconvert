import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Converter } from "@/components/converter/Converter";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { SUPPORTED_OUTPUT_FORMATS } from "@/lib/config/formats";
import { FileAudio, ArrowRight, ShieldCheck, CheckCircle2, HelpCircle } from "lucide-react";

import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Online Audio Converter",
  description:
    "Free online audio converter. Convert between MP3, WAV, M4A, FLAC, AAC, OGG and OPUS, and set bitrate and sample rate. Runs in your browser, no upload.",
  alternates: {
    canonical: `${siteConfig.url}/audio-converter`,
    languages: getHreflangAlternates("/audio-converter"),
  },
  openGraph: {
    title: "Online Audio Converter",
    description: "Free audio converter that runs in your browser. Files are never uploaded.",
    url: `${siteConfig.url}/audio-converter`,
    images: [`${siteConfig.url}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "Online Audio Converter",
    description: "Free in-browser audio converter for MP3, WAV, M4A, FLAC, AAC, OGG and OPUS. No uploads.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function AudioConverterPage() {
  const faqs = [
    {
      q: "What audio formats can I convert between?",
      a: "You can convert to MP3, WAV, M4A, AAC, FLAC, OGG and OPUS. Input can be any of those, plus AIFF and WMA, and the audio track from common video files such as MP4, MOV, MKV and WebM.",
    },
    {
      q: "How do I choose the best audio format?",
      a: "Pick MP3 if it needs to play everywhere, WAV (16-bit) for editing software, M4A for Apple devices, OPUS for small speech files, and FLAC when you want lossless audio in a smaller file than WAV.",
    },
    {
      q: "Is there any quality loss during audio conversion?",
      a: "It depends on the formats. Converting between lossy formats (for example MP3 to M4A) re-encodes the audio and loses a little quality each time. Converting a lossless file (WAV or FLAC) to a 320 kbps MP3 is still lossy, but most people can't hear the difference. Converting lossy to lossless (MP3 to WAV or FLAC) adds no further loss, but it doesn't restore anything either.",
    },
    {
      q: "Can I convert multiple files at once?",
      a: "Yes. Add several files at once. BrowserConvert converts them one after another, and you can download each result or save them all as a single ZIP file.",
    },
  ];

  const formatCards = [
    { name: "MP4 to MP3", href: "/mp4-to-mp3", desc: "Extract MP3 audio from MP4 video clips" },
    { name: "WAV to MP3", href: "/wav-to-mp3", desc: "Shrink WAV recordings into portable MP3s" },
    { name: "M4A to MP3", href: "/m4a-to-mp3", desc: "Convert iPhone Voice Memos and iTunes songs" },
    { name: "MOV to MP3", href: "/mov-to-mp3", desc: "Extract audio from iPhone and QuickTime videos" },
    { name: "MP3 to WAV", href: "/mp3-to-wav", desc: "Turn MP3 into 16-bit PCM WAV for DAWs" },
    { name: "FLAC to MP3", href: "/flac-to-mp3", desc: "Convert lossless FLAC albums to MP3" },
    { name: "OGG to MP3", href: "/ogg-to-mp3", desc: "Convert game audio and voice notes to MP3" },
    { name: "OPUS to MP3", href: "/opus-to-mp3", desc: "Convert WhatsApp and Discord voice audio to MP3" },
    { name: "AAC to MP3", href: "/aac-to-mp3", desc: "Convert .aac files to widely supported MP3" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        title="Free Online Audio Converter"
        description="Convert audio files between MP3, WAV, M4A, FLAC, AAC, OGG and OPUS in your browser. Files are never uploaded."
        url="/audio-converter"
        breadcrumbs={[{ label: "Audio Converter", href: "/audio-converter" }]}
        faqs={faqs}
        howTo={{
          name: "How to Convert Audio Files Online",
          description: "Convert audio to MP3, WAV, M4A, AAC, FLAC, OGG or OPUS in three steps.",
          steps: [
            {
              name: "Add Audio Files",
              text: "Add one or more audio files (MP3, WAV, FLAC, M4A, OGG and others), up to 1 GB each.",
            },
            {
              name: "Choose Format & Settings",
              text: "Choose the output format and, if you like, set the bitrate, sample rate or channels.",
            },
            {
              name: "Convert & Download",
              text: "Click Convert. Files are encoded in your browser; download them one by one or as a ZIP.",
            },
          ],
        }}
      />

      <Breadcrumbs items={[{ label: "Audio Converter", href: "/audio-converter" }]} />

      {/* Hero Intro */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300 mb-3">
          <FileAudio className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span className="font-mono text-[11px]">Audio converter</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Free Online Audio Converter
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          Convert audio between all the common formats in your browser. Set the bitrate, sample rate
          and channels, or trim the start and end. Your files are never uploaded.
        </p>
      </div>

      <DirectAnswer
        question="How do I convert audio files online without installing software or uploading data?"
        answer="BrowserConvert runs FFmpeg as WebAssembly inside your browser. Drop your audio files into the converter below, pick an output format (MP3, WAV, M4A, AAC, FLAC, OGG or OPUS), adjust the bitrate or sample rate in Advanced Settings if you need to, and download the result. Files are processed in your device's memory and never sent to a server."
      />

      {/* Primary Working Converter */}
      <div className="relative">
        <Converter
          defaultOutputFormat="mp3"
          dropzoneHeadline="Drop your audio files here to convert"
          dropzoneSubheadline="MP3, WAV, M4A, FLAC, AAC, OGG, OPUS, WMA, AIFF • Up to 1 GB"
        />
      </div>

      <AdSlot position="headerBanner" />

      {/* Format Capabilities Section */}
      <section className="space-y-6">
        <div className="text-center max-w-2xl mx-auto">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            Converters for common formats
          </h2>
          <p className="mt-1 text-xs sm:text-sm text-slate-500">
            Each page opens the converter with the right output format already selected.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {formatCards.map((card) => (
            <Link
              key={card.href}
              href={card.href}
              className="group rounded-xl border border-slate-200 bg-white p-5 shadow-xs transition-all hover:border-brand-400 hover:shadow-card-hover"
            >
              <div className="flex items-center justify-between">
                <span className="text-sm font-bold text-slate-900 group-hover:text-brand-600 transition-colors">
                  {card.name}
                </span>
                <ArrowRight className="h-4 w-4 text-slate-400 group-hover:text-brand-600 group-hover:translate-x-0.5 transition-all" />
              </div>
              <p className="mt-2 text-xs text-slate-500 leading-relaxed">{card.desc}</p>
            </Link>
          ))}
        </div>
      </section>

      {/* Step by Step Guide */}
      <section className="rounded-2xl border border-slate-200 bg-white p-8 shadow-xs space-y-6">
        <h2 className="text-lg sm:text-xl font-bold text-slate-900">
          How to Convert Audio Files with BrowserConvert
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-xs text-slate-600">
          <div className="flex flex-col gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-700">
              1
            </span>
            <h3 className="font-bold text-slate-900 text-sm">Add your files</h3>
            <p>
              Click the drop area or drag your audio files onto it. You can add several files and convert them in one go.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-700">
              2
            </span>
            <h3 className="font-bold text-slate-900 text-sm">Choose output settings</h3>
            <p>
              Pick the output format (MP3, WAV, M4A, FLAC and so on). Open Advanced Settings to set a bitrate from 64 to 320 kbps or trim the start and end.
            </p>
          </div>
          <div className="flex flex-col gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-100 font-bold text-brand-700">
              3
            </span>
            <h3 className="font-bold text-slate-900 text-sm">Convert and download</h3>
            <p>
              Click Convert. Files are processed one at a time on your device. Download each one, or save them all as a ZIP.
            </p>
          </div>
        </div>
      </section>

      {/* FAQs */}
      <section className="space-y-4 max-w-4xl mx-auto">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 text-center mb-6">
          Frequently Asked Questions About Audio Conversion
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
