import React from "react";
import type { Metadata } from "next";
import { Converter } from "@/components/converter/Converter";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { ComparisonTable } from "@/components/seo/ComparisonTable";
import { FileAudio, HelpCircle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Convertire MP3 in WAV Online Gratis",
  description: "Converti MP3 in WAV gratis nel browser. Decodifica file MP3 in WAV PCM a 16 bit non compresso per DAW, editor audio e DJ. Elaborazione locale, nessun upload.",
  alternates: {
    canonical: `${siteConfig.url}/it/mp3-to-wav`,
    languages: getHreflangAlternates("/mp3-to-wav"),
  },
  openGraph: {
    title: "Convertire MP3 in WAV Online Gratis",
    description: "Converti MP3 in WAV gratis nel browser. Decodifica file MP3 in WAV PCM a 16 bit non compresso per DAW, editor audio e DJ. Elaborazione locale, nessun upload.",
    url: `${siteConfig.url}/it/mp3-to-wav`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "it_IT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Convertire MP3 in WAV Online Gratis",
    description: "Converti MP3 in WAV gratis nel browser. Decodifica file MP3 in WAV PCM a 16 bit non compresso per DAW, editor audio e DJ. Elaborazione locale, nessun upload.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function IT_mp3_to_wav_Page() {
  const faqs = [
    {
        "q": "La conversione restituisce la qualità originaria prima dell'MP3?",
        "a": "No. I dati scartati quando l'MP3 è stato creato non possono essere recuperati: il WAV suona uguale all'MP3 di partenza, ma lavorare su WAV evita ulteriori perdite durante tagli e salvataggi ripetuti."
    },
    {
        "q": "Quali sono le caratteristiche e le dimensioni del WAV generato?",
        "a": "BrowserConvert esporta file WAV PCM a 16 bit mantenendo la frequenza di campionamento originale, a meno che tu non la cambi nelle impostazioni. Un WAV stereo a 16 bit e 44,1 kHz occupa circa 10,6 MB al minuto: un MP3 da 5 MB a 128 kbps diventa circa 55 MB in WAV."
    },
    {
        "q": "I file vengono caricati su server remoti?",
        "a": "No, la conversione viene elaborata localmente nel browser (fino a 1 GB per file) e i tuoi file non vengono mai caricati su alcun server."
    }
];

  const comparisonRows = [
    {
        "feature": "Codifica audio",
        "sourceValue": "MP3 con perdita (lossy)",
        "targetValue": "PCM a 16 bit non compresso (sample rate originale)"
    },
    {
        "feature": "Dimensione (brano ~5 min)",
        "sourceValue": "Circa 5 MB (a 128 kbps)",
        "targetValue": "Circa 55 MB (~10,6 MB/min a 44,1 kHz stereo)"
    },
    {
        "feature": "Editing in DAW",
        "sourceValue": "Richiede decodifica e perde qualità a ogni riesportazione",
        "targetValue": "Nessuna decodifica e nessuna perdita ulteriore"
    }
];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="it"
        title="Convertire MP3 in WAV Online Gratis - Decodifica MP3 in WAV 16 bit"
        description="Converti MP3 in WAV gratis nel browser. Decodifica file MP3 in WAV PCM a 16 bit non compresso per DAW, editor audio e DJ. Elaborazione locale, nessun upload."
        url="/it/mp3-to-wav"
        breadcrumbs={[
          { label: "Convertitore", href: "/it" },
          { label: "MP3 a WAV", href: "/it/mp3-to-wav" }
        ]}
        faqs={faqs}
      />

      <Breadcrumbs
        items={[
          { label: "Convertitore", href: "/it" },
          { label: "MP3 a WAV", href: "/it/mp3-to-wav" }
        ]}
      />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 dark:bg-white/5 px-3 py-1 text-xs font-semibold text-brand-700 dark:text-brand-300 border border-brand-200/80 dark:border-white/10 mb-3">
          <FileAudio className="h-3.5 w-3.5" />
          <span>Decompressione per DAW</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Convertire MP3 in WAV Online Gratis
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
          Decodifica file MP3 in WAV PCM a 16 bit non compresso (alla frequenza di campionamento originale) per DAW, console DJ e montaggio. Elaborazione locale nel browser.
        </p>
      </div>

      <DirectAnswer
        question="Perché convertire MP3 in WAV e la qualità migliora?"
        answer="No, la conversione non ripristina la qualità persa nell'MP3. Decodifica però l'audio in WAV PCM a 16 bit non compresso (mantenendo la frequenza originale se non modificata), utile per DAW, sampler e lettori DJ ed evita nuove perdite nei salvataggi successivi."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="wav"
          acceptTypes="audio/mpeg,audio/mp3,.mp3"
        />
      </div>

      <AdSlot position="headerBanner" />

      <ComparisonTable
        sourceName="MP3 (Compresso)"
        targetName="WAV (Non compresso)"
        rows={comparisonRows}
      />

      <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121215] p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-6">
          <HelpCircle className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          <h2 className="text-lg sm:text-xl font-medium text-slate-900 dark:text-zinc-100">
            FAQ
          </h2>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-white/5">
          {faqs.map((faq, i) => (
            <div key={i} className="py-4 first:pt-0 last:pb-0">
              <h3 className="text-sm font-medium text-slate-900 dark:text-zinc-200">
                {faq.q}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
