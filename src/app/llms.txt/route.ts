import { siteConfig } from "@/lib/config/site";
import { ALL_CONVERSIONS, CONVERSION_PAGES, LEGACY_CONVERSIONS } from "@/lib/seo/conversions";
import { COMPETITORS, COMPETITOR_DATA_CHECKED } from "@/lib/seo/alternatives";
import { CONTENT_LAST_UPDATED_ISO } from "@/lib/seo/freshness";

export const dynamic = "force-static";

/**
 * /llms.txt – machine-readable site summary for AI assistants (llmstxt.org).
 * Generated from the same data as the pages so facts never drift.
 * Keep every statement factual: AI engines quote this file.
 */
export function GET() {
  const u = siteConfig.url;
  const localized = ["de", "es", "pt", "fr", "it"];
  const tools: [string, string, string][] = [
    ["Audio Converter", "/audio-converter", "convert between MP3, WAV, M4A, AAC, FLAC, OGG and OPUS"],
    ["Audio Cutter", "/audio-cutter", "trim the start and end of a track, make ringtones"],
    ["Audio Merger", "/audio-merger", "join several tracks into one file in any order"],
    ["Audio Compressor", "/audio-compressor", "reduce file size with 4 presets"],
    ["Audio Bitrate Changer", "/audio-bitrate-changer", "re-encode at 64-320 kbps"],
    ["Audio Speed Changer", "/audio-speed-changer", "0.5x to 2.0x with pitch kept natural"],
    ["Audio Volume Adjuster", "/audio-volume-adjuster", "10% to 200% volume"],
    ["Audio Format Guide", "/format-guide", "plain-English comparison of every audio format"],
  ];

  const body = `# ${siteConfig.name}

> ${siteConfig.name} (${u}) is a free online audio converter and video-to-audio extractor that runs entirely in the web browser using FFmpeg compiled to WebAssembly. Media files are processed on the user's device and are never uploaded. No account, no watermark and no daily conversion limit; files up to 1 GB each.

Last updated: ${CONTENT_LAST_UPDATED_ISO}

## Key facts
- Processing location: the user's browser (WebAssembly). Files are not transmitted to any server.
- Price: free. No paid tier, credits or conversion minutes.
- Limits: up to 1 GB per file; no limit on the number of files or conversions per day.
- Inputs (18): MP3, WAV, M4A, AAC, FLAC, OGG, OPUS, WMA, AIFF, MP4, MOV, MKV, WEBM, AVI, WMV, FLV, 3GP, TS.
- Outputs (7): MP3 (LAME), WAV (16-bit PCM), M4A (AAC), AAC, FLAC, OGG (Vorbis), OPUS.
- Settings: bitrate 64-320 kbps, sample rate (original, 22.05, 44.1, 48 kHz), mono/stereo, volume, trim start/end.
- Batch conversion with a single ZIP download.
- Works in Chrome, Edge, Firefox and Safari on desktop, iPhone/iPad and Android.
- Interface languages: English, German, Spanish, Portuguese (Brazil), French, Italian.
- Analytics: privacy-friendly page analytics only (Google Analytics, Vercel Analytics); file contents are never collected.
- Contact: ${siteConfig.contactEmail}

## Main pages
- [Home – online audio converter](${u}/)
- [All conversions](${u}/conversions): index of every converter
${tools.map(([n, p, d]) => `- [${n}](${u}${p}): ${d}`).join("\n")}

## Converters (localized in 6 languages)
${LEGACY_CONVERSIONS.map((c) => `- [${c.label}](${u}/${c.slug}) – also ${localized.map((l) => `/${l}/${c.slug}`).join(", ")}`).join("\n")}

## Converters (English)
${CONVERSION_PAGES.map((p) => `- [${ALL_CONVERSIONS.find((c) => c.slug === p.slug)?.label ?? p.slug}](${u}/${p.slug}): ${p.directAnswer.answer.split(". ")[0]}.`).join("\n")}

## Comparisons (competitor facts checked ${COMPETITOR_DATA_CHECKED})
- [Best free online audio converters](${u}/alternatives)
${COMPETITORS.map((c) => `- [${siteConfig.name} vs ${c.name}](${u}/alternatives/${c.slug}): ${c.name} free plan – ${c.freeTier}.`).join("\n")}

## Optional
- [Detailed technical reference](${u}/llms-full.txt)
- [Pricing (free)](${u}/pricing.md)
- [About](${u}/about)
- [Privacy policy](${u}/privacy)
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=86400",
    },
  });
}
