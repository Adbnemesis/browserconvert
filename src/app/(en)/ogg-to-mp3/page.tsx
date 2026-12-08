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
  title: "OGG to MP3 Converter",
  description:
    "Convert OGG to MP3 free in your browser. Turn Ogg Vorbis game audio, music and voice notes into MP3s that play almost anywhere. Nothing is uploaded.",
  alternates: {
    canonical: `${siteConfig.url}/ogg-to-mp3`,
    languages: getHreflangAlternates("/ogg-to-mp3"),
  },
  openGraph: {
    title: "OGG to MP3 Converter",
    description: "Turn Ogg Vorbis game audio and voice recordings into MP3 files, right in your browser.",
    url: `${siteConfig.url}/ogg-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "OGG to MP3 Converter",
    description: "Convert OGG audio to MP3. Files stay on your device.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function OggToMp3Page() {
  const faqs = [
    {
      q: "Where do OGG files typically come from?",
      a: "Ogg Vorbis is popular with game developers (Unity, Unreal Engine, Godot) for sound effects and music because it's royalty-free. Spotify has long used Vorbis for streaming, and voice notes from apps like WhatsApp and Telegram are often .ogg files too, though those usually contain Opus audio. BrowserConvert handles both.",
    },
    {
      q: "Why convert OGG to MP3?",
      a: "Many media players, iPhone apps and older car stereos can't play OGG files. MP3 plays on nearly every device, so it's the safer format when you're sharing audio with other people.",
    },
    {
      q: "What bitrate should I pick for OGG to MP3?",
      a: "For game music and songs, choose 192 or 256 kbps. For short sound effects or voice notes, 128 kbps (or even 96 kbps for speech) sounds fine and keeps files small.",
    },
  ];

  const comparisonRows = [
    {
      feature: "Codec",
      sourceValue: "Vorbis (open, royalty-free, by Xiph.Org)",
      targetValue: "MP3 (MPEG-1 Audio Layer III)",
    },
    {
      feature: "Where It's Used",
      sourceValue: "Game engines, Spotify streaming, Linux",
      targetValue: "Consumer devices, phones, car audio",
    },
    {
      feature: "iPhone / Apple Music",
      sourceValue: "Can't be imported into Apple Music; limited elsewhere",
      targetValue: "Supported on all Apple devices",
    },
    {
      feature: "Car Audio & USB Decks",
      sourceValue: "Many units skip .ogg files",
      targetValue: "Supported by nearly every unit",
    },
    {
      feature: "Quality at 192 kbps",
      sourceValue: "Very good (Vorbis is efficient)",
      targetValue: "Very good with LAME; converting adds slight extra loss",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        title="OGG to MP3 Converter - Ogg Vorbis to MP3"
        description="Convert OGG Vorbis audio and game assets to MP3 for free. Files are processed in your browser and never uploaded."
        url="/ogg-to-mp3"
        breadcrumbs={[{ label: "OGG to MP3", href: "/ogg-to-mp3" }]}
        faqs={faqs}
        howTo={{
          name: "How to Convert OGG to MP3 in Browser",
          description: "Convert OGG audio files to MP3 in three steps.",
          steps: [
            {
              name: "Add OGG Files",
              text: "Select or drag your .ogg game sounds, music or voice notes into the converter.",
            },
            {
              name: "Choose a bitrate",
              text: "MP3 is already selected. Pick a bitrate, such as 192 kbps or 256 kbps for music.",
            },
            {
              name: "Convert & Download",
              text: "Click Convert. Files are encoded on your device, then you can download the MP3s.",
            },
          ],
        }}
      />

      <Breadcrumbs items={[{ label: "OGG to MP3", href: "/ogg-to-mp3" }]} />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200 mb-3">
          <FileAudio className="h-3.5 w-3.5" />
          <span>OGG to MP3</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Convert OGG to MP3 Online Free
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          Convert Ogg Vorbis game audio, voice notes from messaging apps and other .ogg files to MP3.
          Free, and processed in your browser without uploading anything.
        </p>
      </div>

      <DirectAnswer
        question="How do I convert an OGG file to MP3 so it plays on iPhone and car stereos?"
        answer="Open the OGG file in BrowserConvert, keep MP3 as the output, choose 192 or 256 kbps and click Convert. iPhones and many car stereos don't play OGG files well, while MP3 works on almost all of them, with no extra player app needed. The conversion runs in your browser and nothing is uploaded."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="mp3"
          acceptTypes="audio/ogg,audio/vorbis,.ogg"
          dropzoneHeadline="Drop your OGG audio files here to convert to MP3"
          dropzoneSubheadline="Ogg Vorbis and Ogg Opus files • Processed in your browser"
        />
      </div>

      <AdSlot position="headerBanner" />

      {/* Comparison Table */}
      <ComparisonTable
        sourceName="OGG Vorbis Audio"
        targetName="MP3 Audio"
        rows={comparisonRows}
        caption="OGG Vorbis vs. MP3"
      />

      {/* Guide */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
          Why Convert OGG Vorbis to MP3?
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          OGG is an open container format from the Xiph.Org Foundation, most often used with the Vorbis codec.
          It's popular with open-source projects and game studios because it's royalty-free and sounds good at
          modest bitrates, but support outside computers is patchy. Converting to MP3 gets around that.
        </p>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2 text-xs">
          <Link href="/opus-to-mp3" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            OPUS to MP3 Converter
          </Link>
          <Link href="/audio-cutter" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            Audio Cutter
          </Link>
          <Link href="/audio-converter" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            All Audio Converters
          </Link>
        </div>
      </section>

      <RelatedConversions from="ogg" to="mp3" currentSlug="ogg-to-mp3" />

      {/* FAQs */}
      <section className="space-y-4 max-w-4xl mx-auto">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 text-center mb-6">
          Frequently Asked Questions About OGG to MP3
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
