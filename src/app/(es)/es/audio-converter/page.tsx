import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Converter } from "@/components/converter/Converter";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { SUPPORTED_OUTPUT_FORMATS } from "@/lib/config/formats";
import { FileAudio, ArrowRight, ShieldCheck, CheckCircle2, HelpCircle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Convertidor de Audio Online Gratis",
  description:
    "Convertidor de audio online gratis. Convierte entre MP3, WAV, M4A, FLAC, AAC, OGG y OPUS (hasta 1 GB) localmente en tu navegador, sin subir archivos.",
  alternates: {
    canonical: `${siteConfig.url}/es/audio-converter`,
    languages: getHreflangAlternates("/audio-converter"),
  },
  openGraph: {
    title: "Convertidor de Audio Online Gratis",
    description: "Convierte entre MP3, WAV, M4A, FLAC, AAC, OGG y OPUS localmente en tu navegador, sin subir archivos a servidores.",
    url: `${siteConfig.url}/es/audio-converter`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Convertidor de Audio Online",
    description: "Convierte archivos de audio localmente en tu navegador sin subir archivos a servidores.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function SpanishAudioConverterPage() {
  const faqs = [
    {
      q: "¿Entre qué formatos de audio puedo convertir?",
      a: "BrowserConvert admite conversiones entre MP3, WAV, M4A, AAC, FLAC, OGG y OPUS. También puedes importar formatos como AIFF y WMA.",
    },
    {
      q: "¿Cómo elijo el mejor formato de audio?",
      a: "Elige MP3 para reproducir en casi cualquier dispositivo, WAV para edición de audio sin compresión, M4A para dispositivos Apple y FLAC para archivo sin pérdida con menor tamaño que WAV.",
    },
    {
      q: "¿Se pierde calidad durante la conversión?",
      a: "Depende del formato de salida. WAV y FLAC son sin pérdida, mientras que MP3, M4A, AAC, OGG y OPUS son formatos con pérdida. Al convertir a MP3 entre 192 y 320 kbps, la mayoría de las personas no nota la diferencia respecto al original.",
    },
    {
      q: "¿Puedo convertir varios archivos a la vez?",
      a: "Sí. Puedes añadir varios archivos de hasta 1 GB cada uno al mismo tiempo. El convertidor los procesa uno a uno en tu navegador y te permite descargarlos individualmente o juntos en un ZIP.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="es"
        title="Convertidor de Audio Online Gratis"
        description="Convierte entre MP3, WAV, M4A, FLAC, AAC, OGG y OPUS localmente en tu navegador, sin subir archivos."
        url="/es/audio-converter"
        breadcrumbs={[{ label: "Inicio", href: "/es" }, { label: "Convertidor de Audio", href: "/es/audio-converter" }]}
        faqs={faqs}
        howTo={{
          name: "Cómo Convertir Archivos de Audio Online",
          description: "Convierte cualquier archivo de audio en tres pasos sencillos.",
          steps: [
            { name: "Selecciona los Audios", text: "Arrastra tus canciones o audios al convertidor." },
            { name: "Elige el Formato", text: "Selecciona MP3, WAV, M4A, FLAC, AAC, OGG u OPUS y ajusta el bitrate si aplica." },
            { name: "Descarga el Resultado", text: "Haz clic en Convertir y descarga tus archivos procesados." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/es" },
          { label: "Convertidor de Audio", href: "/es/audio-converter" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <FileAudio className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Conversión de Audio Universal</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Convertidor de Audio Online Gratis
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Convierte entre MP3, WAV, M4A, FLAC, AAC, OGG y OPUS (hasta 1 GB por archivo). Procesamiento local en tu navegador, sin subir archivos.
        </p>
      </div>

      <DirectAnswer
        title="Conversión de Audio Local en tu Navegador"
        lead="BrowserConvert procesa todas las pistas de audio en la memoria local de tu dispositivo."
        body="A diferencia de los convertidores que suben tus canciones o grabaciones a servidores remotos, BrowserConvert procesa archivos de hasta 1 GB localmente mediante WebAssembly, sin enviarlos por internet."
        icon="shield"
      />

      <Converter
        dropzoneHeadline="Arrastra tus archivos de audio aquí"
        dropzoneSubheadline="o haz clic para seleccionar archivos desde tu dispositivo"
      />

      <AdSlot className="max-w-4xl mx-auto" />

      
      <div className="max-w-3xl mx-auto space-y-6 pt-6 border-t border-slate-200/60 dark:border-white/5">
        <div className="flex items-center gap-2 text-slate-900 dark:text-zinc-100 font-semibold text-lg">
          <HelpCircle className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          <h2>Preguntas Frecuentes</h2>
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
