import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false, follow: true },
};

const POPULAR = [
  { href: "/mp4-to-mp3", label: "MP4 to MP3" },
  { href: "/video-to-mp3", label: "Video to MP3" },
  { href: "/wav-to-mp3", label: "WAV to MP3" },
  { href: "/m4a-to-mp3", label: "M4A to MP3" },
  { href: "/audio-cutter", label: "Audio Cutter" },
  { href: "/conversions", label: "All conversions" },
];

export default function NotFound() {
  return (
    <div className="mx-auto max-w-2xl px-4 py-24 text-center">
      <p className="font-mono text-sm text-brand-600">404</p>
      <h1 className="mt-2 text-3xl font-medium tracking-tight">This page doesn&apos;t exist</h1>
      <p className="mt-3 text-slate-600 dark:text-zinc-400">
        The link may be outdated. Try one of the most popular converters instead.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        {POPULAR.map((p) => (
          <Link
            key={p.href}
            href={p.href}
            className="rounded-lg border border-slate-200 dark:border-white/10 px-3 py-1.5 text-sm hover:text-brand-600"
          >
            {p.label}
          </Link>
        ))}
      </div>
    </div>
  );
}
