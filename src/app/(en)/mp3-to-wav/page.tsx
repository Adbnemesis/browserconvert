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
import { FileAudio, HelpCircle, CheckCircle2, AlertTriangle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "MP3 to WAV Converter",
  description:
    "Convert MP3 to WAV free in your browser. Decode MP3 audio into standard 16-bit PCM WAV for DAWs, editing software and DJ gear. Nothing is uploaded.",
  alternates: {
    canonical: `${siteConfig.url}/mp3-to-wav`,
    languages: getHreflangAlternates("/mp3-to-wav"),
  },
  openGraph: {
    title: "MP3 to WAV Converter",
    description: "Decode MP3 audio into uncompressed 16-bit PCM WAV for DAWs and audio editing, right in your browser.",
    url: `${siteConfig.url}/mp3-to-wav`,
    images: [`${siteConfig.url}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: "MP3 to WAV Converter",
    description: "Decode MP3 audio into uncompressed 16-bit PCM WAV for DAWs. Files stay on your device.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function Mp3ToWavPage() {
  const faqs = [
    {
      q: "Does converting MP3 to WAV improve the audio quality?",
      a: "No. MP3 is lossy: when the MP3 was made, detail was permanently thrown away (often everything above about 16 kHz, plus sounds masked by louder ones). Converting to WAV decodes what's left into uncompressed PCM, but it can't bring back what's gone.",
    },
    {
      q: "Why should I convert MP3 to WAV if the quality does not improve?",
      a: "Some software and hardware works better with WAV. DAWs such as Pro Tools or FL Studio don't have to decode WAV on the fly, some older CDJs and samplers have trouble with variable-bitrate MP3s, and editing in WAV means you don't add a new round of MP3 loss every time you export.",
    },
    {
      q: "Why is the converted WAV file so much larger than my MP3?",
      a: "A 16-bit, 44.1 kHz stereo WAV takes about 10.6 MB per minute because it stores every sample without compression. A 5 MB MP3 at 128 kbps (about 5 minutes) becomes a WAV of roughly 55 MB. That's normal.",
    },
  ];

  const comparisonRows = [
    {
      feature: "Encoding",
      sourceValue: "MP3 (lossy)",
      targetValue: "16-bit PCM (uncompressed)",
    },
    {
      feature: "Bitrate",
      sourceValue: "Usually 128 kbps to 320 kbps",
      targetValue: "1,411.2 kbps at 44.1 kHz stereo (CD quality)",
    },
    {
      feature: "File Size",
      sourceValue: "About 1–2.4 MB per minute",
      targetValue: "About 10.6 MB per minute",
    },
    {
      feature: "In a DAW",
      sourceValue: "Decoded on the fly during playback",
      targetValue: "No decoding needed; fast seeking",
    },
    {
      feature: "Repeated Editing",
      sourceValue: "Each re-export to MP3 adds more loss",
      targetValue: "Edits and re-saves add no further loss",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        title="MP3 to WAV Converter - Decode MP3 to 16-bit PCM WAV"
        description="Convert MP3 to WAV for free. Files are processed in your browser and never uploaded."
        url="/mp3-to-wav"
        breadcrumbs={[{ label: "MP3 to WAV", href: "/mp3-to-wav" }]}
        faqs={faqs}
        howTo={{
          name: "How to Convert MP3 to 16-bit WAV",
          description: "Decode MP3 audio into uncompressed PCM WAV in three steps.",
          steps: [
            {
              name: "Add MP3 Files",
              text: "Select or drag your MP3 files into the converter.",
            },
            {
              name: "Check the Output",
              text: "WAV is already selected. Output is 16-bit PCM at the original sample rate unless you change it in Advanced Settings.",
            },
            {
              name: "Convert & Download",
              text: "Click Convert, then download your WAV file.",
            },
          ],
        }}
      />

      <Breadcrumbs items={[{ label: "MP3 to WAV", href: "/mp3-to-wav" }]} />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1 text-xs font-semibold text-amber-700 border border-amber-200 mb-3">
          <FileAudio className="h-3.5 w-3.5" />
          <span>MP3 to Uncompressed WAV</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Convert MP3 to WAV Online Free
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 leading-relaxed">
          Turn MP3 files into standard 16-bit PCM WAV for DAWs, audio editors and DJ equipment.
          Everything is processed in your browser, so your files aren't uploaded.
        </p>
      </div>

      <DirectAnswer
        question="Why convert MP3 to WAV, and does it restore lost quality?"
        answer="It doesn't restore anything. Converting MP3 to WAV decodes the lossy audio into uncompressed 16-bit PCM, so detail removed when the MP3 was made stays gone. It's still useful: some DAWs, DJ players and samplers prefer WAV, and editing in WAV avoids adding more MP3 loss each time you export. BrowserConvert does the conversion in your browser."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="wav"
          acceptTypes="audio/mpeg,audio/mp3,.mp3"
          dropzoneHeadline="Drop your MP3 audio files here to convert to WAV"
          dropzoneSubheadline="Outputs 16-bit uncompressed PCM WAV • Processed in your browser"
        />
      </div>

      <AdSlot position="headerBanner" />

      {/* Comparison Table */}
      <ComparisonTable
        sourceName="MP3 (Compressed Audio)"
        targetName="WAV (Uncompressed PCM)"
        rows={comparisonRows}
        caption="Compressed MP3 vs. uncompressed WAV"
      />

      {/* Honest Technical Explanation */}
      <section className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-10 shadow-xs space-y-6">
        <div className="rounded-xl border border-amber-200 bg-amber-50/70 p-4 text-xs text-amber-900 flex items-start gap-3">
          <AlertTriangle className="h-5 w-5 text-amber-600 shrink-0 mt-0.5" />
          <div>
            <h3 className="font-bold text-amber-950">A note on quality and file size</h3>
            <p className="mt-1 leading-relaxed text-amber-800">
              Converting an MP3 to WAV does <strong>not</strong> bring back the quality of the original recording. The WAV will sound the same as the MP3, just in a much bigger file. It's worth doing when a video editor, DAW, game engine or sampler you use works better with uncompressed audio.
            </p>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-2">
          <div className="rounded-lg bg-slate-50 p-4 border border-slate-200">
            <h3 className="text-xs font-bold text-slate-900">No extra loss while editing</h3>
            <p className="mt-1 text-[11px] text-slate-500">
              Working in WAV means repeated cuts and re-saves don't stack up more compression artifacts.
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4 border border-slate-200">
            <h3 className="text-xs font-bold text-slate-900">DAW & DJ Compatibility</h3>
            <p className="mt-1 text-[11px] text-slate-500">
              Avoids the seeking and playback problems some samplers and older DJ players have with MP3.
            </p>
          </div>
          <div className="rounded-lg bg-slate-50 p-4 border border-slate-200">
            <h3 className="text-xs font-bold text-slate-900">No decoding needed</h3>
            <p className="mt-1 text-[11px] text-slate-500">
              PCM audio plays without being decoded, which is handy for short game sound effects.
            </p>
          </div>
        </div>

        <div className="pt-4 border-t border-slate-100 flex flex-wrap gap-2 text-xs">
          <Link href="/wav-to-mp3" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            WAV to MP3 Converter
          </Link>
          <Link href="/flac-to-mp3" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            FLAC to MP3 Converter
          </Link>
          <Link href="/audio-merger" className="rounded-lg bg-slate-50 px-3 py-1.5 font-medium text-slate-700 hover:bg-slate-100 hover:text-brand-600 border border-slate-200">
            Audio Merger
          </Link>
        </div>
      </section>

      <RelatedConversions from="mp3" to="wav" currentSlug="mp3-to-wav" />

      {/* FAQs */}
      <section className="space-y-4 max-w-4xl mx-auto">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 text-center mb-6">
          Frequently Asked Questions About MP3 to WAV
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
