/**
 * Competitor comparison data for /alternatives pages.
 *
 * ACCURACY RULES: every competitor fact must be verifiable on the competitor's own
 * public pages. Re-check quarterly and bump COMPETITOR_DATA_CHECKED. When a number
 * is not confirmed, describe it qualitatively instead of guessing.
 */
export const COMPETITOR_DATA_CHECKED = "December 2026";

export interface CompetitorRow {
  feature: string;
  us: string;
  them: string;
}

export interface Competitor {
  slug: string;
  name: string;
  domain: string;
  pricingUrl: string;
  metaTitle: string;
  metaDescription: string;
  h1: string;
  directAnswer: string;
  summary: string;
  freeTier: string;
  theyAreBetterFor: string[];
  weAreBetterFor: string[];
  rows: CompetitorRow[];
  faqs: { q: string; a: string }[];
}

const US = {
  processing: "On your device (WebAssembly in the browser)",
  upload: "No – files never leave your device",
  limit: "No daily limit",
  size: "Up to 1 GB per file",
  signup: "Not required",
  watermark: "None",
  tools: "Cutter, merger, compressor, speed, volume, bitrate",
  formats: "Audio + video-to-audio (18 input formats)",
  offline: "Keeps working if your connection drops after the page loads",
  api: "No",
};

export const COMPETITORS: Competitor[] = [
  {
    slug: "cloudconvert",
    name: "CloudConvert",
    domain: "cloudconvert.com",
    pricingUrl: "https://cloudconvert.com/pricing",
    metaTitle: "CloudConvert Alternative for Audio – No Upload",
    metaDescription:
      "Looking for a free CloudConvert alternative for audio? BrowserConvert converts MP3, WAV, FLAC and video to MP3 in your browser with no upload and no daily limit.",
    h1: "Free CloudConvert Alternative for Audio Files",
    directAnswer:
      "If you mainly convert audio or extract sound from video, BrowserConvert is a free CloudConvert alternative that runs entirely in your browser: no upload, no account and no daily cap. CloudConvert remains the better pick for documents, images and API automation, but its free plan is limited to 10 conversions per day.",
    summary:
      "CloudConvert is an excellent general-purpose converter with hundreds of formats and a developer API. It processes files on its servers and its free plan allows 10 conversions per day with a 1 GB file limit and 5 minutes of processing time per conversion. BrowserConvert focuses only on audio and does the work locally, so it has no per-day quota.",
    freeTier: "10 conversions/day, 1 GB max file size, 5 min max processing time (per CloudConvert's pricing page)",
    theyAreBetterFor: [
      "Converting documents, spreadsheets, images, ebooks or CAD files",
      "Automating conversions through an API or Zapier-style integrations",
      "Teams that need cloud storage imports (S3, Google Drive, Dropbox)",
    ],
    weAreBetterFor: [
      "Private recordings, interviews or client audio you would rather not upload",
      "Batch-converting many audio files without counting credits",
      "Large videos on slow connections, since nothing has to upload first",
      "Quick edits: cut, merge, compress, change speed or volume in the same place",
    ],
    rows: [
      { feature: "Where files are processed", us: US.processing, them: "On CloudConvert's servers" },
      { feature: "Upload required", us: US.upload, them: "Yes" },
      { feature: "Free usage limit", us: US.limit, them: "10 conversions per day" },
      { feature: "Max file size (free)", us: US.size, them: "1 GB" },
      { feature: "Account needed", us: US.signup, them: "Free account available" },
      { feature: "Audio editing tools", us: US.tools, them: "Trim and audio options inside the converter" },
      { feature: "Format coverage", us: US.formats, them: "200+ formats incl. documents, images, ebooks" },
      { feature: "Developer API", us: US.api, them: "Yes" },
    ],
    faqs: [
      { q: "Is BrowserConvert really free compared to CloudConvert?", a: "Yes. BrowserConvert has no credits, plans or daily quota because your own device does the processing. CloudConvert's free plan includes 10 conversions per day; more requires a paid package or subscription." },
      { q: "Is BrowserConvert safer than CloudConvert?", a: "Both use HTTPS. The difference is architectural: CloudConvert uploads your file to its servers and deletes it afterwards, while BrowserConvert never transmits the file at all, so there is no server copy to protect." },
      { q: "Can BrowserConvert convert PDFs or images like CloudConvert?", a: "No. BrowserConvert is audio-only: audio conversions, video-to-audio extraction and audio editing. For documents and images CloudConvert is the better tool." },
      { q: "Which is faster for a 1 GB video?", a: "Usually BrowserConvert, because there is no upload step. A 1 GB upload takes about 14 minutes at 10 Mbps before a server-side converter can even start." },
    ],
  },
  {
    slug: "freeconvert",
    name: "FreeConvert",
    domain: "freeconvert.com",
    pricingUrl: "https://www.freeconvert.com/pricing",
    metaTitle: "FreeConvert Alternative – Unlimited, No Upload",
    metaDescription:
      "A FreeConvert alternative for audio with no conversion-minute limit. Convert MP4 to MP3, WAV, FLAC and more privately in your browser. Free, no sign-up.",
    h1: "FreeConvert Alternative Without Conversion Limits",
    directAnswer:
      "BrowserConvert is a FreeConvert alternative for audio that converts files on your own device, so there are no conversion minutes to run out of and nothing is uploaded. FreeConvert offers more formats and video tools, but its free tier allows 20 conversion minutes per day and 5 minutes per file.",
    summary:
      "FreeConvert is a popular all-in-one converter with strong video and image tools and handy advanced options. Its free tier is measured in conversion minutes (20 per day, maximum 5 per file) and files are processed in the cloud. BrowserConvert covers audio only, but without a time budget or upload.",
    freeTier: "20 conversion minutes per day, max 5 conversion minutes per file (per FreeConvert's pricing FAQ)",
    theyAreBetterFor: [
      "Video-to-video conversion, compression and GIF tools",
      "Image, document and ebook formats",
      "Converting from a URL, Google Drive or Dropbox",
    ],
    weAreBetterFor: [
      "Long recordings that would exhaust a per-day conversion-minute budget",
      "Sensitive audio such as voice memos, therapy sessions or legal recordings",
      "Fast batch jobs with a single ZIP download",
      "Using the tool on a weak connection, since no upload is needed",
    ],
    rows: [
      { feature: "Where files are processed", us: US.processing, them: "On FreeConvert's servers" },
      { feature: "Upload required", us: US.upload, them: "Yes" },
      { feature: "Free usage limit", us: US.limit, them: "20 conversion minutes per day" },
      { feature: "Per-file limit (free)", us: US.size, them: "Max 5 conversion minutes per file" },
      { feature: "Account needed", us: US.signup, them: "Not for basic web use" },
      { feature: "Audio editing tools", us: US.tools, them: "Trim, volume, fade options" },
      { feature: "Format coverage", us: US.formats, them: "Audio, video, image, document, ebook" },
      { feature: "Cloud imports", us: "Local files only", them: "URL, Google Drive, Dropbox" },
    ],
    faqs: [
      { q: "Does BrowserConvert have conversion minutes like FreeConvert?", a: "No. Because processing happens on your device, BrowserConvert has no minutes, credits or per-day cap. Convert as many files as you like, up to 1 GB each." },
      { q: "Is BrowserConvert as good for video as FreeConvert?", a: "Only for extracting audio from video. If you need to convert MP4 to another video format or compress a video, FreeConvert is the better choice." },
      { q: "Is audio quality the same?", a: "Both use FFmpeg-based encoders. At the same bitrate (for example 320 kbps MP3), output quality is equivalent." },
      { q: "Can I use BrowserConvert on my phone?", a: "Yes. It works in Safari on iPhone and Chrome on Android. Very large files convert faster on a computer because they need more memory." },
    ],
  },
  {
    slug: "convertio",
    name: "Convertio",
    domain: "convertio.co",
    pricingUrl: "https://convertio.co/pricing/",
    metaTitle: "Convertio Alternative for Audio – Free, Private",
    metaDescription:
      "Need a Convertio alternative for audio? Convert large audio and video files to MP3, WAV or FLAC in your browser. No upload, no daily limit, no account.",
    h1: "Convertio Alternative for Private Audio Conversion",
    directAnswer:
      "BrowserConvert is a Convertio alternative for audio that converts files locally in your browser. There is no upload, no daily conversion cap and files up to 1 GB are supported for free. Convertio is better for documents, OCR and cloud-storage imports, but uploads files and limits free daily usage and file size.",
    summary:
      "Convertio is a polished cloud converter that handles thousands of format pairs, OCR and imports from Google Drive and Dropbox. Its free plan restricts daily conversions and maximum file size, with larger limits on paid plans. BrowserConvert trades that breadth for privacy and unlimited free audio conversions.",
    freeTier: "Limited conversions per day and a reduced maximum file size; paid plans start at 1 GB+ (see Convertio's pricing page)",
    theyAreBetterFor: [
      "OCR and document conversions",
      "Importing from Google Drive, Dropbox or a URL",
      "Rare legacy formats outside audio",
    ],
    weAreBetterFor: [
      "Free conversion of large audio and video files",
      "Unlimited daily use without an account",
      "Recordings you are not allowed to upload (work, medical, legal)",
      "Editing tools for audio in one place",
    ],
    rows: [
      { feature: "Where files are processed", us: US.processing, them: "On Convertio's servers" },
      { feature: "Upload required", us: US.upload, them: "Yes" },
      { feature: "Free usage limit", us: US.limit, them: "Limited daily conversions" },
      { feature: "Max file size (free)", us: US.size, them: "Smaller free cap; 1 GB+ on paid plans" },
      { feature: "Account needed", us: US.signup, them: "Optional; raises limits" },
      { feature: "Audio editing tools", us: US.tools, them: "Basic codec/bitrate options" },
      { feature: "Format coverage", us: US.formats, them: "Thousands of pairs incl. documents and OCR" },
      { feature: "Cloud imports", us: "Local files only", them: "Google Drive, Dropbox, URL" },
    ],
    faqs: [
      { q: "Why choose BrowserConvert over Convertio for audio?", a: "No upload, no daily cap, and files up to 1 GB free. Your audio is processed in your browser, which also makes large files faster on slow connections." },
      { q: "Does BrowserConvert support Google Drive like Convertio?", a: "Not directly. Download the file from Drive first, then drop it into BrowserConvert. It is converted locally without being uploaded again." },
      { q: "Can BrowserConvert do OCR or document conversion?", a: "No. BrowserConvert is dedicated to audio and video-to-audio. Use Convertio or another document converter for that." },
      { q: "Do I need an account to remove limits?", a: "No. BrowserConvert has no accounts and no limits to remove." },
    ],
  },
  {
    slug: "zamzar",
    name: "Zamzar",
    domain: "zamzar.com",
    pricingUrl: "https://www.zamzar.com/pricing/",
    metaTitle: "Zamzar Alternative – Instant Audio, No Email",
    metaDescription:
      "Tired of Zamzar's small free limits? BrowserConvert converts audio and video to MP3, WAV or FLAC instantly in your browser. No upload, no email, no daily cap.",
    h1: "Zamzar Alternative for Instant, Unlimited Audio Conversion",
    directAnswer:
      "BrowserConvert is a Zamzar alternative that converts audio instantly in your browser with no upload, no email delivery and no daily limit, for files up to 1 GB. Zamzar supports far more file types and has been around since 2006, but its free plan only allows small files and a few conversions per day.",
    summary:
      "Zamzar is one of the oldest online converters and supports an enormous range of formats. Its free plan is restrictive, with a small per-file size limit (around 50 MB) and only a handful of conversions per day. BrowserConvert is audio-focused and has no such limits because it does not use servers to convert.",
    freeTier: "Small files only (about 50 MB) and a few conversions per day (see Zamzar's pricing page)",
    theyAreBetterFor: [
      "Obscure legacy formats across documents, images and CAD",
      "Email delivery of converted files",
      "Business plans with online storage",
    ],
    weAreBetterFor: [
      "Files larger than 50 MB, like long WAV recordings or videos",
      "Converting more than a couple of files per day for free",
      "Instant results without waiting for a queue or email",
      "Private files you prefer not to upload",
    ],
    rows: [
      { feature: "Where files are processed", us: US.processing, them: "On Zamzar's servers" },
      { feature: "Upload required", us: US.upload, them: "Yes" },
      { feature: "Free usage limit", us: US.limit, them: "A few conversions per day" },
      { feature: "Max file size (free)", us: US.size, them: "≈ 50 MB" },
      { feature: "Account needed", us: US.signup, them: "Not for basic use" },
      { feature: "Delivery", us: "Instant download / ZIP", them: "Download page, optional email" },
      { feature: "Format coverage", us: US.formats, them: "1,000+ conversion types" },
      { feature: "Audio editing tools", us: US.tools, them: "None" },
    ],
    faqs: [
      { q: "Can BrowserConvert handle files bigger than Zamzar's free limit?", a: "Yes. BrowserConvert accepts files up to 1 GB each for free, which covers long WAV recordings and most phone videos." },
      { q: "Do I have to wait for an email?", a: "No. Conversion happens in your browser and the download appears as soon as encoding finishes, usually within seconds." },
      { q: "Does BrowserConvert support as many formats as Zamzar?", a: "No. BrowserConvert supports 18 audio and video input formats and 7 audio outputs. For non-audio formats Zamzar covers much more." },
      { q: "Is BrowserConvert safe?", a: "Yes. Your file is never transmitted to a server, so nobody else can access it." },
    ],
  },
  {
    slug: "online-audio-converter",
    name: "Online Audio Converter (123apps)",
    domain: "online-audio-converter.com",
    pricingUrl: "https://123apps.com/",
    metaTitle: "Online Audio Converter Alternative – No Upload",
    metaDescription:
      "An alternative to 123apps Online Audio Converter that never uploads your files. Convert, cut and merge audio in your browser with no daily limits. Free.",
    h1: "Online Audio Converter Alternative That Never Uploads Files",
    directAnswer:
      "BrowserConvert is an alternative to 123apps' Online Audio Converter that does everything on your device: convert, cut, merge, compress and change speed or volume, without uploading files or hitting daily limits. 123apps offers a broader suite of 50+ apps, but uploads files to its servers and limits the free version.",
    summary:
      "123apps runs online-audio-converter.com together with an audio cutter and joiner. The tools are simple and well known, but files are uploaded for processing and the free version has file-size and daily-operation limits, with a Premium plan for larger files. BrowserConvert offers the same core audio tools locally.",
    freeTier: "Free with limits on file size and daily operations; Premium raises file size to 10 GB (per 123apps)",
    theyAreBetterFor: [
      "A wider toolbox (video editor, PDF tools, voice recorder) under one account",
      "Opening files from Google Drive, Dropbox or a URL",
      "Ringtone export presets for iPhone",
    ],
    weAreBetterFor: [
      "Converting audio without uploading it to any server",
      "Unlimited daily use for free",
      "Batch conversion with ZIP download",
      "Keeping working on a flaky connection once the page has loaded",
    ],
    rows: [
      { feature: "Where files are processed", us: US.processing, them: "On 123apps servers" },
      { feature: "Upload required", us: US.upload, them: "Yes" },
      { feature: "Free usage limit", us: US.limit, them: "Daily operation limits on the free version" },
      { feature: "Max file size (free)", us: US.size, them: "Limited; 10 GB with Premium" },
      { feature: "Account needed", us: US.signup, them: "Not for basic use" },
      { feature: "Cutter / joiner", us: "Yes, built in", them: "Yes, separate apps" },
      { feature: "Batch + ZIP", us: "Yes", them: "Batch conversion supported" },
      { feature: "Offline after load", us: US.offline, them: "No" },
    ],
    faqs: [
      { q: "Is BrowserConvert similar to online-audio-converter.com?", a: "Yes, it covers the same everyday jobs (convert, extract audio from video, cut, join), but runs locally in your browser instead of on a server." },
      { q: "Can I make ringtones?", a: "Yes. Use the Audio Cutter to trim a clip and export it as M4A or MP3." },
      { q: "Do I need Premium for big files?", a: "No. BrowserConvert supports files up to 1 GB each for free and has no Premium tier." },
      { q: "Is my audio uploaded?", a: "No. Everything happens on your device using WebAssembly." },
    ],
  },
];

export function getCompetitor(slug: string) {
  return COMPETITORS.find((c) => c.slug === slug);
}
