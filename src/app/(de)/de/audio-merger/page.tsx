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
  title: "Audio zusammenfügen online",
  description:
    "Audiodateien kostenlos online zusammenfügen. Verbinden Sie MP3, WAV und M4A (bis 1 GB/Datei) lokal im Browser als MP3, WAV oder M4A – ohne Upload.",
  alternates: {
    canonical: `${siteConfig.url}/de/audio-merger`,
    languages: getHreflangAlternates("/audio-merger"),
  },
  openGraph: {
    title: "Audio zusammenfügen online",
    description: "Mehrere Audiospuren ohne zusätzliche Pause als MP3 (192 kbps), WAV (16 Bit) oder M4A (AAC 192 kbps) lokal im Browser verbinden.",
    url: `${siteConfig.url}/de/audio-merger`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "de_DE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Audio Merger Online",
    description: "Audiodateien lokal im Browser zu einer MP3-, WAV- oder M4A-Datei zusammenfügen – ohne Upload.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function GermanAudioMergerPage() {
  const faqs = [
    {
      q: "Wie werden Audiospuren verbunden – entstehen Pausen dazwischen?",
      a: "BrowserConvert hängt die Spuren in der gewählten Reihenfolge ohne zusätzliche Pause aneinander. Stille, die bereits am Anfang oder Ende einzelner Dateien vorhanden ist, bleibt dabei erhalten. Einzeldateien dürfen bis zu 1 GB groß sein (begrenzt durch den Arbeitsspeicher Ihres Browsers).",
    },
    {
      q: "Welche Formate lassen sich kombinieren und ausgeben?",
      a: "Sie können unterschiedliche Eingabeformate wie MP3, WAV, M4A, AAC, FLAC und OGG mischen. Die zusammengefügte Datei wird als MP3 (192 kbps), unkomprimiertes WAV (16 Bit) oder M4A (AAC, 192 kbps) ausgegeben.",
    },
    {
      q: "Werden meine privaten Aufnahmen hochgeladen?",
      a: "Nein. Alle Dateien werden lokal im Browser über WebAssembly zusammengefügt und nie auf einen Server hochgeladen.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SeoSchema
        locale="de"
        title="Audio zusammenfügen online kostenlos"
        description="Verbinden Sie mehrere Audiodateien ohne zusätzliche Pause als MP3 (192 kbps), WAV (16 Bit) oder M4A (AAC 192 kbps) lokal im Browser."
        url="/de/audio-merger"
        breadcrumbs={[{ label: "Tools", href: "/de" }, { label: "Audio Zusammenfügen", href: "/de/audio-merger" }]}
        faqs={faqs}
        howTo={{
          name: "So verbinden Sie Audiodateien online",
          description: "Kombinieren Sie mehrere Audiospuren in drei einfachen Schritten.",
          steps: [
            { name: "Dateien hinzufügen", text: "Fügen Sie zwei oder mehr Audiodateien (jeweils bis zu 1 GB) hinzu." },
            { name: "Reihenfolge und Format wählen", text: "Ordnen Sie die Spuren an und wählen Sie MP3 (192k), WAV (16 Bit) oder M4A (AAC 192k)." },
            { name: "Zusammenfügen & Download", text: "Klicken Sie auf Zusammenfügen und laden Sie die fertige Datei herunter." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Startseite", href: "/de" },
          { label: "Audio Zusammenfügen", href: "/de/audio-merger" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <Combine className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Audiospuren verbinden</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Audio zusammenfügen online kostenlos
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Verbinden Sie mehrere Audiospuren (bis 1 GB pro Datei) ohne zusätzliche Pause zu MP3 (192 kbps), WAV (16 Bit) oder M4A (AAC 192 kbps). Lokal im Browser verarbeitet, nie hochgeladen.
        </p>
      </div>

      <DirectAnswer
        title="Audiodateien online verbinden ohne Upload"
        lead="BrowserConvert hängt Audiospuren direkt im Browser ohne zusätzliche Lücke aneinander."
        body="Kombinieren Sie Podcasts, Sprachaufnahmen oder Musikstücke als MP3 (192 kbps), 16-Bit-WAV oder M4A (AAC 192 kbps). Bereits vorhandene Stille an Dateienden bleibt unverändert, und Ihre Dateien werden nie hochgeladen."
        icon="sliders"
      />

      <AudioMergerTool />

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
