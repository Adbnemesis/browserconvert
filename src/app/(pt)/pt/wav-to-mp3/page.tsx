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
  title: "Converter WAV para MP3 Online Grátis",
  description:
    "Converta WAV para MP3 online grátis no navegador. Reduza arquivos WAV de até 1 GB para MP3 (até 320 kbps), com processamento local e sem enviar arquivos.",
  alternates: {
    canonical: `${siteConfig.url}/pt/wav-to-mp3`,
    languages: getHreflangAlternates("/wav-to-mp3"),
  },
  openGraph: {
    title: "Converter WAV para MP3 Online Grátis",
    description: "Converta arquivos WAV de até 1 GB para MP3 em até 320 kbps diretamente no navegador, sem uploads.",
    url: `${siteConfig.url}/pt/wav-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Conversor WAV para MP3",
    description: "Converta arquivos de áudio WAV de até 1 GB para MP3 localmente no seu navegador, sem uploads.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function PortugueseWavToMp3Page() {
  const faqs = [
    {
      q: "Quanto espaço eu economizo convertendo WAV para MP3?",
      a: "Um arquivo WAV estéreo de 16 bits e 44,1 kHz ocupa cerca de 10,6 MB por minuto. Em MP3, 192 kbps usa cerca de 1,4 MB/min (~86% menor) e 320 kbps cerca de 2,4 MB/min (~77% menor).",
    },
    {
      q: "Dá para perceber a diferença entre WAV e MP3 a 320 kbps?",
      a: "O MP3 usa compressão com perdas, então parte dos dados do WAV original é descartada. Ainda assim, em 192 a 320 kbps, a maioria das pessoas não percebe diferença em fones ou caixas de som comuns.",
    },
    {
      q: "Qual bitrate devo escolher para converter WAV em MP3?",
      a: "O padrão de 192 kbps ou 256 kbps atende bem ao uso diário no celular ou no carro. Se quiser a maior taxa de bits do formato MP3, selecione 320 kbps nas configurações.",
    },
  ];

  const comparisonRows = [
    { feature: "Tipo de Compressão", sourceValue: "PCM Linear Sem Compressão", targetValue: "Compressão com perdas (psicoacústica)" },
    { feature: "Taxa de Bits (Bitrate)", sourceValue: "1.411 kbps (16 bits / 44,1 kHz estéreo)", targetValue: "64 kbps a 320 kbps (padrão 192 kbps)" },
    { feature: "Tamanho (Faixa 4 min)", sourceValue: "Cerca de 42 MB", targetValue: "Cerca de 4 MB – 9,6 MB (~77% a 90% menor)" },
    { feature: "Uso Recomendado", sourceValue: "Gravações e edição em DAWs", targetValue: "Celulares, som automotivo e compartilhamento" },
    { feature: "Compatibilidade", sourceValue: "Alta em PCs/Macs; limitada em aparelhos antigos", targetValue: "Quase todos os players e aparelhos digitais" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="pt"
        title="Converter WAV para MP3 Online Grátis"
        description="Converta arquivos WAV de até 1 GB para MP3 em até 320 kbps com processamento local no navegador."
        url="/pt/wav-to-mp3"
        breadcrumbs={[{ label: "Conversor", href: "/pt" }, { label: "WAV para MP3", href: "/pt/wav-to-mp3" }]}
        faqs={faqs}
        howTo={{
          name: "Como Converter WAV para MP3 Online",
          description: "Converta arquivos WAV de até 1 GB para MP3 em três passos simples.",
          steps: [
            { name: "Selecione o Arquivo WAV", text: "Arraste seus áudios WAV (até 1 GB cada) para o conversor." },
            { name: "Escolha a Qualidade", text: "Selecione 192 kbps (padrão) ou até 320 kbps nas configurações." },
            { name: "Baixe o MP3", text: "Clique em Converter e baixe seu arquivo MP3 quando terminar." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Início", href: "/pt" },
          { label: "WAV para MP3", href: "/pt/wav-to-mp3" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <FileAudio className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Compressão de Áudio WAV para MP3</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Converter WAV para MP3 Online Grátis
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Converta arquivos WAV de até 1 GB para MP3 em 192 ou 320 kbps. Processado localmente no seu navegador, sem enviar arquivos nem exigir cadastro.
        </p>
      </div>

      <DirectAnswer
        title="Como Converter WAV para MP3 no Navegador Sem Fazer Upload"
        lead="O BrowserConvert converte arquivos WAV diretamente na memória do seu computador ou celular."
        body="Usando WebAssembly e libmp3lame, a conversão de arquivos de até 1 GB acontece localmente no seu dispositivo. Suas gravações não são enviadas para servidores na nuvem."
        icon="music"
      />

      <Converter
        initialOutputFormat="mp3"
        acceptTypes={{ "audio/wav": [".wav"], "audio/x-wav": [".wav"] }}
        dropzoneHeadline="Arraste seus áudios WAV aqui"
        dropzoneSubheadline="ou clique para escolher arquivos WAV do seu dispositivo"
      />

      <AdSlot className="max-w-4xl mx-auto" />

      
      <ComparisonTable
        sourceFormat="WAV (Sem compressão)"
        targetFormat="MP3 (Comprimido)"
        rows={comparisonRows}
      />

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
