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
import { Film, HelpCircle, CheckCircle2 } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "MOV to MP3 Converter",
  description:
    "Convert MOV to MP3 free. Extract the audio from iPhone videos and Mac screen recordings right in your browser. Nothing is uploaded, and there's no sign-up.",
  alternates: {
    canonical: `${siteConfig.url}/mov-to-mp3`,
    languages: getHreflangAlternates("/mov-to-mp3"),
  },
  openGraph: {
    title: "MOV to MP3 Converter",
    description: "Extract the audio from iPhone MOV videos and Mac screen recordings in your browser.",
    url: `${siteConfig.url}/mov-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "MOV to MP3 Converter",
    description: "Extract audio from iPhone MOV videos and Mac screen recordings. Files stay on your device.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function MovToMp3Page() {
  const faqs = [
    {
      q: "Can I convert iPhone 4K HDR MOV videos?",
      a: "Yes, as long as the file is under 1 GB. BrowserConvert skips the video stream and only decodes the audio, so 4K HDR or ProRes footage converts much faster than a full video conversion would. Keep in mind that 4K and ProRes clips reach 1 GB quickly, so long recordings may need to be trimmed first.",
    },
    {
      q: "Why convert QuickTime MOV to MP3?",
      a: "MOV videos from iPhones and Macs are large, and many non-Apple players and car stereos can't open them. If you only need the voice, interview, song or meeting audio, an MP3 is a small fraction of the size (about 1.4 MB per minute at 192 kbps) and plays almost anywhere.",
    },
    {
      q: "Are my private videos uploaded anywhere?",
      a: "No. Your MOV file is processed inside your browser, on your own device, and is never sent to our servers.",
    },
  ];

  const comparisonRows = [
    {
      feature: "Container / Type",
      sourceValue: "Apple QuickTime Video (MOV)",
      targetValue: "MPEG-1 Layer 3 Audio (MP3)",
    },
    {
      feature: "Typical File Size",
      sourceValue: "Hundreds of MB or more (mostly video)",
      targetValue: "About 1–2.4 MB per minute (128–320 kbps)",
    },
    {
      feature: "Embedded Audio Codec",
      sourceValue: "Usually AAC, sometimes Linear PCM",
      targetValue: "MP3 via LAME (64–320 kbps)",
    },
    {
      feature: "Non-Apple Compatibility",
      sourceValue: "Often unsupported on older car stereos and USB players",
      targetValue: "Plays on nearly every device and platform",
    },
    {
      feature: "Processing Speed",
      sourceValue: "Video is skipped (-vn flag)",
      targetValue: "Only the audio is decoded and encoded",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        title="MOV to MP3 Converter - Apple QuickTime to MP3"
        description="Extract audio from iPhone MOV videos and QuickTime screen recordings for free. Files are processed in your browser and never uploaded."
        url="/mov-to-mp3"
        breadcrumbs={[{ label: "MOV to MP3", href: "/mov-to-mp3" }]}
        faqs={faqs}
        howTo={{
          name: "How to Extract MP3 from QuickTime MOV Videos",
          description: "Extract MP3 audio from an iPhone or Mac MOV video in three steps.",
          steps: [
            {
              name: "Upload MOV Video",
              text: "Select or drop your iPhone camera video or Mac screen capture into the converter.",
            },
            {
              name: "Choose a bitrate",
              text: "MP3 is already selected. Pick a bitrate, such as 192 kbps for everyday use or 320 kbps for music.",
            },
            {
              name: "Extract & Save",
              text: "Click Convert. The video is dropped and the audio is saved as an MP3 you can download.",
            },
          ],
        }}
      />

      <Breadcrumbs items={[{ label: "MOV to MP3", href: "/mov-to-mp3" }]} />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 border border-indigo-200 mb-3">
          <Film className="h-3.5 w-3.5" />
          <span>QuickTime Audio Extraction</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Convert QuickTime MOV to MP3 Online
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          Save the audio from QuickTime MOV files and iPhone videos as MP3. No watermark, no sign-up,
          and your video never leaves your device.
        </p>
      </div>

      <DirectAnswer
        question="How do I extract audio from an iPhone QuickTime (.mov) video?"
        answer="Open the MOV file in BrowserConvert. FFmpeg, running in your browser as WebAssembly, takes out the audio stream and converts it to MP3 on your device. Because the video frames are skipped, this is much quicker than a full video conversion, and nothing is uploaded. Files up to 1 GB are supported."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="mp3"
          acceptTypes="video/quicktime,.mov,video/*"
          dropzoneHeadline="Drop your QuickTime MOV video here to extract MP3"
          dropzoneSubheadline="iPhone videos, screen recordings and ProRes MOV • Processed in your browser"
        />
      </div>

      <AdSlot position="headerBanner" />

      {/* Comparison Table */}
      <ComparisonTable
        sourceName="Apple MOV Video"
        targetName="MP3 Audio Stream"
        rows={comparisonRows}
        caption="Apple MOV video vs. extracted MP3 audio"
      />

      {/* Guide */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs space-y-6">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900">
          Extracting Audio from iPhone & Mac MOV Recordings
        </h2>
        <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
          MOV is the container format Apple created for QuickTime. It is still the default for videos recorded on
          iPhones and iPads and for screen recordings made on a Mac. Saving the audio as MP3 makes it easy to share
          interviews, voice notes, rehearsals and webinar audio.
        </p>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="rounded-lg bg-slate-50 p-4 border border-slate-200">
            <h3 className="text-xs font-bold text-slate-900">Interviews filmed on iPhone</h3>
            <p className="mt-1 text-[11px] text-slate-500">
              Recorded an interview on camera? Turn it into an MP3 you can edit or publish as a podcast.
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4 border border-slate-200">
            <h3 className="text-xs font-bold text-slate-900">Mac Screen Recordings</h3>
            <p className="mt-1 text-[11px] text-slate-500">
              Turn Zoom, Teams or presentation screen captures into compact audio files.
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4 border border-slate-200">
            <h3 className="text-xs font-bold text-slate-900">Much smaller files</h3>
            <p className="mt-1 text-[11px] text-slate-500">
              A few minutes of speech fits in a few megabytes, and voices stay clear at 128 kbps or higher.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2 text-xs">
          <Link href="/mp4-to-mp3" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            MP4 to MP3
          </Link>
          <Link href="/audio-cutter" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            Audio Cutter & Trimmer
          </Link>
          <Link href="/audio-converter" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            All Audio Converters
          </Link>
        </div>
      </section>

      <RelatedConversions from="mov" to="mp3" currentSlug="mov-to-mp3" />

      {/* FAQs */}
      <section className="space-y-4 max-w-4xl mx-auto">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 text-center mb-6">
          Frequently Asked Questions About MOV to MP3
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
