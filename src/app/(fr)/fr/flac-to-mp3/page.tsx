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
  title: "Convertir FLAC en MP3 Gratuit en Ligne",
  description: "Convertissez vos fichiers FLAC sans perte en MP3 à 192 ou 320 kbps gratuitement dans votre navigateur. Traitement local, vos fichiers ne sont pas téléversés.",
  alternates: {
    canonical: `${siteConfig.url}/fr/flac-to-mp3`,
    languages: getHreflangAlternates("/flac-to-mp3"),
  },
  openGraph: {
    title: "Convertir FLAC en MP3 Gratuit en Ligne",
    description: "Convertissez vos fichiers FLAC sans perte en MP3 à 192 ou 320 kbps gratuitement dans votre navigateur. Traitement local, vos fichiers ne sont pas téléversés.",
    url: `${siteConfig.url}/fr/flac-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Convertir FLAC en MP3 Gratuit en Ligne",
    description: "Convertissez vos fichiers FLAC sans perte en MP3 à 192 ou 320 kbps gratuitement dans votre navigateur. Traitement local, vos fichiers ne sont pas téléversés.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function FR_flac_to_mp3_Page() {
  const faqs = [
    {
        "q": "Pourquoi convertir du FLAC en MP3 ?",
        "a": "Les fichiers FLAC sont volumineux (souvent 20 à 40 Mo par piste) et ne sont pas pris en charge par tous les autoradios ni par l'app Musique d'Apple. Le MP3 est un format avec perte : à 320 kbps, le fichier est environ 60 à 70 % plus léger ; à 192 kbps, le gain de place est encore plus important."
    },
    {
        "q": "Quel débit binaire choisir ?",
        "a": "Le débit de sortie par défaut est de 192 kbps, ce qui réduit bien la taille des fichiers. Comme le FLAC est une source sans perte, vous pouvez sélectionner 256 ou 320 kbps dans les paramètres avancés pour conserver davantage de détails."
    },
    {
        "q": "Mes fichiers sont-ils envoyés sur un serveur distant ?",
        "a": "Non. Le traitement s'effectue localement dans votre navigateur via WebAssembly (jusqu'à 1 Go par fichier). Vos pistes restent sur votre appareil et ne sont jamais téléversées."
    }
];

  const comparisonRows = [
    {
        "feature": "Type de compression",
        "sourceValue": "Sans perte (FLAC)",
        "targetValue": "Avec perte (MP3)"
    },
    {
        "feature": "Débit binaire",
        "sourceValue": "Env. 700–1 100 kbps (qualité CD)",
        "targetValue": "192 kbps par défaut, jusqu'à 320 kbps"
    },
    {
        "feature": "Taille d'album moyenne",
        "sourceValue": "Env. 250–400 Mo (qualité CD)",
        "targetValue": "Env. 70–120 Mo (~60 à 70 % plus léger à 320 kbps)"
    },
    {
        "feature": "Compatibilité",
        "sourceValue": "Limitée sur certains autoradios et Apple Music",
        "targetValue": "Presque tous les appareils et lecteurs"
    }
];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="fr"
        title="Convertir FLAC en MP3 Gratuit en Ligne - FLAC sans perte en MP3"
        description="Convertissez vos fichiers FLAC sans perte en MP3 à 192 ou 320 kbps gratuitement dans votre navigateur. Traitement local, vos fichiers ne sont pas téléversés."
        url="/fr/flac-to-mp3"
        breadcrumbs={[
          { label: "Convertisseur", href: "/fr" },
          { label: "FLAC en MP3", href: "/fr/flac-to-mp3" }
        ]}
        faqs={faqs}
      />

      <Breadcrumbs
        items={[
          { label: "Convertisseur", href: "/fr" },
          { label: "FLAC en MP3", href: "/fr/flac-to-mp3" }
        ]}
      />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 dark:bg-white/5 px-3 py-1 text-xs font-semibold text-brand-700 dark:text-brand-300 border border-brand-200/80 dark:border-white/10 mb-3">
          <FileAudio className="h-3.5 w-3.5" />
          <span>Audio sans perte en MP3</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Convertir FLAC en MP3 Gratuit en Ligne
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
          Convertissez vos fichiers FLAC sans perte en MP3 jusqu'à 320 kbps (192 kbps par défaut, fichiers jusqu'à 1 Go) pour iPhone, Android et autoradios. Traitement local dans votre navigateur.
        </p>
      </div>

      <DirectAnswer
        question="Comment convertir un fichier FLAC en MP3 en gardant une bonne qualité ?"
        answer="Le MP3 est un format avec perte : le fichier final n'est pas identique au FLAC, mais entre 192 et 320 kbps avec libmp3lame, la plupart des auditeurs n'entendent pas de différence sur des écouteurs ou en voiture. Le convertisseur utilise 192 kbps par défaut ; sélectionnez 320 kbps dans les paramètres pour réduire la taille d'environ 60 à 70 %. Traitement local dans votre navigateur, sans téléversement."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="mp3"
          acceptTypes="audio/flac,.flac"
        />
      </div>

      <AdSlot position="headerBanner" />

      <ComparisonTable
        sourceName="FLAC (Sans perte)"
        targetName="MP3 (192 à 320 kbps)"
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
