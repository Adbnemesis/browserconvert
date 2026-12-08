import React from "react";
import type { Metadata } from "next";
import { AudioSpeedTool } from "@/components/tools/AudioSpeedTool";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { FastForward, HelpCircle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Changer la Vitesse Audio",
  description:
    "Modifiez la vitesse audio gratuitement (0,5x à 2,0x) en conservant la tonalité d'origine. Traitement local dans votre navigateur, fichiers jamais téléversés.",
  alternates: {
    canonical: `${siteConfig.url}/fr/audio-speed-changer`,
    languages: getHreflangAlternates("/audio-speed-changer"),
  },
  openGraph: {
    title: "Changer la Vitesse Audio",
    description: "Accélérez ou ralentissez vos fichiers audio avec 6 préréglages (0,5x à 2,0x) sans changer la tonalité, directement dans votre navigateur.",
    url: `${siteConfig.url}/fr/audio-speed-changer`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Changer la Vitesse Audio",
    description: "Accélérez ou ralentissez vos fichiers audio (0,5x à 2,0x) localement dans votre navigateur, sans serveur distant.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function FrenchAudioSpeedChangerPage() {
  const faqs = [
    {
      q: "La tonalité change-t-elle lorsque j'accélère le morceau ?",
      a: "Non. L'outil utilise le filtre atempo de FFmpeg pour modifier le tempo tout en conservant la tonalité d'origine, avec 6 préréglages fixes (0,5x, 0,75x, 1,0x, 1,25x, 1,5x et 2,0x). Aux vitesses extrêmes (0,5x et 2,0x), de légers artefacts peuvent toutefois apparaître, en particulier sur la musique.",
    },
    {
      q: "Mes fichiers sont-ils envoyés sur un serveur ?",
      a: "Non. Tout le traitement s'effectue localement dans la mémoire de votre navigateur via WebAssembly ; vos fichiers restent sur votre appareil et ne sont jamais téléversés.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SeoSchema
        locale="fr"
        title="Changer la Vitesse Audio en Ligne"
        description="Accélérez ou ralentissez vos fichiers audio avec 6 préréglages (0,5x à 2,0x) via FFmpeg atempo, localement dans votre navigateur."
        url="/fr/audio-speed-changer"
        breadcrumbs={[{ label: "Outils", href: "/fr" }, { label: "Changer la Vitesse", href: "/fr/audio-speed-changer" }]}
        faqs={faqs}
        howTo={{
          name: "Comment modifier la vitesse audio en ligne",
          description: "Ajustez le tempo en trois étapes simples.",
          steps: [
            { name: "Sélectionnez le fichier", text: "Déposez votre fichier audio dans l'outil." },
            { name: "Choisissez la vitesse", text: "Sélectionnez l'un des 6 préréglages : 0,5x, 0,75x, 1,0x, 1,25x, 1,5x ou 2,0x." },
            { name: "Téléchargez", text: "Cliquez sur Appliquer et téléchargez votre fichier adapté." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/fr" },
          { label: "Changer la Vitesse", href: "/fr/audio-speed-changer" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <FastForward className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Régler le tempo audio</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Changer la Vitesse Audio en Ligne
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Accélérez ou ralentissez vos pistes audio selon 6 préréglages (0,5x à 2,0x) sans changer la tonalité. Traitement local dans votre navigateur, jamais téléversé.
        </p>
      </div>

      <DirectAnswer
        title="Modifier la cadence audio en ligne sans téléversement"
        lead="BrowserConvert utilise le filtre atempo de FFmpeg localement dans votre navigateur (préréglages 0,5x à 2,0x)."
        body="Pratique pour accélérer un cours ou un podcast (1,25x, 1,5x ou 2,0x) ou ralentir un passage musical (0,5x ou 0,75x) sans changer la tonalité, sans envoyer vos fichiers sur un serveur."
        icon="sliders"
      />

      <AudioSpeedTool />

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
