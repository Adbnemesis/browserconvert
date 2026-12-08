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
  title: "Convertire FLAC in MP3 Online Gratis",
  description: "Converti FLAC in MP3 gratis nel browser. Trasforma file FLAC lossless in MP3 a 192 o 320 kbps per telefono e autoradio. Elaborazione locale, nessun upload.",
  alternates: {
    canonical: `${siteConfig.url}/it/flac-to-mp3`,
    languages: getHreflangAlternates("/flac-to-mp3"),
  },
  openGraph: {
    title: "Convertire FLAC in MP3 Online Gratis",
    description: "Converti FLAC in MP3 gratis nel browser. Trasforma file FLAC lossless in MP3 a 192 o 320 kbps per telefono e autoradio. Elaborazione locale, nessun upload.",
    url: `${siteConfig.url}/it/flac-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "it_IT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Convertire FLAC in MP3 Online Gratis",
    description: "Converti FLAC in MP3 gratis nel browser. Trasforma file FLAC lossless in MP3 a 192 o 320 kbps per telefono e autoradio. Elaborazione locale, nessun upload.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function IT_flac_to_mp3_Page() {
  const faqs = [
    {
        "q": "Perché convertire FLAC in MP3?",
        "a": "I file FLAC sono lossless ma occupano molto spazio (circa 20–40 MB per brano) e non sono supportati da diverse autoradio, lettori meno recenti e dall'app Musica di Apple. Un MP3 a 320 kbps occupa circa il 60–70% in meno e funziona su quasi tutti i dispositivi."
    },
    {
        "q": "Quale bitrate impostare per la conversione?",
        "a": "Il bitrate predefinito del convertitore è 192 kbps, un buon compromesso per risparmiare spazio. Poiché il FLAC è una sorgente lossless, se desideri la massima qualità MP3 seleziona 256 o 320 kbps nelle impostazioni. L'MP3 resta un formato lossy, ma a 192–320 kbps la maggior parte delle persone non avverte differenze all'ascolto."
    },
    {
        "q": "I file vengono caricati online su server esterni?",
        "a": "No, i file (fino a 1 GB ciascuno) vengono elaborati localmente nel browser tramite WebAssembly e non lasciano mai il dispositivo."
    }
];

  const comparisonRows = [
    {
        "feature": "Compressione",
        "sourceValue": "Lossless (senza perdita)",
        "targetValue": "Lossy (con perdita di dati)"
    },
    {
        "feature": "Bitrate tipico",
        "sourceValue": "Circa 700–1.100 kbps (qualità CD)",
        "targetValue": "192 kbps (predefinito) o 320 kbps"
    },
    {
        "feature": "Dimensione album",
        "sourceValue": "Circa 250–400 MB",
        "targetValue": "Circa 70–120 MB (~60–70% in meno a 320k)"
    },
    {
        "feature": "Compatibilità",
        "sourceValue": "Parziale su app Apple e autoradio",
        "targetValue": "Quasi tutti i dispositivi audio"
    }
];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="it"
        title="Convertire FLAC in MP3 Online Gratis - Da FLAC Lossless a MP3"
        description="Converti FLAC in MP3 gratis nel browser. Trasforma file FLAC lossless in MP3 a 192 o 320 kbps per telefono e autoradio. Elaborazione locale, nessun upload."
        url="/it/flac-to-mp3"
        breadcrumbs={[
          { label: "Convertitore", href: "/it" },
          { label: "FLAC a MP3", href: "/it/flac-to-mp3" }
        ]}
        faqs={faqs}
      />

      <Breadcrumbs
        items={[
          { label: "Convertitore", href: "/it" },
          { label: "FLAC a MP3", href: "/it/flac-to-mp3" }
        ]}
      />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 dark:bg-white/5 px-3 py-1 text-xs font-semibold text-brand-700 dark:text-brand-300 border border-brand-200/80 dark:border-white/10 mb-3">
          <FileAudio className="h-3.5 w-3.5" />
          <span>Lossless a MP3</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Convertire FLAC in MP3 Online Gratis
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
          Converti file FLAC lossless in MP3 fino a 320 kbps (predefinito 192 kbps), così la tua musica occupa meno spazio e si riproduce su iPhone, Android e autoradio.
        </p>
      </div>

      <DirectAnswer
        question="Come convertire FLAC in MP3 mantenendo una buona qualità?"
        answer="Apri il file FLAC in BrowserConvert e scegli 320 kbps nelle impostazioni (il valore predefinito è 192 kbps). L'MP3 è un formato lossy, quindi non è identico al FLAC, ma a 192–320 kbps la maggior parte delle persone non sente differenze all'ascolto e i file risultano circa il 60–70% più piccoli. Tutto è elaborato nel browser senza caricamenti."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="mp3"
          acceptTypes="audio/flac,.flac"
        />
      </div>

      <AdSlot position="headerBanner" />

      <ComparisonTable
        sourceName="FLAC (Lossless)"
        targetName="MP3 (192–320 kbps)"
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
