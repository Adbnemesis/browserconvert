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
  title: "Conversor de Áudio Online Grátis",
  description:
    "Converta arquivos de áudio de até 1 GB entre MP3, WAV, M4A, FLAC, AAC, OGG e OPUS online grátis. Processado localmente no navegador, sem enviar arquivos.",
  alternates: {
    canonical: `${siteConfig.url}/pt/audio-converter`,
    languages: getHreflangAlternates("/audio-converter"),
  },
  openGraph: {
    title: "Conversor de Áudio Online Grátis",
    description: "Converta arquivos de áudio entre MP3, WAV, M4A, FLAC, AAC, OGG e OPUS diretamente no navegador, sem uploads.",
    url: `${siteConfig.url}/pt/audio-converter`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Conversor de Áudio Online",
    description: "Converta arquivos de áudio de até 1 GB localmente no navegador, sem enviar arquivos para servidores.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function PortugueseAudioConverterPage() {
  const faqs = [
    {
      q: "Quais formatos de áudio posso converter?",
      a: "O BrowserConvert converte para MP3, WAV, M4A, AAC, FLAC, OGG e OPUS, e também aceita arquivos de entrada como AIFF, WMA e vídeos (MP4, MOV, MKV e WebM), até 1 GB por arquivo.",
    },
    {
      q: "Qual formato devo escolher?",
      a: "Escolha MP3 para compatibilidade com quase todos os celulares e sons automotivos, WAV para edição sem compressão, M4A para aparelhos Apple e FLAC para arquivamento sem perdas em arquivos menores que o WAV.",
    },
    {
      q: "Ocorre perda de qualidade durante a conversão?",
      a: "Depende do formato de saída. WAV e FLAC preservam o áudio sem perdas, enquanto MP3, M4A, AAC, OGG e OPUS usam compressão com perdas. Em MP3 a 192–320 kbps, a maioria das pessoas não percebe diferença.",
    },
    {
      q: "Posso converter vários áudios de uma só vez?",
      a: "Sim. Você pode adicionar vários arquivos (até 1 GB cada) em lote. O conversor processa tudo localmente e permite baixar cada arquivo separado ou todos juntos em um ZIP.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="pt"
        title="Conversor de Áudio Online Grátis"
        description="Converta arquivos de áudio de até 1 GB entre MP3, WAV, M4A, FLAC, AAC, OGG e OPUS localmente no navegador."
        url="/pt/audio-converter"
        breadcrumbs={[{ label: "Início", href: "/pt" }, { label: "Conversor de Áudio", href: "/pt/audio-converter" }]}
        faqs={faqs}
        howTo={{
          name: "Como Converter Arquivos de Áudio Online",
          description: "Converta arquivos de áudio de até 1 GB em três passos simples.",
          steps: [
            { name: "Selecione as Faixas", text: "Arraste suas músicas ou áudios (até 1 GB cada) para o conversor." },
            { name: "Escolha o Formato", text: "Escolha MP3, WAV, M4A, FLAC, AAC, OGG ou OPUS." },
            { name: "Baixe o Resultado", text: "Clique em Converter e baixe seus arquivos processados." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Início", href: "/pt" },
          { label: "Conversor de Áudio", href: "/pt/audio-converter" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <FileAudio className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Conversão de Áudio Universal</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Conversor de Áudio Online Grátis
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Converta arquivos de até 1 GB entre MP3, WAV, M4A, FLAC, AAC, OGG e OPUS diretamente no navegador, sem uploads nem cadastro.
        </p>
      </div>

      <DirectAnswer
        title="Conversão de Áudio Local no Navegador"
        lead="O BrowserConvert processa todas as faixas localmente no seu próprio aparelho."
        body="Ao contrário de conversores que enviam suas gravações para servidores na nuvem, nosso motor WebAssembly processa arquivos de até 1 GB diretamente no seu navegador, sem uploads."
        icon="shield"
      />

      <Converter
        dropzoneHeadline="Arraste seus arquivos de áudio aqui"
        dropzoneSubheadline="ou clique para escolher arquivos do seu dispositivo"
      />

      <AdSlot className="max-w-4xl mx-auto" />

      
      <div className="max-w-3xl mx-auto space-y-6 pt-6 border-t border-slate-200/60 dark:border-white/5">
        <div className="flex items-center gap-2 text-slate-900 dark:text-zinc-100 font-semibold text-lg">
          <HelpCircle className="h-5 w-5 text-brand-600 dark:text-brand-400" />
          <h2>Perguntas Frequentes</h2>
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
