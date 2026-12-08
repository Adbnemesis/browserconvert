import React from "react";
import type { Metadata } from "next";
import { AudioSpeedTool } from "@/components/tools/AudioSpeedTool";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { FastForward, HelpCircle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Cambiare Velocità Audio",
  description:
    "Cambia velocità audio gratis nel browser. Scegli tra 6 preset da 0.5x a 2.0x mantenendo la tonalità originale con FFmpeg. Elaborazione locale, nessun upload.",
  alternates: {
    canonical: `${siteConfig.url}/it/audio-speed-changer`,
    languages: getHreflangAlternates("/audio-speed-changer"),
  },
  openGraph: {
    title: "Cambiare Velocità Audio",
    description: "Accelera o rallenta file audio scegliendo un preset da 0.5x a 2.0x direttamente nel browser, senza caricamenti.",
    url: `${siteConfig.url}/it/audio-speed-changer`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "it_IT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cambiare Velocità Audio",
    description: "Accelera o rallenta file audio con preset da 0.5x a 2.0x direttamente nel browser.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function ItalianAudioSpeedChangerPage() {
  const faqs = [
    {
      q: "La tonalità (pitch) cambia quando accelero o rallento il brano?",
      a: "No. Lo strumento usa il filtro atempo di FFmpeg con 6 preset fissi (0.5x, 0.75x, 1.0x, 1.25x, 1.5x e 2.0x), modificando il ritmo senza alterare la tonalità di base. Alle velocità estreme (0.5x e 2.0x) possono comunque comparire leggeri artefatti, soprattutto sulla musica.",
    },
    {
      q: "I miei file audio vengono caricati su qualche server?",
      a: "No. L'elaborazione avviene localmente nel tuo browser tramite WebAssembly e i file non vengono mai caricati su alcun server.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SeoSchema
        locale="it"
        title="Cambiare Velocità Audio Online Gratis"
        description="Accelera o rallenta file audio con preset da 0.5x a 2.0x tramite FFmpeg atempo direttamente nel browser, senza caricamenti."
        url="/it/audio-speed-changer"
        breadcrumbs={[{ label: "Strumenti", href: "/it" }, { label: "Cambia Velocità", href: "/it/audio-speed-changer" }]}
        faqs={faqs}
        howTo={{
          name: "Come modificare la velocità audio online",
          description: "Regola il tempo di riproduzione in tre semplici passaggi.",
          steps: [
            { name: "Seleziona il file", text: "Trascina il tuo file audio nello strumento." },
            { name: "Scegli un preset di velocità", text: "Seleziona una delle velocità preimpostate: 0.5x, 0.75x, 1.0x, 1.25x, 1.5x o 2.0x." },
            { name: "Scarica", text: "Fai clic su Applica Velocità e scarica il file modificato." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Home", href: "/it" },
          { label: "Cambia Velocità", href: "/it/audio-speed-changer" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <FastForward className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Regolare il tempo audio</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Cambiare Velocità Audio Online Gratis
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Accelera o rallenta l'audio scegliendo tra 6 preset (0.5x, 0.75x, 1.0x, 1.25x, 1.5x, 2.0x) mantenendo la tonalità originale. Elaborazione locale nel browser.
        </p>
      </div>

      <DirectAnswer
        title="Regolare il tempo audio online senza upload su server"
        lead="BrowserConvert adatta il tempo di riproduzione direttamente nella memoria del tuo dispositivo."
        body="Scegli uno dei preset da 0.5x a 2.0x (basati sul filtro atempo di FFmpeg) per velocizzare lezioni e audiolibri o rallentare passaggi musicali, senza inviare file su server esterni. A 0.5x e 2.0x possono comparire leggeri artefatti."
        icon="sliders"
      />

      <AudioSpeedTool />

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
