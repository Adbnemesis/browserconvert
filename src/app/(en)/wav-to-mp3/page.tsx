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
import { FileAudio, HelpCircle, CheckCircle2, Sliders, ArrowRight } from "lucide-react";

import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "WAV to MP3 Converter",
  description:
    "Convert WAV to MP3 free in your browser. Shrink large WAV recordings into MP3s at 64 to 320 kbps. Files are never uploaded, and there's no sign-up or watermark.",
  alternates: {
    canonical: `${siteConfig.url}/wav-to-mp3`,
    languages: getHreflangAlternates("/wav-to-mp3"),
  },
  openGraph: {
    title: "WAV to MP3 Converter",
    description: "Shrink large WAV recordings into MP3s at up to 320 kbps, right in your browser.",
    url: `${siteConfig.url}/wav-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "WAV to MP3 Converter",
    description: "Shrink large WAV recordings into MP3s at up to 320 kbps. Files stay on your device.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function WavToMp3Page() {
  const faqs = [
    {
      q: "How much file size do I save converting WAV to MP3?",
      a: "A standard 16-bit, 44.1 kHz stereo WAV uses about 10.6 MB per minute. A 192 kbps MP3 uses about 1.4 MB per minute, so the file ends up roughly 85 to 90% smaller and much easier to share and store.",
    },
    {
      q: "Can human ears tell the difference between WAV and 320 kbps MP3?",
      a: "Most people can't, especially on everyday headphones, speakers or in a car. A 320 kbps MP3 made with the LAME encoder is very close to the original. Trained listeners on good equipment can sometimes pick out differences on certain material, such as cymbals or applause, so keep the WAV if you need an exact copy.",
    },
    {
      q: "What is the best bitrate to convert WAV to MP3?",
      a: "For a personal music library, 192 kbps is a good balance between size and sound quality. If you're sharing finished music or want the best MP3 quality possible, choose 320 kbps. For speech, 96 or 128 kbps is usually plenty.",
    },
  ];

  const comparisonRows = [
    {
      feature: "Compression Category",
      sourceValue: "Uncompressed PCM samples",
      targetValue: "Lossy (perceptual coding)",
    },
    {
      feature: "Bitrate",
      sourceValue: "1,411 kbps (16-bit / 44.1 kHz stereo)",
      targetValue: "64 kbps to 320 kbps (your choice)",
    },
    {
      feature: "File Size (per 4 min track)",
      sourceValue: "About 42 MB (16-bit / 44.1 kHz stereo)",
      targetValue: "About 4 MB to 9.6 MB (128–320 kbps)",
    },
    {
      feature: "Primary Use Case",
      sourceValue: "Recording, mixing, mastering, archiving",
      targetValue: "Sharing, car stereos, phones",
    },
    {
      feature: "Device Compatibility",
      sourceValue: "Good on computers; some older players and car stereos can't play it",
      targetValue: "Plays on nearly every consumer device",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        title="WAV to MP3 Converter - Shrink WAV Files to MP3"
        description="Convert WAV to MP3 for free. Files are processed in your browser and never uploaded."
        url="/wav-to-mp3"
        breadcrumbs={[{ label: "WAV to MP3", href: "/wav-to-mp3" }]}
        faqs={faqs}
        howTo={{
          name: "How to Convert WAV to MP3 in Browser",
          description: "Turn large WAV files into MP3s in three steps.",
          steps: [
            {
              name: "Upload WAV File",
              text: "Drag and drop your 16-bit or 24-bit WAV file into the converter box.",
            },
            {
              name: "Choose a bitrate",
              text: "MP3 is already selected. 192 kbps is a good default; choose 320 kbps if you want the highest MP3 quality.",
            },
            {
              name: "Convert & Download",
              text: "Click Convert. The file is encoded on your device, and you can download the MP3 when it's done.",
            },
          ],
        }}
      />

      <Breadcrumbs items={[{ label: "WAV to MP3", href: "/wav-to-mp3" }]} />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 border border-emerald-200 mb-3">
          <FileAudio className="h-3.5 w-3.5" />
          <span>Uncompressed to MP3</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Convert WAV to MP3 Online Free
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          Turn big uncompressed WAV recordings into small MP3s that play almost anywhere.
          Pick a bitrate and convert in your browser. Nothing is uploaded.
        </p>
      </div>

      <DirectAnswer
        question="How do I convert a large WAV file to MP3 and keep good quality?"
        answer="Choose 192 kbps or 320 kbps in BrowserConvert, which uses the LAME MP3 encoder. MP3 is lossy, so some detail is always removed, but at these bitrates most people can't hear a difference on normal headphones or in the car. A CD-quality WAV takes about 10.6 MB per minute; a 192 kbps MP3 is about 1.4 MB. Everything is processed in your browser."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="mp3"
          acceptTypes="audio/wav,audio/x-wav,.wav"
          dropzoneHeadline="Drop your WAV audio files here to convert to MP3"
          dropzoneSubheadline="16-bit, 24-bit and 32-bit float WAV • Processed in your browser"
        />
      </div>

      <AdSlot position="headerBanner" />

      {/* Comparison Table */}
      <ComparisonTable
        sourceName="WAV (Uncompressed PCM)"
        targetName="MP3 (MPEG-1 Layer 3)"
        rows={comparisonRows}
        caption="Uncompressed WAV vs. compressed MP3"
      />

      {/* Technical Comparison Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs space-y-8">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            WAV vs MP3: File Size and Quality Trade-offs
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
            WAV files usually store raw, uncompressed PCM audio. That's ideal for recording and mixing, but
            the files are too big for many email attachments, messaging apps and small drives. MP3 uses a model
            of human hearing to drop detail you're unlikely to notice, making files around 80 to 90% smaller.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-slate-100">
          <div className="rounded-xl bg-slate-50 p-5 border border-slate-200 space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500"></span>
              When to Keep WAV
            </h3>
            <ul className="text-xs text-slate-600 space-y-1.5 list-disc list-inside">
              <li>Multitrack recording and mixing in a DAW (Logic, Pro Tools, Ableton).</li>
              <li>Archiving original voiceover or instrument recordings.</li>
              <li>Mastering, or delivering files to a CD plant or distributor.</li>
            </ul>
          </div>

          <div className="rounded-xl bg-slate-50 p-5 border border-slate-200 space-y-2">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-brand-500"></span>
              When to Convert to MP3
            </h3>
            <ul className="text-xs text-slate-600 space-y-1.5 list-disc list-inside">
              <li>Sharing rough mixes or demos with clients and collaborators.</li>
              <li>Uploading podcast episodes to hosting platforms.</li>
              <li>Transferring music to mobile devices, flash drives, or car stereos.</li>
              <li>Saving space on your drive or in cloud storage.</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 border-t border-slate-100">
          <h3 className="text-sm font-bold text-slate-800 mb-3">Related Audio Tools</h3>
          <div className="flex flex-wrap gap-2 text-xs">
            <Link href="/mp3-to-wav" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
              MP3 to WAV Converter
            </Link>
            <Link href="/flac-to-mp3" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
              FLAC to MP3 Converter
            </Link>
            <Link href="/audio-compressor" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
              Audio Compressor
            </Link>
          </div>
        </div>
      </section>

      <RelatedConversions from="wav" to="mp3" currentSlug="wav-to-mp3" />

      {/* FAQs */}
      <section className="space-y-4 max-w-4xl mx-auto">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 text-center mb-6">
          Frequently Asked Questions About WAV to MP3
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
