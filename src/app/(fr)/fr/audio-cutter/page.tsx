import React from "react";
import type { Metadata } from "next";
import { AudioCutterTool } from "@/components/tools/AudioCutterTool";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { Scissors, HelpCircle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Couper Audio en Ligne",
  description:
    "Coupez et rognez des fichiers MP3, WAV, M4A et FLAC par pas de 0,5 s avec aperçu audio. Traitement local dans votre navigateur, jamais téléversé.",
  alternates: {
    canonical: `${siteConfig.url}/fr/audio-cutter`,
    languages: getHreflangAlternates("/audio-cutter"),
  },
  openGraph: {
    title: "Couper Audio en Ligne",
    description: "Découpez vos pistes audio par pas de 0,5 s avec aperçu de lecture directement dans votre navigateur, sans téléversement.",
    url: `${siteConfig.url}/fr/audio-cutter`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Couper Audio en Ligne",
    description: "Découpez vos fichiers audio par pas de 0,5 s avec aperçu de lecture dans votre navigateur.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function FrenchAudioCutterPage() {
  const faqs = [
    {
      q: "Comment fonctionne le découpage audio sans serveur distant ?",
      a: "Votre navigateur lit le fichier pour l'aperçu audio, et FFmpeg exécuté en WebAssembly découpe l'extrait par pas de 0,5 seconde directement dans la mémoire de votre appareil. Aucun fichier n'est envoyé sur un serveur.",
    },
    {
      q: "Puis-je découper de la musique depuis mon smartphone ?",
      a: "Oui. L'outil fonctionne dans les navigateurs mobiles (Safari sur iOS, Chrome sur Android) avec des curseurs et champs numériques. Les fichiers longs peuvent toutefois prendre plus de temps sur un téléphone ancien.",
    },
    {
      q: "Quels formats audio peuvent être découpés ?",
      a: "Vous pouvez rogner des fichiers MP3, WAV, M4A, FLAC, OGG et AAC. Les fichiers WAV et M4A sont enregistrés dans le même format, et les autres en MP3. L'extrait est réencodé : ce n'est pas une coupe sans perte pour les formats compressés comme le MP3 ou le M4A (seul le WAV reste non compressé).",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SeoSchema
        locale="fr"
        title="Couper Audio en Ligne Gratuit"
        description="Découpez des fichiers audio MP3, WAV, M4A et FLAC par pas de 0,5 s avec aperçu de lecture dans votre navigateur, sans téléversement."
        url="/fr/audio-cutter"
        breadcrumbs={[{ label: "Outils", href: "/fr" }, { label: "Couper Audio", href: "/fr/audio-cutter" }]}
        faqs={faqs}
        howTo={{
          name: "Comment couper un fichier audio en ligne",
          description: "Découpez votre audio en trois étapes simples.",
          steps: [
            { name: "Sélectionnez le fichier", text: "Déposez votre fichier audio MP3, WAV, M4A, FLAC ou OGG." },
            { name: "Définissez début et fin", text: "Réglez le début et la fin par pas de 0,5 seconde et écoutez l'aperçu de lecture." },
            { name: "Découpez & Téléchargez", text: "Cliquez sur Rogner pour réencoder l'extrait localement, puis téléchargez-le." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/fr" },
          { label: "Couper Audio", href: "/fr/audio-cutter" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <Scissors className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Édition Audio dans le Navigateur</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Couper Audio en Ligne Gratuit
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Découpez vos pistes MP3, WAV, M4A et FLAC par pas de 0,5 seconde avec aperçu de lecture. Traitement local dans votre navigateur, jamais téléversé.
        </p>
      </div>

      <DirectAnswer
        title="Découper des fichiers audio dans le navigateur sans téléversement"
        lead="BrowserConvert découpe et réencode votre extrait audio par pas de 0,5 seconde avec FFmpeg dans votre navigateur."
        body="Écoutez l'aperçu de lecture pour vérifier votre sélection avant d'exporter l'extrait. Tout le traitement se fait localement dans la mémoire de votre appareil, sans envoyer votre fichier sur un serveur."
        icon="sliders"
      />

      <AudioCutterTool />

      <AdSlot className="max-w-3xl mx-auto" />

      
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
