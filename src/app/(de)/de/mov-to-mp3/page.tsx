import React from "react";
import type { Metadata } from "next";
import { Converter } from "@/components/converter/Converter";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { ComparisonTable } from "@/components/seo/ComparisonTable";
import { Film, HelpCircle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "MOV in MP3 umwandeln",
  description: "QuickTime MOV in MP3 kostenlos online umwandeln. Audio aus iPhone-Videos und Mac-Aufnahmen bis 1 GB lokal im Browser extrahieren – ohne Upload.",
  alternates: {
    canonical: `${siteConfig.url}/de/mov-to-mp3`,
    languages: getHreflangAlternates("/mov-to-mp3"),
  },
  openGraph: {
    title: "MOV in MP3 umwandeln",
    description: "QuickTime MOV in MP3 kostenlos online umwandeln. Audio aus iPhone-Videos und Mac-Aufnahmen bis 1 GB lokal im Browser extrahieren – ohne Upload.",
    url: `${siteConfig.url}/de/mov-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "de_DE",
  },
  twitter: {
    card: "summary_large_image",
    title: "MOV in MP3 umwandeln",
    description: "QuickTime MOV in MP3 kostenlos online umwandeln. Audio aus iPhone-Videos und Mac-Aufnahmen bis 1 GB lokal im Browser extrahieren – ohne Upload.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function DE_mov_to_mp3_Page() {
  const faqs = [
    {
        "q": "Kann ich MOV-Aufnahmen vom iPhone oder Mac umwandeln?",
        "a": "Ja, für Dateien bis zu 1 GB pro Datei. BrowserConvert liest gezielt die Audiospur aus, überspringt das Videobild und kodiert den Ton lokal als MP3."
    },
    {
        "q": "Warum sollte man MOV in MP3 umwandeln?",
        "a": "QuickTime-MOV-Videos belegen deutlich mehr Speicherplatz als reine Audiodateien. Eine 5-minütige MP3-Spur bei 192 kbps ist nur rund 7 MB groß und läuft auf nahezu jedem Gerät. MP3 ist verlustbehaftet; bei 192–320 kbps hören die meisten Menschen jedoch keinen Unterschied."
    },
    {
        "q": "Werden meine persönlichen Videos hochgeladen?",
        "a": "Nein. Die Verarbeitung erfolgt lokal auf Ihrem Rechner oder Smartphone über WebAssembly; Dateien werden nie hochgeladen."
    }
];

  const comparisonRows = [
    {
        "feature": "Inhalt",
        "sourceValue": "Video (H.264/HEVC/ProRes) + Audio",
        "targetValue": "Reine Audiospur (MP3, verlustbehaftet)"
    },
    {
        "feature": "Dateigröße (5 Min.)",
        "sourceValue": "ca. 200 MB – 800 MB (max. 1 GB/Datei)",
        "targetValue": "ca. 5 MB – 12 MB (deutlich kleiner)"
    },
    {
        "feature": "Verarbeitung",
        "sourceValue": "Kein Server-Upload (bis 1 GB/Datei)",
        "targetValue": "Lokal im Browser per WebAssembly"
    }
];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="de"
        title="MOV in MP3 umwandeln – Kostenlos Audio aus QuickTime MOV extrahieren"
        description="QuickTime MOV in MP3 kostenlos online umwandeln. Audio aus iPhone-Videos und Mac-Aufnahmen bis 1 GB lokal im Browser extrahieren – ohne Upload."
        url="/de/mov-to-mp3"
        breadcrumbs={[
          { label: "Konverter", href: "/de" },
          { label: "MOV in MP3", href: "/de/mov-to-mp3" }
        ]}
        faqs={faqs}
      />

      <Breadcrumbs
        items={[
          { label: "Konverter", href: "/de" },
          { label: "MOV in MP3", href: "/de/mov-to-mp3" }
        ]}
      />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 dark:bg-white/5 px-3 py-1 text-xs font-semibold text-brand-700 dark:text-brand-300 border border-brand-200/80 dark:border-white/10 mb-3">
          <Film className="h-3.5 w-3.5" />
          <span>Video zu Audio</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          MOV in MP3 kostenlos online umwandeln
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
          Extrahieren Sie MP3-Tonspuren aus QuickTime-MOV-Videos von iPhone oder Mac (bis 1 GB pro Datei). Lokal im Browser verarbeitet, nie hochgeladen.
        </p>
      </div>

      <DirectAnswer
        question="Kann man Ton aus iPhone- und Mac-MOV-Videos extrahieren?"
        answer="Ja, für MOV-Dateien bis zu 1 GB pro Datei. BrowserConvert trennt den Audiostrom direkt auf Ihrem Gerät vom Video und kodiert ihn lokal als MP3 – ganz ohne Server-Upload."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="mp3"
          acceptTypes="video/quicktime,.mov"
        />
      </div>

      <AdSlot position="headerBanner" />

      <ComparisonTable
        sourceName="QuickTime MOV (Video)"
        targetName="MP3 Audio (Ton)"
        rows={comparisonRows}
      />

      <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121215] p-6 sm:p-8">
        <div className="flex items-center gap-2 mb-6">
          <HelpCircle className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          <h2 className="text-lg sm:text-xl font-medium text-slate-900 dark:text-zinc-100">
            FAQ
          </h2>
        </div>
        <div className="divide-y divide-slate-100 dark:divide-white/5">
          {faqs.map((faq, i) => (
            <div key={i} className="py-4 first:pt-0 last:pb-0">
              <h3 className="text-sm font-medium text-slate-900 dark:text-zinc-200">
                {faq.q}
              </h3>
              <p className="mt-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                {faq.a}
              </p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
