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
  title: "AAC to MP3 Converter",
  description:
    "Convert AAC to MP3 free. Turn .aac (ADTS) audio files into MP3 at 64 to 320 kbps, right in your browser. Nothing is uploaded, and there's no sign-up needed.",
  alternates: {
    canonical: `${siteConfig.url}/aac-to-mp3`,
    languages: getHreflangAlternates("/aac-to-mp3"),
  },
  openGraph: {
    title: "AAC to MP3 Converter",
    description: "Turn .aac audio files into MP3s that play almost anywhere, right in your browser.",
    url: `${siteConfig.url}/aac-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "AAC to MP3 Converter",
    description: "Turn .aac audio files into MP3. Files stay on your device.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function AacToMp3Page() {
  const faqs = [
    {
      q: "What is the difference between AAC and MP3?",
      a: "AAC (Advanced Audio Coding) was designed as a successor to MP3 and generally sounds better at the same bitrate. MP3 is still the safer choice for compatibility, though, especially with older MP3 players and car stereos.",
    },
    {
      q: "What bitrate should I choose when converting AAC to MP3?",
      a: "Converting from one lossy format to another adds a little extra loss, so choose a bitrate at least as high as the original. 192 or 256 kbps is a good choice for music; the result won't sound better than the AAC file you started with.",
    },
  ];

  const comparisonRows = [
    {
      feature: "Format",
      sourceValue: "AAC (MPEG-4 Part 3)",
      targetValue: "MP3 (MPEG-1 Audio Layer III)",
    },
    {
      feature: "Compression Efficiency",
      sourceValue: "Higher (sounds good at 128 kbps)",
      targetValue: "Lower (needs about 192 kbps for similar quality)",
    },
    {
      feature: "Hardware Player Compatibility",
      sourceValue: "Inconsistent on older MP3 players and car decks",
      targetValue: "Plays on nearly every audio device",
    },
    {
      feature: "Where It's Used",
      sourceValue: "YouTube, Apple Music, DAB+ radio",
      targetValue: "Podcasts, audiobooks, music downloads",
    },
    {
      feature: "Our Advice",
      sourceValue: "Keep the AAC if your device plays it",
      targetValue: "Convert at 192k or 256k when you need MP3",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        title="AAC to MP3 Converter - Convert .aac Files to MP3"
        description="Convert AAC audio files to MP3 for free. Files are processed in your browser and never uploaded."
        url="/aac-to-mp3"
        breadcrumbs={[{ label: "AAC to MP3", href: "/aac-to-mp3" }]}
        faqs={faqs}
        howTo={{
          name: "How to Convert AAC Audio to MP3",
          description: "Convert AAC (ADTS) audio files to MP3 in three steps.",
          steps: [
            {
              name: "Add AAC Files",
              text: "Select or drag your .aac files into the converter.",
            },
            {
              name: "Choose a bitrate",
              text: "MP3 is already selected. Pick 192 kbps or 256 kbps for music.",
            },
            {
              name: "Convert & Download",
              text: "Click Convert. The file is processed in your browser, then you can download the MP3.",
            },
          ],
        }}
      />

      <Breadcrumbs items={[{ label: "AAC to MP3", href: "/aac-to-mp3" }]} />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700 border border-brand-200 mb-3">
          <FileAudio className="h-3.5 w-3.5" />
          <span>AAC to MP3</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Convert AAC to MP3 Online Free
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          Convert .aac (ADTS) audio files to MP3. Free, and processed entirely in your browser,
          so nothing is uploaded.
        </p>
      </div>

      <DirectAnswer
        question="How do I convert an AAC file to MP3 so it plays on more devices?"
        answer="Open the file in BrowserConvert, keep MP3 as the output, set the bitrate to 192 or 256 kbps and click Convert. AAC is an efficient format, but many older car stereos and media players can't read standalone .aac files. MP3 plays on nearly everything, and the conversion happens in your browser without uploading the file."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="mp3"
          acceptTypes="audio/aac,audio/x-aac,.aac"
          dropzoneHeadline="Drop your AAC audio files here to convert to MP3"
          dropzoneSubheadline="Raw AAC (ADTS) files • Processed in your browser"
        />
      </div>

      <AdSlot position="headerBanner" />

      {/* Comparison Table */}
      <ComparisonTable
        sourceName="AAC (Advanced Audio Coding)"
        targetName="MP3"
        rows={comparisonRows}
        caption="AAC vs. MP3"
      />

      {/* Guide */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
          Why Convert AAC to MP3?
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          AAC is used by YouTube, iTunes, PlayStation and DAB+ digital radio. Standalone <code>.aac</code> files,
          though, are often refused by older hardware and some audio players. Converting to MP3 lets you play them
          on almost any device.
        </p>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2 text-xs">
          <Link href="/m4a-to-mp3" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            M4A to MP3 Converter
          </Link>
          <Link href="/wav-to-mp3" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            WAV to MP3 Converter
          </Link>
          <Link href="/audio-converter" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            All Audio Converters
          </Link>
        </div>
      </section>

      <RelatedConversions from="aac" to="mp3" currentSlug="aac-to-mp3" />

      {/* FAQs */}
      <section className="space-y-4 max-w-4xl mx-auto">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 text-center mb-6">
          Frequently Asked Questions About AAC to MP3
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
