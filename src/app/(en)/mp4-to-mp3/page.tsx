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
import { Film, FileAudio, ArrowRight, ShieldCheck, CheckCircle2, HelpCircle } from "lucide-react";

import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "MP4 to MP3 Converter",
  description:
    "Convert MP4 to MP3 free in your browser. Pull the audio out of any MP4 video at up to 320 kbps. Your file is never uploaded. No sign-up or watermark.",
  alternates: {
    canonical: `${siteConfig.url}/mp4-to-mp3`,
    languages: getHreflangAlternates("/mp4-to-mp3"),
  },
  openGraph: {
    title: "MP4 to MP3 Converter",
    description:
      "Convert MP4 to MP3 for free. Extract the audio from MP4 videos right in your browser, at up to 320 kbps.",
    url: `${siteConfig.url}/mp4-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "MP4 to MP3 Converter",
    description: "Extract the audio from MP4 videos in your browser. Files stay on your device.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function Mp4ToMp3Page() {
  const faqs = [
    {
      q: "Does converting MP4 to MP3 reduce the audio quality?",
      a: "A little. The audio in an MP4 is usually already compressed (AAC), so re-encoding it to MP3 with the LAME encoder is a lossy-to-lossy step. At 192 or 320 kbps most people can't hear a difference from the original soundtrack, but the MP3 can never sound better than the source.",
    },
    {
      q: "Is my MP4 video uploaded to any server?",
      a: "No. The entire conversion process occurs locally in your web browser. Your video file stays on your computer or phone and is never sent to our servers.",
    },
    {
      q: "Can I extract audio from 4K or large MP4 files?",
      a: "Yes, as long as the file is under 1 GB, which is the per-file limit. The video stream is skipped rather than decoded, so a 4K video doesn't take much longer than a 1080p one of the same length. Very large files can still be slow on phones or older computers.",
    },
    {
      q: "What if my MP4 video has surround sound or several audio tracks?",
      a: "MP3 only supports mono and stereo, so surround audio is downmixed to stereo. If the video has more than one audio track, FFmpeg picks the default one. For interviews or speech, you can switch to Mono in Advanced Settings to make the file smaller.",
    },
  ];

  const comparisonRows = [
    {
      feature: "Media Type",
      sourceValue: "Container holding video and audio",
      targetValue: "Audio only",
    },
    {
      feature: "Typical Audio Codec",
      sourceValue: "AAC (sometimes MP3 or AC-3)",
      targetValue: "MP3 (LAME encoder)",
    },
    {
      feature: "Typical File Size",
      sourceValue: "Large, since most of the size is video",
      targetValue: "About 1–2.4 MB per minute (128–320 kbps)",
    },
    {
      feature: "Hardware Compatibility",
      sourceValue: "Needs a player that handles video codecs",
      targetValue: "Plays on nearly every car stereo, DAW and player",
    },
    {
      feature: "Battery & CPU Usage",
      sourceValue: "Higher, because video has to be decoded",
      targetValue: "Low, audio only",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        title="MP4 to MP3 Converter - Extract Audio from MP4"
        description="Convert MP4 to MP3 for free. The conversion runs in your browser and files are never uploaded."
        url="/mp4-to-mp3"
        breadcrumbs={[{ label: "MP4 to MP3", href: "/mp4-to-mp3" }]}
        faqs={faqs}
        howTo={{
          name: "How to Convert MP4 to MP3 in Browser",
          description: "Extract MP3 audio from an MP4 video in three steps.",
          steps: [
            {
              name: "Upload MP4 Video",
              text: "Drag and drop your MP4 video file into the converter box. Files are processed locally on your device.",
            },
            {
              name: "Choose a bitrate",
              text: "MP3 is already selected. Pick 192 kbps for a good balance of size and quality, or 320 kbps for the best quality.",
            },
            {
              name: "Extract & Download",
              text: "Click Convert to extract the audio on your device, then download the MP3 when it's ready.",
            },
          ],
        }}
      />

      <Breadcrumbs items={[{ label: "MP4 to MP3", href: "/mp4-to-mp3" }]} />

      {/* Hero Header */}
      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 border border-indigo-200 mb-3">
          <Film className="h-3.5 w-3.5" />
          <span>Video to Audio Extraction</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Convert MP4 to MP3 Online Free
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          Pull the soundtrack out of an MP4 video and save it as an MP3. Everything runs in your browser, so
          your video is never uploaded. Free, no watermark, files up to 1 GB.
        </p>
      </div>

      {/* Answer-First / Direct Answer Block for AI Search & Featured Snippets */}
      <DirectAnswer
        question="How to convert MP4 to MP3 without uploading files to a server?"
        answer="Open your video in BrowserConvert. A WebAssembly build of FFmpeg running in your browser extracts the audio track and encodes it to MP3 on your own device. Choose 192 kbps or 320 kbps for good quality. The video is never sent to a server."
      />

      {/* Converter preconfigured with MP3 output */}
      <div className="relative">
        <Converter
          defaultOutputFormat="mp3"
          acceptTypes="video/mp4,.mp4,video/*"
          dropzoneHeadline="Drop your MP4 video file here to extract MP3"
          dropzoneSubheadline="MP3 at up to 320 kbps • Processed in your browser, never uploaded"
        />
      </div>

      <AdSlot position="headerBanner" />

      {/* Comparison Table Section */}
      <ComparisonTable
        sourceName="MP4 Video Container"
        targetName="MP3 Audio Stream"
        rows={comparisonRows}
        caption="MP4 video vs. extracted MP3 audio"
      />

      {/* Educational Guide Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs space-y-8">
        <div>
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
            How MP4 to MP3 extraction works
          </h2>
          <p className="mt-2 text-xs sm:text-sm text-slate-600 leading-relaxed max-w-3xl">
            An MP4 file is a container that holds video (usually H.264 or HEVC), audio (usually AAC), and sometimes
            subtitles. When you convert MP4 to MP3, BrowserConvert reads the container, takes out the audio track,
            and re-encodes it as MP3.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-4 border-t border-slate-100">
          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900">1. Pick a sensible bitrate</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              Web videos often carry audio at around 128 to 160 kbps. Choosing <strong>192 kbps</strong> or <strong>320 kbps</strong> keeps the extra loss from re-encoding to a minimum. Going higher than that won't add detail the source doesn't have.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900">2. Video is skipped</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              BrowserConvert runs FFmpeg with the <code>-vn</code> flag (no video), so the video frames are never decoded. That makes extraction much faster and lighter than converting the whole video.
            </p>
          </div>

          <div className="space-y-2">
            <h3 className="text-sm font-bold text-slate-900">3. Plays almost anywhere</h3>
            <p className="text-xs text-slate-500 leading-relaxed">
              MP3 plays on nearly every phone, car stereo, smart TV, speaker and audio editor, with no video codec needed.
            </p>
          </div>
        </div>

        {/* Related Video-to-Audio Conversions */}
        <div className="pt-6 border-t border-slate-100">
          <h3 className="text-sm font-bold text-slate-800 mb-3">Related Video & Audio Converters</h3>
          <div className="flex flex-wrap gap-2 text-xs">
            <Link href="/mov-to-mp3" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
              MOV to MP3 (QuickTime)
            </Link>
            <Link href="/wav-to-mp3" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
              WAV to MP3
            </Link>
            <Link href="/m4a-to-mp3" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
              M4A to MP3
            </Link>
            <Link href="/audio-cutter" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
              Audio Cutter
            </Link>
          </div>
        </div>
      </section>

      <RelatedConversions from="mp4" to="mp3" currentSlug="mp4-to-mp3" />

      {/* FAQs */}
      <section className="space-y-4 max-w-4xl mx-auto">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 text-center mb-6">
          Frequently Asked Questions About MP4 to MP3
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
