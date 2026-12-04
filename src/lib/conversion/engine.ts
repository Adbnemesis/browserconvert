"use client";

import { FFmpeg } from "@ffmpeg/ffmpeg";
import { toBlobURL, fetchFile } from "@ffmpeg/util";
import { ConversionItem, ConversionSettings, ConversionStage } from "./types";
import { buildFFmpegArgs } from "./pipeline";
import { SUPPORTED_OUTPUT_FORMATS } from "../config/formats";
import { getFileBaseName, sanitizeFilename } from "../utils/formatters";

class ConversionEngine {
  private ffmpeg: FFmpeg | null = null;
  private isLoaded: boolean = false;
  private isLoading: boolean = false;
  private loadPromise: Promise<void> | null = null;
  private cachedCoreURL: string | null = null;
  private cachedWasmURL: string | null = null;
  private currentItemId: string | null = null;
  private isCancelled: boolean = false;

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

    const nav = navigator as Navigator & { connection?: { saveData?: boolean } };
    if (nav.connection?.saveData) {
      return () => {};
    }

    const events: Array<keyof WindowEventMap> = ["pointerdown", "keydown", "touchstart"];
    const cleanup = () => {
      for (const evt of events) {
        window.removeEventListener(evt, onFirstInteraction);
      }
    };
    const onFirstInteraction = () => {
      cleanup();
      this.preload();
    };

    for (const evt of events) {
      window.addEventListener(evt, onFirstInteraction, { once: true, passive: true });
    }

    return cleanup;
  }

  public async getFFmpeg(): Promise<FFmpeg> {
    if (this.isLoaded && this.ffmpeg) {
      return this.ffmpeg;
    }

    if (this.isLoading && this.loadPromise) {
      await this.loadPromise;
      if (this.ffmpeg) return this.ffmpeg;
    }

    this.isLoading = true;
    this.loadPromise = (async () => {
      try {
        const instance = new FFmpeg();

        if (process.env.NODE_ENV === "development") {
          instance.on("log", ({ message }) => {
            console.log("[FFmpeg Log]", message);
          });
        }

        // Fetch local core JS and WebAssembly binaries concurrently and reuse blob URLs in-session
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

          await instance.load({
            coreURL,
            wasmURL,
          });
        } catch (blobLoadErr) {
          // Clear potentially bad cached blob URLs and fall back to direct same-origin URLs
          // (helps on low-memory mobile browsers or environments that restrict blob: workers)
          this.cachedCoreURL = null;
          this.cachedWasmURL = null;
          const origin = window.location.origin;
          await instance.load({
            coreURL: `${origin}/ffmpeg/ffmpeg-core.js`,
            wasmURL: `${origin}/ffmpeg/ffmpeg-core.wasm`,
          });
        }

        this.ffmpeg = instance;
        this.isLoaded = true;
      } catch (err: any) {
        console.error("Failed to load FFmpeg engine:", err);
        const detail = err?.message ? ` (${err.message})` : "";
        throw new Error(
          `Failed to initialize conversion engine in this browser${detail}. Please make sure your browser is up to date.`
        );
      } finally {
        this.isLoading = false;
        this.loadPromise = null;
      }
    })();

    await this.loadPromise;
    if (!this.ffmpeg) {
      throw new Error("FFmpeg could not be initialized");
    }
    return this.ffmpeg;
  }

  public async convertFile(
    item: ConversionItem,
    onProgress: (progress: number, stage: ConversionStage) => void
  ): Promise<{ blob: Blob; filename: string }> {
    this.currentItemId = item.id;
    this.isCancelled = false;

    onProgress(5, "Loading conversion engine");
    const ffmpeg = await this.getFFmpeg();

    if (this.isCancelled) {
      throw new Error("Conversion cancelled by user.");
    }

    onProgress(15, "Reading input file");
    const ext = item.inputFormat.toLowerCase();
    const safeInputName = `in_${item.id}.${ext}`;
    const mountDir = `/mnt_${item.id}`;
    const outFormat = item.settings.outputFormat;
    const safeOutputName = `out_${item.id}.${outFormat}`;
    let inputPath = safeInputName;
    let mounted = false;

    try {
      // 1. Mount input file zero-copy via WORKERFS (falls back to MEMFS writeFile)
      const mountedResult = await this.mountInputFiles(ffmpeg, mountDir, [
        { name: safeInputName, file: item.file },
      ]);
      inputPath = mountedResult.inputPaths[0];
      mounted = mountedResult.mounted;

      if (this.isCancelled) {
        throw new Error("Conversion cancelled by user.");
      }

      onProgress(30, "Processing audio stream");

      // 2. Set up progress listener (deduplicate identical frame ticks to avoid extra React renders)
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

      ffmpeg.on("progress", progressHandler);

      // 3. Build optimized arguments
      const args = buildFFmpegArgs({
        inputFileName: inputPath,
        outputFileName: safeOutputName,
        settings: item.settings,
        isVideoInput: item.category === "video",
      });

      // 4. Execute FFmpeg
      const exitCode = await ffmpeg.exec(args);

      // Remove progress handler
      ffmpeg.off("progress", progressHandler);

      if (exitCode !== 0) {
        throw new Error(`FFmpeg exited with error code ${exitCode}. The audio stream could not be converted.`);
      }

      onProgress(95, "Finalizing file");

      // 5. Read output file from virtual FS
      const outputData = await ffmpeg.readFile(safeOutputName);

      // 6. Generate output Blob with correct MIME type
      const mimeType = SUPPORTED_OUTPUT_FORMATS[outFormat]?.mimeType || "application/octet-stream";
      
      // Node / browser Uint8Array buffer handling
      const uint8Array = typeof outputData === "string" ? new TextEncoder().encode(outputData) : outputData;
      const blob = new Blob([uint8Array as unknown as BlobPart], { type: mimeType });

      if (blob.size === 0) {
        throw new Error("Generated audio file is empty (0 bytes). Conversion failed.");
      }

      // 7. Cleanup virtual FS
      await this.cleanupInputFiles(ffmpeg, mountDir, [inputPath], mounted);
      try {
        await ffmpeg.deleteFile(safeOutputName);
      } catch (e) {}

      // 8. Generate friendly output filename
      const baseName = item.settings.customFilename
        ? sanitizeFilename(item.settings.customFilename)
        : getFileBaseName(item.name);
      const finalFilename = `${baseName}.${outFormat}`;

      onProgress(100, "Ready to download");
      return { blob, filename: finalFilename };
    } catch (err: any) {
      // Clean up on failure
      await this.cleanupInputFiles(ffmpeg, mountDir, [inputPath], mounted);
      try {
        await ffmpeg.deleteFile(safeOutputName);
      } catch (e) {}

      if (this.isCancelled) {
        throw new Error("Conversion cancelled by user.");
      }

      throw err;
    } finally {
      this.currentItemId = null;
    }
  }

  public async mergeFiles(
    files: File[],
    outputFormat: "mp3" | "wav" | "m4a",
    onProgress: (progress: number, stage: ConversionStage) => void
  ): Promise<{ blob: Blob; filename: string }> {
    onProgress(5, "Loading conversion engine");
    const ffmpeg = await this.getFFmpeg();

    onProgress(15, "Reading input file");
    const mountDir = `/mnt_merge_${Date.now()}`;
    const entries = files.map((file, i) => {
      const ext = file.name.substring(file.name.lastIndexOf(".") + 1).toLowerCase();
      return { name: `merge_in_${i}.${ext}`, file };
    });
    let inputPaths: string[] = entries.map((e) => e.name);
    let mounted = false;

    try {
      const mountedResult = await this.mountInputFiles(ffmpeg, mountDir, entries);
      inputPaths = mountedResult.inputPaths;
      mounted = mountedResult.mounted;

      onProgress(40, "Processing audio stream");
      const safeOutputName = `merged_output.${outputFormat}`;

      // Build filter complex for concatenating N audio streams
      // e.g. -i file0 -i file1 -filter_complex "[0:a][1:a]concat=n=2:v=0:a=1[out]" -map "[out]"
      const ffmpegArgs: string[] = [];
      for (const input of inputPaths) {
        ffmpegArgs.push("-i", input);
      }

      let filterString = "";
      for (let i = 0; i < files.length; i++) {
        filterString += `[${i}:a]`;
      }
      filterString += `concat=n=${files.length}:v=0:a=1[out]`;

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
        throw new Error(`Merge operation failed with exit code ${exitCode}.`);
      }

      onProgress(95, "Finalizing file");
      const outputData = await ffmpeg.readFile(safeOutputName);
      const mimeType = SUPPORTED_OUTPUT_FORMATS[outputFormat]?.mimeType || "audio/mpeg";
      const uint8Array = typeof outputData === "string" ? new TextEncoder().encode(outputData) : outputData;
      const blob = new Blob([uint8Array as unknown as BlobPart], { type: mimeType });

      // Clean up
      await this.cleanupInputFiles(ffmpeg, mountDir, inputPaths, mounted);
      try {
        await ffmpeg.deleteFile(safeOutputName);
      } catch (e) {}

      onProgress(100, "Ready to download");
      return { blob, filename: `merged_audio_${Date.now()}.${outputFormat}` };
    } catch (err: any) {
      await this.cleanupInputFiles(ffmpeg, mountDir, inputPaths, mounted);
      throw err;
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
    const WORKERFS_THRESHOLD_BYTES = 100 * 1024 * 1024;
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
      } catch (e) {}
      try {
        await ffmpeg.deleteDir(mountDir);
      } catch (e) {}
      return;
    }

    for (const inputPath of inputPaths) {
      try {
        await ffmpeg.deleteFile(inputPath);
      } catch (e) {}
    }
  }

  public cancelCurrent(): void {
    this.isCancelled = true;
    if (this.ffmpeg) {
      try {
        // If terminate is supported:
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
