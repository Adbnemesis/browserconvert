import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Converter } from "@/components/converter/Converter";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { ComparisonTable } from "@/components/seo/ComparisonTable";
import { FileAudio, HelpCircle, CheckCircle2 } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Convertir WAV a MP3 Online Gratis",
  description:
    "Convierte WAV a MP3 online gratis hasta 320 kbps. Comprime grabaciones WAV de hasta 1 GB localmente en tu navegador, sin subir archivos a servidores.",
  alternates: {
    canonical: `${siteConfig.url}/es/wav-to-mp3`,
    languages: getHreflangAlternates("/wav-to-mp3"),
  },
  openGraph: {
    title: "Convertir WAV a MP3 Online Gratis",
    description: "Convierte archivos WAV en MP3 (hasta 320 kbps) localmente en tu navegador, sin subir archivos.",
    url: `${siteConfig.url}/es/wav-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "es_ES",
  },
  twitter: {
    card: "summary_large_image",
    title: "Convertidor WAV a MP3",
    description: "Convierte grabaciones WAV a MP3 localmente en tu navegador, sin subir archivos.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function SpanishWavToMp3Page() {
  const faqs = [
    {
      q: "¿Cuánto espacio ahorro al convertir WAV a MP3?",
      a: "Un archivo WAV estéreo de 16 bits a 44.1 kHz ocupa unos 10.6 MB por minuto. Al convertir a MP3 a 192 kbps baja a unos 1.4 MB/min (~86% menos), y a 320 kbps a unos 2.4 MB/min (~77% menos).",
    },
    {
      q: "¿Se nota la diferencia de sonido entre WAV y MP3 a 320 kbps?",
      a: "MP3 es un formato con pérdida, por lo que descarta parte de los datos del WAV original. Sin embargo, a 192–320 kbps la mayoría de las personas no nota la diferencia en auriculares o altavoces habituales.",
    },
    {
      q: "¿Cuál es el mejor bitrate para convertir de WAV a MP3?",
      a: "El valor predeterminado es 192 kbps, un buen equilibrio entre peso y calidad para uso diario. Si prefieres la tasa máxima que admite MP3, elige 256 o 320 kbps en los ajustes (conserva el WAV original si planeas volver a editarlo).",
    },
  ];

  const comparisonRows = [
    { feature: "Tipo de Compresión", sourceValue: "PCM lineal sin compresión", targetValue: "Compresión con pérdida (psicoacústica)" },
    { feature: "Tasa de Bits (Bitrate)", sourceValue: "1,411 kbps (16 bits / 44.1 kHz estéreo)", targetValue: "64 kbps a 320 kbps (192 kbps por defecto)" },
    { feature: "Tamaño (Pista 4 min)", sourceValue: "Aprox. 42 MB", targetValue: "Aprox. 5.8 MB (192k) a 9.6 MB (320k)" },
    { feature: "Uso Recomendado", sourceValue: "Edición de audio, DAWs, archivo sin pérdida", targetValue: "Celulares, estéreos de auto, compartir" },
    { feature: "Compatibilidad", sourceValue: "Alta en PC/Mac; limitada en reproductores antiguos", targetValue: "Casi todos los reproductores y dispositivos digitales" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="es"
        title="Convertir WAV a MP3 Online Gratis"
        description="Convierte pistas WAV a MP3 (hasta 320 kbps) con procesamiento local en tu navegador, sin subir archivos."
        url="/es/wav-to-mp3"
        breadcrumbs={[{ label: "Convertidor", href: "/es" }, { label: "WAV a MP3", href: "/es/wav-to-mp3" }]}
        faqs={faqs}
        howTo={{
          name: "Cómo Convertir WAV a MP3 Online",
          description: "Convierte archivos WAV a MP3 en tres sencillos pasos.",
          steps: [
            { name: "Selecciona el Archivo WAV", text: "Arrastra tus archivos WAV al convertidor." },
            { name: "Configura el Bitrate", text: "Usa 192 kbps por defecto o elige hasta 320 kbps en los ajustes." },
            { name: "Descarga el MP3", text: "Haz clic en Convertir y descarga tus archivos MP3." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Inicio", href: "/es" },
          { label: "WAV a MP3", href: "/es/wav-to-mp3" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <FileAudio className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Compresión de Audio WAV a MP3</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Convertir WAV a MP3 Online Gratis
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Convierte grabaciones WAV (hasta 1 GB por archivo) a MP3 a 192 kbps por defecto o hasta 320 kbps. Procesamiento local en tu navegador, sin subir archivos.
        </p>
      </div>

      <DirectAnswer
        title="Cómo Convertir WAV a MP3 en el Navegador Sin Subir Archivos"
        lead="BrowserConvert comprime archivos WAV directamente en la memoria de tu dispositivo."
        body="Mediante WebAssembly y libmp3lame, tus archivos WAV (de hasta 1 GB) se codifican en MP3 directamente en tu propio equipo, sin subirse a servidores de terceros."
        icon="music"
      />

      <Converter
        initialOutputFormat="mp3"
        acceptTypes={{ "audio/wav": [".wav"], "audio/x-wav": [".wav"] }}
        dropzoneHeadline="Arrastra tus grabaciones WAV aquí"
        dropzoneSubheadline="o haz clic para seleccionar archivos WAV desde tu dispositivo"
      />

      <AdSlot className="max-w-4xl mx-auto" />

      
      <ComparisonTable
        sourceFormat="WAV (Sin comprimir)"
        targetFormat="MP3 (Comprimido)"
        rows={comparisonRows}
      />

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
