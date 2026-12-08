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
  title: "Convertir MP3 a WAV Online Gratis",
  description: "Convierte MP3 a WAV online gratis. Decodifica archivos MP3 (hasta 1 GB) a WAV PCM de 16 bits para edición de audio, localmente en tu navegador sin subirlos.",
  alternates: {
    canonical: `${siteConfig.url}/es/mp3-to-wav`,
    languages: getHreflangAlternates("/mp3-to-wav"),
  },
  openGraph: {
    title: "Convertir MP3 a WAV Online Gratis",
    description: "Convierte MP3 a WAV online gratis. Decodifica archivos MP3 (hasta 1 GB) a WAV PCM de 16 bits para edición de audio, localmente en tu navegador sin subirlos.",
    url: `${siteConfig.url}/es/mp3-to-wav`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Convertir MP3 a WAV Online Gratis",
    description: "Convierte MP3 a WAV online gratis. Decodifica archivos MP3 (hasta 1 GB) a WAV PCM de 16 bits para edición de audio, localmente en tu navegador sin subirlos.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function ES_mp3_to_wav_Page() {
  const faqs = [
    {
        "q": "¿Se recupera la calidad original al pasar de MP3 a WAV?",
        "a": "No. Convertir un MP3 a WAV no puede recuperar la calidad perdida al crear el MP3, aunque evita pérdidas adicionales por recompresión al editar. Ten en cuenta que el tamaño aumenta bastante: un MP3 de 5 MB a 128 kbps pasa a ~55 MB en WAV (un WAV estéreo de 16 bits a 44.1 kHz ocupa ~10.6 MB/min)."
    },
    {
        "q": "¿Qué formato de WAV se genera?",
        "a": "BrowserConvert genera archivos WAV PCM de 16 bits manteniendo la frecuencia de muestreo original del archivo, salvo que la cambies en los ajustes. Es compatible con casi todos los programas de edición."
    },
    {
        "q": "¿Mis archivos se suben a la red?",
        "a": "No. La conversión ocurre localmente en tu navegador mediante WebAssembly (hasta 1 GB por archivo) y tus archivos nunca se suben a servidores."
    }
];

  const comparisonRows = [
    {
        "feature": "Tipo de archivo",
        "sourceValue": "Comprimido con pérdida",
        "targetValue": "PCM lineal de 16 bits sin compresión"
    },
    {
        "feature": "Tamaño aproximado",
        "sourceValue": "5 MB (MP3 a 128 kbps)",
        "targetValue": "~55 MB (~10.6 MB/min a 44.1 kHz estéreo)"
    },
    {
        "feature": "Uso recomendado",
        "sourceValue": "Escucha cotidiana y compartir",
        "targetValue": "Edición en DAWs y flujo sin recompresión"
    }
];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="es"
        title="Convertir MP3 a WAV Online Gratis - Descomprimir Audio MP3 para DAWs"
        description="Convierte MP3 a WAV online gratis. Decodifica archivos MP3 (hasta 1 GB) a WAV PCM de 16 bits para edición de audio, localmente en tu navegador sin subirlos."
        url="/es/mp3-to-wav"
        breadcrumbs={[
          { label: "Convertidor", href: "/es" },
          { label: "MP3 a WAV", href: "/es/mp3-to-wav" }
        ]}
        faqs={faqs}
      />

      <Breadcrumbs
        items={[
          { label: "Convertidor", href: "/es" },
          { label: "MP3 a WAV", href: "/es/mp3-to-wav" }
        ]}
      />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 dark:bg-white/5 px-3 py-1 text-xs font-semibold text-brand-700 dark:text-brand-300 border border-brand-200/80 dark:border-white/10 mb-3">
          <FileAudio className="h-3.5 w-3.5" />
          <span>Descompresión para DAWs</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Convertir MP3 a WAV Online Gratis
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
          Convierte archivos MP3 (hasta 1 GB) a WAV PCM de 16 bits manteniendo su frecuencia de muestreo original salvo que la cambies. Procesamiento local en tu navegador, sin subir archivos.
        </p>
      </div>

      <DirectAnswer
        question="¿Por qué convertir MP3 a WAV y qué ventajas tiene?"
        answer="Convertir MP3 a WAV genera audio PCM de 16 bits (conservando la frecuencia de muestreo original salvo que la cambies) útil para editores que trabajan mejor con pistas sin compresión. No recupera la calidad perdida en el MP3 y aumenta el tamaño: un MP3 de 5 MB a 128 kbps pasa a ~55 MB en WAV (~10.6 MB/min a 44.1 kHz estéreo)."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="wav"
          acceptTypes="audio/mpeg,audio/mp3,.mp3"
        />
      </div>

      <AdSlot position="headerBanner" />

      <ComparisonTable
        sourceName="MP3 (Comprimido)"
        targetName="WAV (Sin compresión)"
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
