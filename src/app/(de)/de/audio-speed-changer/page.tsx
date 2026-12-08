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
  title: "Audio Geschwindigkeit ändern",
  description:
    "Audiogeschwindigkeit kostenlos online ändern. Wählen Sie 0,5x bis 2,0x für Audiodateien bis 1 GB lokal im Browser mit FFmpeg atempo – ohne Upload.",
  alternates: {
    canonical: `${siteConfig.url}/de/audio-speed-changer`,
    languages: getHreflangAlternates("/audio-speed-changer"),
  },
  openGraph: {
    title: "Audio Geschwindigkeit ändern",
    description: "Abspielgeschwindigkeit von Audiodateien mit festen Stufen (0,5x, 0,75x, 1,0x, 1,25x, 1,5x, 2,0x) lokal im Browser ändern.",
    url: `${siteConfig.url}/de/audio-speed-changer`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "de_DE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Audio Geschwindigkeit ändern",
    description: "Audiodateien bis 1 GB mit festen Stufen (0,5x bis 2,0x) lokal im Browser beschleunigen oder verlangsamen.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function GermanAudioSpeedChangerPage() {
  const faqs = [
    {
      q: "Welche Geschwindigkeiten sind verfügbar und ändert sich die Tonhöhe?",
      a: "Sie können aus sechs festen Stufen wählen: 0,5x, 0,75x, 1,0x, 1,25x, 1,5x und 2,0x (kein stufenloser Tempo-Regler). BrowserConvert nutzt den FFmpeg-Filter atempo, der die Tonhöhe weitgehend erhält; bei extremen Stufen wie 0,5x oder 2,0x können jedoch leichte Artefakte auftreten.",
    },
    {
      q: "Werden meine Dateien auf einen Server hochgeladen?",
      a: "Nein. Dateien bis zu 1 GB pro Datei werden lokal per WebAssembly in Ihrem Browser verarbeitet und nie hochgeladen.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SeoSchema
        locale="de"
        title="Audio Geschwindigkeit ändern online"
        description="Ändern Sie das Tempo von Audiodateien bis 1 GB mit festen Stufen (0,5x bis 2,0x) per FFmpeg atempo lokal im Browser – ohne Upload."
        url="/de/audio-speed-changer"
        breadcrumbs={[{ label: "Tools", href: "/de" }, { label: "Geschwindigkeit Ändern", href: "/de/audio-speed-changer" }]}
        faqs={faqs}
        howTo={{
          name: "So ändern Sie die Audiogeschwindigkeit online",
          description: "Passen Sie das Tempo in drei einfachen Schritten an.",
          steps: [
            { name: "Audiodatei auswählen", text: "Wählen Sie Ihre Audiodatei (bis 1 GB) von Ihrem Gerät aus." },
            { name: "Tempo-Stufe wählen", text: "Wählen Sie eine der festen Stufen: 0,5x, 0,75x, 1,0x, 1,25x, 1,5x oder 2,0x." },
            { name: "Herunterladen", text: "Klicken Sie auf Anwenden und laden Sie die angepasste Datei herunter." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Startseite", href: "/de" },
          { label: "Geschwindigkeit Ändern", href: "/de/audio-speed-changer" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <FastForward className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Abspieltempo anpassen</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Audio Geschwindigkeit ändern online
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Beschleunigen oder verlangsamen Sie Audiodateien bis 1 GB über feste Stufen (0,5x bis 2,0x) mit FFmpeg atempo. Lokal im Browser verarbeitet, nie hochgeladen.
        </p>
      </div>

      <DirectAnswer
        title="Audiotempo online anpassen ohne Server-Upload"
        lead="BrowserConvert ändert die Abspielgeschwindigkeit lokal im Browser über feste Stufen."
        body="Wählen Sie 0,5x, 0,75x, 1,0x, 1,25x, 1,5x oder 2,0x – praktisch für Sprachmemos, Vorlesungen oder Übungsspuren. Der FFmpeg-atempo-Filter hält die Tonhöhe weitgehend stabil, kann bei 0,5x oder 2,0x jedoch leichte Artefakte erzeugen. Dateien werden nie hochgeladen."
        icon="sliders"
      />

      <AudioSpeedTool />

      <AdSlot className="max-w-3xl mx-auto" />

      
      <div className="max-w-3xl mx-auto space-y-6 pt-6 border-t border-slate-200/60 dark:border-white/5">
        <div className="flex items-center gap-2 text-slate-900 dark:text-zinc-100 font-semibold text-lg">
          <HelpCircle className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          <h2>Häufig gestellte Fragen (FAQ)</h2>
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
