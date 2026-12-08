import React from "react";
import type { Metadata } from "next";
import { AudioCutterTool } from "@/components/tools/AudioCutterTool";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { Scissors, HelpCircle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Tagliare Audio Online",
  description:
    "Taglia audio gratis nel browser. Ritaglia MP3, WAV, M4A e FLAC a scatti di 0,5 secondi con anteprima di riproduzione. Elaborazione locale, nessun upload.",
  alternates: {
    canonical: `${siteConfig.url}/it/audio-cutter`,
    languages: getHreflangAlternates("/audio-cutter"),
  },
  openGraph: {
    title: "Tagliare Audio Online",
    description: "Ritaglia file audio a scatti di mezzo secondo nel browser con anteprima di riproduzione, senza caricamenti su server.",
    url: `${siteConfig.url}/it/audio-cutter`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "it_IT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tagliare Audio Online",
    description: "Ritaglia tracce audio a scatti di 0,5 s con anteprima di riproduzione. Elaborazione locale nel browser.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function ItalianAudioCutterPage() {
  const faqs = [
    {
      q: "Come funziona il taglio audio senza caricare file su un server?",
      a: "Tutto avviene nel tuo browser: il player nativo riproduce l'anteprima della selezione, mentre FFmpeg in WebAssembly ritaglia e ricodifica l'intervallo scelto (a scatti di 0,5 secondi) nella memoria del tuo dispositivo, senza caricare il file su alcun server.",
    },
    {
      q: "Posso tagliare file musicali da smartphone?",
      a: "Sì. L'interfaccia funziona su Safari per iOS e Chrome per Android con cursori e campi numerici adatti al touch; file molto lunghi possono richiedere più tempo sui dispositivi datati.",
    },
    {
      q: "Quali formati audio posso tagliare?",
      a: "Puoi ritagliare file MP3, WAV, M4A, FLAC, OGG e AAC. Lo strumento ricodifica il brano tagliato (non è un taglio lossless): i file WAV restano WAV non compressi, gli M4A restano M4A e gli altri formati vengono salvati in MP3.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SeoSchema
        locale="it"
        title="Tagliare Audio Online Gratis"
        description="Ritaglia file MP3, WAV, M4A e FLAC a scatti di 0,5 secondi con anteprima di riproduzione nel browser, senza caricamenti."
        url="/it/audio-cutter"
        breadcrumbs={[{ label: "Strumenti", href: "/it" }, { label: "Taglia Audio", href: "/it/audio-cutter" }]}
        faqs={faqs}
        howTo={{
          name: "Come tagliare un file audio online",
          description: "Ritaglia il tuo audio in tre semplici passaggi.",
          steps: [
            { name: "Seleziona il file", text: "Trascina il tuo file audio MP3, WAV, M4A, FLAC o OGG nello strumento." },
            { name: "Imposta inizio e fine", text: "Regola i cursori o inserisci inizio e fine in scatti di mezzo secondo (0,5 s) e ascolta l'anteprima." },
            { name: "Ritaglia e Scarica", text: "Fai clic su Ritaglia e scarica il frammento ricodificato." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/it" },
          { label: "Taglia Audio", href: "/it/audio-cutter" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <Scissors className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Editing Audio nel Browser</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Tagliare Audio Online Gratis
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Ritaglia tracce MP3, WAV, M4A e FLAC a scatti di mezzo secondo (0,5 s) con anteprima di riproduzione. Elaborazione locale nel browser, nessun caricamento.
        </p>
      </div>

      <DirectAnswer
        title="Tagliare file audio nel browser senza caricamenti"
        lead="BrowserConvert offre l'anteprima di riproduzione nel browser e ritaglia l'audio localmente con FFmpeg in WebAssembly."
        body="Imposta inizio e fine in scatti di 0,5 secondi, verifica la selezione con l'anteprima audio e salva il frammento ricodificato. Il file resta sul tuo dispositivo e non viene mai caricato su server esterni."
        icon="sliders"
      />

      <AudioCutterTool />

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
