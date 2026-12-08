import React from "react";
import type { Metadata } from "next";
import { Converter } from "@/components/converter/Converter";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { FileAudio, HelpCircle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Kostenloser Online-Audio-Konverter",
  description:
    "Kostenloser Online-Audio-Konverter für Dateien bis 1 GB. Wandeln Sie MP3, WAV, M4A, FLAC, AAC, OGG und OPUS lokal im Browser um – ganz ohne Upload.",
  alternates: {
    canonical: `${siteConfig.url}/de/audio-converter`,
    languages: getHreflangAlternates("/audio-converter"),
  },
  openGraph: {
    title: "Kostenloser Online-Audio-Konverter",
    description: "MP3, WAV, M4A, FLAC, AAC, OGG und OPUS bis 1 GB lokal im Browser umwandeln – ohne Server-Upload.",
    url: `${siteConfig.url}/de/audio-converter`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "de_DE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Audio Konverter Online",
    description: "Audiodateien bis 1 GB lokal im Browser umwandeln – Dateien werden nie hochgeladen.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function GermanAudioConverterPage() {
  const faqs = [
    {
      q: "Welche Audioformate kann ich umwandeln?",
      a: "BrowserConvert unterstützt als Ausgabe MP3, WAV, M4A, AAC, FLAC, OGG und OPUS. Als Eingabe werden außerdem AIFF, WMA und gängige Videodateien (bis 1 GB pro Datei) akzeptiert.",
    },
    {
      q: "Wie wähle ich das beste Audioformat aus?",
      a: "Wählen Sie MP3 für Kompatibilität mit nahezu jedem Gerät, WAV für unkomprimierte Audiobearbeitung, M4A für Apple-Geräte und FLAC für verlustfreie Archivierung bei geringerer Dateigröße.",
    },
    {
      q: "Geht bei der Konvertierung Audioqualität verloren?",
      a: "Beim Konvertieren in verlustbehaftete Formate wie MP3, AAC, OGG oder OPUS gehen stets Daten verloren; bei 192–320 kbps hören die meisten Menschen jedoch keinen Unterschied. Für verlustfreie Ergebnisse wählen Sie WAV oder FLAC.",
    },
    {
      q: "Kann ich mehrere Dateien gleichzeitig konvertieren?",
      a: "Ja. Sie können mehrere Dateien (jeweils bis zu 1 GB) hinzufügen. Der Konverter verarbeitet sie nacheinander lokal im Browser und bietet den Download einzeln oder als ZIP-Datei an.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="de"
        title="Kostenloser Online-Audio-Konverter"
        description="Konvertieren Sie MP3, WAV, M4A, FLAC, AAC, OGG und OPUS bis 1 GB lokal im Browser – ohne Upload."
        url="/de/audio-converter"
        breadcrumbs={[{ label: "Startseite", href: "/de" }, { label: "Audio Konverter", href: "/de/audio-converter" }]}
        faqs={faqs}
        howTo={{
          name: "So konvertieren Sie Audiodateien online",
          description: "Konvertieren Sie jede Audiodatei in drei einfachen Schritten.",
          steps: [
            { name: "Audiodateien auswählen", text: "Ziehen Sie Ihre Audiodateien (bis 1 GB pro Datei) in den Konverter." },
            { name: "Format wählen", text: "Wählen Sie MP3, WAV, M4A, FLAC, AAC, OGG oder OPUS als Zielformat." },
            { name: "Herunterladen", text: "Klicken Sie auf Konvertieren und laden Sie das Ergebnis herunter." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Startseite", href: "/de" },
          { label: "Audio Konverter", href: "/de/audio-converter" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <FileAudio className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Universelle Audiokonvertierung</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Kostenloser Online-Audio-Konverter
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Konvertieren Sie MP3, WAV, M4A, FLAC, AAC, OGG und OPUS (bis 1 GB pro Datei) lokal im Browser. Dateien werden nie hochgeladen, keine Anmeldung nötig.
        </p>
      </div>

      <DirectAnswer
        title="Lokale Audiokonvertierung direkt in Ihrem Browser"
        lead="BrowserConvert verarbeitet alle Audiospuren bis 1 GB lokal direkt auf Ihrem Gerät."
        body="Anders als Cloud-Dienste, die Musik oder Sprachaufnahmen auf fremde Server hochladen, arbeitet unsere WebAssembly-Engine direkt in Ihrem Browser – Ihre Dateien werden nie hochgeladen."
        icon="shield"
      />

      <Converter
        dropzoneHeadline="Audiodateien hier ablegen"
        dropzoneSubheadline="oder klicken, um Dateien vom Gerät auszuwählen"
      />

      <AdSlot className="max-w-4xl mx-auto" />

      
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
