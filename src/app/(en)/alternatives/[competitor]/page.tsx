import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, HelpCircle, ShieldCheck, X as XIcon } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { siteConfig } from "@/lib/config/site";
import { COMPETITORS, COMPETITOR_DATA_CHECKED, getCompetitor } from "@/lib/seo/alternatives";
import { CONTENT_LAST_UPDATED_ISO } from "@/lib/seo/freshness";

export const dynamicParams = false;

export function generateStaticParams() {
  return COMPETITORS.map((c) => ({ competitor: c.slug }));
}

type Params = Promise<{ competitor: string }>;

export async function generateMetadata({ params }: { params: Params }): Promise<Metadata> {
  const { competitor } = await params;
  const c = getCompetitor(competitor);
  if (!c) return {};
  const url = `${siteConfig.url}/alternatives/${c.slug}`;
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: `${c.metaTitle} | ${siteConfig.name}`, description: c.metaDescription, url, type: "article", images: [`${siteConfig.url}/og-image.png`] },
    twitter: { card: "summary_large_image", title: `${c.metaTitle} | ${siteConfig.name}`, description: c.metaDescription, images: [`${siteConfig.url}/og-image.png`] },
  };
}

const card = "rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121216] shadow-xs";

export default async function AlternativePage({ params }: { params: Params }) {
  const { competitor } = await params;
  const c = getCompetitor(competitor);
  if (!c) notFound();
  const others = COMPETITORS.filter((o) => o.slug !== c.slug);

  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SeoSchema
        pageType="article"
        title={c.h1}
        description={c.metaDescription}
        url={`/alternatives/${c.slug}`}
        breadcrumbs={[
          { label: "Alternatives", href: "/alternatives" },
          { label: `${c.name} alternative`, href: `/alternatives/${c.slug}` },
        ]}
        faqs={c.faqs}
        datePublished="2026-12-07T00:00:00Z"
        dateModified={`${CONTENT_LAST_UPDATED_ISO}T00:00:00Z`}
      />
      <Breadcrumbs
        items={[
          { label: "Alternatives", href: "/alternatives" },
          { label: `${c.name} alternative`, href: `/alternatives/${c.slug}` },
        ]}
      />

      <header className="space-y-3">
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">{c.h1}</h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed max-w-3xl">{c.summary}</p>
        <p className="text-xs text-slate-500 dark:text-zinc-500">
          Competitor details checked {COMPETITOR_DATA_CHECKED} against{" "}
          <a href={c.pricingUrl} rel="nofollow noopener" target="_blank" className="underline underline-offset-2">
            {c.domain}
          </a>
          . Plans change, so confirm current limits on their site.
        </p>
      </header>

      <DirectAnswer question={`What is the best free ${c.name} alternative for audio?`} answer={c.directAnswer} />

      <div className="flex flex-wrap gap-3">
        <Link href="/" className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 transition-colors">
          Try BrowserConvert free
        </Link>
        <Link href="/mp4-to-mp3" className="rounded-xl border border-slate-200 dark:border-white/10 px-5 py-2.5 text-sm font-semibold hover:text-brand-600">
          MP4 to MP3
        </Link>
        <Link href="/conversions" className="rounded-xl border border-slate-200 dark:border-white/10 px-5 py-2.5 text-sm font-semibold hover:text-brand-600">
          All conversions
        </Link>
      </div>

      <section className={`${card} overflow-hidden`}>
        <h2 className="px-6 pt-6 text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">
          BrowserConvert vs {c.name}
        </h2>
        <div className="overflow-x-auto p-6 pt-4">
          <table className="w-full text-sm text-left">
            <caption className="sr-only">Feature comparison between BrowserConvert and {c.name}</caption>
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10 text-xs uppercase tracking-wide text-slate-500 dark:text-zinc-500">
                <th scope="col" className="py-2 pr-4 font-medium">Feature</th>
                <th scope="col" className="py-2 pr-4 font-medium text-brand-700 dark:text-brand-300">BrowserConvert</th>
                <th scope="col" className="py-2 font-medium">{c.name}</th>
              </tr>
            </thead>
            <tbody>
              {c.rows.map((r) => (
                <tr key={r.feature} className="border-b border-slate-100 dark:border-white/5 align-top">
                  <th scope="row" className="py-2.5 pr-4 font-medium text-slate-900 dark:text-zinc-100">{r.feature}</th>
                  <td className="py-2.5 pr-4 text-slate-700 dark:text-zinc-300">{r.us}</td>
                  <td className="py-2.5 text-slate-600 dark:text-zinc-400">{r.them}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className={`${card} p-6`}>
          <h2 className="text-base font-bold text-slate-900 dark:text-zinc-100">Choose BrowserConvert for</h2>
          <ul className="mt-3 space-y-2">
            {c.weAreBetterFor.map((t) => (
              <li key={t} className="flex gap-2 text-sm text-slate-600 dark:text-zinc-400">
                <Check className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" />
                {t}
              </li>
            ))}
          </ul>
        </div>
        <div className={`${card} p-6`}>
          <h2 className="text-base font-bold text-slate-900 dark:text-zinc-100">Choose {c.name} for</h2>
          <ul className="mt-3 space-y-2">
            {c.theyAreBetterFor.map((t) => (
              <li key={t} className="flex gap-2 text-sm text-slate-600 dark:text-zinc-400">
                <XIcon className="h-4 w-4 text-slate-400 shrink-0 mt-0.5" aria-hidden />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className={`${card} p-6 space-y-2`}>
        <h2 className="flex items-center gap-2 text-base font-bold text-slate-900 dark:text-zinc-100">
          <ShieldCheck className="h-5 w-5 text-brand-600" /> How in-browser conversion works
        </h2>
        <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          Server-based converters like {c.name} upload your file, convert it in a data centre and send the result back.
          BrowserConvert downloads a copy of FFmpeg compiled to WebAssembly once, then runs it inside your browser tab.
          The file is read from your disk, encoded in memory and saved straight back, so it never crosses the network.
          That removes the upload wait and the need for per-day quotas, since our servers do no conversion work.
        </p>
        <p className="text-xs text-slate-500 dark:text-zinc-500">
          Free plan for {c.name}: {c.freeTier}.
        </p>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">FAQ</h2>
        {c.faqs.map((f) => (
          <div key={f.q} className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121216] p-5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-zinc-100 flex gap-2.5">
              <HelpCircle className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" />
              {f.q}
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed pl-6.5">{f.a}</p>
          </div>
        ))}
      </section>

      <nav aria-label="Other comparisons" className="space-y-3">
        <h2 className="text-sm font-bold text-slate-800 dark:text-zinc-200">Other comparisons</h2>
        <div className="flex flex-wrap gap-2 text-xs">
          {others.map((o) => (
            <Link key={o.slug} href={`/alternatives/${o.slug}`} className="rounded-lg border border-slate-200 dark:border-white/10 px-3 py-1.5 font-medium hover:text-brand-600">
              {o.name} alternative
            </Link>
          ))}
          <Link href="/alternatives" className="rounded-lg border border-slate-200 dark:border-white/10 px-3 py-1.5 font-medium hover:text-brand-600">
            Best free audio converters
          </Link>
        </div>
      </nav>
    </div>
  );
}
