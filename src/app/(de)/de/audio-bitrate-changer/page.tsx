import React from "react";
import type { Metadata } from "next";
import { AudioBitrateChangerTool } from "@/components/tools/AudioBitrateChangerTool";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { Sliders, HelpCircle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Audio Bitrate ändern",
  description:
    "Audio-Bitrate kostenlos online ändern. Kodieren Sie Audio bis 1 GB lokal im Browser in 64 bis 320 kbps als MP3, M4A, AAC oder OGG – ohne Upload.",
  alternates: {
    canonical: `${siteConfig.url}/de/audio-bitrate-changer`,
    languages: getHreflangAlternates("/audio-bitrate-changer"),
  },
  openGraph: {
    title: "Audio Bitrate ändern",
    description: "Audio-Bitrate lokal im Browser auf 64, 96, 128, 160, 192, 256 oder 320 kbps als MP3, M4A, AAC oder OGG umstellen.",
    url: `${siteConfig.url}/de/audio-bitrate-changer`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "de_DE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Audio Bitrate ändern",
    description: "Audio-Bitrate (64 bis 320 kbps) für MP3, M4A, AAC und OGG lokal im Browser ändern – ohne Upload.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function GermanAudioBitrateChangerPage() {
  const faqs = [
    {
      q: "Welche Bitraten und Formate werden unterstützt?",
      a: "Sie können zwischen 64, 96, 128, 160, 192, 256 und 320 kbps wählen und als MP3, M4A, AAC oder OGG ausgeben. Bei 192–320 kbps hören die meisten Menschen im Alltag keinen Unterschied zum Original. Beachten Sie: Eine höhere Bitrate verbessert bereits komprimiertes Audio nicht.",
    },
    {
      q: "Werden meine Dateien auf einen Server hochgeladen?",
      a: "Nein. Dateien bis zu 1 GB pro Datei werden lokal per WebAssembly in Ihrem Browser neu kodiert und nie hochgeladen.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SeoSchema
        locale="de"
        title="Audio Bitrate ändern online"
        description="Ändern Sie die Bitrate von Audiodateien bis 1 GB auf 64, 96, 128, 160, 192, 256 oder 320 kbps als MP3, M4A, AAC oder OGG lokal im Browser."
        url="/de/audio-bitrate-changer"
        breadcrumbs={[{ label: "Tools", href: "/de" }, { label: "Bitrate Ändern", href: "/de/audio-bitrate-changer" }]}
        faqs={faqs}
        howTo={{
          name: "So ändern Sie die Audio-Bitrate online",
          description: "Passen Sie die Bitrate in drei einfachen Schritten an.",
          steps: [
            { name: "Datei auswählen", text: "Wählen Sie Ihre Audiodatei (bis 1 GB) von Ihrem Gerät aus." },
            { name: "Ziel-Bitrate und Format wählen", text: "Wählen Sie 64, 96, 128, 160, 192, 256 oder 320 kbps sowie MP3, M4A, AAC oder OGG." },
            { name: "Herunterladen", text: "Klicken Sie auf Ändern und laden Sie die neu kodierte Datei herunter." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Startseite", href: "/de" },
          { label: "Bitrate Ändern", href: "/de/audio-bitrate-changer" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <Sliders className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Bitrate (kbps) anpassen</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Audio Bitrate ändern online
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Kodieren Sie Audiodateien bis 1 GB in 64, 96, 128, 160, 192, 256 oder 320 kbps als MP3, M4A, AAC oder OGG. Lokal im Browser verarbeitet, nie hochgeladen.
        </p>
      </div>

      <DirectAnswer
        title="Audio-Bitrate im Browser anpassen ohne Upload"
        lead="BrowserConvert kodiert Tonspuren bis 1 GB lokal direkt in Ihrem Browser neu."
        body="Senken Sie die Bitrate für kleinere Dateien oder passen Sie sie an Vorgaben für MP3, M4A, AAC oder OGG an (64 bis 320 kbps). Das Neukodieren in verlustbehaftete Formate stellt verlorene Details nicht wieder her; Ihre Dateien werden nie hochgeladen."
        icon="sliders"
      />

      <AudioBitrateChangerTool />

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
