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
  title: "Converter FLAC para MP3 Online Grátis",
  description: "Converta FLAC para MP3 online grátis no navegador. Reduza arquivos FLAC de até 1 GB em ~60–70% com padrão de 192 kbps ou 320 kbps, localmente e sem uploads.",
  alternates: {
    canonical: `${siteConfig.url}/pt/flac-to-mp3`,
    languages: getHreflangAlternates("/flac-to-mp3"),
  },
  openGraph: {
    title: "Converter FLAC para MP3 Online Grátis",
    description: "Converta FLAC para MP3 online grátis no navegador. Reduza arquivos FLAC de até 1 GB em ~60–70% com padrão de 192 kbps ou 320 kbps, localmente e sem uploads.",
    url: `${siteConfig.url}/pt/flac-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "pt_PT",
  },
  twitter: {
    card: "summary_large_image",
    title: "Converter FLAC para MP3 Online Grátis",
    description: "Converta FLAC para MP3 online grátis no navegador. Reduza arquivos FLAC de até 1 GB em ~60–70% com padrão de 192 kbps ou 320 kbps, localmente e sem uploads.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function PT_flac_to_mp3_Page() {
  const faqs = [
    {
        "q": "Por que converter FLAC para MP3?",
        "a": "Arquivos FLAC são grandes (cerca de 30 a 50 MB por música) e não funcionam em vários sons automotivos ou players mais antigos. Converter para MP3 reduz o tamanho em cerca de 60% a 70% e oferece compatibilidade com quase todos os aparelhos."
    },
    {
        "q": "Qual bitrate escolher na conversão?",
        "a": "O padrão do conversor é 192 kbps, mas você pode escolher 320 kbps nas configurações. O MP3 é um formato com perdas, porém em 192 a 320 kbps a maioria das pessoas não percebe diferença em relação ao FLAC."
    },
    {
        "q": "Meus arquivos de áudio são enviados para a internet?",
        "a": "Não. O processamento ocorre localmente no seu navegador via WebAssembly, com suporte a arquivos de até 1 GB. Suas músicas não são enviadas para servidores."
    }
];

  const comparisonRows = [
    {
        "feature": "Compressão",
        "sourceValue": "Sem perdas (Bit-perfect)",
        "targetValue": "Compressão com perdas (psicoacústica)"
    },
    {
        "feature": "Taxa de bits",
        "sourceValue": "800–1.411 kbps",
        "targetValue": "192 kbps (padrão) até 320 kbps"
    },
    {
        "feature": "Tamanho por álbum",
        "sourceValue": "350–600 MB",
        "targetValue": "110–210 MB (~60% a 70% menor)"
    },
    {
        "feature": "Compatibilidade",
        "sourceValue": "Limitada em players antigos",
        "targetValue": "Quase todos os players e aparelhos"
    }
];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="pt"
        title="Converter FLAC para MP3 Online Grátis"
        description="Converta FLAC para MP3 online grátis no navegador. Reduza arquivos FLAC de até 1 GB em ~60–70% com padrão de 192 kbps ou 320 kbps, localmente e sem uploads."
        url="/pt/flac-to-mp3"
        breadcrumbs={[
          { label: "Conversor", href: "/pt" },
          { label: "FLAC para MP3", href: "/pt/flac-to-mp3" }
        ]}
        faqs={faqs}
      />

      <Breadcrumbs
        items={[
          { label: "Conversor", href: "/pt" },
          { label: "FLAC para MP3", href: "/pt/flac-to-mp3" }
        ]}
      />

      <div className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 dark:bg-white/5 px-3 py-1 text-xs font-semibold text-brand-700 dark:text-brand-300 border border-brand-200/80 dark:border-white/10 mb-3">
          <FileAudio className="h-3.5 w-3.5" />
          <span>Áudio sem perdas para MP3</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Converter FLAC para MP3 Online Grátis
        </h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
          Converta arquivos FLAC (até 1 GB) para MP3 com padrão de 192 kbps ou opção de 320 kbps nas configurações. Processado localmente no navegador, sem uploads.
        </p>
      </div>

      <DirectAnswer
        question="Como converter FLAC para MP3 mantendo boa qualidade?"
        answer="O MP3 é um formato com perdas, mas em 192 kbps (padrão) ou 320 kbps (disponível nas configurações) a maioria das pessoas não percebe diferença. Os arquivos ficam cerca de 60% a 70% menores que o FLAC original."
      />

      <div className="relative">
        <Converter
          defaultOutputFormat="mp3"
          acceptTypes="audio/flac,.flac"
        />
      </div>

      <AdSlot position="headerBanner" />

      <ComparisonTable
        sourceName="FLAC (Sem perdas)"
        targetName="MP3 (192–320 kbps)"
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
