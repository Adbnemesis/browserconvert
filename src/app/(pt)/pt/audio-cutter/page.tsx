import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AudioCutterTool } from "@/components/tools/AudioCutterTool";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { Scissors, HelpCircle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Cortador de Áudio Online",
  description:
    "Corte e apare arquivos MP3, WAV, M4A e FLAC online grátis em passos de 0,5 s com prévia de áudio. Processado localmente no navegador, sem enviar arquivos.",
  alternates: {
    canonical: `${siteConfig.url}/pt/audio-cutter`,
    languages: getHreflangAlternates("/audio-cutter"),
  },
  openGraph: {
    title: "Cortador de Áudio Online",
    description: "Corte faixas de áudio com prévia de reprodução em passos de 0,5 segundo, processado localmente no navegador.",
    url: `${siteConfig.url}/pt/audio-cutter`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Cortador de Áudio Online",
    description: "Corte e apare trechos de áudio de até 1 GB diretamente no navegador, sem enviar arquivos para servidores.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function PortugueseAudioCutterPage() {
  const faqs = [
    {
      q: "Como o Cortador de Áudio funciona sem enviar meus arquivos para um servidor?",
      a: "O BrowserConvert processa arquivos de até 1 GB localmente no seu navegador via WebAssembly, sem enviar nada para servidores. Você ouve a prévia de reprodução, define início e fim em passos de 0,5 segundo e o trecho selecionado é recodificado para download.",
    },
    {
      q: "Consigo cortar músicas pelo celular?",
      a: "Sim. O Cortador de Áudio funciona em telas sensíveis ao toque no iPhone, iPad e celulares Android, com prévia de reprodução direto no navegador.",
    },
    {
      q: "Quais formatos de áudio posso cortar e o corte é sem perdas?",
      a: "Você pode abrir arquivos MP3, WAV, M4A, FLAC, OGG ou AAC (até 1 GB). A ferramenta recodifica o trecho selecionado na exportação — não faz corte sem recodificação — salvando em WAV, M4A ou MP3 conforme o arquivo original.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SeoSchema
        locale="pt"
        title="Cortador de Áudio Online Grátis"
        description="Corte e apare arquivos MP3, WAV, M4A e FLAC em passos de 0,5 s com prévia de reprodução e processamento local no navegador."
        url="/pt/audio-cutter"
        breadcrumbs={[{ label: "Ferramentas de Áudio", href: "/pt" }, { label: "Cortador de Áudio", href: "/pt/audio-cutter" }]}
        faqs={faqs}
        howTo={{
          name: "Como Cortar Áudio Online Grátis",
          description: "Apare arquivos de áudio de até 1 GB com prévia de reprodução em três passos simples.",
          steps: [
            {
              name: "Selecione o Arquivo",
              text: "Arraste ou escolha um arquivo de áudio MP3, WAV, M4A ou FLAC (até 1 GB) do seu dispositivo.",
            },
            {
              name: "Defina Início e Fim",
              text: "Use a prévia de reprodução e ajuste os controles ou campos numéricos em passos de 0,5 segundo.",
            },
            {
              name: "Exporte e Baixe",
              text: "Clique em Cortar para recodificar o trecho selecionado e baixar o áudio aparado.",
            },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Início", href: "/pt" },
          { label: "Cortador de Áudio", href: "/pt/audio-cutter" },
        ]}
      />

      {/* Header Deck */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <Scissors className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Edição de Áudio no Navegador</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Cortador de Áudio Online Grátis
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Corte trechos de MP3, WAV, M4A e FLAC (até 1 GB) em passos de 0,5 segundo com prévia de reprodução. Processado localmente no navegador, sem uploads.
        </p>
      </div>

      {/* Interactive Tool Component */}
      <DirectAnswer
        title="Como Cortar Músicas e Áudios no Navegador"
        lead="O BrowserConvert apara e recodifica arquivos de áudio localmente no seu navegador."
        body="Use a prévia de reprodução para marcar início e fim em passos de 0,5 segundo, sem precisar enviar arquivos para servidores. O corte recodifica o trecho selecionado localmente em arquivos de até 1 GB."
        icon="sliders"
      />

      <AudioCutterTool />

      {/* Native Ad Slot */}
      <AdSlot className="max-w-3xl mx-auto" />

      {/* Direct Answer SEO Section */}
      
      {/* FAQ Section */}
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
