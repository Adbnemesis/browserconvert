import React from "react";
import type { Metadata } from "next";
import Link from "next/link";
import { Cpu, Gauge, HardDrive, HelpCircle, ShieldCheck, Terminal, WifiOff } from "lucide-react";
import { Breadcrumbs } from "@/components/layout/Breadcrumbs";
import { SeoSchema } from "@/components/seo/SeoSchema";
import { DirectAnswer } from "@/components/seo/DirectAnswer";
import { siteConfig } from "@/lib/config/site";
import { BENCHMARK_CASES, BENCHMARK_META } from "@/lib/seo/benchmarks";

const META_TITLE = "How It Works & Speed Benchmarks";
const META_DESCRIPTION =
  "How BrowserConvert runs FFmpeg inside your browser with zero uploads, how to verify it in DevTools, and measured conversion speed benchmarks across 9 real files.";

export const metadata: Metadata = {
  title: META_TITLE,
  description: META_DESCRIPTION,
  alternates: { canonical: `${siteConfig.url}/how-it-works` },
  openGraph: {
    title: `${META_TITLE} | ${siteConfig.name}`,
    description: META_DESCRIPTION,
    url: `${siteConfig.url}/how-it-works`,
    type: "article",
    images: [`${siteConfig.url}/og-image.png`],
  },
  twitter: {
    card: "summary_large_image",
    title: `${META_TITLE} | ${siteConfig.name}`,
    description: META_DESCRIPTION,
    images: [`${siteConfig.url}/og-image.png`],
  },
};

const card = "rounded-2xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121216] shadow-xs";

const FAQS = [
  {
    q: "How can I prove my file is not being uploaded?",
    a: "Open your browser's Developer Tools (F12), switch to the Network tab, and clear the log after the page loads. Then select and convert a file. You will see the engine download once (~32 MB on first visit) and small analytics pings, but no outbound request carrying your media file. You can also load the page, turn off Wi-Fi or enable Airplane Mode, and run a conversion offline.",
  },
  {
    q: "Why does the first conversion take a few extra seconds on a new device?",
    a: "On your first visit, the browser downloads the self-hosted FFmpeg WebAssembly binary (32.2 MB). After that, it is cached with immutable Cache-Control headers, so repeat visits skip the download and start converting in under a second.",
  },
  {
    q: "Will my phone or older laptop be as fast as the benchmark numbers?",
    a: "No. The benchmarks were measured on an Apple M4 Pro laptop. A mid-range phone or older Intel laptop runs single-threaded WebAssembly roughly 3x to 8x slower — still usually faster than uploading a 200 MB video over a typical home upload link.",
  },
  {
    q: "Why is there a 1 GB per-file limit?",
    a: "Browser tabs run in a 32-bit WebAssembly address space with a memory ceiling enforced by the browser. Files up to 100 MB are read into MEMFS for speed, while files from 100 MB to 1 GB are mounted read-only via WORKERFS to avoid duplicating them in RAM. Above 1 GB, tabs frequently run out of memory.",
  },
];

function fmtSec(s: number): string {
  if (s >= 60) {
    const mins = Math.floor(s / 60);
    const rem = Math.round(s % 60);
    return `${mins}m ${rem}s`;
  }
  return `${s.toFixed(s < 10 ? 2 : 1)} s`;
}

export default function HowItWorksPage() {
  return (
    <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8 py-8 space-y-10">
      <SeoSchema
        pageType="article"
        title="How BrowserConvert Works & Measured Speed Benchmarks"
        description={META_DESCRIPTION}
        url="/how-it-works"
        breadcrumbs={[{ label: "How it works", href: "/how-it-works" }]}
        faqs={FAQS}
        datePublished="2026-12-08T00:00:00Z"
        dateModified="2026-12-08T00:00:00Z"
      />

      <Breadcrumbs items={[{ label: "How it works", href: "/how-it-works" }]} />

      <header className="space-y-3 max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-medium tracking-tight text-slate-900 dark:text-zinc-100">
          How BrowserConvert works &amp; measured speed benchmarks
        </h1>
        <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed">
          BrowserConvert runs FFmpeg directly inside your browser tab using WebAssembly, rather than sending your media
          to a server. Below is the exact architecture, how to verify zero uploads yourself, and real conversion timings
          measured across 9 test files.
        </p>
        <p className="text-xs text-slate-500 dark:text-zinc-500">
          Benchmarks measured <time dateTime={BENCHMARK_META.testedOn}>{BENCHMARK_META.testedOnDisplay}</time> ·{" "}
          {BENCHMARK_META.runsPerCase} runs per case
        </p>
      </header>

      <DirectAnswer
        question="How does BrowserConvert convert audio and video without uploading files?"
        answer="When you drop a file, BrowserConvert loads a 32.2 MB WebAssembly build of FFmpeg 0.12 inside a background Web Worker in your browser. Files up to 100 MB run in memory (MEMFS) and larger files up to 1 GB mount via WORKERFS. Only the encoded output Blob is created locally for download; zero media bytes leave your device."
      />

      {/* Architecture */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className={`${card} p-5 space-y-2`}>
          <Cpu className="h-5 w-5 text-brand-600" />
          <h2 className="text-sm font-bold text-slate-900 dark:text-zinc-100">Single-thread FFmpeg Wasm</h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
            Runs <code>@ffmpeg/core</code> 0.12.10 inside a dedicated Web Worker so the page stays responsive. Using the
            single-threaded core means it works across Chrome, Safari, Firefox and mobile browsers without requiring
            fragile cross-origin isolation on every embed.
          </p>
        </div>
        <div className={`${card} p-5 space-y-2`}>
          <HardDrive className="h-5 w-5 text-brand-600" />
          <h2 className="text-sm font-bold text-slate-900 dark:text-zinc-100">MEMFS &amp; WORKERFS</h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
            Files up to 100 MB are read into in-memory <code>MEMFS</code> for fast encoding. Files between 100 MB and
            1 GB mount read-only via <code>WORKERFS</code> so large videos aren&apos;t copied into browser heap memory.
          </p>
        </div>
        <div className={`${card} p-5 space-y-2`}>
          <Gauge className="h-5 w-5 text-brand-600" />
          <h2 className="text-sm font-bold text-slate-900 dark:text-zinc-100">Video frames skipped (-vn)</h2>
          <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
            When extracting audio from MP4, MOV, MKV or WEBM, FFmpeg passes <code>-vn</code> and <code>-sn</code>,
            ignoring video and subtitle streams completely. Only the audio stream is decoded and re-encoded.
          </p>
        </div>
      </section>

      {/* Real encoders used */}
      <section className={`${card} p-6 space-y-3`}>
        <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-zinc-100">Exact encoders and limits</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-2 text-sm text-slate-600 dark:text-zinc-400">
          <p><strong className="text-slate-900 dark:text-zinc-100">MP3:</strong> <code>libmp3lame</code> (64–320 kbps)</p>
          <p><strong className="text-slate-900 dark:text-zinc-100">WAV:</strong> <code>pcm_s16le</code> (16-bit uncompressed PCM)</p>
          <p><strong className="text-slate-900 dark:text-zinc-100">M4A / AAC:</strong> FFmpeg native <code>aac</code> (lossy, not ALAC)</p>
          <p><strong className="text-slate-900 dark:text-zinc-100">FLAC:</strong> native <code>flac</code> (compression level 5)</p>
          <p><strong className="text-slate-900 dark:text-zinc-100">OGG:</strong> <code>libvorbis</code> (44.1 kHz default)</p>
          <p><strong className="text-slate-900 dark:text-zinc-100">OPUS:</strong> <code>libopus</code> (48 kHz default)</p>
        </div>
      </section>

      {/* Measured benchmarks */}
      <section className={`${card} overflow-hidden`}>
        <div className="p-6 pb-3 space-y-2">
          <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">
            Measured conversion benchmarks
          </h2>
          <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
            Measured on an <strong>{BENCHMARK_META.machine}</strong> using our production build and{" "}
            <code>{BENCHMARK_META.engine}</code>. Each case ran {BENCHMARK_META.runsPerCase} times across{" "}
            {BENCHMARK_META.passes} fresh browser sessions (warm engine). Every output file was downloaded and checked
            with <code>ffprobe</code> to confirm codec, channels, bitrate and duration.
          </p>
        </div>

        <div className="overflow-x-auto px-6 pb-4">
          <table className="w-full text-xs sm:text-sm text-left">
            <caption className="sr-only">Measured in-browser conversion times vs calculated upload-only times</caption>
            <thead>
              <tr className="border-b border-slate-200 dark:border-white/10 text-[11px] uppercase tracking-wide text-slate-500 dark:text-zinc-500">
                <th scope="col" className="py-2.5 pr-4 font-medium">Conversion</th>
                <th scope="col" className="py-2.5 pr-3 font-medium">Input → Output</th>
                <th scope="col" className="py-2.5 pr-3 font-medium text-brand-700 dark:text-brand-300">Median time (min–max)</th>
                <th scope="col" className="py-2.5 pr-3 font-medium">Speed</th>
                <th scope="col" className="py-2.5 pr-3 font-medium">Upload only @ 10 Mbps*</th>
                <th scope="col" className="py-2.5 font-medium">Upload only @ 50 Mbps*</th>
              </tr>
            </thead>
            <tbody>
              {BENCHMARK_CASES.map((c) => (
                <tr key={c.id} className="border-b border-slate-100 dark:border-white/5 align-top">
                  <th scope="row" className="py-2.5 pr-4 font-medium text-slate-900 dark:text-zinc-100 whitespace-nowrap">
                    <Link href={c.href} className="hover:text-brand-600 hover:underline underline-offset-2">
                      {c.label}
                    </Link>
                  </th>
                  <td className="py-2.5 pr-3 font-mono text-slate-600 dark:text-zinc-400 whitespace-nowrap">
                    {c.inputMB.toFixed(1)} MB → {c.outputMB.toFixed(1)} MB
                  </td>
                  <td className="py-2.5 pr-3 font-mono font-semibold text-brand-700 dark:text-brand-300 whitespace-nowrap">
                    {c.medianSeconds.toFixed(2)} s{" "}
                    <span className="font-normal text-slate-500 dark:text-zinc-500">
                      ({c.minSeconds.toFixed(2)}–{c.maxSeconds.toFixed(2)})
                    </span>
                  </td>
                  <td className="py-2.5 pr-3 font-mono text-slate-600 dark:text-zinc-400 whitespace-nowrap">
                    {Math.round(c.realtimeFactor)}× real-time
                  </td>
                  <td className="py-2.5 pr-3 font-mono text-slate-600 dark:text-zinc-400 whitespace-nowrap">
                    {fmtSec(c.uploadOnly10MbpsSeconds)}
                  </td>
                  <td className="py-2.5 font-mono text-slate-600 dark:text-zinc-400 whitespace-nowrap">
                    {fmtSec(c.uploadOnly50MbpsSeconds)}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="px-6 py-4 bg-slate-50/70 dark:bg-white/[0.02] border-t border-slate-200/80 dark:border-white/5 text-xs text-slate-600 dark:text-zinc-400 space-y-1.5 leading-relaxed">
          <p>
            <strong>* Upload columns are calculated, not measured:</strong> <code>inputBytes × 8 / Mbps</code>. They
            show raw upload transfer time alone, before a cloud server even begins converting or sends the result back.
          </p>
          <p>
            <strong>Important caveats:</strong> On a first visit, add the one-time download of the {BENCHMARK_META.wasmSizeMB} MB
            FFmpeg WebAssembly engine (about 5 seconds on a 50 Mbps download connection, cached after that; engine init
            overhead after download was {BENCHMARK_META.coldInitOverheadSeconds} s). Older laptops and phones have slower
            single-core CPUs than an M4 Pro, so expect roughly 3×–8× longer conversion times on mid-range mobile devices.
          </p>
        </div>
      </section>

      {/* Verify yourself */}
      <section className={`${card} p-6 sm:p-8 space-y-4`}>
        <h2 className="flex items-center gap-2 text-lg sm:text-xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">
          <Terminal className="h-5 w-5 text-brand-600" />
          How to verify zero uploads yourself
        </h2>
        <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          You don&apos;t have to take our word for it. Either test takes under a minute:
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="rounded-xl border border-slate-200 dark:border-white/10 p-4 space-y-2">
            <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-zinc-100">
              <WifiOff className="h-4 w-4 text-brand-600" />
              Option 1: Airplane mode test
            </h3>
            <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
              <li>Open any converter page and convert a small test file once so the 32 MB engine caches.</li>
              <li>Disconnect Wi-Fi or turn on Airplane Mode.</li>
              <li>Drop a new audio or video file and click Convert. It still converts and downloads offline.</li>
            </ol>
          </div>
          <div className="rounded-xl border border-slate-200 dark:border-white/10 p-4 space-y-2">
            <h3 className="flex items-center gap-1.5 text-sm font-bold text-slate-900 dark:text-zinc-100">
              <ShieldCheck className="h-4 w-4 text-brand-600" />
              Option 2: Browser DevTools Network tab
            </h3>
            <ol className="list-decimal pl-5 space-y-1 text-xs sm:text-sm text-slate-600 dark:text-zinc-400">
              <li>Press <kbd className="rounded border px-1 py-0.5 text-[11px]">F12</kbd> (or Cmd+Option+I) and open the <strong>Network</strong> tab.</li>
              <li>Clear the log, then drop a 50 MB file and convert it.</li>
              <li>Watch the transferred bytes column: no request carries your file payload. Only small page analytics beacons fire.</li>
            </ol>
          </div>
        </div>
      </section>

      {/* Honest trade-offs */}
      <section className={`${card} p-6 sm:p-8 space-y-3`}>
        <h2 className="text-lg font-bold tracking-tight text-slate-900 dark:text-zinc-100">
          When NOT to use a browser converter
        </h2>
        <ul className="list-disc pl-5 space-y-1.5 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
          <li><strong>Files over 1 GB</strong> or full-length 4K ProRes videos: use desktop FFmpeg, Audacity, or Shutter Encoder so you aren&apos;t limited by browser tab memory.</li>
          <li><strong>24-bit WAV or Apple Lossless (ALAC) output:</strong> BrowserConvert exports 16-bit WAV and AAC M4A. For 24-bit mastering deliverables, use your DAW or desktop FFmpeg.</li>
          <li><strong>Documents, images, OCR or API automation:</strong> BrowserConvert is audio-only. See our{" "}
            <Link href="/alternatives" className="text-brand-700 dark:text-brand-300 underline underline-offset-2">
              comparison of cloud converters
            </Link>{" "}
            if you need those.
          </li>
        </ul>
      </section>

      {/* FAQs */}
      <section className="space-y-4">
        <h2 className="text-xl font-bold tracking-tight text-slate-900 dark:text-zinc-100">Technical FAQ</h2>
        {FAQS.map((f) => (
          <div key={f.q} className="rounded-xl border border-slate-200 dark:border-white/10 bg-white dark:bg-[#121216] p-5">
            <h3 className="text-sm font-bold text-slate-900 dark:text-zinc-100 flex items-start gap-2.5">
              <HelpCircle className="h-4 w-4 text-brand-600 shrink-0 mt-0.5" />
              <span>{f.q}</span>
            </h3>
            <p className="mt-2 text-sm text-slate-600 dark:text-zinc-400 leading-relaxed pl-6.5">{f.a}</p>
          </div>
        ))}
      </section>

      <div className="flex flex-wrap gap-3">
        <Link href="/" className="rounded-xl bg-brand-600 px-5 py-2.5 text-sm font-semibold text-white hover:bg-brand-700 transition-colors">
          Try the converter
        </Link>
        <Link href="/about" className="rounded-xl border border-slate-200 dark:border-white/10 px-5 py-2.5 text-sm font-semibold hover:text-brand-600">
          About BrowserConvert
        </Link>
        <Link href="/privacy" className="rounded-xl border border-slate-200 dark:border-white/10 px-5 py-2.5 text-sm font-semibold hover:text-brand-600">
          Privacy Policy
        </Link>
      </div>
    </div>
  );
}
