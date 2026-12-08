import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { AudioVolumeTool } from "@/components/tools/AudioVolumeTool";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { siteConfig } from "@/lib/config/site";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { Volume2, HelpCircle } from "lucide-react";
import { getHreflangAlternates } from "@/i18n";

export const metadata: Metadata = {
  title: "Aumentar Volume de Áudio Online",
  description:
    "Aumente ou reduza o volume de áudios online grátis de 10% a 200% com ganho linear no navegador. Arquivos de até 1 GB, processados localmente e sem uploads.",
  alternates: {
    canonical: `${siteConfig.url}/pt/audio-volume-adjuster`,
    languages: getHreflangAlternates("/audio-volume-adjuster"),
  },
  openGraph: {
    title: "Aumentar Volume de Áudio Online",
    description: "Ajuste o volume de gravações e músicas de 10% a 200% com ganho linear diretamente no navegador, sem uploads.",
    url: `${siteConfig.url}/pt/audio-volume-adjuster`,
    images: [`${siteConfig.url}/og-image.png`],
    locale: "pt_BR",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aumentar Volume de Áudio",
    description: "Ajuste o volume de arquivos de áudio entre 10% e 200% localmente no navegador, sem enviar arquivos.",
    images: [`${siteConfig.url}/og-image.png`],
  },
};

export default function PortugueseAudioVolumePage() {
  const faqs = [
    {
      q: "Como o BrowserConvert aumenta o volume?",
      a: "A ferramenta aplica ganho linear simples ao sinal de áudio diretamente no navegador. Ela não faz normalização automática nem possui proteção contra clipping (limitador), portanto aumentar demais um áudio que já está alto pode causar distorção.",
    },
    {
      q: "Meu arquivo de áudio é enviado para algum servidor?",
      a: "Não. Arquivos de até 1 GB são processados localmente no seu navegador via WebAssembly, sem envio para servidores.",
    },
    {
      q: "Consigo diminuir o volume se o som estiver alto demais?",
      a: "Sim. O controle deslizante vai de 10% a 200% (além de atalhos de 50% a 200%), permitindo reduzir faixas muito altas ou reforçar gravações baixas manualmente, sem normalização automática.",
    },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        locale="pt"
        title="Aumentar Volume de Áudio Online Grátis"
        description="Ajuste o volume de músicas e gravações de áudio entre 10% e 200% com ganho linear localmente no navegador."
        url="/pt/audio-volume-adjuster"
        breadcrumbs={[{ label: "Ferramentas", href: "/pt" }, { label: "Aumentar Volume", href: "/pt/audio-volume-adjuster" }]}
        faqs={faqs}
        howTo={{
          name: "Como Aumentar o Volume de um Áudio Online",
          description: "Ajuste o ganho linear de arquivos de áudio de até 1 GB em três passos simples.",
          steps: [
            { name: "Selecione o Arquivo", text: "Escolha seu arquivo de áudio (até 1 GB) no seu aparelho." },
            { name: "Ajuste o Volume", text: "Use o controle deslizante (10% a 200%) ou os atalhos para definir o ganho desejado." },
            { name: "Aplique e Baixe", text: "Clique em Aplicar Volume e baixe seu arquivo ajustado." },
          ],
        }}
      />

      <Breadcrumbs
        items={[
          { label: "Início", href: "/pt" },
          { label: "Aumentar Volume", href: "/pt/audio-volume-adjuster" },
        ]}
      />

      <div className="text-center max-w-2xl mx-auto space-y-3">
        <div className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/5 px-3 py-1 text-xs text-slate-600 dark:text-zinc-300">
          <Volume2 className="h-3.5 w-3.5 text-brand-600 dark:text-brand-400" />
          <span>Ajuste de Ganho de Áudio</span>
        </div>
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-slate-900 dark:text-zinc-100">
          Aumentar Volume de Áudio Online Grátis
        </h1>
        <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Ajuste o volume de arquivos de áudio (até 1 GB) entre 10% e 200% com ganho linear. Processado localmente no navegador, sem enviar arquivos.
        </p>
      </div>

      <DirectAnswer
        title="Como Subir o Volume de um Áudio no Navegador Sem Fazer Upload"
        lead="O BrowserConvert ajusta o volume de 10% a 200% aplicando ganho linear localmente no navegador."
        body="Sem precisar instalar programas nem enviar arquivos para servidores externos, o ajuste de volume roda localmente em arquivos de até 1 GB. Como não há normalização nem proteção contra clipping, evite elevar demais faixas já altas para não distorcer."
        icon="sliders"
      />

      <AudioVolumeTool />

      <AdSlot className="max-w-3xl mx-auto" />

      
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
