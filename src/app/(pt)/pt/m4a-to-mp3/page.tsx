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
  title: "Converter M4A para MP3 Online Grátis",
  description:
    "Converta M4A para MP3 online grátis no navegador. Transforme notas de voz do iPhone e arquivos M4A (até 1 GB) em MP3, localmente e sem enviar arquivos.",
  alternates: {
    canonical: `${siteConfig.url}/pt/m4a-to-mp3`,
    languages: getHreflangAlternates("/m4a-to-mp3"),
  },
  openGraph: {
    title: "Converter M4A para MP3 Online Grátis",
    description: "Converta gravações M4A e notas de voz do iPhone (até 1 GB) para MP3 localmente no navegador, sem uploads.",
    url: `${siteConfig.url}/pt/m4a-to-mp3`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Conversor M4A para MP3",
    description: "Converta notas de voz do iPhone e arquivos M4A para MP3 localmente no navegador, sem uploads.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function PortugueseM4aToMp3Page() {
  const faqs = [
    {
      q: "Por que as gravações do iPhone são salvas em M4A?",
      a: "A Apple utiliza o contêiner M4A com compressão AAC para economizar espaço e manter boa qualidade de som. No entanto, muitos aparelhos de som, computadores antigos e caixas de som exigem o formato MP3.",
    },
    {
      q: "Ocorre perda de qualidade ao converter M4A em MP3?",
      a: "Sim. O MP3 é um formato com perdas, e recodificar um arquivo M4A (normalmente AAC) envolve alguma perda. Mesmo assim, escolhendo 192 a 320 kbps, a maioria das pessoas não percebe diferença em voz ou música.",
    },
    {
      q: "Minhas notas de voz particulares são enviadas para algum servidor?",
      a: "Não. A conversão ocorre localmente no seu navegador via WebAssembly, com suporte a arquivos de até 1 GB. Suas gravações não são enviadas para servidores.",
    },
  ];

  const comparisonRows = [
    { feature: "Ecossistema", sourceValue: "Apple (Padrão em iPhone, iPad e Mac)", targetValue: "MPEG (Padrão amplamente adotado)" },
    { feature: "Codec Principal", sourceValue: "AAC (Advanced Audio Coding)", targetValue: "MPEG-1 Audio Layer III" },
    { feature: "Compatibilidade", sourceValue: "Excelente em aparelhos Apple; limitada em outros", targetValue: "Quase todos os players e aparelhos digitais" },
    { feature: "Uso Principal", sourceValue: "Notas de voz do iPhone, gravações do gravador", targetValue: "Compartilhar por WhatsApp, e-mail e som automotivo" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="pt"
        title="Converter M4A para MP3 Online Grátis"
        description="Converta notas de voz do iPhone e arquivos M4A de até 1 GB para MP3 com processamento local no navegador."
        url="/pt/m4a-to-mp3"
        breadcrumbs={[{ label: "Conversor", href: "/pt" }, { label: "M4A para MP3", href: "/pt/m4a-to-mp3" }]}
        faqs={faqs}
        howTo={{
          name: "Como Converter M4A para MP3 Online",
          description: "Transforme gravações M4A de até 1 GB em MP3 em três passos simples.",
          steps: [
            { name: "Selecione o Arquivo M4A", text: "Arraste suas gravações M4A (até 1 GB cada) para o conversor." },
            { name: "Escolha a Qualidade", text: "Selecione 192 kbps (padrão) ou 320 kbps para o áudio de saída." },
            { name: "Baixe o MP3", text: "Clique em Converter e baixe seu arquivo MP3 compatível." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Início", href: "/pt" },
          { label: "M4A para MP3", href: "/pt/m4a-to-mp3" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <FileAudio className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Notas de Voz do iPhone para MP3</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Converter M4A para MP3 Online Grátis
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Transforme notas de voz do iPhone e arquivos M4A (até 1 GB) em MP3 compatível com quase todos os aparelhos. Processado localmente no navegador, sem uploads.
        </p>
      </div>

      <DirectAnswer
        title="Como Converter Notas de Voz do iPhone em MP3 Sem Fazer Upload"
        lead="O BrowserConvert recodifica arquivos M4A da Apple diretamente no seu navegador."
        body="Suas gravações não são enviadas para servidores na nuvem. O processamento acontece localmente no seu navegador em arquivos de até 1 GB."
        icon="apple"
      />

      <Converter
        defaultOutputFormat="mp3"
        acceptTypes="audio/mp4,audio/m4a,audio/x-m4a,.m4a"
        dropzoneHeadline="Arraste suas gravações M4A aqui"
        dropzoneSubheadline="ou clique para escolher arquivos M4A do seu aparelho"
      />

      <AdSlot className="max-w-4xl mx-auto" />

      
      <ComparisonTable
        sourceFormat="M4A (Apple AAC)"
        targetFormat="MP3 (Universal)"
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
