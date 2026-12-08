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
  title: "Convertire WAV in MP3 Gratis Online",
  description:
    "Converti WAV in MP3 gratis nel browser. Riduci i file WAV non compressi in MP3 da 64 a 320 kbps (fino a 1 GB per file). Elaborazione locale, nessun upload.",
  alternates: {
    canonical: `${siteConfig.url}/it/wav-to-mp3`,
    languages: getHreflangAlternates("/wav-to-mp3"),
  },
  openGraph: {
    title: "Convertire WAV in MP3 Gratis Online",
    description: "Converti registrazioni audio WAV in MP3 fino a 320 kbps nel browser, senza caricamenti su server.",
    url: `${siteConfig.url}/it/wav-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "it_IT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Convertitore WAV in MP3",
    description: "Converti file WAV in MP3 fino a 320 kbps nel browser. I file restano sul tuo dispositivo.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function ItalianWavToMp3Page() {
  const faqs = [
    {
      q: "Quanto spazio risparmio convertendo WAV in MP3?",
      a: "Un file WAV stereo a 16 bit e 44,1 kHz occupa circa 10,6 MB al minuto. Convertendolo in MP3 a 192 kbps (circa 1,4 MB/min) la dimensione si riduce di circa l'85%; a 320 kbps (circa 2,4 MB/min) il risparmio è intorno al 75–80%.",
    },
    {
      q: "Si nota la differenza sonora tra WAV e MP3 a 320 kbps?",
      a: "L'MP3 è un formato con perdita di dati (lossy), quindi una parte delle informazioni viene sempre rimossa. Tuttavia, a 192 o 320 kbps con il codec LAME la maggior parte delle persone non nota differenze su cuffie comuni o in auto. Per archiviazione o editing conviene conservare comunque il WAV originale.",
    },
    {
      q: "Qual è il miglior bitrate per convertire da WAV a MP3?",
      a: "Per l'ascolto quotidiano su smartphone, 192 kbps (predefinito) è un buon equilibrio tra spazio e qualità. Se desideri la massima qualità possibile in MP3 scegli 320 kbps nelle impostazioni; per il parlato bastano 96 o 128 kbps.",
    },
    {
      q: "Il convertitore funziona anche offline?",
      a: "Una volta caricati la pagina e il motore WebAssembly nel browser, la conversione avviene localmente nella memoria del tuo dispositivo (fino a 1 GB per file) senza inviare dati a server esterni.",
    },
  ];

  const comparisonRows = [
    { feature: "Tipo di compressione", sourceValue: "PCM lineare non compresso", targetValue: "Compressione con perdita (lossy)" },
    { feature: "Bitrate audio", sourceValue: "1.411 kbps (16 bit / 44,1 kHz stereo)", targetValue: "Da 64 kbps a 320 kbps (selezionabile)" },
    { feature: "Dimensione (Traccia 4 min)", sourceValue: "Circa 42 MB (16 bit / 44,1 kHz stereo)", targetValue: "Circa 4 MB – 9,6 MB (128–320 kbps)" },
    { feature: "Uso consigliato", sourceValue: "Registrazione, mixaggio, DAW, archiviazione", targetValue: "Smartphone, autoradio, condivisione" },
    { feature: "Compatibilità", sourceValue: "Ottima su computer; limitata su alcuni lettori datati", targetValue: "Quasi tutti i dispositivi e lettori audio" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="it"
        title="Convertire WAV in MP3 Gratis Online"
        description="Converti file WAV in MP3 da 64 a 320 kbps con elaborazione locale nel browser, senza caricamenti su server."
        url="/it/wav-to-mp3"
        breadcrumbs={[{ label: "Convertitore", href: "/it" }, { label: "WAV in MP3", href: "/it/wav-to-mp3" }]}
        faqs={faqs}
        howTo={{
          name: "Come convertire WAV in MP3 online",
          description: "Comprimi file WAV in MP3 in tre semplici passaggi.",
          steps: [
            { name: "Seleziona i file WAV", text: "Trascina le tue registrazioni WAV nel convertitore (fino a 1 GB per file)." },
            { name: "Imposta il bitrate", text: "Scegli 192 kbps (predefinito) o 320 kbps nelle impostazioni." },
            { name: "Scarica l'MP3", text: "Fai clic su Converti Tutto e scarica i file convertiti." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/it" },
          { label: "WAV in MP3", href: "/it/wav-to-mp3" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <FileAudio className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Compressione Audio WAV in MP3</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Convertire WAV in MP3 Gratis Online
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Comprimi file WAV non compressi in MP3 da 64 a 320 kbps (fino a 1 GB per file). Elaborazione locale nel browser, senza registrazione e senza caricamenti.
        </p>
      </div>

      <DirectAnswer
        title="Convertire WAV in MP3 nel browser senza caricare file"
        lead="BrowserConvert converte le tracce WAV direttamente nella memoria del tuo dispositivo."
        body="Grazie a WebAssembly e libmp3lame, la conversione viene eseguita localmente sul tuo dispositivo senza inviare nulla a server esterni. L'MP3 è un formato lossy, ma a 192–320 kbps la maggior parte degli ascoltatori non percepisce differenze rispetto al WAV."
        icon="music"
      />

      <Converter
        initialOutputFormat="mp3"
        acceptTypes={{ "audio/wav": [".wav"], "audio/x-wav": [".wav"] }}
        dropzoneHeadline="Trascina qui i tuoi file WAV"
        dropzoneSubheadline="oppure fai clic per selezionare i file WAV dal tuo dispositivo"
      />

      <AdSlot className="max-w-4xl mx-auto" />

      
      <ComparisonTable
        sourceFormat="WAV (Non compresso)"
        targetFormat="MP3 (Compresso)"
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
