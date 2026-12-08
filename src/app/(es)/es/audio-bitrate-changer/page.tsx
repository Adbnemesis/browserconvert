import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AudioBitrateChangerTool } from "@/components/tools/AudioBitrateChangerTool";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { Gauge, HelpCircle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Cambiar Bitrate de Audio Online",
  description:
    "Cambia el bitrate de audio online gratis a 64, 96, 128, 160, 192, 256 o 320 kbps en MP3, M4A, AAC u OGG. Procesamiento local en tu navegador, sin subirlos.",
  alternates: {
    canonical: `${siteConfig.url}/es/audio-bitrate-changer`,
    languages: getHreflangAlternates("/audio-bitrate-changer"),
  },
  openGraph: {
    title: "Cambiar Bitrate de Audio Online",
    description: "Recodifica audios en MP3, M4A, AAC u OGG a 64, 96, 128, 160, 192, 256 o 320 kbps localmente en tu navegador, sin subir archivos.",
    url: `${siteConfig.url}/es/audio-bitrate-changer`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cambiador de Bitrate de Audio",
    description: "Cambia el bitrate de tus audios (64 a 320 kbps) en MP3, M4A, AAC u OGG localmente en tu navegador.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function SpanishAudioBitratePage() {
  const faqs = [
    {
      q: "¿Convertir un MP3 de 128 kbps a 320 kbps mejorará su calidad?",
      a: "No. Subir el bitrate de un archivo con pérdida no recupera los datos ya descartados y solo aumenta su tamaño. En cambio, codificar desde WAV o FLAC sin pérdida a 192–320 kbps ofrece una buena calidad en formatos comprimidos.",
    },
    {
      q: "¿Qué bitrate es ideal para música y podcasts?",
      a: "Para música, 192, 256 o 320 kbps suele ofrecer un buen equilibrio (la mayoría de los oyentes no nota diferencias). Para archivos más ligeros sirven 128 o 160 kbps, y para voz o podcasts bastan 64 o 96 kbps.",
    },
    {
      q: "¿Se sube mi archivo a algún servidor?",
      a: "No. La recodificación se ejecuta localmente en tu navegador mediante WebAssembly (hasta 1 GB por archivo) y tus archivos nunca se suben a servidores.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="es"
        title="Cambiar Bitrate de Audio Online Gratis"
        description="Recodifica archivos de audio a 64, 96, 128, 160, 192, 256 o 320 kbps en MP3, M4A, AAC u OGG localmente en tu navegador."
        url="/es/audio-bitrate-changer"
        breadcrumbs={[{ label: "Herramientas", href: "/es" }, { label: "Cambiar Bitrate", href: "/es/audio-bitrate-changer" }]}
        faqs={faqs}
        howTo={{
          name: "Cómo Cambiar el Bitrate de un Audio Online",
          description: "Recodifica cualquier archivo de audio al bitrate deseado en tres pasos.",
          steps: [
            { name: "Selecciona el Archivo", text: "Elige tu archivo de audio desde tu dispositivo." },
            { name: "Elige el Bitrate", text: "Selecciona 64, 96, 128, 160, 192, 256 o 320 kbps y el formato (MP3, M4A, AAC u OGG)." },
            { name: "Convierte y Descarga", text: "Haz clic en Cambiar Bitrate y descarga tu archivo recodificado." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/es" },
          { label: "Cambiar Bitrate", href: "/es/audio-bitrate-changer" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <Gauge className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Control de Calidad de Compresión</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Cambiar Bitrate de Audio Online Gratis
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Recodifica archivos de audio (hasta 1 GB) a 64, 96, 128, 160, 192, 256 o 320 kbps en MP3, M4A, AAC u OGG. Procesamiento local en tu navegador, sin subir archivos.
        </p>
      </div>

      <DirectAnswer
        title="Cómo Cambiar la Tasa de Bits (Bitrate) en el Navegador"
        lead="BrowserConvert recodifica tu audio al bitrate que elijas directamente en tu navegador."
        body="El cambio de bitrate se procesa localmente en tu dispositivo (hasta 1 GB por archivo) con salida en MP3, M4A, AAC u OGG, sin subir tus archivos a servidores externos."
        icon="sliders"
      />

      <AudioBitrateChangerTool />

      <AdSlot className="max-w-3xl mx-auto" />

      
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
