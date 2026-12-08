import React from "react";
import type { Metadata } from "next";
import { AudioCompressorTool } from "@/components/tools/AudioCompressorTool";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { Minimize2, HelpCircle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Compresser Audio en Ligne",
  description:
    "Compressez vos fichiers MP3, WAV, FLAC et M4A gratuitement grâce à 4 préréglages de 64 à 160 kbps (MP3, OPUS, M4A). Traitement local, jamais téléversé.",
  alternates: {
    canonical: `${siteConfig.url}/fr/audio-compressor`,
    languages: getHreflangAlternates("/audio-compressor"),
  },
  openGraph: {
    title: "Compresser Audio en Ligne",
    description: "Réduisez la taille de vos fichiers MP3, WAV et FLAC avec 4 préréglages (64 à 160 kbps) dans votre navigateur, sans téléversement.",
    url: `${siteConfig.url}/fr/audio-compressor`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Compresseur Audio en Ligne",
    description: "Allégez vos fichiers audio avec 4 préréglages de 64 à 160 kbps localement dans votre navigateur.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function FrenchAudioCompressorPage() {
  const faqs = [
    {
      q: "De combien peut-on réduire la taille d'un fichier audio ?",
      a: "L'outil réencode votre fichier à un débit plus bas selon 4 préréglages (64, 96, 128 ou 160 kbps) en sortie MP3, OPUS ou M4A, sans conversion en mono. Un WAV ou un FLAC diminue généralement de 85 % ou plus ; un MP3 à 320 kbps perd plus de la moitié de sa taille à 128 kbps.",
    },
    {
      q: "Y a-t-il une dégradation audible de la qualité ?",
      a: "Oui, réduire le débit est une compression avec perte. Les préréglages 128 et 160 kbps conviennent bien à la musique, et 96 kbps à la voix ou aux podcasts. À 64 kbps (prévu surtout pour la parole), la musique en MP3 peut paraître plus terne ; le format OPUS se comporte mieux aux très bas débits.",
    },
    {
      q: "Mes fichiers sont-ils envoyés sur un serveur ?",
      a: "Non. Toute la compression s'effectue localement dans votre navigateur via WebAssembly ; vos fichiers restent sur votre appareil et ne sont jamais téléversés.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SeoSchema
        locale="fr"
        title="Compresser Audio en Ligne Gratuit"
        description="Compressez vos fichiers MP3, WAV, FLAC et M4A en MP3, OPUS ou M4A avec 4 préréglages (64 à 160 kbps), localement dans votre navigateur."
        url="/fr/audio-compressor"
        breadcrumbs={[{ label: "Outils", href: "/fr" }, { label: "Compresser Audio", href: "/fr/audio-compressor" }]}
        faqs={faqs}
        howTo={{
          name: "Comment compresser un fichier audio en ligne",
          description: "Allégez un fichier audio en trois étapes simples.",
          steps: [
            { name: "Sélectionnez le fichier", text: "Déposez votre piste MP3, WAV, FLAC ou M4A dans le compresseur." },
            { name: "Choisissez le niveau", text: "Sélectionnez un préréglage parmi 64, 96, 128 ou 160 kbps et la sortie (MP3, OPUS ou M4A)." },
            { name: "Compressez & Téléchargez", text: "Cliquez sur Compresser et téléchargez le fichier allégé." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/fr" },
          { label: "Compresser Audio", href: "/fr/audio-compressor" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <Minimize2 className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Réduire la taille audio</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Compresser Audio en Ligne Gratuit
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Allégez vos fichiers MP3, WAV, FLAC et M4A avec 4 préréglages de 64 à 160 kbps (sortie MP3, OPUS ou M4A). Traitement local dans votre navigateur, jamais téléversé.
        </p>
      </div>

      <DirectAnswer
        title="Réduire la taille d'un fichier audio dans le navigateur sans téléversement"
        lead="BrowserConvert réencode vos fichiers audio à 64, 96, 128 ou 160 kbps directement sur votre appareil."
        body="Choisissez 128 ou 160 kbps pour la musique, ou 64 à 96 kbps pour la voix afin d'envoyer facilement vos pistes par e-mail ou messagerie, sans les téléverser sur un serveur."
        icon="sliders"
      />

      <AudioCompressorTool />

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
