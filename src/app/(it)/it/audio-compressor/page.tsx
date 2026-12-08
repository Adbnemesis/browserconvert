import React from "react";
import type { Metadata } from "next";
import { AudioCompressorTool } from "@/components/tools/AudioCompressorTool";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { Minimize2, HelpCircle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Comprimere Audio Online",
  description:
    "Comprimi audio gratis nel browser. Riduci file MP3, WAV, FLAC e M4A con 4 preset da 64 a 160 kbps in MP3, OPUS o M4A. Elaborazione locale, nessun upload.",
  alternates: {
    canonical: `${siteConfig.url}/it/audio-compressor`,
    languages: getHreflangAlternates("/audio-compressor"),
  },
  openGraph: {
    title: "Comprimere Audio Online",
    description: "Riduci le dimensioni di file MP3, WAV, FLAC e M4A nel browser con 4 preset da 64 a 160 kbps, senza caricamenti.",
    url: `${siteConfig.url}/it/audio-compressor`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "it_IT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Compressore Audio Online",
    description: "Comprimi file audio in MP3, OPUS o M4A da 64 a 160 kbps direttamente nel browser.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function ItalianAudioCompressorPage() {
  const faqs = [
    {
      q: "Di quanto si possono ridurre le dimensioni di un file audio?",
      a: "Lo strumento offre 4 preset di bitrate (64, 96, 128 e 160 kbps) con uscita in MP3, OPUS o M4A e non esegue la conversione in mono. I file non compressi come WAV si riducono spesso dell'85% o più, i FLAC di circa il 60–85% a seconda del preset, mentre un MP3 già compresso si riduce meno in base al bitrate iniziale.",
    },
    {
      q: "C'è perdita udibile di qualità sonora?",
      a: "La compressione abbassa il bitrate ed è sempre lossy, quindi comporta una perdita di qualità. I preset a 128 e 160 kbps sono adatti alla musica, 96 kbps funziona bene per parlato e podcast, mentre 64 kbps è pensato per la voce: la musica a 64 kbps può risultare più opaca e meno definita (OPUS regge meglio ai bitrate bassi).",
    },
    {
      q: "I miei file vengono caricati su qualche server?",
      a: "No. La compressione avviene localmente tramite WebAssembly nel tuo browser e i file non vengono mai caricati su alcun server.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SeoSchema
        locale="it"
        title="Comprimere Audio Online Gratis"
        description="Comprimi file MP3, WAV, FLAC e M4A in MP3, OPUS o M4A con preset da 64 a 160 kbps nel browser, senza caricamenti."
        url="/it/audio-compressor"
        breadcrumbs={[{ label: "Strumenti", href: "/it" }, { label: "Comprimi Audio", href: "/it/audio-compressor" }]}
        faqs={faqs}
        howTo={{
          name: "Come comprimere un file audio online",
          description: "Riduci qualsiasi traccia audio in tre semplici passaggi.",
          steps: [
            { name: "Seleziona il file", text: "Trascina il tuo file MP3, WAV, FLAC o M4A nel compressore." },
            { name: "Scegli preset e formato", text: "Seleziona uno dei 4 preset (64, 96, 128 o 160 kbps) e il formato di uscita (MP3, OPUS o M4A)." },
            { name: "Comprimi e Scarica", text: "Fai clic su Comprimi e scarica il file ridotto." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/it" },
          { label: "Comprimi Audio", href: "/it/audio-compressor" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <Minimize2 className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Ridurre peso audio</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Comprimere Audio Online Gratis
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Riduci le dimensioni di MP3, WAV, FLAC e M4A scegliendo tra 4 preset (64, 96, 128 o 160 kbps) in formato MP3, OPUS o M4A. Elaborazione locale nel browser.
        </p>
      </div>

      <DirectAnswer
        title="Ridurre le dimensioni dei file audio direttamente nel browser"
        lead="BrowserConvert ricodifica i file audio a un bitrate inferiore direttamente nella memoria del tuo dispositivo."
        body="Scegli tra i preset a 64, 96, 128 o 160 kbps (uscita MP3, OPUS o M4A) per preparare allegati email o file più leggeri senza caricare le tracce su server esterni."
        icon="sliders"
      />

      <AudioCompressorTool />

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
