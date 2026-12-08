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
  title: "Convertir M4A en MP3 Gratuit en Ligne",
  description:
    "Convertissez vos fichiers M4A et mémos vocaux iPhone en MP3 gratuitement dans votre navigateur. Traitement local sur votre appareil, jamais téléversé.",
  alternates: {
    canonical: `${siteConfig.url}/fr/m4a-to-mp3`,
    languages: getHreflangAlternates("/m4a-to-mp3"),
  },
  openGraph: {
    title: "Convertir M4A en MP3 Gratuit en Ligne",
    description: "Convertissez vos mémos vocaux iPhone et fichiers M4A en MP3 directement dans votre navigateur, sans téléversement.",
    url: `${siteConfig.url}/fr/m4a-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "fr_FR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Convertisseur M4A en MP3",
    description: "Convertissez vos mémos vocaux Apple et fichiers M4A en MP3 localement dans votre navigateur.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function FrenchM4aToMp3Page() {
  const faqs = [
    {
      q: "Pourquoi l'iPhone enregistre-t-il les mémos vocaux en M4A ?",
      a: "Apple utilise le format M4A avec compression AAC car il offre une bonne qualité vocale à faible débit. Cependant, de nombreux autoradios et lecteurs audio anciens ne lisent que le MP3.",
    },
    {
      q: "Y a-t-il une perte de qualité sonore lors de la conversion M4A en MP3 ?",
      a: "Un peu, car le M4A (AAC) et le MP3 sont tous deux des formats avec perte : réencoder en MP3 retire légèrement des données. À 192 ou 320 kbps, la plupart des auditeurs n'entendent pas de différence, notamment sur les mémos vocaux et la musique du quotidien.",
    },
    {
      q: "Mes enregistrements vocaux confidentiels sont-ils envoyés sur un serveur ?",
      a: "Non. Le traitement s'effectue localement dans la mémoire de votre navigateur via WebAssembly. Vos fichiers (jusqu'à 1 Go chacun) restent sur votre appareil et ne sont jamais téléversés.",
    },
    {
      q: "Puis-je convertir plusieurs mémos vocaux simultanément ?",
      a: "Oui. Vous pouvez ajouter plusieurs fichiers M4A (jusqu'à 1 Go chacun) : ils sont convertis les uns après les autres et peuvent être téléchargés séparément ou regroupés dans une archive ZIP.",
    },
  ];

  const comparisonRows = [
    { feature: "Codec audio", sourceValue: "AAC (Advanced Audio Coding)", targetValue: "MPEG-1 Audio Layer III (MP3, avec perte)" },
    { feature: "Écosystème natif", sourceValue: "Apple iOS, macOS, iTunes", targetValue: "Windows, Android, Linux, autoradios, appareils Apple" },
    { feature: "Compatibilité", sourceValue: "Appareils modernes et univers Apple", targetValue: "Presque tous les appareils et lecteurs audio" },
    { feature: "Qualité audio", sourceValue: "Très efficace à faible débit", targetValue: "Bonne qualité à 192–320 kbps (compression avec perte)" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="fr"
        title="Convertir M4A en MP3 Gratuit en Ligne"
        description="Convertissez vos mémos vocaux iPhone et fichiers M4A en MP3 dans votre navigateur. Traitement local, jamais téléversé."
        url="/fr/m4a-to-mp3"
        breadcrumbs={[{ label: "Convertisseur", href: "/fr" }, { label: "M4A en MP3", href: "/fr/m4a-to-mp3" }]}
        faqs={faqs}
        howTo={{
          name: "Comment convertir M4A en MP3 en ligne",
          description: "Convertissez vos mémos vocaux Apple en trois étapes simples.",
          steps: [
            { name: "Sélectionnez le fichier M4A", text: "Déposez vos enregistrements M4A (jusqu'à 1 Go chacun) dans le convertisseur." },
            { name: "Réglez le débit", text: "Gardez 192 kbps (par défaut) ou choisissez jusqu'à 320 kbps." },
            { name: "Téléchargez le MP3", text: "Cliquez sur Tout Convertir et téléchargez vos fichiers MP3." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Accueil", href: "/fr" },
          { label: "M4A en MP3", href: "/fr/m4a-to-mp3" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <FileAudio className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Conversion M4A vers MP3</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Convertir M4A en MP3 Gratuit en Ligne
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Convertissez vos mémos vocaux Apple et fichiers M4A en MP3 (jusqu'à 1 Go par fichier). Traitement local dans votre navigateur, jamais téléversé.
        </p>
      </div>

      <DirectAnswer
        title="Convertir les mémos vocaux iPhone en MP3 sans passer par le cloud"
        lead="BrowserConvert transforme vos enregistrements M4A directement dans la mémoire de votre appareil."
        body="Grâce à WebAssembly, vos notes vocales et réunions sont traitées localement dans votre navigateur et ne sont jamais envoyées sur un serveur distant."
        icon="music"
      />

      <Converter
        initialOutputFormat="mp3"
        acceptTypes={{ "audio/x-m4a": [".m4a"], "audio/m4a": [".m4a"], "audio/aac": [".aac"] }}
        dropzoneHeadline="Déposez vos mémos vocaux M4A ici"
        dropzoneSubheadline="ou cliquez pour sélectionner des fichiers M4A depuis votre appareil"
      />

      <AdSlot className="max-w-4xl mx-auto" />

      
      <ComparisonTable
        sourceFormat="M4A (Apple Audio)"
        targetFormat="MP3 (Universel)"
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
