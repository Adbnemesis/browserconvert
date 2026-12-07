/**
 * Data model for programmatic "[source] to [target]" conversion landing pages.
 *
 * Every page must carry genuinely pair-specific content (intro, reasons, settings,
 * FAQs, comparison rows). Do not create entries that only swap format names –
 * thin, templated pages hurt the whole site (Google helpful-content system).
 */
import type { OutputFormat } from "@/lib/config/formats";

export type FormatId =
  | "mp3"
  | "wav"
  | "m4a"
  | "aac"
  | "flac"
  | "ogg"
  | "opus"
  | "wma"
  | "aiff"
  | "mp4"
  | "mov"
  | "mkv"
  | "webm"
  | "avi"
  | "wmv"
  | "flv"
  | "3gp"
  | "video";

export interface FormatProfile {
  id: FormatId;
  /** Short display name, e.g. "WEBM" */
  name: string;
  /** Full name, e.g. "WebM (Matroska-based web video)" */
  fullName: string;
  extension: string;
  category: "audio" | "video";
  /** Who created / maintains it */
  developer: string;
  /** Year introduced */
  introduced: string;
  compression: "lossy" | "lossless" | "uncompressed" | "container";
  /** Typical audio codec(s) found inside */
  audioCodecs: string;
  /** Approximate size of 1 minute of stereo audio (or video for containers) */
  sizePerMinute: string;
  /** 2-3 sentence definition for "What is X?" (answer-first, factual) */
  whatIs: string;
  /** How to open/play the file on common platforms */
  howToOpen: string;
  strengths: string[];
  weaknesses: string[];
  /** MIME/extension list for the dropzone accept attribute */
  accept: string;
}

export interface RecommendedSetting {
  label: string;
  value: string;
  why: string;
}

export interface ConversionFaq {
  q: string;
  a: string;
}

export interface ConversionComparisonRow {
  feature: string;
  sourceValue: string;
  targetValue: string;
}

export interface ConversionPageData {
  /** URL slug, e.g. "webm-to-mp3" */
  slug: string;
  from: FormatId;
  to: OutputFormat;
  /** Meta title WITHOUT brand suffix (template appends " | BrowserConvert"). Keep <= 43 chars. */
  metaTitle: string;
  /** Meta description, 140-160 chars, includes primary keyword + privacy benefit + CTA */
  metaDescription: string;
  /** Visible H1, contains primary keyword */
  h1: string;
  /** One-line subtitle under the H1 */
  subtitle: string;
  /** Small pill label above the H1, e.g. "Video to Audio" */
  badge: string;
  /** Secondary keywords this page should naturally cover (used for internal QA only) */
  keywords: string[];
  /** Answer-first block (40-60 words) for featured snippets / AI answers */
  directAnswer: { question: string; answer: string };
  /** 2 short unique paragraphs explaining the conversion in context */
  intro: string[];
  /** Concrete, pair-specific reasons people do this conversion */
  whyConvert: { title: string; text: string }[];
  /** Recommended export settings for this exact pair */
  settings: RecommendedSetting[];
  /** Pair-specific comparison rows (4-6) */
  comparison: ConversionComparisonRow[];
  /** Practical tips / gotchas specific to this pair */
  tips: string[];
  /** 4-6 pair-specific FAQs */
  faqs: ConversionFaq[];
  /** Dropzone copy */
  dropzoneHeadline: string;
  dropzoneSubheadline: string;
}
