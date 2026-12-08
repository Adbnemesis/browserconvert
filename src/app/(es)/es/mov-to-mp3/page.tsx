import React from "react";
import type { Metadata } from "next";
import { Converter } from "@/components/converter/Converter";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { ComparisonTable } from "@/components/seo/ComparisonTable";
import { Film, HelpCircle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Convertir MOV a MP3 Online Gratis",
  description: "Convierte QuickTime MOV a MP3 online gratis. Extrae audio de grabaciones de iPhone y Mac de hasta 1 GB localmente en tu navegador, sin subir archivos.",
  alternates: {
    canonical: `${siteConfig.url}/es/mov-to-mp3`,
    languages: getHreflangAlternates("/mov-to-mp3"),
  },
  openGraph: {
    title: "Convertir MOV a MP3 Online Gratis",
    description: "Convierte QuickTime MOV a MP3 online gratis. Extrae audio de grabaciones de iPhone y Mac de hasta 1 GB localmente en tu navegador, sin subir archivos.",
    url: `${siteConfig.url}/es/mov-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Convertir MOV a MP3 Online Gratis",
    description: "Convierte QuickTime MOV a MP3 online gratis. Extrae audio de grabaciones de iPhone y Mac de hasta 1 GB localmente en tu navegador, sin subir archivos.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function ES_mov_to_mp3_Page() {
  const faqs = [
    {
        "q": "¿Puedo convertir videos 4K grabados con iPhone?",
        "a": "Sí, siempre que el archivo no supere el límite de 1 GB. BrowserConvert descarta la pista de video y codifica únicamente el audio en tu navegador."
    },
    {
        "q": "¿Por qué convertir MOV a MP3?",
        "a": "Los archivos MOV suelen ocupar cientos de megabytes. Si solo necesitas el audio de una entrevista, clase o ensayo, extraerlo en MP3 reduce mucho el tamaño (ten en cuenta que MP3 es un formato con pérdida, aunque a 192–320 kbps la mayoría no nota diferencia)."
    },
    {
        "q": "¿Se suben mis videos privados a servidores?",
        "a": "Nunca. El archivo de video permanece en tu dispositivo y se procesa localmente en la memoria del navegador."
    }
];

  const comparisonRows = [
    {
        "feature": "Contenido",
        "sourceValue": "Video ProRes/H.264 + Audio",
        "targetValue": "Solo audio MP3 (con pérdida)"
    },
    {
        "feature": "Tamaño (5 min)",
        "sourceValue": "200 MB – 1 GB (límite: 1 GB por archivo)",
        "targetValue": "5 MB – 12 MB (según bitrate)"
    },
    {
        "feature": "Procesamiento",
        "sourceValue": "Sin subir a servidores",
        "targetValue": "Conversión local en tu navegador"
    }
];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="es"
        title="Convertir MOV a MP3 Online Gratis - Extraer Audio de Videos MOV"
        description="Convierte QuickTime MOV a MP3 online gratis. Extrae audio de grabaciones de iPhone y Mac de hasta 1 GB localmente en tu navegador, sin subir archivos."
        url="/es/mov-to-mp3"
        breadcrumbs={[
          { label: "Convertidor", href: "/es" },
          { label: "MOV a MP3", href: "/es/mov-to-mp3" }
        ]}
        faqs={faqs}
      />

      <Breadcrumbs
        items={[
          { label: "Convertidor", href: "/es" },
          { label: "MOV a MP3", href: "/es/mov-to-mp3" }
        ]}
      />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 dark:bg-white/5 px-3 py-1 text-xs font-semibold text-brand-700 dark:text-brand-300 border border-brand-200/80 dark:border-white/10 mb-3">
          <Film className="h-3.5 w-3.5" />
          <span>Video a audio</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Convertir MOV a MP3 Online Gratis
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
          Extrae la pista de audio de videos QuickTime MOV de iPhone y Mac (hasta 1 GB por archivo) en MP3. Procesamiento local en tu navegador, sin subir archivos.
        </p>
      </div>

      <DirectAnswer
        question="¿Cómo extraer el audio de un video MOV de iPhone sin subirlo a la nube?"
        answer="Arrastra tu archivo MOV (hasta 1 GB) a BrowserConvert. El navegador extrae la pista de audio localmente sin subir el video y la codifica en MP3 (192 kbps por defecto, o hasta 320 kbps en ajustes). MP3 es un formato con pérdida, pero a 192–320 kbps la mayoría de los oyentes no nota la diferencia."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="mp3"
          acceptTypes="video/quicktime,.mov"
        />
      </div>

      <AdSlot position="headerBanner" />

      <ComparisonTable
        sourceName="MOV QuickTime (Video)"
        targetName="Audio MP3 (Sonido)"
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
