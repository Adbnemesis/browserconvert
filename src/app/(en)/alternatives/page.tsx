import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { siteConfig } from "@/lib/config/site";
import { COMPETITORS, COMPETITOR_DATA_CHECKED } from "@/lib/seo/alternatives";
import { CONTENT_LAST_UPDATED_ISO } from "@/lib/seo/freshness";

const TITLE = "Best Free Online Audio Converters (2026)";
const DESCRIPTION =
  "Honest comparison of free online audio converters: BrowserConvert, CloudConvert, FreeConvert, Convertio, Zamzar and 123apps. Limits, privacy and file sizes.";

export const metadata: Metadata = {
  title: TITLE,
  description: DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}/alternatives` },
  openGraph: { title: `${TITLE} | ${siteConfig.name}`, description: DESCRIPTION, url: `${siteConfig.url}/alternatives`, type: "article", images: [`${siteConfig.url}/og-image.png`] },
};

const ROWS: { name: string; href?: string; processing: string; limit: string; size: string; bestFor: string }[] = [
  { name: "BrowserConvert", href: "/", processing: "In your browser (no upload)", limit: "None", size: "1 GB per file", bestFor: "Private, unlimited audio conversion and editing" },
  { name: "CloudConvert", href: "/alternatives/cloudconvert", processing: "Cloud servers", limit: "10 conversions/day", size: "1 GB", bestFor: "Documents, images, API automation" },
  { name: "FreeConvert", href: "/alternatives/freeconvert", processing: "Cloud servers", limit: "20 conversion minutes/day", size: "Max 5 min per file", bestFor: "Video and image tools" },
  { name: "Convertio", href: "/alternatives/convertio", processing: "Cloud servers", limit: "Limited daily conversions", size: "Small free cap", bestFor: "OCR, cloud-storage imports" },
  { name: "Zamzar", href: "/alternatives/zamzar", processing: "Cloud servers", limit: "A few per day", size: "≈ 50 MB", bestFor: "Rare legacy formats" },
  { name: "123apps Online Audio Converter", href: "/alternatives/online-audio-converter", processing: "Cloud servers", limit: "Daily operation limits", size: "Limited (10 GB Premium)", bestFor: "Wide suite of simple web apps" },
];

export default function AlternativesHubPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SeoSchema
        pageType="article"
        title={TITLE}
        description={DESCRIPTION}
        url="/alternatives"
        breadcrumbs={[{ label: "Alternatives", href: "/alternatives" }]}
        datePublished="2026-12-07T00:00:00Z"
        dateModified={`${CONTENT_LAST_UPDATED_ISO}T00:00:00Z`}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify({
            "@context": "https://schema.org",
            "@type": "ItemList",
            name: TITLE,
            numberOfItems: ROWS.length,
            itemListElement: ROWS.map((r, i) => ({ "@type": "ListItem", position: i + 1, name: r.name, ...(r.href ? { url: `${siteConfig.url}${r.href === "/" ? "" : r.href}` } : {}) })),
          }),
        }}
      />
      <Breadcrumbs items={[{ label: "Alternatives", href: "/alternatives" }]} />
      <header className="space-y-3 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          Best free online audio converters in 2026
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
          Most free converters upload your file to a server and ration usage with daily credits or minutes. A newer
          group, including BrowserConvert, runs the converter inside your browser instead. Here is how the popular
          options compare for audio work. We make BrowserConvert, so we have tried to be fair and link every competitor
          to its own pricing page.
        </p>
        <p className="text-xs text-slate-500 dark:text-zinc-500">Competitor limits checked {COMPETITOR_DATA_CHECKED}.</p>
      </header>

      <DirectAnswer
        question="What is the best free online audio converter?"
        answer="For audio-only work, an in-browser converter such as BrowserConvert is the most practical free option: no upload, no account and no daily limit, with files up to 1 GB. For documents, images or API automation, cloud converters like CloudConvert or Convertio cover more formats but cap free usage."
      />

      <section className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121216] overflow-x-auto">
        <table className="w-full text-sm text-left">
          <caption className="sr-only">Free online audio converter comparison</caption>
          <thead>
            <tr className="border-b border-slate-200 dark:border-white/10 text-xs uppercase tracking-wide text-slate-500 dark:text-zinc-500">
              <th scope="col" className="p-3 font-medium">Converter</th>
              <th scope="col" className="p-3 font-medium">Processing</th>
              <th scope="col" className="p-3 font-medium">Free limit</th>
              <th scope="col" className="p-3 font-medium">Max size (free)</th>
              <th scope="col" className="p-3 font-medium">Best for</th>
            </tr>
          </thead>
          <tbody>
            {ROWS.map((r) => (
              <tr key={r.name} className="border-b border-slate-100 dark:border-white/5 align-top">
                <th scope="row" className="p-3 font-medium text-slate-900 dark:text-zinc-100">
                  {r.href ? (
                    <Link href={r.href} className="hover:text-brand-600 underline-offset-2 hover:underline">
                      {r.name}
                    </Link>
                  ) : (
                    r.name
                  )}
                </th>
                <td className="p-3 text-slate-600 dark:text-zinc-400">{r.processing}</td>
                <td className="p-3 text-slate-600 dark:text-zinc-400">{r.limit}</td>
                <td className="p-3 text-slate-600 dark:text-zinc-400">{r.size}</td>
                <td className="p-3 text-slate-600 dark:text-zinc-400">{r.bestFor}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">How we compared them</h2>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 dark:text-zinc-400">
          <li><strong>Privacy:</strong> does the file have to be uploaded to a third-party server?</li>
          <li><strong>Free limits:</strong> daily conversions, conversion minutes and maximum file size without paying.</li>
          <li><strong>Audio features:</strong> bitrate control, batch export and editing tools such as cutting or merging.</li>
          <li><strong>Breadth:</strong> non-audio formats and integrations, where cloud tools clearly lead.</li>
        </ul>
      </section>

      <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {COMPETITORS.map((c) => (
          <Link
            key={c.slug}
            href={`/alternatives/${c.slug}`}
            className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121216] p-5 hover:border-brand-400 transition-colors"
          >
            <h2 className="text-base font-bold text-slate-900 dark:text-zinc-100">BrowserConvert vs {c.name}</h2>
            <p className="mt-1.5 text-sm text-slate-600 dark:text-zinc-400 line-clamp-3">{c.summary}</p>
          </Link>
        ))}
      </section>
    </div>
  );
}
