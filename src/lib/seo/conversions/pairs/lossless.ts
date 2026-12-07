import type { ConversionPageData } from "../types";

/**
 * Lossless / uncompressed audio pages (WAV, FLAC, AIFF) and the lossy formats
 * people move in and out of them. Keep claims honest: WAV output is 16-bit PCM,
 * M4A output is AAC (not ALAC), and lossy -> lossless never restores quality.
 */
export const losslessPairs: ConversionPageData[] = [
  // ---------------------------------------------------------------------------
  // M4A -> WAV
  // ---------------------------------------------------------------------------
  {
    slug: "m4a-to-wav",
    from: "m4a",
    to: "wav",
    metaTitle: "M4A to WAV Converter – Free, No Upload",
    metaDescription:
      "Convert M4A to WAV free in your browser. Decode iPhone voice memos and iTunes AAC files to 16-bit PCM WAV for editing or transcription. Nothing is uploaded.",
    h1: "Convert M4A to WAV Online Free",
    subtitle:
      "Turn iPhone voice memos, iTunes tracks and Android recordings into plain PCM WAV files that every editor, sampler and transcription tool can open.",
    badge: "Lossy to Uncompressed",
    keywords: ["m4a to wav", "m4a to wav converter", "convert m4a to wav", "voice memo to wav", "iphone m4a to wav"],
    directAnswer: {
      question: "How do I convert M4A to WAV without uploading the file?",
      answer:
        "Drop the .m4a file into BrowserConvert and choose WAV as the output. Your browser decodes the AAC audio inside the MP4 container and writes it as 16-bit PCM WAV, keeping the original sample rate unless you change it. Everything runs locally, so private voice memos never leave your device.",
    },
    intro: [
      "M4A is what an iPhone saves when you record a Voice Memo, what iTunes Store purchases come as, and what many Android recorders and WhatsApp exports use. Inside is almost always AAC, a compressed codec that sounds good but that a surprising number of tools reject: older samplers, some transcription services, many hardware samplers, broadcast playout systems and audio plugins that only read PCM.",
      "Converting M4A to WAV decodes that AAC once and stores the result as raw samples. The file gets much larger (about 10 MB per minute for 44.1 kHz stereo) and it will not sound better than the M4A did, but it becomes a neutral, edit-friendly file you can cut, normalize and re-export as many times as you like without stacking more compression on top.",
    ],
    whyConvert: [
      { title: "Edit voice memos in a DAW", text: "Interviews and song ideas recorded with the iPhone Voice Memos app drop straight into Audacity, Reaper, Pro Tools or Ableton as WAV with no import warnings." },
      { title: "Feed hardware samplers", text: "Many grooveboxes, samplers and DJ units read WAV from an SD card or USB stick but cannot decode AAC." },
      { title: "Transcription and speech tools", text: "Some speech-to-text engines and forensic or research tools expect PCM WAV input and refuse MP4-based audio." },
      { title: "Avoid repeated lossy encoding", text: "Working in WAV means each edit and export step does not add another round of AAC compression." },
    ],
    settings: [
      { label: "Sample rate", value: "Original", why: "Phone recordings are often 48 kHz and iTunes music 44.1 kHz; keeping the source rate avoids an extra resample." },
      { label: "Sample rate (CD / sampler)", value: "44,100 Hz", why: "Pick this when the destination, such as a CD burner or an older sampler, only accepts 44.1 kHz." },
      { label: "Channels", value: "Mono for voice memos", why: "Most memos are speech captured by a phone microphone, so mono halves the WAV size with no meaningful loss." },
      { label: "Bit depth", value: "16-bit PCM (fixed)", why: "BrowserConvert writes 16-bit WAV, which is more than enough headroom for audio that came from AAC." },
    ],
    comparison: [
      { feature: "Codec", sourceValue: "AAC in MP4 container", targetValue: "16-bit linear PCM" },
      { feature: "Compression", sourceValue: "Lossy", targetValue: "None" },
      { feature: "Size of a 4-minute song", sourceValue: "≈ 7.7 MB at 256 kbps", targetValue: "≈ 40 MB (44.1 kHz stereo)" },
      { feature: "Hardware sampler / DAW support", sourceValue: "Inconsistent", targetValue: "Universal" },
      { feature: "Best for", sourceValue: "Listening, iPhone storage", targetValue: "Editing, sampling, transcription" },
    ],
    tips: [
      "Songs bought from iTunes play fine, but M4P files with Apple FairPlay copy protection cannot be decoded by any converter, including this one.",
      "Use the trim start and end fields to cut the dead air at the beginning and end of a voice memo before it turns into a large WAV.",
      "If the WAV is only going to be uploaded somewhere that accepts MP3, convert the M4A to MP3 instead; WAV gives you size, not extra quality.",
    ],
    faqs: [
      { q: "Does converting M4A to WAV improve sound quality?", a: "No. The WAV is an exact copy of what the decoded AAC sounds like, so detail removed by the original compression does not come back. What you gain is a format that edits cleanly and plays in more professional tools." },
      { q: "Can I convert iPhone Voice Memos to WAV?", a: "Yes. Share the memo to Files, then drop the .m4a into BrowserConvert in Safari or on a computer. Recordings from the Voice Memos app, WhatsApp and most Android recorders all work." },
      { q: "Why is my WAV file so much bigger than the M4A?", a: "WAV stores every sample uncompressed, roughly 10 MB per minute for 44.1 kHz stereo. A 256 kbps M4A uses about 1.9 MB per minute, so a five to eight times increase is normal." },
      { q: "What if my M4A contains Apple Lossless (ALAC)?", a: "That works too. ALAC is decoded to PCM in the same way. Note that the WAV output is 16-bit, so a 24-bit ALAC file will be reduced to 16-bit." },
      { q: "Are my M4A files uploaded to a server?", a: "No. Decoding and WAV writing happen inside your browser with FFmpeg compiled to WebAssembly. The recording stays on your device, which matters for interviews and personal memos." },
    ],
    dropzoneHeadline: "Drop your M4A file here to convert to WAV",
    dropzoneSubheadline: "AAC or ALAC → 16-bit PCM WAV • Processed on your device",
  },

  // ---------------------------------------------------------------------------
  // FLAC -> WAV
  // ---------------------------------------------------------------------------
  {
    slug: "flac-to-wav",
    from: "flac",
    to: "wav",
    metaTitle: "FLAC to WAV Converter – Free, No Upload",
    metaDescription:
      "Convert FLAC to WAV free in your browser. Unpack lossless CD rips and Bandcamp downloads to PCM WAV for DJ gear, Apple apps and DAWs. Files stay on your device.",
    h1: "Convert FLAC to WAV Online Free",
    subtitle:
      "Unpack lossless FLAC albums and downloads into standard WAV files for CDJs, Apple software and audio editors, without uploading your music library.",
    badge: "Lossless to Uncompressed",
    keywords: ["flac to wav", "flac to wav converter", "convert flac to wav", "flac to wav lossless", "flac to wav for rekordbox"],
    directAnswer: {
      question: "How do I convert FLAC to WAV without losing quality?",
      answer:
        "Drop the .flac files into BrowserConvert, choose WAV and leave the sample rate on Original. FLAC is decoded back to its exact PCM samples and written as 16-bit WAV, so CD-quality rips convert with no loss at all. The work happens in your browser and nothing is uploaded.",
    },
    intro: [
      "FLAC is the usual format for CD rips, Bandcamp and Qobuz purchases, and archived live recordings, because it halves the size of the audio without throwing anything away. The trouble starts when the files meet gear that does not speak FLAC: older CDJ models, some car head units, GarageBand and Logic import dialogs, CD burning software and a number of video editors.",
      "Since FLAC is lossless, converting a 16-bit 44.1 kHz rip to WAV is a pure unpacking step. The decoded samples are identical to the original CD, only stored without compression, so the WAV is roughly twice the size of the FLAC. For hi-res 24-bit downloads, keep in mind that BrowserConvert writes 16-bit WAV, which is the same resolution as a CD.",
    ],
    whyConvert: [
      { title: "Play on DJ hardware", text: "Several CDJ and controller generations, and some DJ software versions, read WAV from USB but skip FLAC files." },
      { title: "Import into Apple apps", text: "GarageBand, Logic Pro, iMovie and Apple Music on Mac do not open FLAC, but they all accept WAV." },
      { title: "Burn an audio CD", text: "CD authoring tools expect 16-bit 44.1 kHz PCM, which is exactly what a CD-rip FLAC turns into." },
      { title: "Video and broadcast workflows", text: "Video editors and playout systems treat WAV as the standard audio track format." },
    ],
    settings: [
      { label: "Sample rate", value: "Original", why: "CD rips are already 44.1 kHz; keeping Original makes the conversion bit-identical for 16-bit sources." },
      { label: "Sample rate (hi-res files)", value: "48,000 or 44,100 Hz", why: "Downsample 88.2/96 kHz downloads to suit video projects (48 kHz) or CD burning (44.1 kHz)." },
      { label: "Channels", value: "Original (stereo)", why: "Music should stay stereo; only fold to mono for speech recordings." },
      { label: "Volume", value: "Unchanged (100%)", why: "Any gain change alters the samples, so leave it alone if you want a true lossless copy." },
    ],
    comparison: [
      { feature: "Compression", sourceValue: "Lossless", targetValue: "Uncompressed PCM" },
      { feature: "Size per minute (CD quality)", sourceValue: "≈ 5-6 MB", targetValue: "≈ 10.1 MB" },
      { feature: "Tags and cover art", sourceValue: "Rich Vorbis comments", targetValue: "Minimal" },
      { feature: "Apple app / CDJ support", sourceValue: "Limited", targetValue: "Universal" },
      { feature: "Best for", sourceValue: "Archiving and listening", targetValue: "DJing, editing, CD burning" },
    ],
    tips: [
      "WAV carries very little tag information, so artist and album names stored in your FLAC files may not show up. Keep the FLAC originals as your tagged archive.",
      "Converting a 24-bit, 96 kHz download gives a 16-bit WAV at whatever sample rate you choose; that still matches CD quality.",
      "Drop a whole album at once and the WAV files come back together in a single ZIP, in their original file names.",
    ],
    faqs: [
      { q: "Is FLAC to WAV conversion lossless?", a: "Yes for 16-bit sources such as CD rips: the WAV holds exactly the same samples. For 24-bit hi-res FLAC the output is reduced to 16-bit, which is CD resolution and inaudible for normal listening." },
      { q: "Why is the WAV twice as big as the FLAC?", a: "FLAC compresses audio losslessly to around 50-60% of its raw size. WAV stores the raw samples, about 10 MB per minute for CD-quality stereo." },
      { q: "Can I convert a whole FLAC album at once?", a: "Yes. Select or drag every track, convert them in one batch and download the WAV files as one ZIP. Each file can be up to 1 GB." },
      { q: "Will this work for Rekordbox or Serato?", a: "WAV is supported by all major DJ software and by USB playback on CDJs that cannot read FLAC, so converting is a common fix for tracks that will not load." },
      { q: "Is my music uploaded during conversion?", a: "No. BrowserConvert decodes FLAC and writes WAV locally with WebAssembly. Your library never leaves your computer or phone." },
    ],
    dropzoneHeadline: "Drop your FLAC files here to convert to WAV",
    dropzoneSubheadline: "Lossless FLAC → 16-bit PCM WAV • Processed on your device",
  },

  // ---------------------------------------------------------------------------
  // WAV -> FLAC
  // ---------------------------------------------------------------------------
  {
    slug: "wav-to-flac",
    from: "wav",
    to: "flac",
    metaTitle: "WAV to FLAC Converter – Free, No Upload",
    metaDescription:
      "Convert WAV to FLAC free in your browser. Shrink recordings and CD rips to roughly half their size with zero quality loss and proper tags. Nothing is uploaded.",
    h1: "Convert WAV to FLAC Online Free",
    subtitle:
      "Compress studio bounces, field recordings and CD rips into lossless FLAC, cutting storage roughly in half while keeping every sample intact.",
    badge: "Lossless Compression",
    keywords: ["wav to flac", "wav to flac converter", "convert wav to flac", "compress wav lossless", "wav to flac lossless"],
    directAnswer: {
      question: "How do I convert WAV to FLAC without losing quality?",
      answer:
        "Drop your .wav files into BrowserConvert and choose FLAC. The audio is compressed losslessly at FLAC level 5, so the result typically takes 50-60% of the WAV's space and decodes back to identical samples. Leave sample rate and channels on Original. Conversion runs in your browser with no upload.",
    },
    intro: [
      "WAV is how audio comes out of a recorder, an audio interface or a DAW bounce: big, raw PCM at around 10 MB per minute for CD-quality stereo. That is fine while you are working, but a folder of finished mixes, a ripped CD collection or hours of field recordings quickly fills a laptop drive or a cloud storage plan.",
      "FLAC solves this without any of the compromises of MP3 or AAC. It packs the same samples more efficiently, much like a ZIP file built for audio, and adds proper tag support for artist, album and track numbers. Quiet or sparse material such as speech compresses even better than dense, loud music.",
    ],
    whyConvert: [
      { title: "Halve archive size", text: "Masters, stems and recordings take roughly half the space as FLAC, with nothing discarded." },
      { title: "Tag your files properly", text: "FLAC supports full metadata, so a ripped album can carry artist, title and track numbers that WAV handles poorly." },
      { title: "Faster sharing", text: "Sending a lossless album or a session to a collaborator is quicker when the files are half the size." },
      { title: "Hi-fi playback", text: "Network streamers, DAPs and players such as foobar2000 and VLC all play FLAC natively." },
    ],
    settings: [
      { label: "Compression level", value: "5 (fixed)", why: "Level 5 is FLAC's standard balance; higher levels save only a few percent more and are slower." },
      { label: "Sample rate", value: "Original", why: "Any resampling changes the audio, which defeats the point of a lossless archive." },
      { label: "Channels", value: "Original", why: "Keep stereo masters stereo. Mono WAV files stay mono automatically." },
      { label: "Volume", value: "Unchanged (100%)", why: "Leave gain alone so the FLAC decodes to exactly the same samples as the WAV." },
    ],
    comparison: [
      { feature: "Compression", sourceValue: "None (raw PCM)", targetValue: "Lossless" },
      { feature: "Size of a 60-minute album", sourceValue: "≈ 605 MB", targetValue: "≈ 300-360 MB" },
      { feature: "Metadata and cover art", sourceValue: "Limited", targetValue: "Full Vorbis comments" },
      { feature: "Apple Music / iTunes import", sourceValue: "Yes", targetValue: "No" },
      { feature: "Best for", sourceValue: "Recording and editing", targetValue: "Archiving and hi-fi listening" },
    ],
    tips: [
      "Check where the FLAC files will be played: Apple Music, iTunes and some car stereos do not import FLAC, so keep that in mind before deleting the WAVs.",
      "Loud, heavily compressed masters shrink less than dynamic classical or spoken recordings. A 70% result is normal for modern pop.",
      "You can verify the round trip by converting a FLAC back to WAV; a 16-bit 44.1 kHz source comes back with identical audio.",
    ],
    faqs: [
      { q: "Does WAV to FLAC lose any quality?", a: "No. FLAC is lossless: decoding the file gives back exactly the samples that were in the WAV. Only the storage method changes." },
      { q: "How much smaller will my FLAC be?", a: "Usually 50-60% of the WAV size for music. Speech and quiet recordings can compress further; very loud, dense masters compress a bit less." },
      { q: "Which compression level does BrowserConvert use?", a: "Level 5, FLAC's default. All levels are equally lossless; they only trade encoding time against a few percent of file size." },
      { q: "Can I convert large multitrack bounces?", a: "Yes, up to 1 GB per file, and you can batch many files into a single ZIP. Very large files convert fastest on a desktop browser with plenty of memory." },
      { q: "Are my recordings uploaded anywhere?", a: "No. FLAC encoding runs locally in your browser via WebAssembly, so unreleased mixes and private recordings never leave your device." },
    ],
    dropzoneHeadline: "Drop your WAV files here to compress to FLAC",
    dropzoneSubheadline: "PCM WAV → lossless FLAC (level 5) • Processed on your device",
  },

  // ---------------------------------------------------------------------------
  // AIFF -> MP3
  // ---------------------------------------------------------------------------
  {
    slug: "aiff-to-mp3",
    from: "aiff",
    to: "mp3",
    metaTitle: "AIFF to MP3 Converter – Free, No Upload",
    metaDescription:
      "Convert AIFF to MP3 free in your browser. Shrink Logic Pro and GarageBand bounces to 320 kbps MP3 for sharing, email or demos. Files never leave your device.",
    h1: "Convert AIFF to MP3 Online Free",
    subtitle:
      "Turn large AIFF bounces, sample packs and Mac recordings into compact MP3s that anyone can play, on any device, without uploading your music.",
    badge: "Lossless to Lossy",
    keywords: ["aiff to mp3", "aif to mp3", "aiff to mp3 converter", "convert aiff to mp3", "logic pro aiff to mp3"],
    directAnswer: {
      question: "How do I convert AIFF to MP3 for free?",
      answer:
        "Drop the .aiff or .aif file into BrowserConvert, keep MP3 as the output and choose 320 kbps for music or 192 kbps for demos and voice. The uncompressed PCM is encoded with LAME directly in your browser, cutting the file to roughly a quarter of its size or less. Nothing is uploaded.",
    },
    intro: [
      "AIFF is Apple's uncompressed audio format. Logic Pro, GarageBand and many Mac recording apps bounce to it by default, and plenty of sample libraries and older iTunes CD imports use it too. The sound is studio quality, but a single four-minute song is about 40 MB, which is too big for most email attachments and awkward to send in a messaging app.",
      "MP3 is the practical delivery format for sharing a mix with a bandmate, sending a demo to a venue or putting tracks on a phone. Because the source is uncompressed, you get the best result MP3 can offer: a 320 kbps encode from AIFF is a first-generation file with no earlier lossy encoding baked in.",
    ],
    whyConvert: [
      { title: "Share mixes and demos", text: "A 40 MB AIFF bounce becomes roughly a 10 MB MP3 at 320 kbps, small enough for email and chat apps." },
      { title: "Play outside the Apple ecosystem", text: "Many Android phones, car stereos and web tools do not open AIFF, while MP3 plays everywhere." },
      { title: "Upload to sites that reject AIFF", text: "Some podcast hosts, website builders and course platforms only accept MP3 uploads." },
      { title: "Fit more on a phone or USB stick", text: "Converting a folder of AIFF tracks frees up most of the space they used." },
    ],
    settings: [
      { label: "Bitrate (music)", value: "320 kbps", why: "With an uncompressed source, the highest MP3 bitrate gets you as close to the original mix as MP3 can." },
      { label: "Bitrate (demos, voice)", value: "192 kbps", why: "A good balance for rough mixes, voice-overs and reference tracks, at about 1.44 MB per minute." },
      { label: "Sample rate", value: "44,100 Hz", why: "Logic sessions are often 48 kHz; 44.1 kHz is the standard for music MP3 and plays everywhere." },
      { label: "Channels", value: "Original (stereo)", why: "Keep stereo for music; switch to mono only for spoken-word recordings." },
    ],
    comparison: [
      { feature: "Codec", sourceValue: "Big-endian linear PCM", targetValue: "MPEG-1 Layer III (LAME)" },
      { feature: "Compression", sourceValue: "None", targetValue: "Lossy" },
      { feature: "Size of a 4-minute song", sourceValue: "≈ 40 MB", targetValue: "≈ 9.6 MB at 320 kbps" },
      { feature: "Android / car stereo support", sourceValue: "Limited", targetValue: "Universal" },
      { feature: "Best for", sourceValue: "Recording and mastering", targetValue: "Sharing and everyday listening" },
    ],
    tips: [
      "Keep the original AIFF as your master. If you need a different format later, encode from the AIFF again rather than from the MP3.",
      "Both .aiff and .aif extensions are accepted; they are the same format with a shorter file name.",
      "If your bounce peaks right at 0 dB, lowering the volume slightly before encoding can prevent clipping that some MP3 decoders produce on very hot masters.",
    ],
    faqs: [
      { q: "Will AIFF to MP3 reduce quality?", a: "Yes, a little. MP3 is lossy, so some inaudible detail is removed. At 320 kbps most listeners cannot tell it apart from the AIFF on normal speakers or headphones." },
      { q: "Can I convert Logic Pro or GarageBand bounces?", a: "Yes. Any AIFF or AIF file exported from Logic Pro, GarageBand, Pro Tools or a sample library converts directly, including 24-bit files." },
      { q: "How big will the MP3 be?", a: "About 2.4 MB per minute at 320 kbps and 1.44 MB per minute at 192 kbps, compared with roughly 10 MB per minute for 16-bit stereo AIFF." },
      { q: "Can I convert a folder of AIFF samples at once?", a: "Yes. Drop all the files together and download every MP3 in one ZIP. There is no daily limit and no watermark." },
      { q: "Are my tracks uploaded to a server?", a: "No. The MP3 encoding runs entirely in your browser with WebAssembly, so unreleased songs stay on your Mac, PC or phone." },
    ],
    dropzoneHeadline: "Drop your AIFF file here to convert to MP3",
    dropzoneSubheadline: "AIFF / AIF → MP3 up to 320 kbps • Processed on your device",
  },

  // ---------------------------------------------------------------------------
  // AIFF -> WAV
  // ---------------------------------------------------------------------------
  {
    slug: "aiff-to-wav",
    from: "aiff",
    to: "wav",
    metaTitle: "AIFF to WAV Converter – Free, No Upload",
    metaDescription:
      "Convert AIFF to WAV free in your browser. Move Mac audio and sample packs to Windows DAWs and hardware with no compression, as 16-bit PCM. Nothing is uploaded.",
    h1: "Convert AIFF to WAV Online Free",
    subtitle:
      "Move audio from Mac apps and AIFF sample libraries into the WAV format that Windows software, hardware samplers and game engines expect.",
    badge: "Uncompressed to Uncompressed",
    keywords: ["aiff to wav", "aif to wav", "aiff to wav converter", "convert aiff to wav", "aiff to wav windows"],
    directAnswer: {
      question: "How do I convert AIFF to WAV?",
      answer:
        "Drop the .aiff or .aif file into BrowserConvert and select WAV. Both formats store uncompressed PCM, so the converter simply rewrites the samples from Apple's big-endian layout into WAV's little-endian layout as 16-bit audio. Keep sample rate on Original. Everything runs in your browser and the file is never uploaded.",
    },
    intro: [
      "AIFF and WAV are close cousins: both hold uncompressed PCM audio, and both are about 10 MB per minute at CD quality. The difference is mostly about where they came from. AIFF is Apple's format, so it shows up in Logic Pro bounces, GarageBand exports, older Mac CD imports and many sample packs, while WAV is the default almost everywhere else.",
      "That origin still matters in practice. Some Windows programs, hardware samplers, game engines and online upload forms only accept WAV, and a few treat .aif files as unknown. Converting is a quick re-wrap of the same samples, so for 16-bit sources there is no change in sound at all.",
    ],
    whyConvert: [
      { title: "Windows DAW and app support", text: "Most Windows audio software prefers WAV, and some tools do not recognize the .aif extension at all." },
      { title: "Hardware samplers and drum machines", text: "Many standalone samplers load WAV from SD cards or USB but not AIFF." },
      { title: "Game engines and middleware", text: "Unity, Godot and audio middleware import WAV as the standard uncompressed asset format." },
      { title: "Upload forms and distributors", text: "Many sync libraries, distributors and submission portals list WAV as the only accepted uncompressed format." },
    ],
    settings: [
      { label: "Sample rate", value: "Original", why: "Keeping the AIFF's sample rate makes a 16-bit conversion sample-for-sample identical." },
      { label: "Sample rate (video/games)", value: "48,000 Hz", why: "Video timelines and many game projects work at 48 kHz; resample here if your session needs it." },
      { label: "Channels", value: "Original", why: "Mono one-shots stay mono and stereo loops stay stereo, which keeps sample packs consistent." },
      { label: "Bit depth", value: "16-bit PCM (fixed)", why: "BrowserConvert outputs 16-bit WAV; 24-bit AIFF masters are reduced to CD resolution." },
    ],
    comparison: [
      { feature: "Developer", sourceValue: "Apple (1988)", targetValue: "Microsoft & IBM (1991)" },
      { feature: "Byte order", sourceValue: "Big-endian PCM", targetValue: "Little-endian PCM" },
      { feature: "Size per minute (16-bit stereo)", sourceValue: "≈ 10.1 MB", targetValue: "≈ 10.1 MB" },
      { feature: "Windows / hardware support", sourceValue: "Inconsistent", targetValue: "Universal" },
      { feature: "Best for", sourceValue: "Logic, GarageBand, Mac apps", targetValue: "Cross-platform exchange" },
    ],
    tips: [
      "If a sample pack ships as AIFF, batch convert the whole folder at once and download the WAVs as a ZIP with the original file names.",
      "For 24-bit masters you need to deliver at 24-bit, keep the AIFF; this converter writes 16-bit WAV.",
      "AIFF can hold artist and artwork tags that WAV usually drops, so keep the originals if that metadata matters to you.",
    ],
    faqs: [
      { q: "Is AIFF to WAV conversion lossless?", a: "For 16-bit AIFF files, yes: the samples are copied exactly and only the file layout changes. 24-bit AIFF files are converted to 16-bit WAV, which matches CD quality." },
      { q: "Will the WAV be smaller than the AIFF?", a: "No. Both are uncompressed, so a 16-bit file stays about the same size. If you want smaller lossless files, convert to FLAC instead." },
      { q: "What is the difference between .aif and .aiff?", a: "None. They are the same format; .aif is just a shorter extension. Both are accepted." },
      { q: "Can I convert AIFF files on Windows or Android?", a: "Yes. BrowserConvert runs in Chrome, Edge, Firefox and Android Chrome, so you can convert AIFF files even on systems that cannot play them." },
      { q: "Are my AIFF files uploaded?", a: "No. The conversion happens in your browser with WebAssembly. Your samples and recordings never leave your device." },
    ],
    dropzoneHeadline: "Drop your AIFF file here to convert to WAV",
    dropzoneSubheadline: "AIFF / AIF → 16-bit PCM WAV • Processed on your device",
  },

  // ---------------------------------------------------------------------------
  // M4A -> FLAC
  // ---------------------------------------------------------------------------
  {
    slug: "m4a-to-flac",
    from: "m4a",
    to: "flac",
    metaTitle: "M4A to FLAC Converter – Free, No Upload",
    metaDescription:
      "Convert M4A to FLAC free in your browser. Move Apple Lossless (ALAC) albums to FLAC with no loss, or decode AAC files for FLAC-only players. No upload needed.",
    h1: "Convert M4A to FLAC Online Free",
    subtitle:
      "Switch Apple Lossless M4A albums to FLAC for Android, Linux and hi-fi players, or wrap AAC M4A files as FLAC for software that requires it.",
    badge: "To Lossless",
    keywords: ["m4a to flac", "alac to flac", "m4a to flac converter", "convert m4a to flac", "apple lossless to flac"],
    directAnswer: {
      question: "Can I convert M4A to FLAC without losing quality?",
      answer:
        "Yes, if the M4A holds Apple Lossless (ALAC): BrowserConvert decodes it and re-encodes to FLAC with every sample intact. If the M4A holds AAC, the FLAC sounds exactly like the AAC but no better, because lossy compression cannot be undone. Either way the conversion runs in your browser without uploading.",
    },
    intro: [
      "An M4A file can contain two very different things. Music ripped in Apple Music or iTunes with the Apple Lossless setting is ALAC, a true lossless codec. iTunes Store purchases, Voice Memos and most other M4A files are AAC, which is lossy. Both use the same .m4a extension, which is why people are often unsure what they actually have.",
      "Moving an ALAC library to FLAC is a common step when leaving the Apple ecosystem for Android, a network streamer, Plex or foobar2000, and it is completely lossless. Converting an AAC M4A to FLAC is only worth it when a tool or upload form insists on FLAC; the file will be several times larger and sound identical to the AAC.",
    ],
    whyConvert: [
      { title: "Leave Apple Music with a lossless library", text: "ALAC rips become FLAC files that play natively on Android, Linux, DAPs and most network streamers." },
      { title: "Hi-fi software support", text: "Some audiophile players and server setups handle FLAC better than ALAC, especially for tagging and gapless playback." },
      { title: "FLAC-only workflows", text: "Some archives, sample managers and upload forms accept FLAC but not M4A." },
    ],
    settings: [
      { label: "Sample rate", value: "Original", why: "Keeps an ALAC conversion lossless; resampling would change the audio." },
      { label: "Channels", value: "Original", why: "Music stays stereo; there is no benefit to changing the channel layout in an archive copy." },
      { label: "Volume", value: "Unchanged (100%)", why: "Any gain change alters the samples and breaks the lossless chain." },
      { label: "Compression level", value: "5 (fixed)", why: "FLAC's standard level gives a good size reduction while encoding quickly in the browser." },
    ],
    comparison: [
      { feature: "Codec", sourceValue: "AAC (lossy) or ALAC (lossless)", targetValue: "FLAC (lossless)" },
      { feature: "Size per minute (CD quality)", sourceValue: "≈ 1.9 MB AAC / ≈ 5-6 MB ALAC", targetValue: "≈ 5-6 MB" },
      { feature: "Quality vs. source", sourceValue: "Original", targetValue: "Identical (never better)" },
      { feature: "Android / Linux support", sourceValue: "AAC good, ALAC patchy", targetValue: "Native" },
      { feature: "Best for", sourceValue: "Apple devices", targetValue: "Cross-platform lossless archive" },
    ],
    tips: [
      "Not sure which codec your M4A uses? A 4-minute ALAC song is usually 20 MB or more, while an AAC version is closer to 8 MB.",
      "Converting AAC to FLAC makes the file three or more times larger without improving the sound. For AAC files, MP3 or keeping the M4A is usually the better choice.",
      "Batch convert an entire album folder and download the FLAC files in one ZIP.",
    ],
    faqs: [
      { q: "Is ALAC to FLAC conversion really lossless?", a: "Yes. Both are lossless codecs, so the decoded samples going into the FLAC encoder are exactly those stored in the ALAC file, provided you leave sample rate, channels and volume unchanged." },
      { q: "Will converting AAC M4A to FLAC improve quality?", a: "No. Detail removed by AAC encoding is gone for good. The FLAC is a lossless copy of the AAC's sound, just in a bigger file." },
      { q: "Can I convert iTunes Store purchases?", a: "Standard iTunes Plus purchases (DRM-free AAC) convert fine. Older protected M4P files and Apple Music streaming downloads are encrypted and cannot be converted." },
      { q: "Will Apple Music play the FLAC files?", a: "Apple Music and iTunes do not import FLAC. Keep the M4A versions if you still use Apple Music on a Mac." },
      { q: "Is my music uploaded to convert it?", a: "No. Decoding and FLAC encoding run locally in your browser with WebAssembly, so your library stays on your device." },
    ],
    dropzoneHeadline: "Drop your M4A files here to convert to FLAC",
    dropzoneSubheadline: "ALAC or AAC M4A → lossless FLAC • Processed on your device",
  },

  // ---------------------------------------------------------------------------
  // WAV -> M4A
  // ---------------------------------------------------------------------------
  {
    slug: "wav-to-m4a",
    from: "wav",
    to: "m4a",
    metaTitle: "WAV to M4A Converter – Free, No Upload",
    metaDescription:
      "Convert WAV to M4A free in your browser. Encode large PCM recordings to AAC at up to 320 kbps for iPhone, Apple Music and messaging. Files stay on your device.",
    h1: "Convert WAV to M4A Online Free",
    subtitle:
      "Shrink large WAV recordings and bounces into AAC-encoded M4A files that play natively on iPhone, iPad and Mac and are easy to share.",
    badge: "Uncompressed to Lossy",
    keywords: ["wav to m4a", "wav to m4a converter", "convert wav to m4a", "wav to aac m4a", "wav to m4a iphone"],
    directAnswer: {
      question: "How do I convert WAV to M4A?",
      answer:
        "Drop the .wav file into BrowserConvert, choose M4A and set 256 kbps for music or 128 kbps for speech. The PCM audio is encoded to AAC and saved in an MP4 audio container, typically cutting the file size by 80-90%. Encoding happens in your browser, so nothing is uploaded.",
    },
    intro: [
      "WAV files come from audio interfaces, field recorders, DAW exports and Windows Sound Recorder, and they are huge: about 10 MB for every minute of CD-quality stereo. That makes them slow to AirDrop, awkward to keep on an iPhone and often too large for messaging apps.",
      "M4A with AAC is the Apple-friendly answer. It plays natively in Apple Music, the Files app and QuickTime, keeps artist and title tags, and at 256 kbps it is the same codec and bitrate class Apple uses for music it sells. BrowserConvert writes AAC M4A; it does not create Apple Lossless files.",
    ],
    whyConvert: [
      { title: "Put recordings on an iPhone", text: "M4A drops into Apple Music, Files and GarageBand on iOS without any extra apps." },
      { title: "Share demos and voice-overs", text: "A 40 MB WAV mix shrinks to around 7-8 MB at 256 kbps, easy to send over chat or email." },
      { title: "Better quality per megabyte than MP3", text: "AAC generally sounds cleaner than MP3 at the same bitrate, especially at 128-192 kbps." },
      { title: "Free up storage", text: "Converting archived interviews or lectures saves most of the space they occupied as WAV." },
    ],
    settings: [
      { label: "Bitrate (music)", value: "256 kbps", why: "Transparent for nearly all listeners and in line with the AAC bitrate used for music downloads." },
      { label: "Bitrate (speech)", value: "128 kbps", why: "Interviews, lectures and podcasts sound clean at about 0.96 MB per minute." },
      { label: "Channels", value: "Mono for single-mic recordings", why: "Field recorders and lavalier mics often capture mono content in a stereo WAV; mono saves space." },
      { label: "Sample rate", value: "Original or 44,100 Hz", why: "Keep 44.1 or 48 kHz sources as they are; resample 96 kHz recordings to 44.1 kHz for listening copies." },
    ],
    comparison: [
      { feature: "Codec", sourceValue: "Linear PCM", targetValue: "AAC in MP4 container" },
      { feature: "Compression", sourceValue: "None", targetValue: "Lossy" },
      { feature: "Size per minute (stereo)", sourceValue: "≈ 10.1 MB", targetValue: "≈ 1.9 MB at 256 kbps" },
      { feature: "Tags and artwork", sourceValue: "Limited", targetValue: "Full iTunes-style metadata" },
      { feature: "Best for", sourceValue: "Recording and editing", targetValue: "iPhone listening and sharing" },
    ],
    tips: [
      "Keep the WAV as your master. Every later conversion should start from the WAV rather than the M4A, to avoid stacking lossy encodes.",
      "If someone needs to open the file on an old car stereo or a non-Apple device, MP3 may be the safer choice than M4A.",
      "Use trim start and end to remove the count-in or room noise at the edges of a recording before encoding.",
    ],
    faqs: [
      { q: "Does WAV to M4A lose quality?", a: "Yes, technically. AAC is lossy, but at 256 kbps the difference from the WAV is inaudible for almost all music on normal equipment." },
      { q: "Does BrowserConvert create Apple Lossless (ALAC) M4A?", a: "No. M4A output is AAC, which is lossy. If you need a lossless compressed file, convert the WAV to FLAC instead." },
      { q: "How much smaller will the M4A be?", a: "About 81% smaller at 256 kbps and about 90% smaller at 128 kbps, compared with a 16-bit 44.1 kHz stereo WAV." },
      { q: "Will the M4A play on Android and Windows?", a: "Yes. Windows 10/11 and Android play AAC M4A natively. Some older car stereos and game engines are the main exceptions." },
      { q: "Are my WAV files uploaded?", a: "No. AAC encoding runs inside your browser using WebAssembly. Your recordings never leave your device." },
    ],
    dropzoneHeadline: "Drop your WAV file here to convert to M4A",
    dropzoneSubheadline: "PCM WAV → AAC M4A up to 320 kbps • Processed on your device",
  },

  // ---------------------------------------------------------------------------
  // FLAC -> M4A
  // ---------------------------------------------------------------------------
  {
    slug: "flac-to-m4a",
    from: "flac",
    to: "m4a",
    metaTitle: "FLAC to M4A Converter – Free, No Upload",
    metaDescription:
      "Convert FLAC to M4A free in your browser. Encode lossless albums to 256 kbps AAC for Apple Music and iPhone. Note: output is AAC, not ALAC. Nothing is uploaded.",
    h1: "Convert FLAC to M4A Online Free",
    subtitle:
      "Make your FLAC albums playable in Apple Music and on iPhone by encoding them to compact AAC M4A files, right in your browser.",
    badge: "Lossless to Lossy",
    keywords: ["flac to m4a", "flac to m4a converter", "convert flac to m4a", "flac to aac", "flac to apple music"],
    directAnswer: {
      question: "How do I convert FLAC to M4A for Apple Music?",
      answer:
        "Drop your .flac files into BrowserConvert, choose M4A and set 256 kbps. Each track is decoded and encoded to AAC inside an M4A container, which Apple Music, iTunes and iPhone import natively. The output is lossy AAC, not Apple Lossless, but at 256 kbps it sounds transparent. Nothing is uploaded.",
    },
    intro: [
      "FLAC is everywhere in lossless music: Bandcamp, Qobuz and HDtracks downloads, CD rips and concert recordings. Apple's software is the big exception. Apple Music and iTunes on Mac and Windows refuse to import FLAC, and the iPhone Music app will not play it, which leaves a lossless collection stuck outside your library.",
      "Encoding to AAC M4A at 256 kbps fixes that and cuts each album to roughly a third of its FLAC size, which also helps on a phone with limited storage. To be clear about the trade-off: BrowserConvert's M4A output is AAC, a lossy codec. If you need a lossless copy, keep the original FLAC files as your archive.",
    ],
    whyConvert: [
      { title: "Add FLAC albums to Apple Music", text: "AAC M4A imports straight into Apple Music and syncs to iPhone, iPad and Apple Watch." },
      { title: "Save phone storage", text: "A 60-minute album drops from roughly 300-360 MB as FLAC to about 115 MB at 256 kbps." },
      { title: "Keep good sound on the go", text: "AAC at 256 kbps is very hard to distinguish from lossless on earbuds, Bluetooth speakers and car audio." },
    ],
    settings: [
      { label: "Bitrate", value: "256 kbps", why: "The sweet spot for music: transparent for most listeners and the same bitrate class Apple sells music at." },
      { label: "Bitrate (maximum)", value: "320 kbps", why: "Choose this if you want extra headroom and do not mind slightly larger files." },
      { label: "Sample rate", value: "44,100 Hz for hi-res files", why: "Downsampling 96 kHz downloads to 44.1 kHz suits AAC and keeps files compatible." },
      { label: "Channels", value: "Original (stereo)", why: "Music should stay stereo; folding to mono only makes sense for speech." },
    ],
    comparison: [
      { feature: "Codec", sourceValue: "FLAC (lossless)", targetValue: "AAC (lossy, not ALAC)" },
      { feature: "Size of a 60-minute album", sourceValue: "≈ 300-360 MB", targetValue: "≈ 115 MB at 256 kbps" },
      { feature: "Apple Music / iPhone import", sourceValue: "No", targetValue: "Yes" },
      { feature: "Suitable as an archive", sourceValue: "Yes", targetValue: "No, listening copy" },
      { feature: "Best for", sourceValue: "Archiving, hi-fi systems", targetValue: "Apple devices, mobile listening" },
    ],
    tips: [
      "Keep your FLAC files. If you later need another format or a higher bitrate, encode from the FLAC rather than re-encoding the M4A.",
      "Convert a whole album in one batch so all tracks share the same settings, then download them in one ZIP.",
      "Track tags from FLAC may not all carry over, so check artist and album fields in Apple Music after import.",
    ],
    faqs: [
      { q: "Is the M4A output Apple Lossless (ALAC)?", a: "No. BrowserConvert encodes M4A as AAC, which is lossy. If you need lossless files on Apple devices, this converter cannot produce ALAC; keep your FLACs for lossless listening elsewhere." },
      { q: "Will I hear a difference between FLAC and 256 kbps M4A?", a: "Most people cannot in normal listening. AAC removes detail that is very hard to hear, and 256 kbps leaves plenty of headroom. Critical listening on studio monitors may reveal small differences." },
      { q: "Why won't Apple Music import my FLAC files?", a: "Apple's apps do not include a FLAC decoder. Converting to M4A (AAC) or another Apple-supported format is the usual workaround." },
      { q: "Can I convert 24-bit hi-res FLAC?", a: "Yes. Hi-res files decode normally and are encoded to AAC. Setting the sample rate to 44,100 Hz is recommended for the M4A version." },
      { q: "Are my FLAC files uploaded?", a: "No. Decoding and AAC encoding run entirely in your browser via WebAssembly, so your music collection never leaves your device." },
    ],
    dropzoneHeadline: "Drop your FLAC files here to convert to M4A",
    dropzoneSubheadline: "Lossless FLAC → AAC M4A up to 320 kbps • Processed on your device",
  },

  // ---------------------------------------------------------------------------
  // MP3 -> FLAC
  // ---------------------------------------------------------------------------
  {
    slug: "mp3-to-flac",
    from: "mp3",
    to: "flac",
    metaTitle: "MP3 to FLAC Converter – Free, No Upload",
    metaDescription:
      "Convert MP3 to FLAC free in your browser for software or uploads that require FLAC. Honest note: it cannot add quality the MP3 lost. Files stay on your device.",
    h1: "Convert MP3 to FLAC Online Free",
    subtitle:
      "Create FLAC copies of MP3 files when an app, library or upload form requires FLAC, with a clear explanation of what this conversion can and cannot do.",
    badge: "Lossy to Lossless",
    keywords: ["mp3 to flac", "mp3 to flac converter", "convert mp3 to flac", "does mp3 to flac improve quality", "mp3 to lossless"],
    directAnswer: {
      question: "Does converting MP3 to FLAC improve sound quality?",
      answer:
        "No. FLAC stores exactly what the decoded MP3 contains, so frequencies and detail removed by MP3 encoding stay missing. Convert MP3 to FLAC only when software or an upload form requires FLAC. In BrowserConvert, drop the MP3, choose FLAC and keep settings on Original; it runs in your browser without uploading.",
    },
    intro: [
      "It is a common hope that turning an MP3 into FLAC will make it sound like a lossless original. It will not. MP3 encoding permanently discards audio, often everything above 16 kHz at lower bitrates, and FLAC can only preserve what is still there. Analysis tools and experienced listeners will spot a FLAC made from an MP3 easily.",
      "There are still legitimate reasons to do it. Some archive systems, sample managers, radio playout tools and upload portals accept only lossless formats, and a FLAC copy also stops any further quality loss when the file is edited and saved repeatedly. Expect the FLAC to be roughly two to six times larger than the MP3 it came from.",
    ],
    whyConvert: [
      { title: "Meet a FLAC-only requirement", text: "Some upload forms, archives and library tools accept FLAC or WAV but not MP3." },
      { title: "Prevent further generational loss", text: "Editing and re-saving a FLAC never adds new compression, unlike repeatedly re-encoding an MP3." },
      { title: "Keep a consistent library format", text: "Collectors with mostly FLAC libraries sometimes convert the few MP3-only tracks so one player profile handles everything." },
    ],
    settings: [
      { label: "Sample rate", value: "Original", why: "Most MP3s are 44.1 kHz; resampling adds nothing and only changes the data." },
      { label: "Channels", value: "Original", why: "Keep the MP3's stereo or mono layout; changing it does not improve anything." },
      { label: "Volume", value: "Unchanged (100%)", why: "Boosting a loud MP3 can introduce clipping that FLAC will faithfully preserve." },
      { label: "Compression level", value: "5 (fixed)", why: "FLAC's standard setting; all levels are equally lossless and differ only in file size." },
    ],
    comparison: [
      { feature: "Compression", sourceValue: "Lossy", targetValue: "Lossless (of the MP3's audio)" },
      { feature: "Size of a 4-minute song", sourceValue: "≈ 3.8 MB at 128 kbps / 9.6 MB at 320 kbps", targetValue: "≈ 20-28 MB" },
      { feature: "Audio detail vs. MP3", sourceValue: "Original", targetValue: "Identical, nothing restored" },
      { feature: "Accepted by FLAC-only tools", sourceValue: "No", targetValue: "Yes" },
      { feature: "Best for", sourceValue: "Listening and sharing", targetValue: "Format requirements, editing chains" },
    ],
    tips: [
      "Never pass off a FLAC made from an MP3 as a lossless source. Spectrum analysis reveals the MP3 frequency cut-off immediately.",
      "If you just need a format that editors accept and the FLAC requirement is not strict, WAV works equally well for MP3 sources.",
      "Start from the highest-bitrate MP3 you have; a 320 kbps file makes a far better FLAC than a 128 kbps one.",
    ],
    faqs: [
      { q: "Will MP3 to FLAC make my music lossless?", a: "No. The FLAC is a lossless copy of the MP3's sound, not of the original recording. Anything MP3 removed is gone permanently." },
      { q: "Why is the FLAC file so much bigger?", a: "FLAC has to store every decoded sample without lossy tricks, so a 4-minute song becomes roughly 20-28 MB regardless of how small the MP3 was." },
      { q: "When does converting MP3 to FLAC make sense?", a: "When a tool, archive or upload form only accepts lossless formats, or when you plan to edit a file many times and want to avoid further MP3 re-encoding." },
      { q: "Can I convert many MP3s to FLAC at once?", a: "Yes. Drop them all into the converter and download the FLAC files together in one ZIP. There is no sign-up and no daily limit." },
      { q: "Are my MP3 files uploaded?", a: "No. FLAC encoding happens locally in your browser with WebAssembly. Your files stay on your device throughout." },
    ],
    dropzoneHeadline: "Drop your MP3 files here to convert to FLAC",
    dropzoneSubheadline: "MP3 → FLAC (no quality gain, format only) • Processed on your device",
  },
];
