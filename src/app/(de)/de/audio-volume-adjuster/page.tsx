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
  title: "Audio Lautstärke anpassen",
  description:
    "Audiolautstärke kostenlos online anpassen. Machen Sie Audiodateien bis 1 GB per Regler (10 % bis 200 %) lokal im Browser lauter oder leiser – ohne Upload.",
  alternates: {
    canonical: `${siteConfig.url}/de/audio-volume-adjuster`,
    languages: getHreflangAlternates("/audio-volume-adjuster"),
  },
  openGraph: {
    title: "Audio Lautstärke anpassen",
    description: "Lautstärke von Audiodateien bis 1 GB per Regler (10 % bis 200 %) lokal im Browser verstärken oder absenken – ohne Upload.",
    url: `${siteConfig.url}/de/audio-volume-adjuster`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "de_DE",
  },
  twitter: {
    card: "summary_large_image",
    title: "Audio Lautstärke anpassen",
    description: "Audiodateien per Regler (10 % bis 200 %) lokal im Browser lauter oder leiser machen – ohne Upload.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function GermanAudioVolumeAdjusterPage() {
  const faqs = [
    {
      q: "Wie mache ich eine Audiodatei lauter – und kann es zu Verzerrungen kommen?",
      a: "Über die Vorlagen (50 % bis 200 %) oder den Schieberegler von 10 % bis 200 % wendet das Tool eine einfache lineare Verstärkung an – ohne automatische Pegelanpassung und ohne Übersteuerungsschutz. Wenn Sie bereits laute Aufnahmen zu stark anheben, kann der Ton übersteuern (Clipping) und verzerren.",
    },
    {
      q: "Wird die Datei auf einen Server hochgeladen?",
      a: "Nein. Dateien bis zu 1 GB pro Datei werden lokal im Browser über WebAssembly verarbeitet und nie hochgeladen.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SeoSchema
        locale="de"
        title="Audio Lautstärke anpassen online"
        description="Passen Sie die Lautstärke von Audiodateien bis 1 GB per linearer Verstärkung (10 % bis 200 %) lokal im Browser an – ohne Upload."
        url="/de/audio-volume-adjuster"
        breadcrumbs={[{ label: "Tools", href: "/de" }, { label: "Lautstärke Anpassen", href: "/de/audio-volume-adjuster" }]}
        faqs={faqs}
        howTo={{
          name: "So passen Sie die Audiolautstärke online an",
          description: "Machen Sie Audiodateien in drei einfachen Schritten lauter oder leiser.",
          steps: [
            { name: "Datei auswählen", text: "Wählen Sie Ihre Audiodatei (bis 1 GB) von Ihrem Gerät aus." },
            { name: "Lautstärke regeln", text: "Wählen Sie eine Vorlage oder stellen Sie den Regler zwischen 10 % und 200 % ein." },
            { name: "Speichern", text: "Klicken Sie auf Anwenden und laden Sie die angepasste Datei herunter." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Startseite", href: "/de" },
          { label: "Lautstärke Anpassen", href: "/de/audio-volume-adjuster" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <Volume2 className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Audiolautstärke anpassen</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Audio Lautstärke anpassen online
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Machen Sie leise Audiodateien bis 1 GB lauter oder senken Sie zu laute Spuren ab (10 % bis 200 %, lineare Verstärkung). Lokal im Browser verarbeitet, nie hochgeladen.
        </p>
      </div>

      <DirectAnswer
        title="Audiodateien lokal im Browser lauter oder leiser machen"
        lead="BrowserConvert wendet eine einfache lineare Verstärkung von 10 % bis 200 % lokal im Browser an."
        body="Verstärken Sie leise Sprachnotizen oder dämpfen Sie zu laute Aufnahmen direkt auf Ihrem Gerät, ohne Dateien hochzuladen. Es gibt keine automatische Lautheitsanpassung und keinen Clipping-Schutz – heben Sie bereits lautes Audio daher vorsichtig an, um Übersteuerung zu vermeiden."
        icon="sliders"
      />

      <AudioVolumeTool />

      <AdSlot className="max-w-3xl mx-auto" />

      
      <div className="max-w-3xl mx-auto space-y-6 pt-6 border-t border-slate-200/60 dark:border-white/5">
        <div className="flex items-center gap-2 text-slate-900 dark:text-zinc-100 font-semibold text-lg">
          <HelpCircle className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          <h2>Häufig gestellte Fragen (FAQ)</h2>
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
