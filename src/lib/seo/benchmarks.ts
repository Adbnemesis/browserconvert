/**
 * Measured in-browser conversion benchmarks for BrowserConvert.
 *
 * Every number here comes directly from running the production build in
 * headless Chrome (puppeteer-core) on real generated audio/video files and
 * checking every output with ffprobe. Do not edit numbers without re-running
 * the benchmark.
 */

export interface BenchmarkCase {
  id: string;
  label: string;
  href: string;
  inputMB: number;
  outputMB: number;
  mediaDurationLabel: string;
  medianSeconds: number;
  minSeconds: number;
  maxSeconds: number;
  realtimeFactor: number;
  /** Calculated inputBytes * 8 / (10e6) — upload only, excludes server processing & download */
  uploadOnly10MbpsSeconds: number;
  /** Calculated inputBytes * 8 / (50e6) — upload only, excludes server processing & download */
  uploadOnly50MbpsSeconds: number;
}

export const BENCHMARK_META = {
  testedOn: "2026-12-08",
  testedOnDisplay: "December 8, 2026",
  machine: "Apple M4 Pro, macOS, Chrome 158 (headless, 1440×900)",
  engine: "FFmpeg 0.12.10 WebAssembly single-thread core (@ffmpeg/core, ~32 MB)",
  runsPerCase: 10,
  passes: 2,
  warmRunsPerPass: 5,
  coldFirstConversionSeconds: 0.73,
  coldInitOverheadSeconds: 0.044,
  wasmSizeMB: 32.2,
};

export const BENCHMARK_CASES: BenchmarkCase[] = [
  {
    id: "wav-to-mp3",
    label: "3-min WAV → MP3 (192 kbps)",
    href: "/wav-to-mp3",
    inputMB: 31.8,
    outputMB: 4.3,
    mediaDurationLabel: "3 min",
    medianSeconds: 0.69,
    minSeconds: 0.67,
    maxSeconds: 0.71,
    realtimeFactor: 262.2,
    uploadOnly10MbpsSeconds: 25.4,
    uploadOnly50MbpsSeconds: 5.1,
  },
  {
    id: "flac-to-mp3",
    label: "3-min FLAC → MP3 (320 kbps)",
    href: "/flac-to-mp3",
    inputMB: 15.0,
    outputMB: 7.2,
    mediaDurationLabel: "3 min",
    medianSeconds: 0.88,
    minSeconds: 0.86,
    maxSeconds: 0.92,
    realtimeFactor: 204.5,
    uploadOnly10MbpsSeconds: 12.0,
    uploadOnly50MbpsSeconds: 2.4,
  },
  {
    id: "m4a-to-mp3",
    label: "3-min M4A (AAC 256k) → MP3 (192 kbps)",
    href: "/m4a-to-mp3",
    inputMB: 5.6,
    outputMB: 4.3,
    mediaDurationLabel: "3 min",
    medianSeconds: 0.79,
    minSeconds: 0.77,
    maxSeconds: 0.82,
    realtimeFactor: 226.9,
    uploadOnly10MbpsSeconds: 4.5,
    uploadOnly50MbpsSeconds: 0.9,
  },
  {
    id: "mp3-to-wav",
    label: "3-min MP3 (320k) → WAV (16-bit PCM)",
    href: "/mp3-to-wav",
    inputMB: 7.2,
    outputMB: 31.8,
    mediaDurationLabel: "3 min",
    medianSeconds: 0.28,
    minSeconds: 0.26,
    maxSeconds: 0.28,
    realtimeFactor: 640.3,
    uploadOnly10MbpsSeconds: 5.8,
    uploadOnly50MbpsSeconds: 1.2,
  },
  {
    id: "wav-to-flac",
    label: "3-min WAV → FLAC (level 5)",
    href: "/wav-to-flac",
    inputMB: 31.8,
    outputMB: 15.0,
    mediaDurationLabel: "3 min",
    medianSeconds: 0.32,
    minSeconds: 0.32,
    maxSeconds: 0.33,
    realtimeFactor: 556.8,
    uploadOnly10MbpsSeconds: 25.4,
    uploadOnly50MbpsSeconds: 5.1,
  },
  {
    id: "podcast-mp3-to-mp3-64k-mono",
    label: "60-min MP3 (128k) → MP3 (64 kbps mono)",
    href: "/audio-compressor",
    inputMB: 57.6,
    outputMB: 28.8,
    mediaDurationLabel: "60 min",
    medianSeconds: 7.19,
    minSeconds: 7.1,
    maxSeconds: 7.35,
    realtimeFactor: 501.1,
    uploadOnly10MbpsSeconds: 46.1,
    uploadOnly50MbpsSeconds: 9.2,
  },
  {
    id: "mp4-to-mp3",
    label: "5-min 1080p MP4 → MP3 (192 kbps)",
    href: "/mp4-to-mp3",
    inputMB: 219.4,
    outputMB: 7.2,
    mediaDurationLabel: "5 min",
    medianSeconds: 2.6,
    minSeconds: 2.53,
    maxSeconds: 2.76,
    realtimeFactor: 115.6,
    uploadOnly10MbpsSeconds: 175.6,
    uploadOnly50MbpsSeconds: 35.1,
  },
  {
    id: "webm-to-mp3",
    label: "5-min 1080p WEBM → MP3 (192 kbps)",
    href: "/webm-to-mp3",
    inputMB: 125.4,
    outputMB: 7.2,
    mediaDurationLabel: "5 min",
    medianSeconds: 2.19,
    minSeconds: 2.1,
    maxSeconds: 2.27,
    realtimeFactor: 137.3,
    uploadOnly10MbpsSeconds: 100.3,
    uploadOnly50MbpsSeconds: 20.1,
  },
  {
    id: "mp4-to-wav",
    label: "5-min 1080p MP4 → WAV (16-bit stereo)",
    href: "/mp4-to-wav",
    inputMB: 219.4,
    outputMB: 57.6,
    mediaDurationLabel: "5 min",
    medianSeconds: 1.73,
    minSeconds: 1.67,
    maxSeconds: 1.78,
    realtimeFactor: 173.9,
    uploadOnly10MbpsSeconds: 175.6,
    uploadOnly50MbpsSeconds: 35.1,
  },
];
