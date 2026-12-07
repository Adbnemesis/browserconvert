import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, CheckCircle2, FileAudio, Film, HelpCircle, Lightbulb, ShieldCheck, SlidersHorizontal } from "lucide-react";
import { Converter } from "@/components/converter/Converter";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { AdSlot } from "@/components/layout/AdSlot";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { ComparisonTable } from "@/components/seo/ComparisonTable";
import { siteConfig } from "@/lib/config/site";
import {
  CONVERSION_PAGES,
  getConversionPage,
  getConversionsFrom,
  getConversionsTo,
  isVideoFormat,
} from "@/lib/seo/conversions";
import { FORMAT_PROFILES } from "@/lib/seo/conversions/formats";
import { CONTENT_LAST_UPDATED, CONTENT_LAST_UPDATED_ISO } from "@/lib/seo/freshness";

export const dynamicParams = false;

export function generateStaticParams() {
  return CONVERSION_PAGES.map((p) => ({ conversion: p.slug }));
}

type Params = Promise<{ conversion: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { conversion } = await params;
  const page = getConversionPage(conversion);
  if (!page) return {};
  const url = `${siteConfig.url}/${page.slug}`;
  return {
    title: page.metaTitle,
    description: page.metaDescription,
    keywords: page.keywords,
    alternates: { canonical: url },
    openGraph: {
      title: `${page.metaTitle} | ${siteConfig.name}`,
      description: page.metaDescription,
      url,
      type: "website",
      images: [`${siteConfig.url}/og-image.png`],
    },
    twitter: {
      card: "summary_large_image",
      title: `${page.metaTitle} | ${siteConfig.name}`,
      description: page.metaDescription,
      images: [`${siteConfig.url}/og-image.png`],
    },
  };
}

const chip =
  "rounded-lg bg-slate-50 dark:bg-white/5 px-3 py-1.5 font-medium text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-brand-600 border border-slate-200 dark:border-white/10 transition-colors";
const card = "rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121216] shadow-xs";

export default async function ConversionPage({ params }: { params: Params }) {
  const { conversion } = await params;
  const page = getConversionPage(conversion);
  if (!page) notFound();

  const from = FORMAT_PROFILES[page.from];
  const to = FORMAT_PROFILES[page.to];
  const fromIsVideo = isVideoFormat(page.from);
  const label = page.from === "video" ? "Video to MP3" : `${from.name} to ${to.name}`;

  const steps = [
    {
      name: `Add your ${from.name} ${fromIsVideo ? "video" : "file"}`,
      text: `Drag one or more ${from.name} files into the converter above, or tap to browse. ${
        fromIsVideo ? "Only the audio track is read; the video frames are skipped. " : ""
      }The file is opened locally and never uploaded.`,
    },
    {
      name: `Choose ${to.name} settings`,
      text: `${to.name} is preselected. ${page.settings[0] ? `Recommended: ${page.settings[0].label} ${page.settings[0].value}. ` : ""}Open Advanced Settings to change sample rate, channels, volume or trim points.`,
    },
    {
      name: `Convert and download ${to.name}`,
      text: `Click Convert. Your browser encodes the ${to.name} on your device in seconds. Download each file, or every file at once as a ZIP.`,
    },
  ];

  const toLinks = getConversionsTo(page.to, page.slug);
  const fromLinks = page.from === "video" ? [] : getConversionsFrom(page.from, page.slug);
  const formatCards = page.from === "video" ? [to] : [from, to];

  return (
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      <SeoSchema
        title={page.metaTitle}
        description={page.metaDescription}
        url={`/${page.slug}`}
        breadcrumbs={[
          { label: "Conversions", href: "/conversions" },
          { label, href: `/${page.slug}` },
        ]}
        faqs={page.faqs}
        howTo={{ name: `How to convert ${label}`, description: page.directAnswer.answer, steps }}
        dateModified={CONTENT_LAST_UPDATED_ISO}
      />

      <Breadcrumbs
        items={[
          { label: "Conversions", href: "/conversions" },
          { label, href: `/${page.slug}` },
        ]}
      />

      {/* Hero */}
      <header className="text-center max-w-3xl mx-auto">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-brand-50 dark:bg-brand-500/10 px-3 py-1 text-xs font-semibold text-brand-700 dark:text-brand-300 border border-brand-200 dark:border-brand-500/20 mb-3">
          {fromIsVideo ? <Film className="h-3.5 w-3.5" /> : <FileAudio className="h-3.5 w-3.5" />}
          <span>{page.badge}</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">{page.h1}</h1>
        <p className="mt-3 text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">{page.subtitle}</p>
        <p className="mt-2 text-xs text-slate-500 dark:text-zinc-500">
          Free · No sign-up · Up to 1 GB per file · Updated <time dateTime={CONTENT_LAST_UPDATED_ISO}>{CONTENT_LAST_UPDATED}</time>
        </p>
      </header>

      <DirectAnswer question={page.directAnswer.question} answer={page.directAnswer.answer} />

      <div className="relative">
        <Converter
          defaultOutputFormat={page.to}
          acceptTypes={from.accept}
          dropzoneHeadline={page.dropzoneHeadline}
          dropzoneSubheadline={page.dropzoneSubheadline}
        />
      </div>

      <AdSlot position="headerBanner" />

      {/* Intro + why */}
      <section className={`${card} p-6 sm:p-10 space-y-8`}>
        <div className="space-y-3 max-w-3xl">
          <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">
            Why convert {label}?
          </h2>
          {page.intro.map((p, i) => (
            <p key={i} className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
              {p}
            </p>
          ))}
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 pt-6 border-t border-slate-100 dark:border-white/5">
          {page.whyConvert.map((w) => (
            <div key={w.title} className="flex gap-3">
              <CheckCircle2 className="h-5 w-5 text-brand-600 shrink-0 mt-0.5" />
              <div>
                <h3 className="text-sm font-bold text-slate-900 dark:text-zinc-100">{w.title}</h3>
                <p className="mt-1 text-xs sm:text-sm text-slate-500 dark:text-zinc-400 leading-relaxed">{w.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* How-to steps (referenced by HowTo schema #step-N) */}
      <section className="space-y-5">
        <h2 className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900 dark:text-zinc-100 text-center">
          How to convert {label} in 3 steps
        </h2>
        <ol className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {steps.map((s, i) => (
            <li key={s.name} id={`step-${i + 1}`} className={`${card} p-5`}>
              <span className="font-mono text-xs text-brand-600">Step {i + 1}</span>
              <h3 className="mt-1 text-sm font-bold text-slate-900 dark:text-zinc-100">{s.name}</h3>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-500 dark:text-zinc-400 leading-relaxed">{s.text}</p>
            </li>
          ))}
        </ol>
      </section>

      {/* Recommended settings */}
      <section className={`${card} p-6 sm:p-8`}>
        <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">
          <SlidersHorizontal className="h-5 w-5 text-brand-600" />
          Best settings for {label}
        </h2>
        <div className="mt-4 overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10 text-xs uppercase tracking-wide text-slate-500 dark:text-zinc-500">
                <th scope="col" className="py-2 pr-4 font-medium">Setting</th>
                <th scope="col" className="py-2 pr-4 font-medium">Value</th>
                <th scope="col" className="py-2 font-medium">Why</th>
              </tr>
            </thead>
            <tbody>
              {page.settings.map((s) => (
                <tr key={s.label} className="border-b border-slate-100 dark:border-white/5 align-top">
                  <th scope="row" className="py-2.5 pr-4 font-medium text-slate-900 dark:text-zinc-100 whitespace-nowrap">{s.label}</th>
                  <td className="py-2.5 pr-4 font-mono text-xs text-brand-700 dark:text-brand-300 whitespace-nowrap">{s.value}</td>
                  <td className="py-2.5 text-slate-600 dark:text-zinc-400">{s.why}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <ComparisonTable
        sourceName={from.name}
        targetName={to.name}
        rows={page.comparison}
        caption={`${from.name} vs ${to.name}: what changes when you convert`}
      />

      {/* Format reference cards: "What is X? / How to open X" */}
      <section className={`grid grid-cols-1 ${formatCards.length > 1 ? "md:grid-cols-2" : ""} gap-5`}>
        {formatCards.map((f) => (
          <article key={f.id} className={`${card} p-6 space-y-3`}>
            <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-zinc-100">What is {f.id === "video" ? "a video file" : `a ${f.name} file`}?</h2>
            <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">{f.whatIs}</p>
            <dl className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs pt-2">
              <dt className="text-slate-500 dark:text-zinc-500">Full name</dt>
              <dd className="text-slate-800 dark:text-zinc-200">{f.fullName}</dd>
              {f.id !== "video" && (
                <>
                  <dt className="text-slate-500 dark:text-zinc-500">Developer</dt>
                  <dd className="text-slate-800 dark:text-zinc-200">{f.developer} ({f.introduced})</dd>
                </>
              )}
              <dt className="text-slate-500 dark:text-zinc-500">Compression</dt>
              <dd className="text-slate-800 dark:text-zinc-200 capitalize">{f.compression === "container" ? "Video container" : f.compression}</dd>
              <dt className="text-slate-500 dark:text-zinc-500">Audio codec</dt>
              <dd className="text-slate-800 dark:text-zinc-200">{f.audioCodecs}</dd>
              <dt className="text-slate-500 dark:text-zinc-500">Typical size / min</dt>
              <dd className="text-slate-800 dark:text-zinc-200">{f.sizePerMinute}</dd>
            </dl>
            <h3 className="text-sm font-bold text-slate-900 dark:text-zinc-100 pt-2">How to open {f.id === "video" ? "video files" : `${f.name} files`}</h3>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">{f.howToOpen}</p>
          </article>
        ))}
      </section>

      {/* Tips */}
      <section className={`${card} p-6 sm:p-8`}>
        <h2 className="flex items-center gap-2 text-lg font-bold tracking-tight text-slate-900 dark:text-zinc-100">
          <Lightbulb className="h-5 w-5 text-brand-600" />
          Tips for better {to.name} results
        </h2>
        <ul className="mt-4 space-y-2.5">
          {page.tips.map((t) => (
            <li key={t} className="flex gap-2.5 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
              <ArrowRight className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" />
              <span>{t}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* FAQ */}
      <section className="space-y-4 max-w-4xl mx-auto">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-zinc-100 text-center mb-6">
          {label} FAQ
        </h2>
        {page.faqs.map((faq) => (
          <div key={faq.q} className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121216] p-5 shadow-xs">
            <h3 className="text-sm font-bold text-slate-900 dark:text-zinc-100 flex items-start gap-2.5">
              <HelpCircle className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" />
              <span>{faq.q}</span>
            </h3>
            <p className="mt-2 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed pl-6.5">{faq.a}</p>
          </div>
        ))}
      </section>

      {/* Hub links – strong topical internal linking */}
      <nav aria-label="Related conversions" className={`${card} p-6 sm:p-8 space-y-6`}>
        {toLinks.length > 0 && (
          <div>
            <h2 className="text-sm font-bold text-slate-800 dark:text-zinc-200 mb-3">Convert other files to {to.name}</h2>
            <div className="flex flex-wrap gap-2 text-xs">
              {toLinks.map((l) => (
                <Link key={l.slug} href={`/${l.slug}`} className={chip}>
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        )}
        {fromLinks.length > 0 && (
          <div>
            <h2 className="text-sm font-bold text-slate-800 dark:text-zinc-200 mb-3">Convert {from.name} to other formats</h2>
            <div className="flex flex-wrap gap-2 text-xs">
              {fromLinks.map((l) => (
                <Link key={l.slug} href={`/${l.slug}`} className={chip}>
                  {l.label}
                </Link>
              ))}
            </div>
          </div>
        )}
        <div>
          <h2 className="text-sm font-bold text-slate-800 dark:text-zinc-200 mb-3">Edit the result</h2>
          <div className="flex flex-wrap gap-2 text-xs">
            <Link href="/audio-cutter" className={chip}>Audio Cutter</Link>
            <Link href="/audio-merger" className={chip}>Audio Merger</Link>
            <Link href="/audio-compressor" className={chip}>Audio Compressor</Link>
            <Link href="/audio-volume-adjuster" className={chip}>Volume Booster</Link>
            <Link href="/audio-speed-changer" className={chip}>Speed Changer</Link>
            <Link href="/conversions" className={chip}>All conversions</Link>
          </div>
        </div>
      </nav>

      {/* Trust / differentiation */}
      <aside className="rounded-2xl border border-brand-200 dark:border-brand-500/20 bg-brand-50/60 dark:bg-brand-500/5 p-6 sm:p-8 flex flex-col sm:flex-row gap-4 items-start">
        <ShieldCheck className="h-8 w-8 text-brand-600 shrink-0" />
        <div className="space-y-2">
          <h2 className="text-base font-bold text-slate-900 dark:text-zinc-100">Your {from.name === "Video" ? "videos" : `${from.name} files`} never leave your device</h2>
          <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
            Most online converters upload your file to a remote server and limit how many conversions you get per day.
            BrowserConvert runs FFmpeg compiled to WebAssembly inside your browser tab, so there is no upload wait, no
            server copy and no daily quota.{" "}
            <Link href="/alternatives" className="font-medium text-brand-700 dark:text-brand-300 underline underline-offset-2">
              See how we compare
            </Link>
            .
          </p>
        </div>
      </aside>
    </div>
  );
}
