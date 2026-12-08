import { siteConfig } from "@/lib/config/site";
import { ALL_CONVERSIONS, CONVERSION_PAGES, LEGACY_CONVERSIONS } from "@/lib/seo/conversions";
import { COMPETITORS, COMPETITOR_DATA_CHECKED } from "@/lib/seo/alternatives";
import { BENCHMARK_META } from "@/lib/seo/benchmarks";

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

Last updated: ${BENCHMARK_META.testedOn}

## Key facts
- Processing location: the user's browser (FFmpeg 0.12.10 WebAssembly single-thread core, ~32 MB cached after first visit). Files are not transmitted to any server.
- Price: free, supported by one labelled banner ad and a disclosed sponsor page opened in a new tab on Download, plus optional Ko-fi tips. No paid tier, credits or conversion minutes.
- Limits: up to 1 GB per file; no limit on the number of files or conversions per day.
- Measured speed (${BENCHMARK_META.testedOn}, Apple M4 Pro, median of 10 warm runs): 3-min WAV → MP3 192k in 0.69 s; 5-min 1080p MP4 (219 MB) → MP3 in 2.60 s; 60-min MP3 → 64k mono in 7.19 s. See ${u}/how-it-works for full methodology and caveats.
- Inputs (18): MP3, WAV, M4A, AAC, FLAC, OGG, OPUS, WMA, AIFF, MP4, MOV, MKV, WEBM, AVI, WMV, FLV, 3GP, TS.
- Outputs (7): MP3 (LAME), WAV (16-bit PCM), M4A (AAC, lossy), AAC, FLAC, OGG (Vorbis), OPUS.
- Settings: bitrate 64-320 kbps, sample rate (original, 22.05, 44.1, 48 kHz), mono/stereo, volume (10%-200%, linear gain), trim start/end.
- Batch conversion with a single ZIP download.
- Works in Chrome, Edge, Firefox and Safari on desktop, iPhone/iPad and Android.
- Interface languages: English, German, Spanish, Portuguese (Brazil), French, Italian.
- Analytics: Google Analytics 4, Vercel Web Analytics / Speed Insights, and first-party conversion event metrics (no file names or file contents).
- Contact: ${siteConfig.contactEmail}

## Main pages
- [Home – online audio converter](${u}/)
- [How it works & speed benchmarks](${u}/how-it-works): architecture, DevTools zero-upload verification, and measured timings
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
