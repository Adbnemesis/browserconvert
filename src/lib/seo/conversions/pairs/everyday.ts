import type { ConversionPageData } from "../types";

/**
 * Everyday audio-to-audio conversions (legacy formats, device compatibility,
 * editing and game/web delivery). Keep every entry at the depth of video.ts.
 */
export const everydayPairs: ConversionPageData[] = [
  // ---------------------------------------------------------------------------
  // WMA -> MP3
  // ---------------------------------------------------------------------------
  {
    slug: "wma-to-mp3",
    from: "wma",
    to: "mp3",
    metaTitle: "WMA to MP3 Converter – Free, No Upload",
    metaDescription:
      "Convert WMA to MP3 free in your browser. Rescue old Windows Media Player CD rips so they play on iPhone, Mac and car stereos. Files never leave your device.",
    h1: "Convert WMA to MP3 Online Free",
    subtitle:
      "Turn old Windows Media Audio files from CD rips and early download stores into MP3s that play on phones, Macs and car stereos, without uploading your music library.",
    badge: "Legacy Audio",
    keywords: ["wma to mp3", "wma to mp3 converter", "convert wma to mp3", "windows media audio to mp3", "wma converter mac"],
    directAnswer: {
      question: "How do I convert WMA to MP3 for free?",
      answer:
        "Drop your .wma files into BrowserConvert, choose MP3 and set 192 kbps, or 320 kbps if the WMA was ripped at a high bitrate. FFmpeg running in your browser decodes WMA Standard, Pro or Lossless and re-encodes it with LAME. Nothing is uploaded, and many files can be downloaded together as a ZIP.",
    },
    intro: [
      "For most of the 2000s, Windows Media Player ripped CDs to WMA by default, so a lot of personal music collections from that era are full of .wma files. They still play on Windows, but iPhones, iPads, Macs, most Android music apps and many car head units either ignore them or need an extra codec pack to open them.",
      "Converting those files to MP3 is the quickest way to make an old library usable again. BrowserConvert decodes the WMA inside your browser, so you can convert an entire album folder at once without handing your music to a server, then copy the MP3s straight into Apple Music, a USB stick or your phone.",
    ],
    whyConvert: [
      { title: "Play old CD rips on Apple devices", text: "Macs, iPhones and Apple Music cannot import WMA. Converted MP3s drag straight into the Music app and sync like any other track." },
      { title: "Fix 'unsupported file' errors in the car", text: "Many USB and Bluetooth car stereos list WMA support but fail on WMA Pro or Lossless files. MP3 is the one format they all read." },
      { title: "Keep a library you can move between platforms", text: "WMA ties you to Windows software. MP3 works the same on Linux, Android, smart speakers and any media server." },
      { title: "Shrink WMA Lossless rips", text: "WMA Lossless files are close to CD size. A 320 kbps MP3 copy is a fraction of that for listening on the go." },
    ],
    settings: [
      { label: "Bitrate", value: "192 kbps", why: "Most WMA rips were made at 128-192 kbps. Matching or slightly exceeding that avoids adding audible loss." },
      { label: "Bitrate (WMA Lossless or Pro)", value: "320 kbps", why: "If the source is lossless or a high-bitrate Pro file, the MP3 maximum keeps as much detail as MP3 allows." },
      { label: "Sample rate", value: "Original", why: "CD rips are already 44.1 kHz. Resampling adds nothing." },
      { label: "Channels", value: "Original", why: "Keep stereo for music. Only switch to mono for spoken-word recordings saved as WMA." },
    ],
    comparison: [
      { feature: "Developer", sourceValue: "Microsoft (1999)", targetValue: "Fraunhofer / MPEG (1993)" },
      { feature: "Container", sourceValue: "ASF", targetValue: "MP3 frames with ID3 tags" },
      { feature: "Codec variants", sourceValue: "Standard, Pro, Lossless, Voice", targetValue: "One (MPEG-1/2 Layer III)" },
      { feature: "Native on iPhone / Mac", sourceValue: "No", targetValue: "Yes" },
      { feature: "Size of a 4-min song", sourceValue: "≈ 4 MB at 128 kbps", targetValue: "≈ 5.8 MB at 192 kbps" },
    ],
    tips: [
      "WMA files bought from old subscription or download stores are often DRM-protected. These cannot be decoded by any converter, so if a file fails while others from the same folder work, DRM is the likely cause.",
      "Converting 128 kbps WMA to 320 kbps MP3 does not improve quality, it only makes the file larger. Choose 192 kbps unless the source was lossless.",
      "Select a whole album at once. Every MP3 comes back in one ZIP, which is easier than converting track by track.",
    ],
    faqs: [
      { q: "Can I convert WMA to MP3 on a Mac?", a: "Yes. BrowserConvert runs in Safari, Chrome or Firefox on macOS, so you do not need Windows Media Player or a codec plugin to read the WMA files." },
      { q: "Does WMA to MP3 lose quality?", a: "Standard WMA and MP3 are both lossy, so there is a small generational loss. At 192 kbps or higher it is very hard to hear. WMA Lossless files lose only what MP3 compression itself removes." },
      { q: "Are WMA Pro and WMA Lossless supported?", a: "Yes. FFmpeg decodes WMA Standard (v1/v2), WMA Pro and WMA Lossless. DRM-protected WMA files are the exception and cannot be converted." },
      { q: "Will my WMA files be uploaded?", a: "No. Decoding and MP3 encoding run inside your browser with WebAssembly. Your music never leaves your computer." },
      { q: "Is there a limit on how many WMA files I can convert?", a: "There is no daily limit, sign-up or watermark. Each file can be up to 1 GB, and batches download as a single ZIP." },
    ],
    dropzoneHeadline: "Drop your WMA files here to convert to MP3",
    dropzoneSubheadline: "WMA Standard / Pro / Lossless → MP3 up to 320 kbps • Processed on your device",
  },

  // ---------------------------------------------------------------------------
  // WMA -> WAV
  // ---------------------------------------------------------------------------
  {
    slug: "wma-to-wav",
    from: "wma",
    to: "wav",
    metaTitle: "WMA to WAV Converter – Free, No Upload",
    metaDescription:
      "Convert WMA to WAV free in your browser. Decode WMA Lossless or Pro rips to 16-bit PCM for editing, CD burning or Mac apps. Your files never leave your device.",
    h1: "Convert WMA to WAV Online Free",
    subtitle:
      "Decode Windows Media Audio to plain 16-bit PCM WAV so audio editors, CD burning software and Macs can open it, all inside your browser.",
    badge: "Legacy Audio",
    keywords: ["wma to wav", "wma to wav converter", "convert wma to wav", "wma lossless to wav", "wma to wav mac"],
    directAnswer: {
      question: "How do I convert WMA to WAV?",
      answer:
        "Open BrowserConvert, drop in the .wma file and choose WAV. Your browser decodes the WMA with FFmpeg and writes uncompressed 16-bit PCM, which any editor or CD burner accepts. Keep the sample rate on Original, or pick 44,100 Hz for an audio CD. No upload, no account, and batches download as a ZIP.",
    },
    intro: [
      "WMA files usually come from Windows Media Player CD rips, old Windows voice recorders or Windows Movie Maker projects. Audacity, GarageBand, Logic and most hardware samplers either cannot read WMA at all or need extra FFmpeg libraries installed, which makes the files awkward to edit years later.",
      "WAV removes the problem by storing the decoded samples directly. If your WMA was ripped with WMA Lossless, the WAV is a bit-for-bit match of the original CD audio at 16-bit. If it was standard lossy WMA, the WAV is an exact copy of what the file sounds like now, ready to edit without any further compression.",
    ],
    whyConvert: [
      { title: "Edit in any audio software", text: "WAV opens in every DAW and editor on Windows, macOS and Linux with no codec setup." },
      { title: "Burn a playable audio CD", text: "CD burning tools expect 16-bit, 44.1 kHz PCM. Converting WMA Lossless rips to WAV lets you recreate the original disc." },
      { title: "Recover old Windows recordings", text: "Interviews and memos captured with older Windows voice recorders were often saved as WMA. WAV makes them usable in transcription and restoration tools." },
      { title: "Archive without codec lock-in", text: "PCM WAV will be readable by any software decades from now, unlike a Microsoft-specific codec." },
    ],
    settings: [
      { label: "Sample rate", value: "Original", why: "WMA CD rips are 44.1 kHz already. Converting at the native rate avoids resampling." },
      { label: "Sample rate (audio CD)", value: "44,100 Hz", why: "Pick this if the WMA came from another source and you plan to burn the result to a CD." },
      { label: "Channels", value: "Original", why: "Stereo music should stay stereo. Mono voice recordings will stay mono and half the size." },
      { label: "Bit depth", value: "16-bit PCM (fixed)", why: "BrowserConvert writes 16-bit WAV, which matches CD audio and is accepted everywhere." },
    ],
    comparison: [
      { feature: "Compression", sourceValue: "Lossy or lossless (WMA Lossless)", targetValue: "Uncompressed PCM" },
      { feature: "Size of a 4-min song", sourceValue: "≈ 4 MB at 128 kbps", targetValue: "≈ 40 MB (16-bit, 44.1 kHz)" },
      { feature: "Opens in Audacity / Logic / GarageBand", sourceValue: "Often needs extra codecs", targetValue: "Yes, natively" },
      { feature: "Suitable for CD burning", sourceValue: "Only via conversion", targetValue: "Yes at 44.1 kHz" },
      { feature: "Best for", sourceValue: "Old Windows libraries", targetValue: "Editing, burning, archiving" },
    ],
    tips: [
      "WAV is about ten times larger than a 128 kbps WMA. Make sure you have the disk space before converting a whole library.",
      "Converting lossy WMA to WAV does not restore the detail that was removed when the file was first encoded. It only stops further loss while you edit.",
      "If your WMA Lossless rips are 24-bit, the WAV output will be 16-bit, which is still full CD quality for normal listening.",
    ],
    faqs: [
      { q: "Is WMA to WAV lossless?", a: "From WMA Lossless at 16-bit, yes. From standard lossy WMA, the WAV is a perfect copy of the decoded audio, but it cannot bring back quality the WMA encoder already discarded." },
      { q: "Why is my WAV so much bigger than the WMA?", a: "WAV stores every sample uncompressed, about 10.1 MB per minute for 16-bit 44.1 kHz stereo. A 128 kbps WMA uses roughly 1 MB per minute." },
      { q: "Can I open the converted WAV on a Mac?", a: "Yes. WAV plays in QuickTime and Music and imports into GarageBand and Logic, none of which accept WMA." },
      { q: "Does the WMA file get uploaded?", a: "No. BrowserConvert decodes the WMA in your browser using WebAssembly. The audio stays on your device the whole time." },
      { q: "Can I convert protected WMA files?", a: "No. WMA files with Windows Media DRM are encrypted and cannot be decoded by BrowserConvert or any other honest converter." },
    ],
    dropzoneHeadline: "Drop your WMA files here to convert to WAV",
    dropzoneSubheadline: "WMA → 16-bit PCM WAV • Processed on your device",
  },

  // ---------------------------------------------------------------------------
  // MP3 -> M4A
  // ---------------------------------------------------------------------------
  {
    slug: "mp3-to-m4a",
    from: "mp3",
    to: "m4a",
    metaTitle: "MP3 to M4A Converter – Free, No Upload",
    metaDescription:
      "Convert MP3 to M4A (AAC) free in your browser. Make tracks for iPhone ringtones, Apple Music or GarageBand with trim and bitrate control. Nothing is uploaded.",
    h1: "Convert MP3 to M4A Online Free",
    subtitle:
      "Re-encode MP3 to AAC in an M4A container for Apple apps, iPhone ringtones and video projects, with trimming built in and no upload.",
    badge: "Audio to Audio",
    keywords: ["mp3 to m4a", "mp3 to m4a converter", "convert mp3 to m4a", "mp3 to aac m4a", "mp3 to iphone ringtone"],
    directAnswer: {
      question: "How do I convert MP3 to M4A?",
      answer:
        "Drop the MP3 into BrowserConvert, choose M4A and set the bitrate equal to or one step above the MP3's bitrate, for example 192 kbps for a 160 kbps file. Your browser re-encodes the audio to AAC inside an MP4 container. Use trim start and end to cut a ringtone. Nothing is uploaded.",
    },
    intro: [
      "Most people convert MP3 to M4A because something in the Apple ecosystem asks for it. iPhone ringtones are M4A files renamed to .m4r, some video editors and slideshow tools on iOS handle AAC more reliably than MP3, and M4A is the format Apple Music and GarageBand produce when they export.",
      "It is worth knowing that this is a lossy-to-lossy conversion. The M4A cannot sound better than the MP3 it came from, so the goal is to keep the quality you already have. BrowserConvert encodes with FFmpeg's built-in AAC encoder, which is transparent at the bitrates recommended below, and lets you trim the clip in the same step.",
    ],
    whyConvert: [
      { title: "Make an iPhone ringtone", text: "Trim the part of the song you want, convert to M4A, then rename the file to .m4r and add it through Finder or GarageBand." },
      { title: "Match an Apple-based workflow", text: "Keeping a project in AAC/M4A means every clip behaves the same in iMovie, Final Cut, Keynote and GarageBand." },
      { title: "Use a container with better metadata", text: "MP4-based M4A files carry chapter-friendly, structured metadata that apps like Apple Books and podcast tools read cleanly." },
    ],
    settings: [
      { label: "Bitrate", value: "Match the MP3 or one step higher", why: "Re-encoding below the source bitrate stacks a second round of loss. One step above keeps the MP3's quality intact." },
      { label: "Bitrate (320 kbps MP3)", value: "256 kbps", why: "AAC at 256 kbps is the same rate Apple uses for its music store and is transparent for a 320 kbps source." },
      { label: "Trim start / end", value: "Up to 30 seconds for ringtones", why: "iPhone ringtones are limited in length, so cut the clip before converting rather than afterwards." },
      { label: "Sample rate", value: "Original", why: "MP3s are almost always 44.1 kHz, which AAC handles natively." },
    ],
    comparison: [
      { feature: "Codec", sourceValue: "MPEG-1 Layer III", targetValue: "AAC-LC" },
      { feature: "Container", sourceValue: "Raw MP3 frames + ID3", targetValue: "MP4 (.m4a)" },
      { feature: "iPhone ringtone ready", sourceValue: "No", targetValue: "Yes, after renaming to .m4r" },
      { feature: "Size per minute", sourceValue: "≈ 1.44 MB at 192 kbps", targetValue: "≈ 1.44 MB at 192 kbps" },
      { feature: "Plays on older MP3 players", sourceValue: "Yes", targetValue: "Not always" },
    ],
    tips: [
      "Do not expect smaller files at the same quality. Converting an MP3 to a much lower AAC bitrate saves space but adds audible artifacts because the source is already compressed.",
      "For a ringtone, set trim start and end before you press convert. A 25-second clip is a safe length for iPhone ringtones.",
      "BrowserConvert's M4A output is AAC, not Apple Lossless. Since the source is MP3, there would be nothing to gain from a lossless container anyway.",
    ],
    faqs: [
      { q: "Does converting MP3 to M4A improve quality?", a: "No. Both formats are lossy, and the M4A can only preserve what the MP3 already contains. At an equal or slightly higher bitrate the difference is inaudible." },
      { q: "How do I turn the M4A into an iPhone ringtone?", a: "Trim the clip in BrowserConvert, download the M4A, rename the extension to .m4r and add it to your iPhone through Finder (or iTunes on Windows) or GarageBand on the phone." },
      { q: "Is the M4A Apple Lossless (ALAC)?", a: "No. BrowserConvert writes AAC audio in an M4A container, which is what Apple Music, ringtones and iMovie expect." },
      { q: "Is my MP3 uploaded to a server?", a: "No. The conversion runs entirely in your browser with WebAssembly, so the file stays on your phone or computer." },
      { q: "Can I convert MP3 to M4A on iPhone?", a: "Yes. Open BrowserConvert in Safari, pick files from the Files app, convert, and save the M4A back to Files." },
    ],
    dropzoneHeadline: "Drop your MP3 files here to convert to M4A",
    dropzoneSubheadline: "MP3 → AAC in M4A, with trim • Processed on your device",
  },

  // ---------------------------------------------------------------------------
  // MP3 -> OGG
  // ---------------------------------------------------------------------------
  {
    slug: "mp3-to-ogg",
    from: "mp3",
    to: "ogg",
    metaTitle: "MP3 to OGG Converter – Free, No Upload",
    metaDescription:
      "Convert MP3 to OGG Vorbis free in your browser. Ideal for Minecraft resource packs, Godot and Unity game audio and gapless loops. Files never leave your device.",
    h1: "Convert MP3 to OGG Online Free",
    subtitle:
      "Re-encode MP3 to Ogg Vorbis for game engines, Minecraft resource packs and open-source software, privately in your browser.",
    badge: "Audio to Audio",
    keywords: ["mp3 to ogg", "mp3 to ogg converter", "convert mp3 to ogg vorbis", "mp3 to ogg minecraft", "mp3 to ogg for games"],
    directAnswer: {
      question: "How do I convert MP3 to OGG?",
      answer:
        "Drop the MP3 into BrowserConvert, pick OGG and choose 160 or 192 kbps. Your browser decodes the MP3 and re-encodes it with libvorbis into an .ogg file. For Minecraft sound effects, also set channels to Mono. The conversion happens on your device, so nothing is uploaded.",
    },
    intro: [
      "Outside of everyday listening, OGG Vorbis is the format games and open-source tools ask for. Minecraft resource packs only accept .ogg sounds, Godot and many web game frameworks recommend Ogg Vorbis for music, and Linux software often treats it as the default. If the sound you want only exists as an MP3, you need to convert it first.",
      "A practical reason game developers prefer Vorbis is looping. MP3 encoders add a short block of silence at the start and end of each file, which causes a tiny gap when background music repeats. Ogg Vorbis records exact sample positions, so a loop exported as OGG repeats cleanly.",
    ],
    whyConvert: [
      { title: "Build Minecraft resource packs", text: "Custom music discs, mob sounds and ambient tracks in Minecraft must be .ogg files. MP3 will simply be ignored." },
      { title: "Gapless loops in game engines", text: "Godot, Unity and web audio libraries loop Ogg Vorbis without the start-of-file padding that makes MP3 loops click or pause." },
      { title: "Use a patent-free format", text: "Vorbis is fully open, which matters for open-source projects and distributions that avoid patent-encumbered codecs." },
    ],
    settings: [
      { label: "Bitrate", value: "160 kbps", why: "Vorbis at 160 kbps is transparent for most music and keeps game downloads small." },
      { label: "Bitrate (320 kbps MP3 source)", value: "192 kbps", why: "Gives a little headroom so the second lossy encode does not add audible artifacts." },
      { label: "Channels (Minecraft sounds)", value: "Mono", why: "Minecraft only applies distance fading to mono sounds. Stereo files play at full volume everywhere." },
      { label: "Sample rate", value: "44,100 or 48,000 Hz", why: "Keep the original unless your engine project uses a fixed rate; 48 kHz is common in game audio." },
    ],
    comparison: [
      { feature: "Codec", sourceValue: "MPEG-1 Layer III", targetValue: "Vorbis" },
      { feature: "Licensing", sourceValue: "Patents expired (2017)", targetValue: "Open and royalty-free" },
      { feature: "Gapless looping", sourceValue: "Needs encoder-delay handling", targetValue: "Sample-accurate" },
      { feature: "Minecraft resource packs", sourceValue: "Not accepted", targetValue: "Required" },
      { feature: "Size per minute", sourceValue: "≈ 1.44 MB at 192 kbps", targetValue: "≈ 1.2 MB at 160 kbps" },
    ],
    tips: [
      "If you have the original WAV or FLAC of a sound, convert that to OGG instead of the MP3. You avoid stacking two lossy encodes.",
      "A loop that already has a gap in the MP3 will keep that gap in the OGG. Use trim start and end to cut the silence before converting.",
      "Rename converted files to lowercase with no spaces before adding them to a Minecraft pack, since resource pack paths are case-sensitive.",
    ],
    faqs: [
      { q: "Does MP3 to OGG lose quality?", a: "Yes, slightly, because both formats are lossy. At 160-192 kbps Vorbis the difference is not audible for most listeners, but the OGG cannot sound better than the MP3." },
      { q: "Will the OGG work in Minecraft?", a: "Yes. BrowserConvert writes standard Ogg Vorbis, which is the format Minecraft Java Edition expects. Use mono for positional sound effects." },
      { q: "Is OGG smaller than MP3?", a: "At similar perceived quality, Vorbis is usually a little more efficient, so a 160 kbps OGG roughly matches a 192 kbps MP3." },
      { q: "Is my MP3 uploaded during conversion?", a: "No. BrowserConvert runs FFmpeg as WebAssembly inside your browser. The file is processed locally and never sent anywhere." },
      { q: "Can I convert a whole folder of MP3s to OGG?", a: "Yes. Select or drop many files at once and download every OGG together in one ZIP." },
    ],
    dropzoneHeadline: "Drop your MP3 files here to convert to OGG",
    dropzoneSubheadline: "MP3 → Ogg Vorbis • Processed on your device",
  },

  // ---------------------------------------------------------------------------
  // OGG -> WAV
  // ---------------------------------------------------------------------------
  {
    slug: "ogg-to-wav",
    from: "ogg",
    to: "wav",
    metaTitle: "OGG to WAV Converter – Free, No Upload",
    metaDescription:
      "Convert OGG to WAV free in your browser. Decode Vorbis or Opus audio to 16-bit PCM for DAWs, samplers and video editors. Your files never leave your device.",
    h1: "Convert OGG to WAV Online Free",
    subtitle:
      "Decode Ogg Vorbis or Ogg Opus files into uncompressed WAV that every editor, sampler and video app can import, without uploading anything.",
    badge: "Audio to Audio",
    keywords: ["ogg to wav", "ogg to wav converter", "convert ogg to wav", "ogg vorbis to wav", "ogg to wav for samplers"],
    directAnswer: {
      question: "How do I convert OGG to WAV?",
      answer:
        "Drop the .ogg file into BrowserConvert and choose WAV. FFmpeg in your browser decodes the Vorbis or Opus stream and writes 16-bit PCM. Leave sample rate on Original, or choose 44,100 Hz if the file is Opus and your hardware sampler or CD tool needs it. The file stays on your device.",
    },
    intro: [
      "OGG files turn up in game folders, sound libraries from open-source sites, Android notification sounds, and voice messages from apps like Telegram. They play fine in browsers and VLC, but Pro Tools, many hardware samplers, older video editors and some transcription services will not import them.",
      "WAV solves the compatibility problem because it holds plain PCM samples that every program understands. The conversion is pure decoding, so the WAV sounds exactly like the OGG, no better and no worse, and you can cut, process and re-export it as many times as you like without adding more compression.",
    ],
    whyConvert: [
      { title: "Load sounds into a sampler or DAW", text: "Drum machines, grooveboxes and Pro Tools expect WAV. Converting a pack of OGG samples makes them usable immediately." },
      { title: "Edit game audio", text: "Sound effects pulled from game files are often Vorbis. WAV lets you process and re-export them without repeated lossy encoding." },
      { title: "Import into video editors", text: "Some video editors refuse Ogg audio or drift out of sync with it. WAV imports cleanly on every timeline." },
    ],
    settings: [
      { label: "Sample rate", value: "Original", why: "Vorbis files keep their source rate, often 44.1 kHz. Opus-in-Ogg always decodes at 48 kHz." },
      { label: "Sample rate (samplers / CD)", value: "44,100 Hz", why: "Pick this when the target device only accepts CD-rate WAV files." },
      { label: "Channels", value: "Original or Mono", why: "Keep stereo for music. Single-shot sound effects and voice messages are smaller as mono WAV." },
      { label: "Bit depth", value: "16-bit PCM (fixed)", why: "Plenty for audio that was decoded from a lossy source, and accepted by every device." },
    ],
    comparison: [
      { feature: "Compression", sourceValue: "Lossy (Vorbis or Opus)", targetValue: "Uncompressed PCM" },
      { feature: "Size per minute (stereo)", sourceValue: "≈ 1.2 MB at 160 kbps", targetValue: "≈ 10.1 MB at 44.1 kHz" },
      { feature: "Pro Tools / hardware sampler support", sourceValue: "Rare", targetValue: "Universal" },
      { feature: "Re-edit without extra loss", sourceValue: "No", targetValue: "Yes" },
      { feature: "Best for", sourceValue: "Games, web, distribution", targetValue: "Editing, sampling, production" },
    ],
    tips: [
      "An .ogg file can contain Vorbis, Opus or even FLAC audio. BrowserConvert handles all three, so you do not need to know which one is inside.",
      "WAV will not improve a low-bitrate OGG. If a sound has swirly artifacts, they will be in the WAV too.",
      "Expect the WAV to be roughly eight times bigger than a 160 kbps OGG. Converting a large sample library can use several gigabytes.",
    ],
    faqs: [
      { q: "Is OGG to WAV lossless?", a: "The decoding step is exact, so the WAV matches what you hear in the OGG. It cannot restore detail that Vorbis or Opus removed when the OGG was created." },
      { q: "Why is the WAV so large?", a: "WAV stores every sample uncompressed, about 10.1 MB per minute for 16-bit 44.1 kHz stereo, compared with about 1.2 MB for a 160 kbps OGG." },
      { q: "Can I convert Telegram voice messages saved as .ogg?", a: "Yes. Those files are Opus inside an Ogg container, and they convert to WAV the same way. Choose Mono to keep the WAV small." },
      { q: "Are my OGG files uploaded?", a: "No. All decoding happens in your browser through WebAssembly, so nothing is sent to a server." },
      { q: "Can I convert many OGG files at once?", a: "Yes. Drop an entire folder of samples and download all the WAV files as one ZIP." },
    ],
    dropzoneHeadline: "Drop your OGG files here to convert to WAV",
    dropzoneSubheadline: "Vorbis / Opus → 16-bit PCM WAV • Processed on your device",
  },

  // ---------------------------------------------------------------------------
  // AAC -> WAV
  // ---------------------------------------------------------------------------
  {
    slug: "aac-to-wav",
    from: "aac",
    to: "wav",
    metaTitle: "AAC to WAV Converter – Free, No Upload",
    metaDescription:
      "Convert AAC to WAV free in your browser. Decode raw .aac recordings and radio streams, including HE-AAC, to 16-bit PCM for editing. Nothing is uploaded.",
    h1: "Convert AAC to WAV Online Free",
    subtitle:
      "Decode raw .aac files from voice recorders, call recorders and saved radio streams into editable 16-bit WAV, right in your browser.",
    badge: "Audio to Audio",
    keywords: ["aac to wav", "aac to wav converter", "convert aac to wav", "he-aac to wav", "aac recording to wav"],
    directAnswer: {
      question: "How do I convert an AAC file to WAV?",
      answer:
        "Drop the .aac file into BrowserConvert and select WAV. Your browser decodes the AAC-LC or HE-AAC stream with FFmpeg and writes 16-bit PCM. Keep the sample rate on Original for editing, or choose 44,100 Hz for CD burning. Use Mono for voice recordings. The audio is never uploaded.",
    },
    intro: [
      "A bare .aac file is AAC audio in an ADTS stream with no MP4 wrapper around it. You typically get one from Android voice and call recorders, dashcams and body cameras, internet radio captures, or tools that strip the audio out of a video without re-encoding. These files often show the wrong duration, refuse to seek, or will not open in editors at all.",
      "Converting to WAV gives you a file with a proper header and plain PCM samples. Audacity, Premiere, transcription software and forensic audio tools all handle it without guessing, and you can edit and export repeatedly without the extra quality loss of re-encoding AAC.",
    ],
    whyConvert: [
      { title: "Fix duration and seeking problems", text: "ADTS streams have no index, so players estimate length. WAV has an exact header, so the timeline and scrubbing work correctly." },
      { title: "Edit or clean up recordings", text: "Noise reduction and level fixes work best on PCM. Converting first avoids AAC-to-AAC generation loss when you export." },
      { title: "Feed transcription or evidence tools", text: "Many transcription services and legal review tools list WAV as their preferred input and reject raw AAC." },
      { title: "Burn radio captures to CD", text: "Saved AAC radio streams can be converted at 44,100 Hz and burned as a standard audio CD." },
    ],
    settings: [
      { label: "Sample rate", value: "Original", why: "Most AAC is 44.1 or 48 kHz. Keeping it avoids a resample. HE-AAC streams also decode to their full output rate." },
      { label: "Sample rate (CD)", value: "44,100 Hz", why: "Required for audio CD burning, especially from 48 kHz broadcast streams." },
      { label: "Channels (voice)", value: "Mono", why: "Phone and dictation recordings carry one voice; mono WAV is half the size with no loss of content." },
      { label: "Volume", value: "Raise for quiet calls", why: "Call recordings are often low. A volume boost during conversion saves a step in your editor." },
    ],
    comparison: [
      { feature: "Format", sourceValue: "AAC in ADTS (no container)", targetValue: "PCM in RIFF/WAV" },
      { feature: "Accurate duration and seeking", sourceValue: "Often unreliable", targetValue: "Yes" },
      { feature: "Size per minute (stereo)", sourceValue: "≈ 0.96 MB at 128 kbps", targetValue: "≈ 10.1 MB at 44.1 kHz" },
      { feature: "Re-edit without extra loss", sourceValue: "No", targetValue: "Yes" },
      { feature: "Metadata and tags", sourceValue: "Minimal", targetValue: "Minimal" },
    ],
    tips: [
      "If your AAC was recorded from a stream and starts with a burst of noise, use trim start to remove the first second, which is often a partial frame.",
      "WAV cannot add back what AAC compression removed. Use it for editing and compatibility, not as a quality upgrade.",
      "If you have an .m4a file instead of .aac, it converts the same way. M4A is just AAC inside an MP4 container.",
    ],
    faqs: [
      { q: "Does AAC to WAV improve sound quality?", a: "No. The WAV is an exact decode of the AAC, so it sounds identical. Its advantage is compatibility and editing without further loss." },
      { q: "Is HE-AAC supported?", a: "Yes. FFmpeg decodes AAC-LC, HE-AAC and HE-AAC v2, which are common in internet radio and low-bitrate recordings." },
      { q: "How big will the WAV be?", a: "About 10.1 MB per minute for 16-bit 44.1 kHz stereo, or roughly 5 MB per minute in mono. A 128 kbps AAC uses about 0.96 MB per minute." },
      { q: "Are my recordings uploaded anywhere?", a: "No. BrowserConvert decodes the file inside your browser with WebAssembly. Private calls and interviews never leave your device." },
      { q: "Can I convert several AAC files together?", a: "Yes. Drop them all in at once and download the WAV files in a single ZIP. Each file can be up to 1 GB." },
    ],
    dropzoneHeadline: "Drop your AAC files here to convert to WAV",
    dropzoneSubheadline: "AAC-LC / HE-AAC → 16-bit PCM WAV • Processed on your device",
  },

  // ---------------------------------------------------------------------------
  // OPUS -> WAV
  // ---------------------------------------------------------------------------
  {
    slug: "opus-to-wav",
    from: "opus",
    to: "wav",
    metaTitle: "OPUS to WAV Converter – Free, No Upload",
    metaDescription:
      "Convert OPUS to WAV free in your browser. Turn WhatsApp and Telegram voice notes into WAV for transcription or editing. Voice notes never leave your device.",
    h1: "Convert OPUS to WAV Online Free",
    subtitle:
      "Turn WhatsApp and Telegram voice notes, Discord clips and other Opus audio into standard WAV files without sending private messages to a server.",
    badge: "Voice Notes",
    keywords: ["opus to wav", "opus to wav converter", "convert opus to wav", "whatsapp voice note to wav", "telegram voice message to wav"],
    directAnswer: {
      question: "How do I convert a WhatsApp .opus voice note to WAV?",
      answer:
        "Export the voice note from WhatsApp, drop the .opus file into BrowserConvert and choose WAV. Set channels to Mono, since voice notes are recorded in mono. Your browser decodes the Opus audio and writes 16-bit PCM. Nothing is uploaded, so private conversations stay on your phone or computer.",
    },
    intro: [
      "Opus is the codec behind WhatsApp voice notes, Telegram voice messages, Discord and most browser-based calling. WhatsApp exports voice notes as .opus files, while Telegram saves them as .ogg files that also contain Opus. They are tiny and sound fine in the app, but transcription tools, audio editors and many media players outside the browser cannot open them.",
      "WAV is the safe format to hand to a transcription service, a lawyer, a journalist's editing software or an old PC. Because voice notes are private by nature, BrowserConvert decodes them locally in the browser. The WAV is an exact decode of the Opus stream, so speech sounds the same as it did in the chat.",
    ],
    whyConvert: [
      { title: "Transcribe voice notes", text: "Many transcription and captioning tools accept WAV but reject .opus. Converting first saves a failed upload." },
      { title: "Keep a record of important messages", text: "WAV is a long-lived, universally readable format for saving voice notes that may be needed later as a record." },
      { title: "Edit or clean up speech", text: "Audacity and other editors work on WAV directly, making it easy to remove noise or cut a long voice note into parts." },
      { title: "Play on any device", text: "Older Windows media players, car stereos and office PCs that ignore Opus will play a WAV without any codec." },
    ],
    settings: [
      { label: "Channels", value: "Mono", why: "WhatsApp and Telegram voice notes are recorded in mono; a stereo WAV would double the size with identical channels." },
      { label: "Sample rate", value: "Original (48 kHz)", why: "Opus always decodes at 48 kHz. Keep it for editing or archiving." },
      { label: "Sample rate (smaller files)", value: "22,050 Hz", why: "Plenty for speech and cuts a mono WAV from about 5.8 MB to about 2.6 MB per minute." },
      { label: "Volume", value: "Boost quiet notes", why: "Voice notes recorded at arm's length are often quiet. Raise the volume during conversion for easier listening." },
    ],
    comparison: [
      { feature: "Typical source", sourceValue: "WhatsApp / Telegram voice notes", targetValue: "Editors, transcription, archives" },
      { feature: "Compression", sourceValue: "Lossy (Opus)", targetValue: "Uncompressed PCM" },
      { feature: "Size of 1 min voice note (mono)", sourceValue: "Well under 1 MB", targetValue: "≈ 5.8 MB at 48 kHz, ≈ 2.6 MB at 22 kHz" },
      { feature: "Opens in Windows Media Player / car stereos", sourceValue: "Rarely", targetValue: "Yes" },
      { feature: "Accepted by transcription tools", sourceValue: "Sometimes", targetValue: "Almost always" },
    ],
    tips: [
      "On iPhone, long-press the voice note in WhatsApp, choose Forward, then Share and Save to Files. On Android, voice notes are in the WhatsApp Media folder under 'WhatsApp Voice Notes'.",
      "Telegram voice messages saved as .ogg are Opus too. Drop them in exactly as they are; no renaming is needed.",
      "WAV will not make a muffled or noisy voice note clearer. It preserves the audio as recorded so you can clean it up in an editor.",
    ],
    faqs: [
      { q: "Are my voice notes uploaded to convert them?", a: "No. BrowserConvert decodes the Opus file inside your browser with WebAssembly. Your private messages never leave your device and are not stored anywhere." },
      { q: "Does converting OPUS to WAV change the quality?", a: "The WAV is an exact decode of the Opus audio, so the voice sounds the same. It cannot add back detail the low-bitrate voice codec removed." },
      { q: "Why is the WAV so much larger than the voice note?", a: "Voice notes use very low Opus bitrates. Uncompressed 16-bit mono WAV at 48 kHz takes about 5.8 MB per minute, or about 2.6 MB per minute at 22,050 Hz." },
      { q: "Can I convert voice notes on my phone?", a: "Yes. BrowserConvert works in Safari on iPhone and Chrome on Android. Pick the .opus file from your Files app or downloads folder." },
      { q: "Can I convert a whole chat's worth of voice notes?", a: "Yes. Select all the .opus or .ogg files at once and download every WAV in a single ZIP." },
    ],
    dropzoneHeadline: "Drop your OPUS voice notes here to convert to WAV",
    dropzoneSubheadline: "WhatsApp / Telegram Opus → 16-bit PCM WAV • Processed on your device",
  },

  // ---------------------------------------------------------------------------
  // MP3 -> AAC
  // ---------------------------------------------------------------------------
  {
    slug: "mp3-to-aac",
    from: "mp3",
    to: "aac",
    metaTitle: "MP3 to AAC Converter – Free, No Upload",
    metaDescription:
      "Convert MP3 to AAC free in your browser. Output raw ADTS .aac files for devices, streaming tools and video muxing, with bitrate control. Nothing is uploaded.",
    h1: "Convert MP3 to AAC Online Free",
    subtitle:
      "Re-encode MP3 into a raw ADTS .aac stream for players, encoders and video tools that specifically ask for AAC, all processed on your device.",
    badge: "Audio to Audio",
    keywords: ["mp3 to aac", "mp3 to aac converter", "convert mp3 to aac", "mp3 to adts aac", "mp3 to aac online"],
    directAnswer: {
      question: "How do I convert MP3 to AAC?",
      answer:
        "Drop the MP3 into BrowserConvert, select AAC and choose a bitrate equal to or one step above the MP3, such as 192 kbps. Your browser re-encodes the audio with FFmpeg's AAC encoder and saves a raw ADTS .aac file. If you need tags or album art for a music library, choose M4A instead. Nothing is uploaded.",
    },
    intro: [
      "The AAC option produces a raw .aac file: AAC frames in an ADTS stream with no MP4 container. That is what some tools want specifically, such as video editors and muxers that combine a separate audio track with video, live streaming encoders, hardware players that list .aac as a supported extension, and developers testing AAC playback.",
      "For a music library on an iPhone or Mac, M4A is usually the better choice because it stores tags, artwork and an exact duration. Either way, converting from MP3 is lossy-to-lossy, so the aim is to keep the quality the MP3 already has rather than to improve it.",
    ],
    whyConvert: [
      { title: "Mux audio into a video", text: "Raw AAC is the easiest audio stream to combine with H.264 video in MP4 or MPEG-TS without another re-encode later." },
      { title: "Meet a device or app requirement", text: "Some car stereos, USB players and broadcast tools only list .aac in their supported formats, not MP3." },
      { title: "Test AAC playback", text: "Developers working on web or mobile players can create AAC test files from any MP3 in seconds." },
    ],
    settings: [
      { label: "Bitrate", value: "Match the MP3 or one step higher", why: "Going lower than the source stacks compression artifacts. One step above keeps the MP3's quality." },
      { label: "Bitrate (320 kbps MP3)", value: "256 kbps", why: "AAC at 256 kbps is transparent for a high-quality MP3 and keeps the file slightly smaller." },
      { label: "Sample rate", value: "Original", why: "MP3s are usually 44.1 kHz; choose 48,000 Hz only if the AAC is going into a 48 kHz video project." },
      { label: "Channels", value: "Original (Mono for voice)", why: "Keep stereo for music. For spoken-word MP3s, Mono halves the AAC size with no audible difference." },
    ],
    comparison: [
      { feature: "Codec", sourceValue: "MPEG-1 Layer III", targetValue: "AAC-LC" },
      { feature: "File structure", sourceValue: "MP3 frames + ID3 tags", targetValue: "ADTS stream, no container" },
      { feature: "Album art and tags", sourceValue: "Yes (ID3)", targetValue: "Not stored" },
      { feature: "Ready to mux into MP4 / TS video", sourceValue: "Sometimes", targetValue: "Yes" },
      { feature: "Size per minute", sourceValue: "≈ 1.44 MB at 192 kbps", targetValue: "≈ 1.44 MB at 192 kbps" },
    ],
    tips: [
      "Raw .aac files do not keep the MP3's ID3 tags or cover art. If those matter, convert to M4A, which uses the same AAC audio in a container that supports metadata.",
      "Some players show the wrong length for ADTS files because there is no index. This is normal and does not mean the file is damaged.",
      "Converting a 128 kbps MP3 to 320 kbps AAC only wastes space. The AAC cannot recover what the MP3 encoder removed.",
    ],
    faqs: [
      { q: "Is AAC better quality than MP3?", a: "AAC is more efficient when encoding from an original source, but converting an existing MP3 to AAC cannot improve it. At an equal or higher bitrate it will sound the same." },
      { q: "What is the difference between AAC and M4A here?", a: "Both contain AAC audio. The AAC option writes a raw ADTS stream; the M4A option wraps it in an MP4 container with tags and accurate duration." },
      { q: "Will an iPhone play the .aac file?", a: "Yes, iOS can play raw AAC, though for the Music app and ringtones an M4A file is the more reliable choice." },
      { q: "Is the MP3 uploaded during conversion?", a: "No. Encoding runs in your browser with WebAssembly, so the file never leaves your device." },
      { q: "Can I convert many MP3s to AAC at once?", a: "Yes. Add as many files as you like and download all the AAC files in one ZIP. There is no daily limit." },
    ],
    dropzoneHeadline: "Drop your MP3 files here to convert to AAC",
    dropzoneSubheadline: "MP3 → raw ADTS AAC up to 320 kbps • Processed on your device",
  },

  // ---------------------------------------------------------------------------
  // WAV -> OGG
  // ---------------------------------------------------------------------------
  {
    slug: "wav-to-ogg",
    from: "wav",
    to: "ogg",
    metaTitle: "WAV to OGG Converter – Free, No Upload",
    metaDescription:
      "Convert WAV to OGG Vorbis free in your browser. Shrink game sound effects and music for Godot, Unity or Minecraft by up to 90%. Files never leave your device.",
    h1: "Convert WAV to OGG Online Free",
    subtitle:
      "Compress WAV recordings, sound effects and music loops into Ogg Vorbis for games, web apps and Minecraft packs, privately in your browser.",
    badge: "Audio to Audio",
    keywords: ["wav to ogg", "wav to ogg converter", "convert wav to ogg", "wav to ogg vorbis", "wav to ogg for games"],
    directAnswer: {
      question: "How do I convert WAV to OGG?",
      answer:
        "Drop your WAV files into BrowserConvert, choose OGG and select 160 kbps for music or 96-128 kbps for sound effects. Your browser encodes them with libvorbis. A 10.1 MB-per-minute WAV becomes about 1.2 MB per minute at 160 kbps. Nothing is uploaded, and batches download as one ZIP.",
    },
    intro: [
      "WAV is how sound designers, musicians and field recordists deliver audio, but it is far too heavy to ship inside a game or a web app. Ogg Vorbis is the usual compressed format for that job: Minecraft resource packs require it, Godot and Unity both import it, and every major browser can play it with the Web Audio API.",
      "Starting from WAV is the best case for any lossy encode, because the encoder works from full-quality audio rather than an MP3 that has already been compressed. That means you can use a moderate bitrate and still get a clean result, and Vorbis keeps exact sample positions so music loops repeat without a gap.",
    ],
    whyConvert: [
      { title: "Cut game download size", text: "A soundtrack of WAV loops can take hundreds of megabytes. At 160 kbps Vorbis the same music is roughly 88% smaller." },
      { title: "Add sounds to Minecraft", text: "Resource packs only load .ogg files. Converting your recorded or designed WAV sounds is the required step." },
      { title: "Gapless looping music", text: "Unlike MP3, Vorbis adds no padding at the start of the file, so a loop cut sample-accurately in WAV stays seamless in game." },
      { title: "Lighter web audio", text: "Browser games and interactive sites load faster when sound effects are compressed Vorbis instead of raw PCM." },
    ],
    settings: [
      { label: "Bitrate (music)", value: "160-192 kbps", why: "Transparent for most music when encoding from a lossless WAV source." },
      { label: "Bitrate (sound effects)", value: "96-128 kbps", why: "Short effects and UI sounds rarely need more, and smaller files load faster." },
      { label: "Channels (positional sounds)", value: "Mono", why: "Game engines and Minecraft pan and fade mono sounds in 3D space; stereo effects play without distance attenuation." },
      { label: "Sample rate", value: "Original or 48,000 Hz", why: "Keep the session rate, or standardise on 48 kHz if your engine project uses it." },
    ],
    comparison: [
      { feature: "Compression", sourceValue: "Uncompressed PCM", targetValue: "Lossy (Vorbis)" },
      { feature: "Size per minute (stereo)", sourceValue: "≈ 10.1 MB (16-bit, 44.1 kHz)", targetValue: "≈ 1.2 MB at 160 kbps" },
      { feature: "Minecraft resource packs", sourceValue: "Not accepted", targetValue: "Required" },
      { feature: "Gapless looping", sourceValue: "Yes", targetValue: "Yes" },
      { feature: "Best for", sourceValue: "Recording, editing, mastering", targetValue: "Games, web, distribution" },
    ],
    tips: [
      "Keep your original WAV files. If you later need a different bitrate or format, encode again from the WAV rather than from the OGG.",
      "Loop markers stored inside a WAV (the smpl chunk) are not carried into the OGG. Set the loop in your engine's import settings instead.",
      "24-bit and 32-bit float WAV files are accepted as input. Vorbis encodes them directly, so there is no need to reduce bit depth first.",
    ],
    faqs: [
      { q: "How much quality do I lose converting WAV to OGG?", a: "Vorbis is lossy, but encoding from a lossless WAV gives the best possible result. At 160 kbps or above, most listeners cannot tell the OGG from the original." },
      { q: "How much smaller will the OGG be?", a: "A 16-bit 44.1 kHz stereo WAV uses about 10.1 MB per minute. At 160 kbps the OGG is about 1.2 MB per minute, roughly 88% smaller." },
      { q: "Will the OGG loop without a gap in Godot or Unity?", a: "Yes, if the WAV loop was cut cleanly. Vorbis stores exact sample counts, so it avoids the encoder padding that makes MP3 loops stutter." },
      { q: "Are my WAV files uploaded?", a: "No. BrowserConvert encodes with libvorbis compiled to WebAssembly inside your browser. Unreleased music and game assets stay on your machine." },
      { q: "Can I convert a whole sound library?", a: "Yes. Drop hundreds of WAV files at once, up to 1 GB each, and download all the OGG files in a single ZIP." },
    ],
    dropzoneHeadline: "Drop your WAV files here to convert to OGG",
    dropzoneSubheadline: "WAV → Ogg Vorbis • Processed on your device",
  },
];
