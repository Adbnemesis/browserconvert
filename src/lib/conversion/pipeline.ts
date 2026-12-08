import { OutputFormat, SUPPORTED_OUTPUT_FORMATS } from "../config/formats";
import { ConversionSettings } from "./types";

export interface PipelineConfig {
  inputFileName: string;
  outputFileName: string;
  settings: ConversionSettings;
  isVideoInput?: boolean;
  /** Optional explicit audio stream index to map (e.g. 0 or 1 for multi-track MOV/MKV). */
  audioStreamIndex?: number;
  /** Enable resilient fallback flags for tricky MOV/MP4 files (corrupt timestamps, weird layouts/rates). */
  compatFallback?: boolean;
}

export function buildFFmpegArgs(config: PipelineConfig): string[] {
  const { inputFileName, outputFileName, settings, audioStreamIndex, compatFallback } = config;
  const args: string[] = [];

  // Resilient demuxing flags on compatibility retry
  if (compatFallback) {
    args.push("-err_detect", "ignore_err", "-fflags", "+genpts+discardcorrupt");
  }

  // 1. Seek start time (if trimming from beginning)
  if (settings.startTime !== undefined && settings.startTime > 0) {
    args.push("-ss", settings.startTime.toString());
  }

  // 2. Input file
  args.push("-i", inputFileName);

  // 3. Explicit audio stream mapping (skips unsupported spatial tracks when retrying alternate streams)
  if (audioStreamIndex !== undefined) {
    args.push("-map", `0:a:${audioStreamIndex}`);
  }

  // 4. End time / duration (if trimming end)
  if (settings.endTime !== undefined && settings.endTime > 0) {
    if (settings.startTime !== undefined && settings.startTime > 0) {
      const duration = settings.endTime - settings.startTime;
      if (duration > 0) {
        args.push("-t", duration.toString());
      }
    } else {
      args.push("-to", settings.endTime.toString());
    }
  }

  // 5. Disable video, subtitle, and data streams explicitly (fast audio-only demux/output)
  args.push("-vn", "-sn", "-dn");

  // 6. Build audio filters (volume, speed, etc.)
  const audioFilters: string[] = [];

  if (settings.volume !== undefined && settings.volume !== 1.0) {
    audioFilters.push(`volume=${settings.volume.toFixed(2)}`);
  }

  if (settings.speed !== undefined && settings.speed !== 1.0) {
    // FFmpeg atempo must be between 0.5 and 2.0
    let speed = Math.max(0.25, Math.min(settings.speed, 4.0));
    while (speed > 2.0) {
      audioFilters.push("atempo=2.0");
      speed /= 2.0;
    }
    while (speed < 0.5) {
      audioFilters.push("atempo=0.5");
      speed /= 0.5;
    }
    audioFilters.push(`atempo=${speed.toFixed(3)}`);
  }

  if (audioFilters.length > 0) {
    args.push("-filter:a", audioFilters.join(","));
  }

  // 7. Codec selection based on output format
  const outFormat = settings.outputFormat;
  switch (outFormat) {
    case "mp3":
      args.push("-c:a", "libmp3lame");
      args.push("-b:a", settings.bitrate || SUPPORTED_OUTPUT_FORMATS.mp3.defaultBitrate || "192k");
      args.push("-compression_level", "7");
      break;

    case "wav":
      args.push("-c:a", "pcm_s16le");
      break;

    case "m4a":
      args.push("-c:a", "aac");
      args.push("-b:a", settings.bitrate || SUPPORTED_OUTPUT_FORMATS.m4a.defaultBitrate || "192k");
      break;

    case "aac":
      args.push("-c:a", "aac");
      args.push("-b:a", settings.bitrate || SUPPORTED_OUTPUT_FORMATS.aac.defaultBitrate || "192k");
      break;

    case "flac":
      args.push("-c:a", "flac", "-compression_level", "5");
      break;

    case "ogg":
      args.push("-c:a", "libvorbis");
      args.push("-b:a", settings.bitrate || SUPPORTED_OUTPUT_FORMATS.ogg.defaultBitrate || "160k");
      if (!settings.sampleRate || settings.sampleRate === "original") {
        args.push("-ar", "44100");
      }
      break;

    case "opus":
      args.push("-c:a", "libopus");
      args.push("-b:a", settings.bitrate || SUPPORTED_OUTPUT_FORMATS.opus.defaultBitrate || "128k");
      if (!settings.sampleRate || settings.sampleRate === "original") {
        args.push("-ar", "48000");
      }
      break;

    default:
      args.push("-c:a", "libmp3lame", "-b:a", "192k");
      break;
  }

  // 8. Sample Rate (on compatFallback, coerce unusual rates like 96 kHz / 8 kHz to standard 44.1/48 kHz)
  if (settings.sampleRate && settings.sampleRate !== "original") {
    args.push("-ar", settings.sampleRate);
  } else if (compatFallback && (outFormat === "mp3" || outFormat === "m4a" || outFormat === "aac" || outFormat === "wav")) {
    args.push("-ar", "44100");
  }

  // 9. Channels (on compatFallback, downmix exotic multi-channel layouts like 4ch/5.1/spatial to stereo)
  if (settings.channels && settings.channels !== "original") {
    args.push("-ac", settings.channels);
  } else if (compatFallback) {
    args.push("-ac", "2");
  }

  // 10. Output overwrite & filename
  args.push("-y", outputFileName);

  return args;
}
