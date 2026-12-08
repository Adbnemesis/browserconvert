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
  title: "Audio komprimieren online",
  description:
    "Audiodateien kostenlos online komprimieren. Verkleinern Sie MP3, WAV und FLAC bis 1 GB mit 64, 96, 128 oder 160 kbps lokal im Browser – ohne Upload.",
  alternates: {
    canonical: `${siteConfig.url}/de/audio-compressor`,
    languages: getHreflangAlternates("/audio-compressor"),
  },
  openGraph: {
    title: "Audio komprimieren online",
    description: "MP3-, WAV- und FLAC-Dateien mit 64, 96, 128 oder 160 kbps als MP3, M4A oder OPUS lokal im Browser verkleinern.",
    url: `${siteConfig.url}/de/audio-compressor`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "de_DE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Audio Kompressor Online",
    description: "Audiodateien bis 1 GB lokal im Browser als MP3, M4A oder OPUS komprimieren – ohne Upload.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function GermanAudioCompressorPage() {
  const faqs = [
    {
      q: "Welche Stufen und Ausgabeformate bietet der Audio-Kompressor?",
      a: "Sie wählen zwischen vier festen Bitraten: 64, 96, 128 und 160 kbps – ausgegeben als MP3, OPUS oder M4A. Die Kanalanzahl wird nicht automatisch auf Mono heruntergemischt. Unkomprimierte WAV-Dateien schrumpfen dabei häufig um 85 % oder mehr.",
    },
    {
      q: "Hört man Qualitätsverluste nach der Komprimierung?",
      a: "Ja, die Komprimierung ist verlustbehaftet. Bei 128 oder 160 kbps bleibt Musik für die meisten Hörer angenehm ausgewogen, während Musik bei 64 kbps spürbar dumpfer klingen kann – 64 kbps eignet sich vor allem für Sprachaufnahmen.",
    },
    {
      q: "Werden meine Dateien auf einen Server übertragen?",
      a: "Nein. Dateien bis zu 1 GB pro Datei werden lokal per WebAssembly in Ihrem Browser komprimiert und nie hochgeladen.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SeoSchema
        locale="de"
        title="Audio komprimieren online kostenlos"
        description="Verkleinern Sie Audiodateien bis 1 GB lokal im Browser mit 64, 96, 128 oder 160 kbps als MP3, OPUS oder M4A – ohne Upload."
        url="/de/audio-compressor"
        breadcrumbs={[{ label: "Tools", href: "/de" }, { label: "Audio Komprimieren", href: "/de/audio-compressor" }]}
        faqs={faqs}
        howTo={{
          name: "So komprimieren Sie Audiodateien online",
          description: "Verkleinern Sie jede Audiodatei in drei einfachen Schritten.",
          steps: [
            { name: "Audiodatei auswählen", text: "Wählen Sie Ihre MP3-, WAV-, FLAC- oder M4A-Datei (bis 1 GB) aus." },
            { name: "Zielstufe und Format wählen", text: "Wählen Sie 64, 96, 128 oder 160 kbps sowie MP3, M4A oder OPUS als Ausgabeformat." },
            { name: "Komprimieren & Herunterladen", text: "Klicken Sie auf Komprimieren und laden Sie die verkleinerte Datei herunter." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Startseite", href: "/de" },
          { label: "Audio Komprimieren", href: "/de/audio-compressor" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <Minimize2 className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Audiogröße verringern</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Audio komprimieren online kostenlos
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Verkleinern Sie MP3, WAV, FLAC und M4A (bis 1 GB) mit 64, 96, 128 oder 160 kbps als MP3, OPUS oder M4A. Lokal im Browser verarbeitet, nie hochgeladen.
        </p>
      </div>

      <DirectAnswer
        title="Audiodateien online verkleinern ohne Server-Upload"
        lead="BrowserConvert komprimiert Audiospuren lokal im Browser auf 64, 96, 128 oder 160 kbps."
        body="Geben Sie kleinere Dateien als MP3, OPUS oder M4A aus – ohne automatischen Mono-Downmix. Musik klingt bei 128 oder 160 kbps ausgewogener, während 64 kbps Musik dumpfer klingen lassen kann und vor allem für Sprache passt. Dateien werden nie hochgeladen."
        icon="sliders"
      />

      <AudioCompressorTool />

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
