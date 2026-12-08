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
  title: "Convertire OGG in MP3 Online Gratis",
  description: "Converti OGG in MP3 gratis nel browser. Trasforma audio OGG Vorbis e note vocali OGG Opus in MP3 per iPhone e autoradio. Elaborazione locale, nessun upload.",
  alternates: {
    canonical: `${siteConfig.url}/it/ogg-to-mp3`,
    languages: getHreflangAlternates("/ogg-to-mp3"),
  },
  openGraph: {
    title: "Convertire OGG in MP3 Online Gratis",
    description: "Converti OGG in MP3 gratis nel browser. Trasforma audio OGG Vorbis e note vocali OGG Opus in MP3 per iPhone e autoradio. Elaborazione locale, nessun upload.",
    url: `${siteConfig.url}/it/ogg-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "it_IT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Convertire OGG in MP3 Online Gratis",
    description: "Converti OGG in MP3 gratis nel browser. Trasforma audio OGG Vorbis e note vocali OGG Opus in MP3 per iPhone e autoradio. Elaborazione locale, nessun upload.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function IT_ogg_to_mp3_Page() {
  const faqs = [
    {
        "q": "Perché l'iPhone non apre i file OGG?",
        "a": "iPhone e molte autoradio non supportano nativamente i file .ogg, che possono contenere audio Vorbis (comune nei videogiochi) oppure Opus (come nelle note vocali di WhatsApp). BrowserConvert gestisce entrambi e li converte in MP3 riproducibile su quasi ogni dispositivo."
    },
    {
        "q": "La qualità audio viene compromessa?",
        "a": "L'MP3 è un formato con perdita di dati (lossy), quindi ricodificare un file OGG (anch'esso lossy) comporta una leggera perdita ulteriore. A 192 o 320 kbps la maggior parte delle persone non avverte differenze all'ascolto; per note vocali bastano 96 o 128 kbps."
    },
    {
        "q": "I file audio vengono trasmessi su internet?",
        "a": "No, la conversione avviene localmente nel browser (fino a 1 GB per file) e i file non vengono mai caricati su alcun server."
    }
];

  const comparisonRows = [
    {
        "feature": "Compatibilità",
        "sourceValue": "Parziale su dispositivi consumer e autoradio",
        "targetValue": "Quasi tutti i dispositivi audio"
    },
    {
        "feature": "Supporto Apple",
        "sourceValue": "Non supportato nell'app Musica di Apple",
        "targetValue": "Supportato su iOS e macOS"
    }
];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="it"
        title="Convertire OGG in MP3 Online Gratis - OGG Vorbis e Opus in MP3"
        description="Converti OGG in MP3 gratis nel browser. Trasforma audio OGG Vorbis e note vocali OGG Opus in MP3 per iPhone e autoradio. Elaborazione locale, nessun upload."
        url="/it/ogg-to-mp3"
        breadcrumbs={[
          { label: "Convertitore", href: "/it" },
          { label: "OGG a MP3", href: "/it/ogg-to-mp3" }
        ]}
        faqs={faqs}
      />

      <Breadcrumbs
        items={[
          { label: "Convertitore", href: "/it" },
          { label: "OGG a MP3", href: "/it/ogg-to-mp3" }
        ]}
      />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 dark:bg-white/5 px-3 py-1 text-xs font-semibold text-brand-700 dark:text-brand-300 border border-brand-200/80 dark:border-white/10 mb-3">
          <FileAudio className="h-3.5 w-3.5" />
          <span>OGG a MP3</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Convertire OGG in MP3 Online Gratis
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
          Converti file .ogg (Vorbis o note vocali WhatsApp in Opus) in MP3 per ascoltarli su quasi ogni smartphone, iPhone o autoradio. Elaborazione locale nel browser.
        </p>
      </div>

      <DirectAnswer
        question="Come riprodurre tracce OGG su iPhone e autoradio?"
        answer="Converti il file OGG (Vorbis o Opus, come le note vocali WhatsApp) in MP3 con BrowserConvert. iPhone e molte autoradio non leggono i file .ogg, mentre l'MP3 funziona su quasi tutti i dispositivi. Tutto è elaborato localmente nel browser senza caricamenti."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="mp3"
          acceptTypes="audio/ogg,audio/vorbis,.ogg"
        />
      </div>

      <AdSlot position="headerBanner" />

      <ComparisonTable
        sourceName="OGG (Vorbis / Opus)"
        targetName="MP3"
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
