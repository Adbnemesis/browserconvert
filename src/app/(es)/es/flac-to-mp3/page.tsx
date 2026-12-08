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
  title: "Convertir FLAC a MP3 Online Gratis",
  description: "Convierte FLAC a MP3 online gratis hasta 320 kbps. Reduce archivos FLAC de hasta 1 GB localmente en tu navegador, sin subir tus audios a servidores.",
  alternates: {
    canonical: `${siteConfig.url}/es/flac-to-mp3`,
    languages: getHreflangAlternates("/flac-to-mp3"),
  },
  openGraph: {
    title: "Convertir FLAC a MP3 Online Gratis",
    description: "Convierte FLAC a MP3 online gratis hasta 320 kbps. Reduce archivos FLAC de hasta 1 GB localmente en tu navegador, sin subir tus audios a servidores.",
    url: `${siteConfig.url}/es/flac-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Convertir FLAC a MP3 Online Gratis",
    description: "Convierte FLAC a MP3 online gratis hasta 320 kbps. Reduce archivos FLAC de hasta 1 GB localmente en tu navegador, sin subir tus audios a servidores.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function ES_flac_to_mp3_Page() {
  const faqs = [
    {
        "q": "¿Por qué convertir de FLAC a MP3?",
        "a": "Los archivos FLAC sin pérdida ocupan mucho espacio (unos 25–45 MB por canción) y no funcionan en algunos estéreos de auto o reproductores antiguos. Convertir a MP3 reduce el tamaño en torno a un 60–70% para reproducirlos en casi cualquier equipo."
    },
    {
        "q": "¿Qué tasa de bits (bitrate) debo elegir?",
        "a": "El convertidor usa 192 kbps por defecto, pero puedes elegir 320 kbps en los ajustes. MP3 es un formato con pérdida y descarta parte de los datos del FLAC, aunque a 192–320 kbps la mayoría de las personas no nota la diferencia."
    },
    {
        "q": "¿Se suben mis archivos de música a algún servidor?",
        "a": "No. El proceso se ejecuta localmente en tu navegador mediante WebAssembly (hasta 1 GB por archivo). Tus archivos nunca se suben a servidores."
    }
];

  const comparisonRows = [
    {
        "feature": "Tipo de compresión",
        "sourceValue": "Sin pérdida (FLAC)",
        "targetValue": "Con pérdida (MP3)"
    },
    {
        "feature": "Bitrate típico",
        "sourceValue": "700–1,100 kbps (CD 16 bits típico)",
        "targetValue": "192 kbps por defecto (hasta 320 kbps)"
    },
    {
        "feature": "Tamaño de álbum",
        "sourceValue": "350–500 MB",
        "targetValue": "100–180 MB (~60–70% menos)"
    },
    {
        "feature": "Compatibilidad",
        "sourceValue": "Limitada en reproductores antiguos",
        "targetValue": "Casi todos los reproductores y dispositivos"
    }
];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="es"
        title="Convertir FLAC a MP3 Online Gratis"
        description="Convierte FLAC a MP3 online gratis hasta 320 kbps. Reduce archivos FLAC de hasta 1 GB localmente en tu navegador, sin subir tus audios a servidores."
        url="/es/flac-to-mp3"
        breadcrumbs={[
          { label: "Convertidor", href: "/es" },
          { label: "FLAC a MP3", href: "/es/flac-to-mp3" }
        ]}
        faqs={faqs}
      />

      <Breadcrumbs
        items={[
          { label: "Convertidor", href: "/es" },
          { label: "FLAC a MP3", href: "/es/flac-to-mp3" }
        ]}
      />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 dark:bg-white/5 px-3 py-1 text-xs font-semibold text-brand-700 dark:text-brand-300 border border-brand-200/80 dark:border-white/10 mb-3">
          <FileAudio className="h-3.5 w-3.5" />
          <span>Audio sin pérdidas a MP3</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Convertir FLAC a MP3 Online Gratis
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
          Convierte archivos FLAC sin pérdida (hasta 1 GB por archivo) a MP3 a 192 kbps por defecto o elige 320 kbps en los ajustes. Procesamiento local en tu navegador, sin subir archivos.
        </p>
      </div>

      <DirectAnswer
        question="¿Cómo convertir FLAC a MP3 manteniendo buena calidad de sonido?"
        answer="BrowserConvert convierte archivos FLAC a MP3 localmente en tu navegador usando 192 kbps por defecto; si quieres la tasa máxima de MP3, elige 320 kbps en los ajustes. MP3 es un formato con pérdida, pero a 192–320 kbps la mayoría de los oyentes no nota diferencia y el archivo pesa alrededor de un 60–70% menos."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="mp3"
          acceptTypes="audio/flac,.flac"
        />
      </div>

      <AdSlot position="headerBanner" />

      <ComparisonTable
        sourceName="FLAC (Sin pérdidas)"
        targetName="MP3 (192k–320k)"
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
