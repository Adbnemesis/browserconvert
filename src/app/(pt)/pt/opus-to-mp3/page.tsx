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
  title: "Converter OPUS para MP3 Online Grátis",
  description: "Converta OPUS para MP3 online grátis no navegador. Transforme áudios do WhatsApp e Discord de até 1 GB em MP3, com processamento local e sem enviar arquivos.",
  alternates: {
    canonical: `${siteConfig.url}/pt/opus-to-mp3`,
    languages: getHreflangAlternates("/opus-to-mp3"),
  },
  openGraph: {
    title: "Converter OPUS para MP3 Online Grátis",
    description: "Converta OPUS para MP3 online grátis no navegador. Transforme áudios do WhatsApp e Discord de até 1 GB em MP3, com processamento local e sem enviar arquivos.",
    url: `${siteConfig.url}/pt/opus-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "pt_PT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Converter OPUS para MP3 Online Grátis",
    description: "Converta OPUS para MP3 online grátis no navegador. Transforme áudios do WhatsApp e Discord de até 1 GB em MP3, com processamento local e sem enviar arquivos.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function PT_opus_to_mp3_Page() {
  const faqs = [
    {
        "q": "Onde o formato .opus é utilizado?",
        "a": "WhatsApp, Telegram e Discord usam o codec Opus (geralmente em arquivos .opus ou .ogg) para enviar notas de voz em arquivos leves."
    },
    {
        "q": "Por que converter OPUS para MP3?",
        "a": "Muitos editores de vídeo e aparelhos de som não abrem arquivos .opus. O MP3 funciona em quase todos os dispositivos; como é um formato com perdas, usar 192 a 320 kbps evita diferenças audíveis para a maioria das pessoas."
    },
    {
        "q": "Meus áudios particulares ficam seguros?",
        "a": "Sim. Arquivos de até 1 GB são processados localmente no seu navegador via WebAssembly e nunca são enviados para servidores."
    }
];

  const comparisonRows = [
    {
        "feature": "Origem",
        "sourceValue": "WhatsApp, Discord, VoIP",
        "targetValue": "Compatível com quase todos os players"
    },
    {
        "feature": "Edição de vídeo",
        "sourceValue": "Raramente suportado",
        "targetValue": "Compatível com Premiere, CapCut etc."
    }
];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="pt"
        title="Converter OPUS para MP3 Online Grátis"
        description="Converta OPUS para MP3 online grátis no navegador. Transforme áudios do WhatsApp e Discord de até 1 GB em MP3, com processamento local e sem enviar arquivos."
        url="/pt/opus-to-mp3"
        breadcrumbs={[
          { label: "Conversor", href: "/pt" },
          { label: "OPUS para MP3", href: "/pt/opus-to-mp3" }
        ]}
        faqs={faqs}
      />

      <Breadcrumbs
        items={[
          { label: "Conversor", href: "/pt" },
          { label: "OPUS para MP3", href: "/pt/opus-to-mp3" }
        ]}
      />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 dark:bg-white/5 px-3 py-1 text-xs font-semibold text-brand-700 dark:text-brand-300 border border-brand-200/80 dark:border-white/10 mb-3">
          <FileAudio className="h-3.5 w-3.5" />
          <span>Mensagens de voz para MP3</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Converter OPUS para MP3 Online Grátis
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
          Converta mensagens de voz do WhatsApp e gravações do Discord (.opus) de até 1 GB em MP3 para ouvir, editar e compartilhar. Processado localmente no navegador.
        </p>
      </div>

      <DirectAnswer
        question="Como transformar um áudio do WhatsApp (.opus) em MP3?"
        answer="Selecione ou arraste o arquivo .opus para o BrowserConvert. O navegador processa o áudio localmente, sem enviar arquivos para servidores, e gera um MP3 compatível com quase todos os aparelhos."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="mp3"
          acceptTypes="audio/opus,audio/ogg,.opus"
        />
      </div>

      <AdSlot position="headerBanner" />

      <ComparisonTable
        sourceName="Áudio OPUS WhatsApp"
        targetName="Áudio MP3 Padrão"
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
