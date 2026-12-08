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
  title: "Convertisseur Audio Gratuit en Ligne",
  description:
    "Convertisseur audio gratuit en ligne : MP3, WAV, M4A, FLAC, AAC, OGG et OPUS dans votre navigateur. Traitement local sur votre appareil, jamais téléversé.",
  alternates: {
    canonical: `${siteConfig.url}/fr/audio-converter`,
    languages: getHreflangAlternates("/audio-converter"),
  },
  openGraph: {
    title: "Convertisseur Audio Gratuit en Ligne",
    description: "Convertissez vos fichiers MP3, WAV, M4A, FLAC, AAC, OGG et OPUS localement dans votre navigateur, sans téléversement.",
    url: `${siteConfig.url}/fr/audio-converter`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Convertisseur Audio en Ligne",
    description: "Convertissez vos fichiers audio localement dans votre navigateur, sans téléversement vers un serveur.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function FrenchAudioConverterPage() {
  const faqs = [
    {
      q: "Quels formats audio puis-je convertir ?",
      a: "Vous pouvez convertir vers MP3, WAV, M4A, AAC, FLAC, OGG et OPUS. En entrée, BrowserConvert accepte aussi AIFF, WMA ainsi que la piste audio de vidéos MP4, MOV, MKV ou WebM (jusqu'à 1 Go par fichier).",
    },
    {
      q: "Comment choisir le meilleur format audio ?",
      a: "Choisissez le MP3 pour lire votre fichier sur presque tous les appareils, le WAV (PCM 16 bits) pour le montage non compressé, le M4A pour l'écosystème Apple, l'OPUS pour la voix à faible taille et le FLAC pour un audio sans perte plus compact que le WAV.",
    },
    {
      q: "Y a-t-il une perte de qualité lors de la conversion ?",
      a: "Cela dépend des formats. Convertir vers un format avec perte (MP3, M4A, AAC, OGG ou OPUS) retire toujours des données, même si entre 192 et 320 kbps en MP3 la plupart des auditeurs n'entendent pas de différence. Passer d'un format avec perte vers WAV ou FLAC n'ajoute pas de nouvelle perte, mais ne restaure pas les détails déjà supprimés.",
    },
    {
      q: "Puis-je convertir plusieurs fichiers en même temps ?",
      a: "Oui. Vous pouvez ajouter plusieurs fichiers (jusqu'à 1 Go chacun). Le convertisseur les traite les uns après les autres dans votre navigateur et permet de les télécharger un par un ou dans une archive ZIP.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="fr"
        title="Convertisseur Audio Gratuit en Ligne"
        description="Convertissez entre MP3, WAV, M4A, FLAC, AAC, OGG et OPUS localement dans votre navigateur, sans téléversement."
        url="/fr/audio-converter"
        breadcrumbs={[{ label: "Accueil", href: "/fr" }, { label: "Convertisseur Audio", href: "/fr/audio-converter" }]}
        faqs={faqs}
        howTo={{
          name: "Comment convertir des fichiers audio en ligne",
          description: "Convertissez vos fichiers audio en trois étapes simples.",
          steps: [
            { name: "Sélectionnez les pistes", text: "Déposez vos fichiers audio (jusqu'à 1 Go chacun) dans le convertisseur." },
            { name: "Choisissez le format", text: "Sélectionnez MP3, WAV, M4A, FLAC, AAC, OGG ou OPUS et réglez le débit si besoin." },
            { name: "Téléchargez", text: "Cliquez sur Tout Convertir et téléchargez vos fichiers traités." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/fr" },
          { label: "Convertisseur Audio", href: "/fr/audio-converter" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <FileAudio className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Convertisseur audio</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Convertisseur Audio Gratuit en Ligne
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Convertissez entre MP3, WAV, M4A, FLAC, AAC, OGG et OPUS (jusqu'à 1 Go par fichier) dans votre navigateur. Traitement local, jamais téléversé.
        </p>
      </div>

      <DirectAnswer
        title="Conversion audio locale dans votre navigateur, sans téléversement"
        lead="BrowserConvert traite chaque piste audio localement dans la mémoire de votre appareil."
        body="Grâce à FFmpeg exécuté en WebAssembly dans votre navigateur, vos fichiers audio (jusqu'à 1 Go chacun) sont traités sur votre ordinateur ou téléphone et ne sont jamais envoyés sur un serveur."
        icon="shield"
      />

      <Converter
        dropzoneHeadline="Déposez vos fichiers audio ici"
        dropzoneSubheadline="ou cliquez pour parcourir les fichiers de votre appareil"
      />

      <AdSlot className="max-w-4xl mx-auto" />

      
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
