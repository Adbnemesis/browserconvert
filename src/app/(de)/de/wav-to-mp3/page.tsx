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
  title: "WAV in MP3 umwandeln",
  description:
    "WAV in MP3 kostenlos online umwandeln. Unkomprimierte WAV-Dateien bis 1 GB lokal im Browser in MP3 (192–320 kbps) komprimieren – ohne Upload.",
  alternates: {
    canonical: `${siteConfig.url}/de/wav-to-mp3`,
    languages: getHreflangAlternates("/wav-to-mp3"),
  },
  openGraph: {
    title: "WAV in MP3 umwandeln",
    description: "WAV-Audiodateien bis 1 GB lokal im Browser in MP3 (bis 320 kbps) umwandeln – ohne Upload.",
    url: `${siteConfig.url}/de/wav-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "de_DE",
  },
  twitter: {
    card: "summary_large_image",
    title: "WAV in MP3 Konverter",
    description: "WAV-Dateien bis 1 GB lokal im Browser in MP3 komprimieren – Dateien werden nie hochgeladen.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function GermanWavToMp3Page() {
  const faqs = [
    {
      q: "Wie viel Speicherplatz spare ich bei der Konvertierung von WAV in MP3?",
      a: "Unkomprimiertes Stereo-WAV (44,1 kHz, 16 Bit) belegt rund 10,6 MB pro Minute. Als MP3 mit 192 oder 320 kbps sinkt die Dateigröße auf etwa 1,4 bis 2,4 MB pro Minute – rund 75 % bis 85 % weniger Speicherplatz.",
    },
    {
      q: "Geht beim Umwandeln von WAV in MP3 Qualität verloren?",
      a: "Ja, MP3 ist ein verlustbehaftetes Format und entfernt Daten aus dem unkomprimierten PCM-Signal. Bei 192 bis 320 kbps hören die meisten Menschen über normale Kopfhörer oder Lautsprecher jedoch keinen Unterschied.",
    },
    {
      q: "Welche Bitrate ist für die WAV-zu-MP3-Konvertierung sinnvoll?",
      a: "Standardmäßig nutzt BrowserConvert 192 kbps als ausgewogenen Kompromiss aus Dateigröße und Klang. Für Musikarchive können Sie in den Einstellungen 256 oder 320 kbps wählen.",
    },
    {
      q: "Funktioniert die Umwandlung ohne Server-Upload?",
      a: "Ja. Sobald die Seite geladen ist, läuft die Konvertierung von Dateien bis 1 GB dank WebAssembly vollständig lokal in Ihrem Browser – Ihre Dateien werden nie hochgeladen.",
    },
  ];

  const comparisonRows = [
    { feature: "Kompressionstyp", sourceValue: "Unkomprimiertes lineares PCM (verlustfrei)", targetValue: "Verlustbehaftete Kompression (MP3)" },
    { feature: "Bitrate", sourceValue: "1.411 kbps (16 Bit / 44,1 kHz Stereo)", targetValue: "64 bis 320 kbps (Standard: 192 kbps)" },
    { feature: "Dateigröße (4 Min. Track)", sourceValue: "ca. 42 MB", targetValue: "ca. 6 MB (192k) bis 9,6 MB (320k)" },
    { feature: "Empfohlener Einsatz", sourceValue: "Aufnahmen, Schnitt, Mastering, DAWs", targetValue: "Smartphones, Teilen, MP3-Player" },
    { feature: "Kompatibilität", sourceValue: "Gut auf PC/Mac; große Dateien unhandlich", targetValue: "Nahezu jedes Wiedergabegerät" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="de"
        title="WAV in MP3 umwandeln kostenlos"
        description="Komprimieren Sie WAV-Audiodateien bis 1 GB lokal im Browser in MP3 mit bis zu 320 kbps – ohne Upload."
        url="/de/wav-to-mp3"
        breadcrumbs={[{ label: "Konverter", href: "/de" }, { label: "WAV in MP3", href: "/de/wav-to-mp3" }]}
        faqs={faqs}
        howTo={{
          name: "So wandeln Sie WAV in MP3 um",
          description: "Konvertieren Sie WAV-Audiodateien in drei einfachen Schritten in MP3.",
          steps: [
            { name: "WAV-Dateien auswählen", text: "Ziehen Sie Ihre WAV-Aufnahmen (bis 1 GB pro Datei) in den Konverter." },
            { name: "Bitrate einstellen", text: "Nutzen Sie den Standard von 192 kbps oder wählen Sie bis zu 320 kbps." },
            { name: "MP3 herunterladen", text: "Klicken Sie auf Konvertieren und laden Sie Ihre MP3-Dateien herunter." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Startseite", href: "/de" },
          { label: "WAV in MP3", href: "/de/wav-to-mp3" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <FileAudio className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>WAV zu MP3 Audiokompression</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          WAV in MP3 umwandeln kostenlos
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Komprimieren Sie WAV-Aufnahmen bis 1 GB pro Datei in MP3 (Standard 192 kbps, bis 320 kbps). Lokal im Browser verarbeitet, nie hochgeladen, ohne Anmeldung.
        </p>
      </div>

      <DirectAnswer
        title="WAV in MP3 konvertieren im Browser ohne Upload"
        lead="BrowserConvert komprimiert WAV-Dateien bis 1 GB lokal direkt in Ihrem Browser."
        body="Durch den Einsatz von WebAssembly und libmp3lame erfolgt die Umwandlung direkt auf Ihrem Gerät. Ihre Tonaufnahmen und Musikspuren werden zu keinem Zeitpunkt auf einen Server hochgeladen."
        icon="music"
      />

      <Converter
        initialOutputFormat="mp3"
        acceptTypes={{ "audio/wav": [".wav"], "audio/x-wav": [".wav"] }}
        dropzoneHeadline="WAV-Aufnahmen hier ablegen"
        dropzoneSubheadline="oder klicken, um WAV-Dateien vom Gerät auszuwählen"
      />

      <AdSlot className="max-w-4xl mx-auto" />

      
      <ComparisonTable
        sourceFormat="WAV (Unkomprimiert)"
        targetFormat="MP3 (Komprimiert)"
        rows={comparisonRows}
      />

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
