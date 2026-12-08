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
  title: "OPUS to MP3 Converter",
  description:
    "Convert OPUS to MP3 free. Turn WhatsApp voice notes, Discord recordings and Telegram audio into MP3s that play almost anywhere. Nothing is uploaded.",
  alternates: {
    canonical: `${siteConfig.url}/opus-to-mp3`,
    languages: getHreflangAlternates("/opus-to-mp3"),
  },
  openGraph: {
    title: "OPUS to MP3 Converter",
    description: "Convert WhatsApp voice messages and Discord recordings into MP3 files, right in your browser.",
    url: `${siteConfig.url}/opus-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "OPUS to MP3 Converter",
    description: "Convert WhatsApp and Discord OPUS voice notes to MP3. Files stay on your device.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function OpusToMp3Page() {
  const faqs = [
    {
      q: "Where do OPUS files come from?",
      a: "Opus is the codec behind WhatsApp and Telegram voice messages, Discord voice chat and most WebRTC calls. It's popular because speech stays clear at low bitrates and the delay is very small, which matters for live calls.",
    },
    {
      q: "Why can't I edit OPUS files in my video editor or DAW?",
      a: "Many video editors and older audio editors won't import .opus files. Converting them to MP3 or WAV lets you drop them onto a timeline like any other audio clip. Converting won't make the recording sound better than the original voice note, though.",
    },
    {
      q: "Is converting OPUS to MP3 private on BrowserConvert?",
      a: "Yes. Voice notes, meeting recordings and calls are processed in your browser and are never uploaded to our servers or shared with anyone.",
    },
  ];

  const comparisonRows = [
    {
      feature: "Codec",
      sourceValue: "Opus, IETF RFC 6716 (SILK + CELT)",
      targetValue: "MP3 (LAME encoder)",
    },
    {
      feature: "Where It's Used",
      sourceValue: "WhatsApp, Discord, Telegram, WebRTC calls",
      targetValue: "Nearly every media player, DAW and car stereo",
    },
    {
      feature: "Video Editor Import",
      sourceValue: "Not supported by many editors",
      targetValue: "Supported by virtually all editors",
    },
    {
      feature: "Speech Clarity at Low Bitrate",
      sourceValue: "Clear speech at around 24–64 kbps",
      targetValue: "Needs more bits; 96–128 kbps is safe for speech",
    },
    {
      feature: "Privacy on BrowserConvert",
      sourceValue: "Processed in your browser's memory",
      targetValue: "Never uploaded or stored on our servers",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        title="OPUS to MP3 Converter - WhatsApp & Discord Audio to MP3"
        description="Convert OPUS voice notes from WhatsApp, Discord and Telegram to MP3 for free. Files are processed in your browser and never uploaded."
        url="/opus-to-mp3"
        breadcrumbs={[{ label: "OPUS to MP3", href: "/opus-to-mp3" }]}
        faqs={faqs}
        howTo={{
          name: "How to Convert OPUS Voice Notes to MP3",
          description: "Convert WhatsApp voice messages and other OPUS audio into MP3 in three steps.",
          steps: [
            {
              name: "Add your OPUS file",
              text: "Select or drag your WhatsApp voice message or other .opus recording into the converter.",
            },
            {
              name: "Choose a bitrate",
              text: "MP3 is already selected. 128 kbps is plenty for voice; use 192 kbps for music.",
            },
            {
              name: "Convert & Download",
              text: "Click Convert, then download your recording as an MP3.",
            },
          ],
        }}
      />

      <Breadcrumbs items={[{ label: "OPUS to MP3", href: "/opus-to-mp3" }]} />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-cyan-50 px-3 py-1 text-xs font-semibold text-cyan-700 border border-cyan-200 mb-3">
          <FileAudio className="h-3.5 w-3.5" />
          <span>Voice Notes to MP3</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Convert OPUS to MP3 Online Free
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          Convert WhatsApp voice messages, Discord clips and Telegram voice notes from OPUS to MP3,
          so you can play them in any media player or edit them in a video editor. Nothing is uploaded.
        </p>
      </div>

      <DirectAnswer
        question="How do I convert a WhatsApp or Discord voice message (.opus) to MP3?"
        answer="Save the voice message as a file, then open the .opus file in BrowserConvert. Keep MP3 as the output, choose 128 or 192 kbps and click Convert. Many video editors and car stereos can't open OPUS files, but MP3 works almost everywhere. The file is processed in your browser and never uploaded."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="mp3"
          acceptTypes="audio/opus,audio/ogg,.opus"
          dropzoneHeadline="Drop your OPUS voice notes here to convert to MP3"
          dropzoneSubheadline="WhatsApp voice messages, Discord recordings and WebRTC clips • Processed in your browser"
        />
      </div>

      <AdSlot position="headerBanner" />

      {/* Comparison Table */}
      <ComparisonTable
        sourceName="OPUS (Calls & Voice Notes)"
        targetName="MP3"
        rows={comparisonRows}
        caption="OPUS voice audio vs. MP3"
      />

      {/* Guide */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
          Using WhatsApp and Discord recordings elsewhere
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          Opus is an open IETF standard that combines Skype's SILK codec (tuned for speech) with Xiph's CELT codec
          (tuned for music). It's everywhere in real-time chat, but standalone <code>.opus</code> files are often
          refused by car stereos, transcription tools and video editors. Converting to MP3 solves that, and because it
          happens in your browser, your conversations stay on your device.
        </p>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2 text-xs">
          <Link href="/ogg-to-mp3" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            OGG to MP3 Converter
          </Link>
          <Link href="/audio-cutter" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            Trim Audio Clips
          </Link>
          <Link href="/audio-converter" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            All Audio Converters
          </Link>
        </div>
      </section>

      <RelatedConversions from="opus" to="mp3" currentSlug="opus-to-mp3" />

      {/* FAQs */}
      <section className="space-y-4 max-w-4xl mx-auto">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 text-center mb-6">
          Frequently Asked Questions About OPUS to MP3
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
