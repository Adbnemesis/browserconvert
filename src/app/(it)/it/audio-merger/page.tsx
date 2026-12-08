import React from "react";
import type { Metadata } from "next";
import { AudioMergerTool } from "@/components/tools/AudioMergerTool";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { Combine, HelpCircle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Unire File Audio Online",
  description:
    "Unisci file audio gratis nel browser. Combina più tracce in sequenza e salva in MP3 (192 kbps), WAV 16 bit o M4A AAC (192 kbps). Nessun upload su server.",
  alternates: {
    canonical: `${siteConfig.url}/it/audio-merger`,
    languages: getHreflangAlternates("/audio-merger"),
  },
  openGraph: {
    title: "Unire File Audio Online",
    description: "Unisci più tracce audio in sequenza e salva in MP3 (192 kbps), WAV 16 bit o M4A AAC (192 kbps) nel browser.",
    url: `${siteConfig.url}/it/audio-merger`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "it_IT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Unire File Audio Online",
    description: "Unisci file audio in MP3, WAV o M4A direttamente nel browser, senza caricamenti.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function ItalianAudioMergerPage() {
  const faqs = [
    {
      q: "Quanti file audio posso unire e vengono aggiunte pause tra le tracce?",
      a: "Non c'è un limite fisso al numero di tracce, ma il totale dipende dalla memoria del browser (fino a 1 GB per file). Le tracce vengono unite una dopo l'altra senza aggiungere pause, mantenendo però l'eventuale silenzio già presente all'inizio o alla fine dei file originali.",
    },
    {
      q: "Posso combinare formati differenti (es. MP3 e WAV)?",
      a: "Sì. Puoi mescolare formati diversi come MP3, WAV, M4A, FLAC o OGG. FFmpeg li decodifica, li unisce in sequenza e salva il risultato in MP3 (192 kbps), WAV PCM a 16 bit oppure M4A AAC (192 kbps).",
    },
    {
      q: "I miei file audio vengono caricati su qualche server?",
      a: "No. Tutto il processo si svolge localmente nel tuo browser tramite WebAssembly, senza caricare file su server esterni.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SeoSchema
        locale="it"
        title="Unire File Audio Online Gratis"
        description="Unisci più tracce audio in un unico file MP3 (192 kbps), WAV 16 bit o M4A AAC (192 kbps) nel browser, senza caricamenti."
        url="/it/audio-merger"
        breadcrumbs={[{ label: "Strumenti", href: "/it" }, { label: "Unisci Audio", href: "/it/audio-merger" }]}
        faqs={faqs}
        howTo={{
          name: "Come unire file audio online",
          description: "Unisci i tuoi brani in tre semplici passaggi.",
          steps: [
            { name: "Aggiungi i file", text: "Trascina due o più file audio nello strumento." },
            { name: "Ordina e scegli il formato", text: "Disponi i brani nell'ordine desiderato e scegli MP3 (192 kbps), WAV 16 bit o M4A AAC (192 kbps)." },
            { name: "Unisci e Scarica", text: "Fai clic su Unisci Tracce e scarica il file completo." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/it" },
          { label: "Unisci Audio", href: "/it/audio-merger" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <Combine className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Combinare tracce audio</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Unire File Audio Online Gratis
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Combina più tracce audio in sequenza senza aggiungere pause e salva in MP3 (192 kbps), WAV 16 bit o M4A AAC (192 kbps). Elaborazione locale nel browser.
        </p>
      </div>

      <DirectAnswer
        title="Unire file audio online senza caricamenti su server"
        lead="BrowserConvert unisce i tuoi file audio in sequenza localmente grazie a WebAssembly."
        body="Ogni traccia inizia subito dopo la precedente senza pause aggiunte, mantenendo eventuali silenzi già presenti nei file originali. L'uscita viene salvata in MP3 192 kbps, WAV 16 bit o M4A AAC 192 kbps senza caricare file su server esterni."
        icon="sliders"
      />

      <AudioMergerTool />

      <AdSlot className="max-w-3xl mx-auto" />

      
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
