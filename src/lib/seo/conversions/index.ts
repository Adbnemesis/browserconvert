import type { ConversionPageData, FormatId } from "./types";
import { videoPairs } from "./pairs/video";
import { losslessPairs } from "./pairs/lossless";
import { everydayPairs } from "./pairs/everyday";
import { FORMAT_PROFILES } from "./formats";

/** Data-driven pair pages rendered by app/(en)/[conversion]/page.tsx */
export const CONVERSION_PAGES: ConversionPageData[] = [...videoPairs, ...losslessPairs, ...everydayPairs];

export interface ConversionLink {
  slug: string;
  from: FormatId;
  to: FormatId;
  label: string;
  /** true for hand-built, fully localized legacy pages */
  localized?: boolean;
}

/** Hand-built pages that already exist as static routes (localized in 6 languages). */
export const LEGACY_CONVERSIONS: ConversionLink[] = [
  { slug: "mp4-to-mp3", from: "mp4", to: "mp3", label: "MP4 to MP3", localized: true },
  { slug: "mov-to-mp3", from: "mov", to: "mp3", label: "MOV to MP3", localized: true },
  { slug: "wav-to-mp3", from: "wav", to: "mp3", label: "WAV to MP3", localized: true },
  { slug: "m4a-to-mp3", from: "m4a", to: "mp3", label: "M4A to MP3", localized: true },
  { slug: "flac-to-mp3", from: "flac", to: "mp3", label: "FLAC to MP3", localized: true },
  { slug: "aac-to-mp3", from: "aac", to: "mp3", label: "AAC to MP3", localized: true },
  { slug: "ogg-to-mp3", from: "ogg", to: "mp3", label: "OGG to MP3", localized: true },
  { slug: "opus-to-mp3", from: "opus", to: "mp3", label: "OPUS to MP3", localized: true },
  { slug: "mp3-to-wav", from: "mp3", to: "wav", label: "MP3 to WAV", localized: true },
];

function labelFor(page: ConversionPageData): string {
  if (page.from === "video") return "Video to MP3";
  return `${FORMAT_PROFILES[page.from].name} to ${FORMAT_PROFILES[page.to].name}`;
}

export const ALL_CONVERSIONS: ConversionLink[] = [
  ...LEGACY_CONVERSIONS,
  ...CONVERSION_PAGES.map((p) => ({ slug: p.slug, from: p.from, to: p.to as FormatId, label: labelFor(p) })),
];

const pageBySlug = new Map(CONVERSION_PAGES.map((p) => [p.slug, p]));

export function getConversionPage(slug: string): ConversionPageData | undefined {
  return pageBySlug.get(slug);
}

/** "Convert other files to {to}" – FreeConvert-style hub links */
export function getConversionsTo(to: FormatId, excludeSlug?: string): ConversionLink[] {
  return ALL_CONVERSIONS.filter((c) => c.to === to && c.slug !== excludeSlug);
}

/** "Convert {from} to other formats" */
export function getConversionsFrom(from: FormatId, excludeSlug?: string): ConversionLink[] {
  return ALL_CONVERSIONS.filter((c) => c.from === from && c.slug !== excludeSlug);
}

export function isVideoFormat(id: FormatId): boolean {
  return FORMAT_PROFILES[id]?.category === "video";
}

/** Group used by the /conversions hub */
export function groupConversions() {
  const video = ALL_CONVERSIONS.filter((c) => isVideoFormat(c.from));
  const toMp3 = ALL_CONVERSIONS.filter((c) => !isVideoFormat(c.from) && c.to === "mp3");
  const lossless = ALL_CONVERSIONS.filter(
    (c) => !isVideoFormat(c.from) && c.to !== "mp3" && ["wav", "flac", "aiff"].includes(c.to)
  );
  const other = ALL_CONVERSIONS.filter(
    (c) => !video.includes(c) && !toMp3.includes(c) && !lossless.includes(c)
  );
  return { video, toMp3, lossless, other };
}
