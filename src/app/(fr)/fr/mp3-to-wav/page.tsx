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
  title: "Convertir MP3 en WAV Gratuit en Ligne",
  description: "Convertissez vos fichiers MP3 en WAV PCM 16 bits non compressés gratuitement dans votre navigateur pour le montage audio. Traitement local, jamais téléversé.",
  alternates: {
    canonical: `${siteConfig.url}/fr/mp3-to-wav`,
    languages: getHreflangAlternates("/mp3-to-wav"),
  },
  openGraph: {
    title: "Convertir MP3 en WAV Gratuit en Ligne",
    description: "Convertissez vos fichiers MP3 en WAV PCM 16 bits non compressés gratuitement dans votre navigateur pour le montage audio. Traitement local, jamais téléversé.",
    url: `${siteConfig.url}/fr/mp3-to-wav`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Convertir MP3 en WAV Gratuit en Ligne",
    description: "Convertissez vos fichiers MP3 en WAV PCM 16 bits non compressés gratuitement dans votre navigateur pour le montage audio. Traitement local, jamais téléversé.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function FR_mp3_to_wav_Page() {
  const faqs = [
    {
        "q": "La conversion restaure-t-elle la qualité perdue du MP3 ?",
        "a": "Non. Le MP3 est un format avec perte : les données supprimées à l'encodage ne peuvent pas être restaurées. Le WAV sonne exactement comme le MP3, mais dans un fichier bien plus volumineux (un WAV stéréo 16 bits à 44,1 kHz pèse environ 10,6 Mo/min : un MP3 de 5 Mo à 128 kbps devient environ 55 Mo en WAV), ce qui évite d'ajouter de nouvelles pertes lors du montage."
    },
    {
        "q": "Quel est le format WAV en sortie ?",
        "a": "BrowserConvert génère du WAV PCM 16 bits non compressé en conservant la fréquence d'échantillonnage d'origine, sauf si vous la modifiez dans les paramètres avancés (par exemple 44,1 kHz ou 48 kHz). Ce format est reconnu par presque tous les logiciels de montage (DAW) et platines DJ."
    },
    {
        "q": "Mes morceaux sont-ils envoyés sur internet ?",
        "a": "Non. Vos fichiers (jusqu'à 1 Go chacun) sont traités localement dans la mémoire de votre navigateur via WebAssembly et ne sont jamais téléversés."
    }
];

  const comparisonRows = [
    {
        "feature": "Format de compression",
        "sourceValue": "MP3 (compressé avec perte)",
        "targetValue": "PCM 16 bits non compressé"
    },
    {
        "feature": "Taille typique",
        "sourceValue": "Env. 1 à 2,4 Mo/min (ex. 5 Mo à 128 kbps)",
        "targetValue": "Env. 10,6 Mo/min à 44,1 kHz stéréo (~55 Mo)"
    },
    {
        "feature": "Utilisation en montage",
        "sourceValue": "Décodage à la volée, perte à chaque réexport",
        "targetValue": "Sans décodage, aucune perte supplémentaire en édition"
    }
];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="fr"
        title="Convertir MP3 en WAV Gratuit en Ligne - Décoder MP3 en WAV PCM 16 bits"
        description="Convertissez vos fichiers MP3 en WAV PCM 16 bits non compressés gratuitement dans votre navigateur pour le montage audio. Traitement local, jamais téléversé."
        url="/fr/mp3-to-wav"
        breadcrumbs={[
          { label: "Convertisseur", href: "/fr" },
          { label: "MP3 en WAV", href: "/fr/mp3-to-wav" }
        ]}
        faqs={faqs}
      />

      <Breadcrumbs
        items={[
          { label: "Convertisseur", href: "/fr" },
          { label: "MP3 en WAV", href: "/fr/mp3-to-wav" }
        ]}
      />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 dark:bg-white/5 px-3 py-1 text-xs font-semibold text-brand-700 dark:text-brand-300 border border-brand-200/80 dark:border-white/10 mb-3">
          <FileAudio className="h-3.5 w-3.5" />
          <span>Décompression pour DAW</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Convertir MP3 en WAV Gratuit en Ligne
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
          Décodez vos MP3 en WAV PCM 16 bits non compressé (fréquence d'origine conservée par défaut, jusqu'à 1 Go par fichier) pour vos logiciels de montage et DAW. Traitement local dans votre navigateur.
        </p>
      </div>

      <DirectAnswer
        question="Pourquoi convertir un MP3 en WAV pour la production audio ?"
        answer="La conversion en WAV ne restaure pas la qualité perdue lors de la création du MP3, mais elle décode le fichier en PCM 16 bits non compressé (à la fréquence d'origine sauf réglage contraire). Les logiciels comme Logic Pro, FL Studio ou DaVinci Resolve le lisent sans décodage à la volée et sans ajouter de nouvelles pertes lors des exports. Traitement local dans votre navigateur, sans téléversement."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="wav"
          acceptTypes="audio/mpeg,audio/mp3,.mp3"
        />
      </div>

      <AdSlot position="headerBanner" />

      <ComparisonTable
        sourceName="MP3 (Compressé)"
        targetName="WAV (Non compressé)"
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
