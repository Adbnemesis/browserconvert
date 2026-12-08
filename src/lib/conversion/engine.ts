"use client";

import { FFmpeg } from "@ffmpeg/ffmpeg";
import { toBlobURL, fetchFile } from "@ffmpeg/util";
import { ConversionItem, ConversionStage } from "./types";
import { buildFFmpegArgs } from "./pipeline";
import { SUPPORTED_OUTPUT_FORMATS } from "../config/formats";
import { getFileBaseName, sanitizeFilename } from "../utils/formatters";

const LOAD_TIMEOUT_MS = 60_000;
const WORKERFS_THRESHOLD_BYTES = 100 * 1024 * 1024;
const MAX_LOG_LINES = 60;

function isTerminateOrCancelError(err: unknown): boolean {
  const msg = (err instanceof Error ? err.message : String(err || "")).toLowerCase();
  return (
    msg.includes("cancelled") ||
    msg.includes("canceled") ||
    msg.includes("ffmpeg.terminate") ||
    msg.includes("aborterror") ||
    msg.includes("not loaded")
  );
}

function diagnoseFFmpegFailure(logs: string[], exitCode: number): { noAudio: boolean; hasMultipleAudioStreams: boolean; userMessage: string } {
  const joined = logs.join("\n");
  const lower = joined.toLowerCase();

  const audioStreamMatches = joined.match(/Stream #\d+:\d+[^:\n]*: Audio:/g) || [];
  const hasMultipleAudioStreams = audioStreamMatches.length >= 2;

  const noAudio =
    lower.includes("does not contain any stream") ||
    lower.includes("matches no streams") ||
    (lower.includes("stream #0:") && !lower.includes("audio:"));

  if (noAudio) {
    return {
      noAudio: true,
      hasMultipleAudioStreams: false,
      userMessage: "This file has no audio track to extract.",
    };
  }

  if (lower.includes("drm") || lower.includes("encrypted") || lower.includes("encryption") || lower.includes("decryption key")) {
    return {
      noAudio: false,
      hasMultipleAudioStreams,
      userMessage: "This file is DRM-protected or encrypted and cannot be converted.",
    };
  }

  if (lower.includes("moov atom not found") || lower.includes("invalid data found when processing input")) {
    return {
      noAudio: false,
      hasMultipleAudioStreams,
      userMessage: "This file appears incomplete or damaged (unreadable media header).",
    };
  }

  const unsupportedCodec = joined.match(/Decoder \(codec ([^)]+)\) not found|Unsupported codec[^.\n]*/i);
  if (unsupportedCodec) {
    const codec = unsupportedCodec[1] ? ` (${unsupportedCodec[1]})` : "";
    return {
      noAudio: false,
      hasMultipleAudioStreams,
      userMessage: `Unsupported audio codec${codec} in this file.`,
    };
  }

  if (lower.includes("out of memory") || lower.includes("cannot allocate memory") || lower.includes("oom")) {
    return {
      noAudio: false,
      hasMultipleAudioStreams,
      userMessage: "Browser ran out of memory for this file. Try a smaller file or close other tabs.",
    };
  }

  // Extract last concise error-looking line for actionable diagnostics without leaking file names
  const errLine = [...logs]
    .reverse()
    .find((l) => /error|invalid|unsupported|failed|not found|unable|cannot/i.test(l) && !/^\s*$/.test(l));
  if (errLine) {
    const clean = errLine
      .replace(/\/mnt_[^\s:]+|in_[^\s:]+|out_[^\s:]+/g, "file")
      .replace(/\s+/g, " ")
      .trim()
      .slice(0, 110);
    return {
      noAudio: false,
      hasMultipleAudioStreams,
      userMessage: `Could not convert audio stream (${clean}).`,
    };
  }

  return {
    noAudio: false,
    hasMultipleAudioStreams,
    userMessage: `FFmpeg exited with error code ${exitCode}. The audio stream could not be converted.`,
  };
}

class ConversionEngine {
  private ffmpeg: FFmpeg | null = null;
  private isLoaded: boolean = false;
  private isLoading: boolean = false;
  private loadPromise: Promise<FFmpeg> | null = null;
  private cachedCoreURL: string | null = null;
  private cachedWasmURL: string | null = null;
  private currentItemId: string | null = null;
  private activeRunId: number = 0;
  private cancelledRunId: number = -1;

  public preload(): void {
    if (typeof window === "undefined" || this.isLoaded || this.isLoading) {
      return;
    }
    void this.getFFmpeg().catch(() => {
      // Preload failures will surface through normal error handling if conversion starts.
    });
  }

  public attachInteractionPreload(): () => void {
    if (typeof window === "undefined" || this.isLoaded || this.isLoading) {
      return () => {};
    }

    const nav = navigator as Navigator & {
      connection?: { saveData?: boolean; effectiveType?: string };
    };
    if (nav.connection?.saveData) {
      return () => {};
    }

    const events: Array<keyof WindowEventMap> = ["pointerdown", "keydown", "touchstart"];
    let idleTimer: ReturnType<typeof setTimeout> | null = null;
    let idleHandle: number | null = null;
    let cleaned = false;

    const cleanup = () => {
      if (cleaned) return;
      cleaned = true;
      for (const evt of events) {
        window.removeEventListener(evt, onTrigger);
      }
      if (idleTimer !== null) {
        clearTimeout(idleTimer);
        idleTimer = null;
      }
      if (idleHandle !== null && typeof window.cancelIdleCallback === "function") {
        window.cancelIdleCallback(idleHandle);
        idleHandle = null;
      }
    };

    const onTrigger = () => {
      cleanup();
      this.preload();
    };

    for (const evt of events) {
      window.addEventListener(evt, onTrigger, { once: true, passive: true });
    }

    // On fast connections, gently warm up the engine during browser idle time after initial paint
    // so the 9.6 MB wasm downloads & compiles before the user finishes selecting a file.
    const effectiveType = nav.connection?.effectiveType;
    const isSlowNet = effectiveType === "slow-2g" || effectiveType === "2g";
    if (!isSlowNet) {
      idleTimer = setTimeout(() => {
        if (cleaned || this.isLoaded || this.isLoading) return;
        if (typeof window.requestIdleCallback === "function") {
          idleHandle = window.requestIdleCallback(() => onTrigger(), { timeout: 3000 });
        } else {
          onTrigger();
        }
      }, 1800);
    }

    return cleanup;
  }

  private async loadInstanceDirect(origin: string): Promise<FFmpeg> {
    const instance = new FFmpeg();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), LOAD_TIMEOUT_MS);
    try {
      // Direct same-origin URLs enable WebAssembly.instantiateStreaming(), browser compiled-Wasm
      // code caching across visits, and avoid the 64 MB RAM spike of toBlobURL double-buffering.
      await instance.load(
        {
          coreURL: `${origin}/ffmpeg/ffmpeg-core.js`,
          wasmURL: `${origin}/ffmpeg/ffmpeg-core.wasm`,
        },
        { signal: controller.signal }
      );
      return instance;
    } catch (err) {
      try {
        instance.terminate();
      } catch {}
      throw err;
    } finally {
      clearTimeout(timer);
    }
  }

  private async loadInstanceViaBlob(): Promise<FFmpeg> {
    const instance = new FFmpeg();
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), LOAD_TIMEOUT_MS);
    try {
      const [coreURL, wasmURL] = await Promise.all([
        this.cachedCoreURL
          ? Promise.resolve(this.cachedCoreURL)
          : toBlobURL("/ffmpeg/ffmpeg-core.js", "text/javascript"),
        this.cachedWasmURL
          ? Promise.resolve(this.cachedWasmURL)
          : toBlobURL("/ffmpeg/ffmpeg-core.wasm", "application/wasm"),
      ]);
      this.cachedCoreURL = coreURL;
      this.cachedWasmURL = wasmURL;
      await instance.load({ coreURL, wasmURL }, { signal: controller.signal });
      return instance;
    } catch (err) {
      this.cachedCoreURL = null;
      this.cachedWasmURL = null;
      try {
        instance.terminate();
      } catch {}
      throw err;
    } finally {
      clearTimeout(timer);
    }
  }

  public async getFFmpeg(): Promise<FFmpeg> {
    if (this.isLoaded && this.ffmpeg) {
      return this.ffmpeg;
    }

    if (this.isLoading && this.loadPromise) {
      try {
        return await this.loadPromise;
      } catch {
        // Previous in-flight load (e.g. a preload blip) failed — fall through and retry cleanly once.
      }
    }

    if (typeof window === "undefined") {
      throw new Error("Audio conversion runs only in a web browser.");
    }
    if (typeof WebAssembly === "undefined" || typeof Worker === "undefined") {
      throw new Error("This browser does not support WebAssembly Web Workers. Please use a modern browser.");
    }

    this.isLoading = true;
    const promise = (async (): Promise<FFmpeg> => {
      const origin = window.location.origin;
      let lastErr: unknown = null;

      // Attempt 1: direct same-origin streaming load (fastest, lowest RAM, cacheable)
      try {
        const instance = await this.loadInstanceDirect(origin);
        this.ffmpeg = instance;
        this.isLoaded = true;
        return instance;
      } catch (err) {
        lastErr = err;
      }

      // Attempt 2: fresh instance via blob URLs (helps if an extension/proxy interferes with worker fetch)
      try {
        const instance = await this.loadInstanceViaBlob();
        this.ffmpeg = instance;
        this.isLoaded = true;
        return instance;
      } catch (err) {
        lastErr = err;
      }

      // Attempt 3: one brief retry for transient mobile network hiccups
      await new Promise((r) => setTimeout(r, 750));
      try {
        const instance = await this.loadInstanceDirect(origin);
        this.ffmpeg = instance;
        this.isLoaded = true;
        return instance;
      } catch (err) {
        lastErr = err;
      }

      console.error("Failed to load FFmpeg engine:", lastErr);
      const rawMsg = lastErr instanceof Error ? lastErr.message : String(lastErr || "");
      const detail = rawMsg ? ` (${rawMsg.slice(0, 90)})` : "";
      throw new Error(
        `Failed to initialize conversion engine in this browser${detail}. Please check your connection or try refreshing the page.`
      );
    })();

    this.loadPromise = promise;
    try {
      return await promise;
    } finally {
      this.isLoading = false;
      if (this.loadPromise === promise) {
        this.loadPromise = null;
      }
    }
  }

  private wasRunCancelled(runId: number): boolean {
    return this.cancelledRunId === runId;
  }

  public async convertFile(
    item: ConversionItem,
    onProgress: (progress: number, stage: ConversionStage) => void
  ): Promise<{ blob: Blob; filename: string; processMs: number }> {
    const runId = ++this.activeRunId;
    this.currentItemId = item.id;

    onProgress(5, "Loading conversion engine");
    const ffmpeg = await this.getFFmpeg();

    if (this.wasRunCancelled(runId)) {
      throw new Error("Conversion cancelled by user.");
    }

    const processStartedAt = Date.now();
    onProgress(15, "Reading input file");
    const ext = item.inputFormat.toLowerCase();
    const safeInputName = `in_${item.id}.${ext}`;
    const mountDir = `/mnt_${item.id}`;
    const outFormat = item.settings.outputFormat;
    const safeOutputName = `out_${item.id}.${outFormat}`;
    let inputPath = safeInputName;
    let mounted = false;

    const logBuffer: string[] = [];
    const logHandler = ({ message }: { message: string }) => {
      if (this.currentItemId === item.id) {
        if (logBuffer.length >= MAX_LOG_LINES) logBuffer.shift();
        logBuffer.push(message);
        if (process.env.NODE_ENV === "development") {
          console.log("[FFmpeg Log]", message);
        }
      }
    };

    let lastPercent = -1;
    let lastStage: ConversionStage | null = null;
    const progressHandler = ({ progress }: { progress: number; time: number }) => {
      if (this.currentItemId === item.id) {
        const percent = 30 + Math.min(60, Math.max(0, Math.round(progress * 60)));
        const stage: ConversionStage =
          progress > 0.8 ? "Encoding output format" : "Processing audio stream";
        if (percent !== lastPercent || stage !== lastStage) {
          lastPercent = percent;
          lastStage = stage;
          onProgress(percent, stage);
        }
      }
    };

    try {
      // 1. Mount input file zero-copy via WORKERFS (>100 MB) or fast MEMFS (<=100 MB)
      const mountedResult = await this.mountInputFiles(ffmpeg, mountDir, [
        { name: safeInputName, file: item.file },
      ]);
      inputPath = mountedResult.inputPaths[0];
      mounted = mountedResult.mounted;

      if (this.wasRunCancelled(runId)) {
        throw new Error("Conversion cancelled by user.");
      }

      onProgress(30, "Processing audio stream");
      ffmpeg.on("log", logHandler);
      ffmpeg.on("progress", progressHandler);

      // 2. Primary FFmpeg pass
      const primaryArgs = buildFFmpegArgs({
        inputFileName: inputPath,
        outputFileName: safeOutputName,
        settings: item.settings,
        isVideoInput: item.category === "video",
      });

      let exitCode = await ffmpeg.exec(primaryArgs);

      if (this.wasRunCancelled(runId)) {
        throw new Error("Conversion cancelled by user.");
      }

      // 3. Smart compatibility retry for tricky MOV/MP4 files (e.g. spatial audio tracks,
      //    non-standard channel layouts/sample rates, corrupt timestamps)
      if (exitCode !== 0) {
        const firstDiag = diagnoseFFmpegFailure(logBuffer, exitCode);
        if (firstDiag.noAudio) {
          throw new Error(firstDiag.userMessage);
        }

        // Retry #1: resilient demuxing + explicit stream 0:a:0 + standard sample rate & stereo
        logBuffer.length = 0;
        const fallbackArgs0 = buildFFmpegArgs({
          inputFileName: inputPath,
          outputFileName: safeOutputName,
          settings: item.settings,
          isVideoInput: item.category === "video",
          audioStreamIndex: 0,
          compatFallback: true,
        });
        exitCode = await ffmpeg.exec(fallbackArgs0);

        if (this.wasRunCancelled(runId)) {
          throw new Error("Conversion cancelled by user.");
        }

        // Retry #2: if multi-track file (e.g. iPhone Spatial Audio apac + stereo aac), try stream 0:a:1
        if (exitCode !== 0 && firstDiag.hasMultipleAudioStreams) {
          logBuffer.length = 0;
          const fallbackArgs1 = buildFFmpegArgs({
            inputFileName: inputPath,
            outputFileName: safeOutputName,
            settings: item.settings,
            isVideoInput: item.category === "video",
            audioStreamIndex: 1,
            compatFallback: true,
          });
          exitCode = await ffmpeg.exec(fallbackArgs1);
        }

        if (this.wasRunCancelled(runId)) {
          throw new Error("Conversion cancelled by user.");
        }

        if (exitCode !== 0) {
          const finalDiag = diagnoseFFmpegFailure(logBuffer, exitCode);
          throw new Error(finalDiag.userMessage);
        }
      }

      onProgress(95, "Finalizing file");

      // 4. Read output file from virtual FS
      const outputData = await ffmpeg.readFile(safeOutputName);

      // 5. Generate output Blob with correct MIME type
      const mimeType = SUPPORTED_OUTPUT_FORMATS[outFormat]?.mimeType || "application/octet-stream";
      const uint8Array = typeof outputData === "string" ? new TextEncoder().encode(outputData) : outputData;
      const blob = new Blob([uint8Array as unknown as BlobPart], { type: mimeType });

      if (blob.size === 0) {
        throw new Error("Generated audio file is empty (0 bytes). This file may not contain valid audio.");
      }

      // 6. Cleanup virtual FS
      await this.cleanupInputFiles(ffmpeg, mountDir, [inputPath], mounted);
      try {
        await ffmpeg.deleteFile(safeOutputName);
      } catch {}

      // 7. Generate friendly output filename
      const baseName = item.settings.customFilename
        ? sanitizeFilename(item.settings.customFilename)
        : getFileBaseName(item.name);
      const finalFilename = `${baseName}.${outFormat}`;

      onProgress(100, "Ready to download");
      return { blob, filename: finalFilename, processMs: Date.now() - processStartedAt };
    } catch (err: any) {
      const cancelled = this.wasRunCancelled(runId) || isTerminateOrCancelError(err);

      // Only clean up if the worker wasn't terminated underneath us
      if (!cancelled && this.ffmpeg === ffmpeg && this.isLoaded) {
        await this.cleanupInputFiles(ffmpeg, mountDir, [inputPath], mounted);
        try {
          await ffmpeg.deleteFile(safeOutputName);
        } catch {}
      }

      if (cancelled) {
        throw new Error("Conversion cancelled by user.");
      }

      throw err;
    } finally {
      try {
        ffmpeg.off("log", logHandler);
        ffmpeg.off("progress", progressHandler);
      } catch {}
      if (this.currentItemId === item.id) {
        this.currentItemId = null;
      }
    }
  }

  public async mergeFiles(
    files: File[],
    outputFormat: "mp3" | "wav" | "m4a",
    onProgress: (progress: number, stage: ConversionStage) => void
  ): Promise<{ blob: Blob; filename: string }> {
    const runId = ++this.activeRunId;
    onProgress(5, "Loading conversion engine");
    const ffmpeg = await this.getFFmpeg();

    if (this.wasRunCancelled(runId)) {
      throw new Error("Conversion cancelled by user.");
    }

    onProgress(15, "Reading input file");
    const mountDir = `/mnt_merge_${Date.now()}`;
    const entries = files.map((file, i) => {
      const ext = file.name.substring(file.name.lastIndexOf(".") + 1).toLowerCase();
      return { name: `merge_in_${i}.${ext}`, file };
    });
    let inputPaths: string[] = entries.map((e) => e.name);
    let mounted = false;

    const logBuffer: string[] = [];
    const logHandler = ({ message }: { message: string }) => {
      if (logBuffer.length >= MAX_LOG_LINES) logBuffer.shift();
      logBuffer.push(message);
    };

    try {
      const mountedResult = await this.mountInputFiles(ffmpeg, mountDir, entries);
      inputPaths = mountedResult.inputPaths;
      mounted = mountedResult.mounted;

      onProgress(40, "Processing audio stream");
      ffmpeg.on("log", logHandler);
      const safeOutputName = `merged_output.${outputFormat}`;

      // Normalize sample rate & channel layout per input before concat so merging a mono + stereo
      // or 44.1 kHz + 48 kHz pair never crashes FFmpeg concat!
      const ffmpegArgs: string[] = [];
      for (const input of inputPaths) {
        ffmpegArgs.push("-i", input);
      }

      const normParts: string[] = [];
      const concatInputs: string[] = [];
      for (let i = 0; i < files.length; i++) {
        normParts.push(`[${i}:a]aformat=sample_rates=44100:channel_layouts=stereo[a${i}]`);
        concatInputs.push(`[a${i}]`);
      }
      const filterString = `${normParts.join(";")};${concatInputs.join("")}concat=n=${files.length}:v=0:a=1[out]`;

      ffmpegArgs.push("-filter_complex", filterString, "-map", "[out]");

      if (outputFormat === "mp3") {
        ffmpegArgs.push("-c:a", "libmp3lame", "-b:a", "192k", "-compression_level", "7");
      } else if (outputFormat === "wav") {
        ffmpegArgs.push("-c:a", "pcm_s16le");
      } else if (outputFormat === "m4a") {
        ffmpegArgs.push("-c:a", "aac", "-b:a", "192k");
      }

      ffmpegArgs.push("-y", safeOutputName);

      onProgress(70, "Encoding output format");
      const exitCode = await ffmpeg.exec(ffmpegArgs);

      if (exitCode !== 0) {
        const diag = diagnoseFFmpegFailure(logBuffer, exitCode);
        throw new Error(diag.userMessage);
      }

      onProgress(95, "Finalizing file");
      const outputData = await ffmpeg.readFile(safeOutputName);
      const mimeType = SUPPORTED_OUTPUT_FORMATS[outputFormat]?.mimeType || "audio/mpeg";
      const uint8Array = typeof outputData === "string" ? new TextEncoder().encode(outputData) : outputData;
      const blob = new Blob([uint8Array as unknown as BlobPart], { type: mimeType });

      await this.cleanupInputFiles(ffmpeg, mountDir, inputPaths, mounted);
      try {
        await ffmpeg.deleteFile(safeOutputName);
      } catch {}

      onProgress(100, "Ready to download");
      return { blob, filename: `merged_audio_${Date.now()}.${outputFormat}` };
    } catch (err: any) {
      const cancelled = this.wasRunCancelled(runId) || isTerminateOrCancelError(err);
      if (!cancelled && this.ffmpeg === ffmpeg && this.isLoaded) {
        await this.cleanupInputFiles(ffmpeg, mountDir, inputPaths, mounted);
      }
      if (cancelled) {
        throw new Error("Conversion cancelled by user.");
      }
      throw err;
    } finally {
      try {
        ffmpeg.off("log", logHandler);
      } catch {}
    }
  }

  private async mountWorkerFS(
    ffmpeg: FFmpeg,
    mountDir: string,
    entries: Array<{ name: string; file: File }>
  ): Promise<{ inputPaths: string[]; mounted: boolean }> {
    await ffmpeg.createDir(mountDir);
    await ffmpeg.mount(
      "WORKERFS" as any,
      {
        blobs: entries.map((entry) => ({
          name: entry.name,
          data: entry.file,
        })),
      },
      mountDir
    );
    return {
      inputPaths: entries.map((entry) => `${mountDir}/${entry.name}`),
      mounted: true,
    };
  }

  private async writeMemFS(
    ffmpeg: FFmpeg,
    entries: Array<{ name: string; file: File }>
  ): Promise<{ inputPaths: string[]; mounted: boolean }> {
    for (const entry of entries) {
      const data = entry.file.arrayBuffer
        ? new Uint8Array(await entry.file.arrayBuffer())
        : await fetchFile(entry.file);
      await ffmpeg.writeFile(entry.name, data);
    }
    return {
      inputPaths: entries.map((entry) => entry.name),
      mounted: false,
    };
  }

  private async mountInputFiles(
    ffmpeg: FFmpeg,
    mountDir: string,
    entries: Array<{ name: string; file: File }>
  ): Promise<{ inputPaths: string[]; mounted: boolean }> {
    // Use fast single-read MEMFS up to 100 MB to avoid Android WORKERFS Binder IPC stalls per demux packet;
    // keep zero-copy WORKERFS for huge >100 MB videos to avoid browser tab OOM.
    const totalBytes = entries.reduce((sum, e) => sum + e.file.size, 0);

    if (totalBytes > WORKERFS_THRESHOLD_BYTES) {
      try {
        return await this.mountWorkerFS(ffmpeg, mountDir, entries);
      } catch {
        return await this.writeMemFS(ffmpeg, entries);
      }
    }

    try {
      return await this.writeMemFS(ffmpeg, entries);
    } catch {
      return await this.mountWorkerFS(ffmpeg, mountDir, entries);
    }
  }

  private async cleanupInputFiles(
    ffmpeg: FFmpeg,
    mountDir: string,
    inputPaths: string[],
    mounted: boolean
  ): Promise<void> {
    if (mounted) {
      try {
        await ffmpeg.unmount(mountDir);
      } catch {}
      try {
        await ffmpeg.deleteDir(mountDir);
      } catch {}
      return;
    }

    for (const inputPath of inputPaths) {
      try {
        await ffmpeg.deleteFile(inputPath);
      } catch {}
    }
  }

  public cancelCurrent(): void {
    this.cancelledRunId = this.activeRunId;
    if (this.ffmpeg) {
      try {
        this.ffmpeg.terminate();
        this.ffmpeg = null;
        this.isLoaded = false;
      } catch (e) {
        console.warn("Could not terminate FFmpeg instance:", e);
      }
    }
  }
}

export const conversionEngine = new ConversionEngine();
