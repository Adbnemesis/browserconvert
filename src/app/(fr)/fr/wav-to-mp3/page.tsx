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
  title: "Convertir WAV en MP3 Gratuit en Ligne",
  description:
    "Convertissez vos fichiers WAV en MP3 gratuitement dans votre navigateur, de 64 à 320 kbps. Traitement local sur votre appareil, jamais téléversé.",
  alternates: {
    canonical: `${siteConfig.url}/fr/wav-to-mp3`,
    languages: getHreflangAlternates("/wav-to-mp3"),
  },
  openGraph: {
    title: "Convertir WAV en MP3 Gratuit en Ligne",
    description: "Convertissez vos fichiers audio WAV en MP3 jusqu'à 320 kbps directement dans votre navigateur, sans téléversement.",
    url: `${siteConfig.url}/fr/wav-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Convertisseur WAV en MP3",
    description: "Convertissez vos pistes audio WAV en MP3 localement dans votre navigateur, sans téléversement.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function FrenchWavToMp3Page() {
  const faqs = [
    {
      q: "Combien d'espace puis-je économiser en convertissant WAV en MP3 ?",
      a: "Un fichier WAV stéréo 16 bits à 44,1 kHz pèse environ 10,6 Mo par minute. En MP3 à 192 kbps (env. 1,4 Mo/min), la taille baisse d'environ 85 % ; à 320 kbps (env. 2,4 Mo/min), elle baisse d'environ 77 %.",
    },
    {
      q: "Entend-on une différence de qualité sonore entre WAV et MP3 à 320 kbps ?",
      a: "Le MP3 est un format avec perte : des détails sont retirés lors de l'encodage. Cependant, entre 192 et 320 kbps avec l'encodeur libmp3lame, la plupart des auditeurs n'entendent pas de différence sur des écouteurs, des enceintes courantes ou en voiture. Conservez le WAV si vous avez besoin d'une copie exacte.",
    },
    {
      q: "Quel est le meilleur débit (bitrate) pour convertir WAV en MP3 ?",
      a: "192 kbps (réglage par défaut) offre un bon compromis entre taille et qualité pour la musique. Choisissez 320 kbps pour garder le maximum de détails en MP3, ou 96 à 128 kbps pour la voix.",
    },
    {
      q: "L'outil fonctionne-t-il sans envoyer mes fichiers ?",
      a: "Oui. Une fois le moteur WebAssembly chargé dans votre navigateur, la conversion s'exécute localement sur votre appareil (jusqu'à 1 Go par fichier), sans jamais téléverser vos fichiers.",
    },
  ];

  const comparisonRows = [
    { feature: "Type de compression", sourceValue: "PCM linéaire non compressé", targetValue: "Compression avec perte (MP3)" },
    { feature: "Débit binaire (Bitrate)", sourceValue: "1 411 kbps (16 bits / 44,1 kHz stéréo)", targetValue: "64 kbps à 320 kbps (au choix)" },
    { feature: "Taille typique (4 min)", sourceValue: "Env. 42 Mo (16 bits / 44,1 kHz stéréo)", targetValue: "Env. 4 Mo – 9,6 Mo (128 à 320 kbps)" },
    { feature: "Utilisation recommandée", sourceValue: "Enregistrement, mixage, archivage, logiciels MAO", targetValue: "Smartphones, baladeurs, partage, autoradios" },
    { feature: "Compatibilité", sourceValue: "Bonne sur ordinateur ; limitée sur certains lecteurs", targetValue: "Presque tous les appareils et lecteurs audio" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="fr"
        title="Convertir WAV en MP3 Gratuit en Ligne"
        description="Convertissez vos fichiers audio WAV en MP3 jusqu'à 320 kbps. Traitement local dans votre navigateur, sans téléversement."
        url="/fr/wav-to-mp3"
        breadcrumbs={[{ label: "Convertisseur", href: "/fr" }, { label: "WAV en MP3", href: "/fr/wav-to-mp3" }]}
        faqs={faqs}
        howTo={{
          name: "Comment convertir WAV en MP3 en ligne",
          description: "Convertissez vos enregistrements WAV en trois étapes simples.",
          steps: [
            { name: "Sélectionnez le fichier WAV", text: "Déposez vos enregistrements WAV (jusqu'à 1 Go) dans le convertisseur." },
            { name: "Réglez le débit", text: "Gardez 192 kbps (par défaut) ou choisissez 320 kbps dans les paramètres." },
            { name: "Téléchargez le MP3", text: "Cliquez sur Tout Convertir et téléchargez vos fichiers MP3." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/fr" },
          { label: "WAV en MP3", href: "/fr/wav-to-mp3" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <FileAudio className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Compression Audio WAV vers MP3</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Convertir WAV en MP3 Gratuit en Ligne
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Convertissez vos fichiers WAV non compressés en MP3 de 64 à 320 kbps (jusqu'à 1 Go par fichier). Traitement local dans votre navigateur, jamais téléversé.
        </p>
      </div>

      <DirectAnswer
        title="Convertir WAV en MP3 dans le navigateur sans téléversement"
        lead="BrowserConvert compresse vos pistes WAV directement dans la mémoire de votre appareil."
        body="Grâce à WebAssembly et libmp3lame, la conversion s'effectue localement sur votre processeur. Vos enregistrements vocaux et pistes musicales restent sur votre appareil et ne sont jamais envoyés sur un serveur."
        icon="music"
      />

      <Converter
        initialOutputFormat="mp3"
        acceptTypes={{ "audio/wav": [".wav"], "audio/x-wav": [".wav"] }}
        dropzoneHeadline="Déposez vos fichiers WAV ici"
        dropzoneSubheadline="ou cliquez pour sélectionner des fichiers WAV depuis votre appareil"
      />

      <AdSlot className="max-w-4xl mx-auto" />

      
      <ComparisonTable
        sourceFormat="WAV (Non compressé)"
        targetFormat="MP3 (Compressé)"
        rows={comparisonRows}
      />

      <div className="max-w-3xl mx-auto space-y-6 pt-6 border-t border-slate-200/60 dark:border-white/5">
        <div className="flex items-center gap-2 text-slate-900 dark:text-zinc-100 font-semibold text-lg">
          <HelpCircle className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          <h2>Foire Aux Questions (FAQ)</h2>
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
