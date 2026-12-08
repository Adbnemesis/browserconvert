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
  title: "Convertire MP4 in MP3 Gratis Online",
  description:
    "Converti MP4 in MP3 gratis nel browser. Estrai l'audio da video MP4 fino a 320 kbps (file fino a 1 GB). Elaborazione locale, nessun caricamento.",
  alternates: {
    canonical: `${siteConfig.url}/it/mp4-to-mp3`,
    languages: getHreflangAlternates("/mp4-to-mp3"),
  },
  openGraph: {
    title: "Convertire MP4 in MP3 Gratis Online",
    description: "Estrai l'audio da video MP4 in MP3 fino a 320 kbps nel tuo browser, senza caricare file su alcun server.",
    url: `${siteConfig.url}/it/mp4-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "it_IT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Convertitore MP4 in MP3",
    description: "Estrai audio MP3 da video MP4 direttamente nel browser. I file restano sul tuo dispositivo.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function ItalianMp4ToMp3Page() {
  const faqs = [
    {
      q: "La conversione da MP4 a MP3 riduce la qualità sonora?",
      a: "Un po'. L'audio nei video MP4 è in genere già compresso in AAC (a volte MP3 o AC-3) e l'MP3 è un formato con perdita di dati (lossy), quindi la ricodifica con libmp3lame comporta una leggera perdita ulteriore. A 192 o 320 kbps la maggior parte delle persone non nota differenze all'ascolto.",
    },
    {
      q: "Il mio video MP4 viene caricato su qualche server?",
      a: "No. Tutto il processo avviene localmente nel browser tramite WebAssembly. Il file video non esce mai dal tuo dispositivo e non viene inviato a server esterni.",
    },
    {
      q: "Posso estrarre audio da file video 4K pesanti?",
      a: "Sì, purché il file non superi il limite di 1 GB per file. I fotogrammi video vengono saltati e viene elaborata solo la traccia audio, quindi la conversione è molto più rapida rispetto a una conversione video completa, anche se file molto grandi possono risultare più lenti su smartphone o PC datati.",
    },
    {
      q: "Funziona anche su smartphone e tablet?",
      a: "Sì. Puoi convertire i video MP4 registrati con lo smartphone direttamente in Safari su iPhone o Chrome su Android.",
    },
  ];

  const comparisonRows = [
    { feature: "Tipo di contenuto", sourceValue: "Video + Audio (in genere AAC, a volte MP3 o AC-3)", targetValue: "Solo Audio (MP3 lossy, codec LAME)" },
    { feature: "Dimensione tipica (5 min)", sourceValue: "50 MB – 200 MB (secondo la risoluzione)", targetValue: "Circa 5 MB – 12 MB (128–320 kbps)" },
    { feature: "Compatibilità", sourceValue: "Player video, browser, Smart TV", targetValue: "Quasi tutti i dispositivi audio e autoradio" },
    { feature: "Uso ideale", sourceValue: "Guardare filmati, video tutorial, clip", targetValue: "Ascoltare musica, podcast, note vocali" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="it"
        title="Convertire MP4 in MP3 Gratis Online"
        description="Estrai tracce audio da video MP4 nel tuo browser fino a 320 kbps. Elaborazione locale, senza caricamenti su server."
        url="/it/mp4-to-mp3"
        breadcrumbs={[{ label: "Convertitore", href: "/it" }, { label: "MP4 in MP3", href: "/it/mp4-to-mp3" }]}
        faqs={faqs}
        howTo={{
          name: "Come convertire MP4 in MP3 online",
          description: "Estrai l'audio da qualsiasi video MP4 in tre semplici passaggi.",
          steps: [
            { name: "Seleziona il video", text: "Trascina il tuo video MP4 nel convertitore (fino a 1 GB per file)." },
            { name: "Scegli il bitrate", text: "Seleziona un bitrate come 192 kbps (predefinito) o 320 kbps nelle impostazioni." },
            { name: "Scarica l'MP3", text: "Fai clic su Converti e scarica il file audio convertito." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/it" },
          { label: "MP4 in MP3", href: "/it/mp4-to-mp3" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <Film className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Estrazione Video in Audio</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Convertire MP4 in MP3 Gratis Online
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Estrai l'audio dai tuoi video MP4 in MP3 fino a 320 kbps (file fino a 1 GB). Elaborazione locale nel browser, mai caricato su alcun server.
        </p>
      </div>

      <DirectAnswer
        title="Come estrarre audio da MP4 senza caricarlo su Internet"
        lead="BrowserConvert separa la traccia sonora dal tuo video MP4 direttamente all'interno del tuo browser."
        body="Grazie a FFmpeg eseguito in WebAssembly, la traccia audio viene estratta localmente sul tuo dispositivo (fino a 1 GB per file), senza caricare il video su server esterni."
        icon="film"
      />

      <Converter
        initialOutputFormat="mp3"
        acceptTypes={{ "video/mp4": [".mp4"], "video/*": [".mov", ".mkv", ".webm"] }}
        dropzoneHeadline="Trascina qui i tuoi video MP4"
        dropzoneSubheadline="oppure fai clic per selezionare i video dal tuo dispositivo"
      />

      <AdSlot className="max-w-4xl mx-auto" />

      
      <ComparisonTable
        sourceFormat="MP4 (Video)"
        targetFormat="MP3 (Audio)"
        rows={comparisonRows}
      />

      <div className="max-w-3xl mx-auto space-y-6 pt-6 border-t border-slate-200/60 dark:border-white/5">
        <div className="flex items-center gap-2 text-slate-900 dark:text-zinc-100 font-semibold text-lg">
          <HelpCircle className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          <h2>Domande Frequenti (FAQ)</h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq) => (
            <div key={faq.q} className="rounded-xl border border-slate-200/80 dark:border-white/10 bg-white dark:bg-[#121215] p-5 shadow-xs">
              <h3 className="text-sm font-semibold text-slate-900 dark:text-zinc-100">{faq.q}</h3>
              <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">{faq.a}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
