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

        this.ffmpeg = instance;
        this.isLoaded = true;
      } catch (err) {
        console.error("Failed to load FFmpeg engine:", err);
        throw new Error(
          "Failed to initialize conversion engine in this browser. Please make sure your browser is up to date."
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

      // 2. Set up progress listener
      const progressHandler = ({ progress, time }: { progress: number; time: number }) => {
        if (this.currentItemId === item.id) {
          // progress is a float from 0 to 1
          let percent = 30 + Math.min(60, Math.max(0, Math.round(progress * 60)));
          if (progress > 0.8) {
            onProgress(percent, "Encoding output format");
          } else {
            onProgress(percent, "Processing audio stream");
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
        ffmpegArgs.push("-c:a", "libmp3lame", "-b:a", "192k", "-compression_level", "5");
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

  private async mountInputFiles(
    ffmpeg: FFmpeg,
    mountDir: string,
    entries: Array<{ name: string; file: File }>
  ): Promise<{ inputPaths: string[]; mounted: boolean }> {
    try {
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
    } catch {
      for (const entry of entries) {
        await ffmpeg.writeFile(entry.name, await fetchFile(entry.file));
      }
      return {
        inputPaths: entries.map((entry) => entry.name),
        mounted: false,
      };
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
