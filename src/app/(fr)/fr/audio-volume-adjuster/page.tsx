import React from "react";
import type { Metadata } from "next";
import { AudioVolumeTool } from "@/components/tools/AudioVolumeTool";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { Volume2, HelpCircle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Ajuster le Volume Audio",
  description:
    "Augmentez ou baissez le volume audio de 10 % à 200 % gratuitement dans votre navigateur. Traitement local sur votre appareil, fichiers jamais téléversés.",
  alternates: {
    canonical: `${siteConfig.url}/fr/audio-volume-adjuster`,
    languages: getHreflangAlternates("/audio-volume-adjuster"),
  },
  openGraph: {
    title: "Ajuster le Volume Audio",
    description: "Ajustez le volume de vos fichiers audio de 10 % à 200 % directement dans votre navigateur, sans téléversement.",
    url: `${siteConfig.url}/fr/audio-volume-adjuster`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Ajuster le Volume Audio",
    description: "Augmentez ou réduisez le volume de vos fichiers audio (10 % à 200 %) localement dans votre navigateur.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function FrenchAudioVolumeAdjusterPage() {
  const faqs = [
    {
      q: "Comment rendre un fichier audio plus fort ?",
      a: "Sélectionnez votre fichier puis choisissez un préréglage ou réglez le curseur (de 10 % à 200 %). L'outil applique un gain linéaire fixe, sans réglage automatique de niveau ni limiteur de crêtes : pousser trop haut un enregistrement déjà fort peut provoquer de l'écrêtage (saturation). Sur un audio modéré, essayez 125 % ou 150 % et vérifiez le résultat à l'écoute.",
    },
    {
      q: "Mes fichiers sont-ils envoyés sur un serveur ?",
      a: "Non. L'ajustement du volume s'effectue localement dans votre navigateur via WebAssembly ; vos fichiers restent sur votre appareil et ne sont jamais téléversés.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SeoSchema
        locale="fr"
        title="Ajuster le Volume Audio en Ligne"
        description="Ajustez le volume de vos fichiers audio de 10 % à 200 % par gain linéaire localement dans votre navigateur, sans téléversement."
        url="/fr/audio-volume-adjuster"
        breadcrumbs={[{ label: "Outils", href: "/fr" }, { label: "Ajuster le Volume", href: "/fr/audio-volume-adjuster" }]}
        faqs={faqs}
        howTo={{
          name: "Comment ajuster le volume audio en ligne",
          description: "Augmentez ou baissez le son en trois étapes simples.",
          steps: [
            { name: "Sélectionnez le fichier", text: "Déposez votre fichier audio dans l'outil." },
            { name: "Réglez le volume", text: "Choisissez un préréglage ou déplacez le curseur entre 10 % et 200 %." },
            { name: "Sauvegardez", text: "Cliquez sur Appliquer et téléchargez votre fichier audio ajusté." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/fr" },
          { label: "Ajuster le Volume", href: "/fr/audio-volume-adjuster" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <Volume2 className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Optimisation du volume</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Ajuster le Volume Audio en Ligne
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Augmentez les enregistrements faibles jusqu'à 200 % ou réduisez les pistes trop fortes jusqu'à 10 %. Traitement local dans votre navigateur, jamais téléversé.
        </p>
      </div>

      <DirectAnswer
        title="Augmenter ou baisser le volume audio dans le navigateur sans téléversement"
        lead="BrowserConvert applique un gain linéaire (de 10 % à 200 %) localement dans la mémoire de votre appareil."
        body="Rendez plus audibles des cours enregistrés, réunions ou messages vocaux trop faibles, ou baissez une piste trop forte sans envoyer vos fichiers sur un serveur. Comme aucun limiteur de crêtes n'est appliqué, un gain élevé sur un signal déjà fort peut saturer."
        icon="sliders"
      />

      <AudioVolumeTool />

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
