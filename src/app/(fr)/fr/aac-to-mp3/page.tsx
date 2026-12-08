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
  title: "Convertir AAC en MP3 Gratuit en Ligne",
  description: "Convertissez vos fichiers AAC en MP3 gratuitement dans votre navigateur pour presque tous les autoradios et lecteurs. Traitement local, jamais téléversé.",
  alternates: {
    canonical: `${siteConfig.url}/fr/aac-to-mp3`,
    languages: getHreflangAlternates("/aac-to-mp3"),
  },
  openGraph: {
    title: "Convertir AAC en MP3 Gratuit en Ligne",
    description: "Convertissez vos fichiers AAC en MP3 gratuitement dans votre navigateur pour presque tous les autoradios et lecteurs. Traitement local, jamais téléversé.",
    url: `${siteConfig.url}/fr/aac-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Convertir AAC en MP3 Gratuit en Ligne",
    description: "Convertissez vos fichiers AAC en MP3 gratuitement dans votre navigateur pour presque tous les autoradios et lecteurs. Traitement local, jamais téléversé.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function FR_aac_to_mp3_Page() {
  const faqs = [
    {
        "q": "Quelle est la différence entre AAC et MP3 ?",
        "a": "Le codec AAC est plus récent et plus efficace à débit égal, mais le MP3 reste pris en charge par presque tous les autoradios, baladeurs et logiciels."
    },
    {
        "q": "Quel débit binaire sélectionner ?",
        "a": "L'AAC et le MP3 sont tous deux des formats avec perte : réencoder en MP3 retire légèrement des données. À 192 kbps (par défaut) ou 320 kbps, la plupart des auditeurs n'entendent pas de différence."
    },
    {
        "q": "Mes données sont-elles envoyées en ligne ?",
        "a": "Non. Le traitement s'exécute localement dans votre navigateur via WebAssembly (jusqu'à 1 Go par fichier) et vos fichiers ne sont jamais téléversés."
    }
];

  const comparisonRows = [
    {
        "feature": "Efficacité d'encodage",
        "sourceValue": "Élevée à faible débit (avec perte)",
        "targetValue": "Bonne qualité à 192–320 kbps (avec perte)"
    },
    {
        "feature": "Compatibilité matérielle",
        "sourceValue": "Appareils récents",
        "targetValue": "Presque tous les appareils et lecteurs"
    }
];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="fr"
        title="Convertir AAC en MP3 Gratuit en Ligne - Audio AAC en MP3"
        description="Convertissez vos fichiers AAC en MP3 gratuitement dans votre navigateur pour presque tous les autoradios et lecteurs. Traitement local, jamais téléversé."
        url="/fr/aac-to-mp3"
        breadcrumbs={[
          { label: "Convertisseur", href: "/fr" },
          { label: "AAC en MP3", href: "/fr/aac-to-mp3" }
        ]}
        faqs={faqs}
      />

      <Breadcrumbs
        items={[
          { label: "Convertisseur", href: "/fr" },
          { label: "AAC en MP3", href: "/fr/aac-to-mp3" }
        ]}
      />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 dark:bg-white/5 px-3 py-1 text-xs font-semibold text-brand-700 dark:text-brand-300 border border-brand-200/80 dark:border-white/10 mb-3">
          <FileAudio className="h-3.5 w-3.5" />
          <span>AAC en MP3</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Convertir AAC en MP3 Gratuit en Ligne
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
          Convertissez vos fichiers audio AAC en MP3 (jusqu'à 1 Go par fichier) pour les écouter sur presque tous les autoradios et lecteurs. Traitement local dans votre navigateur.
        </p>
      </div>

      <DirectAnswer
        question="Pourquoi convertir un fichier AAC en MP3 ?"
        answer="Le format AAC brut (.aac) n'est pas toujours reconnu par les anciens équipements audio ou autoradios USB. Le convertir en MP3 (format avec perte) permet une lecture sur presque tous les appareils ; à 192 ou 320 kbps, la plupart des auditeurs n'entendent pas de différence. Traitement local dans votre navigateur, sans téléversement."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="mp3"
          acceptTypes="audio/aac,audio/x-aac,.aac"
        />
      </div>

      <AdSlot position="headerBanner" />

      <ComparisonTable
        sourceName="Audio AAC"
        targetName="Audio MP3"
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
