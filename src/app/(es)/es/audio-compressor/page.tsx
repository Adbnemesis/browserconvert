import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AudioCompressorTool } from "@/components/tools/AudioCompressorTool";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { Minimize2, HelpCircle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Compresor de Audio Online",
  description:
    "Comprime archivos de audio online gratis a MP3, OPUS o M4A en 64, 96, 128 o 160 kbps. Procesa audios de hasta 1 GB localmente en tu navegador, sin subirlos.",
  alternates: {
    canonical: `${siteConfig.url}/es/audio-compressor`,
    languages: getHreflangAlternates("/audio-compressor"),
  },
  openGraph: {
    title: "Compresor de Audio Online",
    description: "Reduce el peso de archivos MP3, WAV, FLAC y M4A en 64, 96, 128 o 160 kbps (MP3, OPUS o M4A) localmente en tu navegador.",
    url: `${siteConfig.url}/es/audio-compressor`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Compresor de Audio Online",
    description: "Comprime archivos de audio a MP3, OPUS o M4A localmente en tu navegador, sin subir datos.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function SpanishAudioCompressorPage() {
  const faqs = [
    {
      q: "¿Cómo funciona la compresión de audio en BrowserConvert?",
      a: "El compresor vuelve a codificar tu audio (hasta 1 GB por archivo) en MP3, OPUS o M4A usando cuatro niveles predefinidos: 64, 96, 128 o 160 kbps. Conserva los canales originales (no mezcla a mono) y procesa todo localmente en tu navegador.",
    },
    {
      q: "¿La compresión afectará a la calidad del audio?",
      a: "Sí, comprimir implica recodificar con pérdida para reducir tamaño. Para música, 128 o 160 kbps suele mantener buena calidad, mientras que a 64 kbps la música puede sonar más apagada o con menos detalle. Los ajustes de 64 y 96 kbps resultan más adecuados para voz y podcasts.",
    },
    {
      q: "¿Puedo comprimir audio para enviarlo por correo o WhatsApp?",
      a: "Sí. Reducir un archivo WAV de 60 MB lo deja en apenas 4 MB o 7 MB, ideal para adjuntar en correos o enviar por mensajería.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="es"
        title="Compresor de Audio Online Gratis"
        description="Comprime archivos MP3, WAV, FLAC y M4A a 64, 96, 128 o 160 kbps en MP3, OPUS o M4A localmente en tu navegador."
        url="/es/audio-compressor"
        breadcrumbs={[{ label: "Herramientas", href: "/es" }, { label: "Compresor de Audio", href: "/es/audio-compressor" }]}
        faqs={faqs}
        howTo={{
          name: "Cómo Comprimir Archivos de Audio Online",
          description: "Reduce el peso de cualquier audio en tres simples pasos.",
          steps: [
            { name: "Selecciona el Archivo", text: "Elige o arrastra un archivo de audio pesado." },
            { name: "Selecciona el Nivel de Compresión", text: "Elige entre 64, 96, 128 o 160 kbps y el formato de salida (MP3, OPUS o M4A)." },
            { name: "Descarga el Audio", text: "Haz clic en Comprimir y descarga tu archivo ligero." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/es" },
          { label: "Compresor de Audio", href: "/es/audio-compressor" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <Minimize2 className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Reducción de Tamaño de Archivo</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Compresor de Audio Online Gratis
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Reduce el tamaño de archivos WAV, FLAC, MP3 y M4A (hasta 1 GB) con niveles de 64, 96, 128 o 160 kbps en MP3, OPUS o M4A. Procesamiento local en tu navegador, sin subir archivos.
        </p>
      </div>

      <DirectAnswer
        title="Cómo Reducir el Tamaño de Archivos de Audio en el Navegador"
        lead="BrowserConvert recodifica tu audio a un bitrate más bajo (64, 96, 128 o 160 kbps) directamente en tu navegador."
        body="El compresor opera localmente mediante WebAssembly y exporta en MP3, OPUS o M4A sin convertir los canales a mono. Tus archivos (hasta 1 GB) nunca se suben a servidores externos."
        icon="sliders"
      />

      <AudioCompressorTool />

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
