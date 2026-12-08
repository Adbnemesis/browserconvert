import React from "react";
import type { Metadata } from "next";
import { Converter } from "@/components/converter/Converter";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { ComparisonTable } from "@/components/seo/ComparisonTable";
import { Film, HelpCircle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Convertire MOV in MP3 Online Gratis",
  description: "Converti QuickTime MOV in MP3 gratis nel browser. Estrai l'audio da video iPhone e registrazioni Mac (fino a 1 GB per file). Nessun caricamento.",
  alternates: {
    canonical: `${siteConfig.url}/it/mov-to-mp3`,
    languages: getHreflangAlternates("/mov-to-mp3"),
  },
  openGraph: {
    title: "Convertire MOV in MP3 Online Gratis",
    description: "Converti QuickTime MOV in MP3 gratis nel browser. Estrai l'audio da video iPhone e registrazioni Mac (fino a 1 GB per file). Nessun caricamento.",
    url: `${siteConfig.url}/it/mov-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "it_IT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Convertire MOV in MP3 Online Gratis",
    description: "Converti QuickTime MOV in MP3 gratis nel browser. Estrai l'audio da video iPhone e registrazioni Mac (fino a 1 GB per file). Nessun caricamento.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function IT_mov_to_mp3_Page() {
  const faqs = [
    {
        "q": "Posso estrarre l'audio da video pesanti in 4K?",
        "a": "Sì, fino al limite di 1 GB per file. BrowserConvert salta il flusso video ed elabora solo l'audio, risultando molto più veloce di una conversione video completa. Tieni presente che i video 4K o ProRes raggiungono rapidamente 1 GB, quindi le clip molto lunghe potrebbero dover essere tagliate prima."
    },
    {
        "q": "Perché convertire MOV in MP3?",
        "a": "I video MOV di iPhone e Mac occupano molto spazio e non sono sempre leggibili da autoradio o lettori non Apple. Se ti serve solo l'audio, l'MP3 è un formato lossy che occupa circa 1,4 MB al minuto a 192 kbps (dove la maggior parte delle persone non nota differenze all'ascolto) e funziona su quasi ogni dispositivo."
    },
    {
        "q": "I miei video privati vengono caricati online?",
        "a": "No, i file video vengono elaborati localmente nel tuo browser tramite WebAssembly e non vengono mai caricati su alcun server."
    }
];

  const comparisonRows = [
    {
        "feature": "Contenuto",
        "sourceValue": "Video QuickTime + Audio (in genere AAC o PCM)",
        "targetValue": "Solo traccia audio MP3 (lossy)"
    },
    {
        "feature": "Dimensioni tipiche",
        "sourceValue": "Centinaia di MB (soprattutto video; limite 1 GB)",
        "targetValue": "Circa 1–2,4 MB/min (128–320 kbps)"
    },
    {
        "feature": "Compatibilità",
        "sourceValue": "Spesso non supportato su vecchie autoradio",
        "targetValue": "Quasi tutti i dispositivi e lettori audio"
    }
];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="it"
        title="Convertire MOV in MP3 Online Gratis - Estrarre Audio da Video MOV"
        description="Converti QuickTime MOV in MP3 gratis nel browser. Estrai l'audio da video iPhone e registrazioni Mac (fino a 1 GB per file). Nessun caricamento."
        url="/it/mov-to-mp3"
        breadcrumbs={[
          { label: "Convertitore", href: "/it" },
          { label: "MOV a MP3", href: "/it/mov-to-mp3" }
        ]}
        faqs={faqs}
      />

      <Breadcrumbs
        items={[
          { label: "Convertitore", href: "/it" },
          { label: "MOV a MP3", href: "/it/mov-to-mp3" }
        ]}
      />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 dark:bg-white/5 px-3 py-1 text-xs font-semibold text-brand-700 dark:text-brand-300 border border-brand-200/80 dark:border-white/10 mb-3">
          <Film className="h-3.5 w-3.5" />
          <span>Video in audio</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Convertire MOV in MP3 Online Gratis
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
          Estrai la traccia audio in MP3 dai tuoi video QuickTime MOV di iPhone e Mac (fino a 1 GB per file). Elaborazione locale nel browser, senza caricamenti.
        </p>
      </div>

      <DirectAnswer
        question="Come estrarre l'audio da un video QuickTime MOV su iPhone o Mac?"
        answer="Trascina il file MOV (fino a 1 GB) su BrowserConvert. FFmpeg in WebAssembly estrae solo la traccia audio e la converte in MP3 (192 kbps predefinito, fino a 320 kbps) direttamente sul tuo dispositivo, senza caricare il video su alcun server."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="mp3"
          acceptTypes="video/quicktime,.mov"
        />
      </div>

      <AdSlot position="headerBanner" />

      <ComparisonTable
        sourceName="Video MOV QuickTime"
        targetName="Audio MP3"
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
