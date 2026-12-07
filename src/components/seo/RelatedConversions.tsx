import React from "react";
import Link from "next/link";
import { getConversionsFrom, getConversionsTo } from "@/lib/seo/conversions";
import type { FormatId } from "@/lib/seo/conversions/types";
import { FORMAT_PROFILES } from "@/lib/seo/conversions/formats";

const chip =
  "rounded-lg bg-slate-50 dark:bg-white/5 px-3 py-1.5 font-medium text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/10 hover:text-brand-600 border border-slate-200 dark:border-white/10 transition-colors";

/**
 * "Convert other files to X" / "Convert Y to other formats" hub links for
 * English pages. Server component – adds no client JS.
 */
export function RelatedConversions({ from, to, currentSlug }: { from: FormatId; to: FormatId; currentSlug: string }) {
  const toLinks = getConversionsTo(to, currentSlug);
  const fromLinks = getConversionsFrom(from, currentSlug);
  const isVideo = FORMAT_PROFILES[from]?.category === "video";
  if (toLinks.length === 0 && fromLinks.length === 0) return null;
  return (
    <nav
      aria-label="Related conversions"
      className="rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121216] p-6 sm:p-8 space-y-6 shadow-xs"
    >
      {toLinks.length > 0 && (
        <div>
          <h2 className="text-sm font-bold text-slate-800 dark:text-zinc-200 mb-3">
            Convert other files to {FORMAT_PROFILES[to].name}
          </h2>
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
          <h2 className="text-sm font-bold text-slate-800 dark:text-zinc-200 mb-3">
            Convert {FORMAT_PROFILES[from].name} to other formats
          </h2>
          <div className="flex flex-wrap gap-2 text-xs">
            {fromLinks.map((l) => (
              <Link key={l.slug} href={`/${l.slug}`} className={chip}>
                {l.label}
              </Link>
            ))}
            {isVideo && (
              <Link href="/video-to-mp3" className={chip}>
                Any video to MP3
              </Link>
            )}
          </div>
        </div>
      )}
      <div className="text-xs">
        <Link href="/conversions" className="font-medium text-brand-700 dark:text-brand-300 hover:underline">
          Browse all conversions →
        </Link>
      </div>
    </nav>
  );
}
