import React from "react";
import type { Metadata } from "next";
import { AudioMergerTool } from "@/components/tools/AudioMergerTool";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { Combine, HelpCircle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Fusionner Audio en Ligne",
  description:
    "Fusionnez plusieurs pistes MP3, WAV et M4A en un seul fichier gratuitement (sortie MP3, WAV ou M4A). Traitement local dans votre navigateur, sans envoi.",
  alternates: {
    canonical: `${siteConfig.url}/fr/audio-merger`,
    languages: getHreflangAlternates("/audio-merger"),
  },
  openGraph: {
    title: "Fusionner Audio en Ligne",
    description: "Assemblez plusieurs pistes audio bout à bout en MP3, WAV ou M4A directement dans votre navigateur, sans téléversement.",
    url: `${siteConfig.url}/fr/audio-merger`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Fusionner Audio en Ligne",
    description: "Assemblez vos fichiers audio bout à bout en MP3, WAV ou M4A localement dans votre navigateur.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function FrenchAudioMergerPage() {
  const faqs = [
    {
      q: "Combien de fichiers puis-je fusionner, et un silence est-il ajouté entre les pistes ?",
      a: "Vous pouvez assembler deux pistes ou plus selon la mémoire disponible dans votre navigateur. Les pistes sont collées bout à bout sans pause ajoutée ; tout silence déjà présent au début ou à la fin d'un fichier d'origine est conservé.",
    },
    {
      q: "Puis-je combiner des formats différents (ex. MP3 et WAV) ?",
      a: "Oui. Vous pouvez mélanger des fichiers MP3, WAV, M4A ou d'autres formats audio dans la même liste. FFmpeg les décode, les assemble dans l'ordre choisi et exporte le résultat en MP3 (192 kbps), WAV (PCM 16 bits) ou M4A (AAC 192 kbps).",
    },
    {
      q: "Mes enregistrements privés sont-ils téléversés ?",
      a: "Non. Tout s'exécute localement dans la mémoire de votre navigateur via WebAssembly ; vos fichiers restent sur votre appareil et ne sont jamais envoyés sur un serveur.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SeoSchema
        locale="fr"
        title="Fusionner Audio en Ligne Gratuit"
        description="Assemblez plusieurs pistes audio bout à bout en MP3 (192 kbps), WAV (16 bits) ou M4A (AAC 192 kbps), localement dans votre navigateur."
        url="/fr/audio-merger"
        breadcrumbs={[{ label: "Outils", href: "/fr" }, { label: "Fusionner Audio", href: "/fr/audio-merger" }]}
        faqs={faqs}
        howTo={{
          name: "Comment fusionner des fichiers audio en ligne",
          description: "Assemblez vos pistes audio en trois étapes simples.",
          steps: [
            { name: "Ajoutez les fichiers", text: "Déposez deux ou plusieurs fichiers audio dans l'outil." },
            { name: "Organisez l'ordre", text: "Réglez l'ordre avec les flèches et choisissez MP3 (192k), WAV (16 bits) ou M4A (AAC 192k)." },
            { name: "Fusionnez & Téléchargez", text: "Cliquez sur Fusionner et téléchargez le fichier assemblé." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/fr" },
          { label: "Fusionner Audio", href: "/fr/audio-merger" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <Combine className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Assembler des pistes audio</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Fusionner Audio en Ligne Gratuit
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Assemblez plusieurs pistes audio bout à bout sans espace ajouté, puis exportez en MP3 (192 kbps), WAV (16 bits) ou M4A (AAC 192 kbps). Traitement local dans votre navigateur.
        </p>
      </div>

      <DirectAnswer
        title="Assembler des fichiers audio en ligne sans téléversement"
        lead="BrowserConvert fusionne vos morceaux localement grâce à WebAssembly."
        body="Les pistes s'enchaînent sans silence ajouté, tout en conservant les silences déjà présents au début ou à la fin de chaque fichier. Exportez en MP3 (192 kbps), WAV (16 bits) ou M4A (AAC 192 kbps) sur votre appareil, sans téléversement."
        icon="sliders"
      />

      <AudioMergerTool />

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
