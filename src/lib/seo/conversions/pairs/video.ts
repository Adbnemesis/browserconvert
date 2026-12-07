import type { ConversionPageData } from "../types";

/**
 * Video -> audio extraction pages.
 * Reference example: keep every new entry at this depth and specificity.
 */
export const videoPairs: ConversionPageData[] = [
  {
    slug: "webm-to-mp3",
    from: "webm",
    to: "mp3",
    metaTitle: "WEBM to MP3 Converter – Free, No Upload",
    metaDescription:
      "Convert WEBM to MP3 free in your browser. Extract Opus or Vorbis audio from WebM videos and screen recordings at up to 320 kbps. Files never leave your device.",
    h1: "Convert WEBM to MP3 Online Free",
    subtitle:
      "Pull the soundtrack out of WebM videos, browser screen recordings and downloaded web clips, and save it as a universal MP3 without uploading anything.",
    badge: "Video to Audio",
    keywords: ["webm to mp3", "webm to mp3 converter", "convert webm to mp3", "extract audio from webm", "webm audio to mp3"],
    directAnswer: {
      question: "How do I convert WEBM to MP3 without uploading the file?",
      answer:
        "Drop the .webm file into BrowserConvert, keep MP3 as the output and pick 192 kbps (or 320 kbps for music). The browser reads the Opus or Vorbis audio track, re-encodes it to MP3 with LAME and discards the VP8/VP9/AV1 video, all on your device. Nothing is uploaded.",
    },
    intro: [
      "WebM is the open video format Google built for the web. It is what Chrome, Firefox and OBS produce when you record your screen or a meeting, and what many sites serve for embedded clips. The catch is that the audio inside a WebM file is almost always Opus or Vorbis, which car stereos, older iPhones, many DAWs and podcast hosts still refuse to play on their own.",
      "Converting WebM to MP3 keeps only the sound and writes it in the one format every device understands. Because BrowserConvert skips the video stream entirely, a 30-minute 1080p recording usually converts in well under a minute and shrinks from hundreds of megabytes to roughly 40 MB at 192 kbps.",
    ],
    whyConvert: [
      { title: "Turn screen recordings into podcasts", text: "Meeting or lecture recordings saved as WebM become a lightweight MP3 you can listen to on a phone or upload to a podcast host." },
      { title: "Play on any device", text: "Opus audio inside WebM is not supported by many car stereos, smart speakers or older iOS versions. MP3 plays everywhere." },
      { title: "Edit in any audio app", text: "Audacity, GarageBand, Adobe Audition and most transcription tools accept MP3 without extra codecs." },
      { title: "Save storage", text: "Dropping the VP9 or AV1 video typically cuts file size by 85-95%." },
    ],
    settings: [
      { label: "Bitrate", value: "192 kbps", why: "WebM audio is usually Opus at 96-160 kbps; 192 kbps MP3 preserves it without audible loss." },
      { label: "Bitrate (music)", value: "320 kbps", why: "Use the MP3 maximum when the WebM contains music or a high-quality Vorbis track." },
      { label: "Channels", value: "Mono for speech", why: "Screen and meeting recordings are often mono anyway; mono halves the file size." },
      { label: "Sample rate", value: "Original (48 kHz)", why: "Opus always decodes at 48 kHz; keeping it avoids an unnecessary resample." },
    ],
    comparison: [
      { feature: "Content", sourceValue: "Video (VP8/VP9/AV1) + audio", targetValue: "Audio only" },
      { feature: "Audio codec", sourceValue: "Opus or Vorbis", targetValue: "MPEG-1 Layer III (LAME)" },
      { feature: "Size of 10 min at 1080p", sourceValue: "≈ 60-250 MB", targetValue: "≈ 14 MB at 192 kbps" },
      { feature: "Car stereo / iPod support", sourceValue: "Rare", targetValue: "Universal" },
      { feature: "Best for", sourceValue: "Web playback, recordings", targetValue: "Listening, podcasts, editing" },
    ],
    tips: [
      "Browser screen recordings sometimes have no audio track at all. If the result is silent, check that 'share tab audio' was enabled when you recorded.",
      "Converting Opus to MP3 is lossy-to-lossy. Going above 320 kbps is impossible and going below 128 kbps makes artifacts audible, so 192 kbps is the sweet spot.",
      "Have several WebM files? Drop them all at once and download every MP3 in a single ZIP.",
    ],
    faqs: [
      { q: "Is WEBM to MP3 conversion free?", a: "Yes. BrowserConvert is free with no sign-up, no watermark and no daily conversion limit. Files up to 1 GB each are supported." },
      { q: "Will I lose audio quality converting WEBM to MP3?", a: "Opus and MP3 are both lossy, so there is a small generational loss, but at 192 kbps or higher it is inaudible for speech and nearly all music." },
      { q: "Can I convert a WebM screen recording from OBS or Chrome?", a: "Yes. Recordings from OBS, Chrome, Firefox, Loom exports and Google Meet downloads all work, as long as the file contains an audio track." },
      { q: "Does it work on iPhone and Android?", a: "Yes. The converter runs in Safari on iOS 15+ and Chrome on Android. Large files convert faster on a laptop because they need more memory." },
      { q: "Is my WebM file uploaded anywhere?", a: "No. Decoding and MP3 encoding happen inside your browser with WebAssembly. The file never leaves your device, so it is safe for private meetings." },
    ],
    dropzoneHeadline: "Drop your WEBM file here to extract MP3",
    dropzoneSubheadline: "Opus / Vorbis audio → MP3 up to 320 kbps • Processed on your device",
  },
  {
    slug: "mkv-to-mp3",
    from: "mkv",
    to: "mp3",
    metaTitle: "MKV to MP3 Converter – Free, No Upload",
    metaDescription:
      "Convert MKV to MP3 free in your browser. Extract AC-3, DTS, FLAC or AAC audio from Matroska videos and OBS recordings, downmixed to stereo. Nothing is uploaded.",
    h1: "Convert MKV to MP3 Online Free",
    subtitle:
      "Rip the soundtrack from Matroska movies, anime episodes and OBS recordings and save it as a stereo MP3 that plays on any phone, car or speaker.",
    badge: "Video to Audio",
    keywords: ["mkv to mp3", "mkv to mp3 converter", "convert mkv to mp3", "extract audio from mkv", "mkv audio to mp3"],
    directAnswer: {
      question: "How do I convert MKV to MP3 without uploading the file?",
      answer:
        "Open BrowserConvert, drop the .mkv file in, choose MP3 at 192 or 320 kbps and set Channels to Stereo if the film has a 5.1 track. FFmpeg running in your browser decodes the AC-3, DTS, FLAC or AAC audio, ignores the H.264 or HEVC video and writes an MP3 locally.",
    },
    intro: [
      "MKV (Matroska) is the container of choice for Blu-ray and DVD rips, fan-subbed anime and OBS Studio recordings, because it can hold almost any codec plus several audio and subtitle tracks in one file. That flexibility is also the problem: the sound inside is often Dolby Digital (AC-3), DTS or multichannel FLAC, which phones, car head units and most podcast apps cannot decode.",
      "Turning an MKV into an MP3 decodes whichever surround or lossless track is inside and folds it into a plain stereo file. It is the quickest way to keep a concert film, a game soundtrack session or a recorded stream as something you can actually listen to on the go, and a two-hour movie drops to about 170 MB at 192 kbps.",
    ],
    whyConvert: [
      { title: "Listen to concert and music rips", text: "Live concert Blu-rays and music videos are usually stored as MKV with AC-3 or DTS audio. As MP3 they play on a phone or in the car." },
      { title: "Keep audio from OBS recordings", text: "OBS often records to MKV because a crash cannot corrupt the file. Extracting MP3 gives you the commentary or stream audio without remuxing first." },
      { title: "Fold surround down to stereo", text: "MP3 holds at most two channels, so 5.1 and 7.1 tracks are mixed down to stereo that sounds right on headphones." },
      { title: "Study or transcribe dialogue", text: "Language learners and transcription tools work far better with a small audio file than a multi-gigabyte video." },
    ],
    settings: [
      { label: "Channels", value: "Stereo", why: "Movie MKVs often carry 5.1 AC-3 or DTS. MP3 cannot store more than two channels, so an explicit stereo downmix is the safe choice." },
      { label: "Bitrate", value: "256-320 kbps", why: "Film and concert soundtracks have a wide dynamic range; a higher bitrate keeps the downmixed effects and music clean." },
      { label: "Bitrate (speech)", value: "128 kbps", why: "For OBS voice recordings or lectures, 128 kbps is clear and roughly halves the size of a 256 kbps file." },
      { label: "Sample rate", value: "Original (usually 48 kHz)", why: "Video audio is almost always 48 kHz. Keeping it avoids a needless resample step." },
    ],
    comparison: [
      { feature: "Content", sourceValue: "Video + multiple audio and subtitle tracks", targetValue: "One stereo audio track" },
      { feature: "Typical audio codec", sourceValue: "AC-3, DTS, FLAC, AAC or Opus", targetValue: "MPEG-1 Layer III (LAME)" },
      { feature: "Channels", sourceValue: "Stereo up to 7.1", targetValue: "Mono or stereo" },
      { feature: "Size of a 2-hour film", sourceValue: "≈ 2-20 GB", targetValue: "≈ 170 MB at 192 kbps" },
      { feature: "Plays in car stereos and phones", sourceValue: "Rarely without extra apps", targetValue: "Universal" },
    ],
    tips: [
      "An MKV can contain several audio languages or a director's commentary. Only one track is extracted, normally the main one; if you get the wrong language, remux the file so the track you want comes first.",
      "Each file can be up to 1 GB. Full Blu-ray remuxes are often larger, so trim or split very long MKVs before converting.",
      "If dialogue sounds quiet after the stereo downmix (common with DTS and AC-3 movies, where speech sits in the center channel), raise the volume setting slightly.",
    ],
    faqs: [
      { q: "Is MKV to MP3 conversion free?", a: "Yes. There is no account, no watermark and no limit on how many MKV files you convert per day. Each file can be up to 1 GB." },
      { q: "Will the MP3 sound as good as the MKV soundtrack?", a: "At 256-320 kbps stereo it sounds very close for normal listening. You do lose the surround channels and, if the source was FLAC or DTS-HD, the lossless quality, because MP3 is a lossy stereo format." },
      { q: "Can it handle MKV files with DTS or Dolby audio?", a: "Yes. FFmpeg decodes AC-3, E-AC-3, DTS and TrueHD tracks inside the browser before encoding them to MP3." },
      { q: "Which audio track is used if my MKV has several?", a: "The converter extracts one track, normally the primary one. There is no track picker, so files with many languages may need remuxing first." },
      { q: "Is my MKV file uploaded to a server?", a: "No. The whole conversion runs locally with WebAssembly. Your movie or recording stays on your computer or phone the entire time." },
    ],
    dropzoneHeadline: "Drop your MKV file here to extract MP3",
    dropzoneSubheadline: "AC-3 / DTS / FLAC / AAC → stereo MP3 up to 320 kbps • Processed on your device",
  },
  {
    slug: "avi-to-mp3",
    from: "avi",
    to: "mp3",
    metaTitle: "AVI to MP3 Converter – Free, No Upload",
    metaDescription:
      "Convert AVI to MP3 free in your browser. Pull MP3, PCM or AC-3 audio out of old DivX, Xvid and digital camera AVI clips in seconds. Files are never uploaded.",
    h1: "Convert AVI to MP3 Online Free",
    subtitle:
      "Save the audio from old DivX and Xvid downloads, camcorder clips and early digital camera videos as an MP3 you can play anywhere.",
    badge: "Video to Audio",
    keywords: ["avi to mp3", "avi to mp3 converter", "convert avi to mp3", "extract audio from avi", "avi audio extractor"],
    directAnswer: {
      question: "How do I convert AVI to MP3 for free?",
      answer:
        "Drag the .avi file into BrowserConvert, leave MP3 selected and pick 192 kbps. FFmpeg in your browser reads the audio stream, whether it is MP3, uncompressed PCM or AC-3, and encodes a clean MP3 while discarding the DivX, Xvid or Motion JPEG video. The file stays on your device throughout.",
    },
    intro: [
      "AVI is Microsoft's 1992 video container, and it is still everywhere in old archives: DivX and Xvid movies from the 2000s, clips from Canon, Nikon and Kodak point-and-shoot cameras, and captures from early webcams and TV cards. The audio inside varies a lot. Downloads usually hold MP3 or AC-3, while camera clips often store uncompressed PCM, sometimes in mono at a low sample rate.",
      "Converting AVI to MP3 rescues the sound from those files in a format modern phones and media players accept without codec packs. It is handy for family videos where the voices matter more than the grainy picture, and for keeping the soundtrack of an old music video collection without the bulky video.",
    ],
    whyConvert: [
      { title: "Save voices from family videos", text: "Old camera AVIs capture birthdays and holidays. An MP3 copy of the audio is easy to share in a message or keep alongside photos." },
      { title: "Skip codec packs", text: "Many AVIs need DivX or Xvid codecs on modern systems. The extracted MP3 opens natively on Windows, macOS, iOS and Android." },
      { title: "Shrink camera clips", text: "Motion JPEG AVIs from early digital cameras are huge. The audio alone is a tiny fraction of the size." },
    ],
    settings: [
      { label: "Bitrate", value: "192 kbps", why: "Most DivX/Xvid AVIs carry 128-192 kbps MP3 audio, so 192 kbps avoids adding further loss." },
      { label: "Channels", value: "Mono for camera clips", why: "Point-and-shoot cameras usually recorded a single microphone. Mono keeps the same sound at half the size." },
      { label: "Bitrate (camera clips)", value: "96-128 kbps", why: "Low sample-rate PCM from old cameras gains nothing from 320 kbps; 96-128 kbps captures all of it." },
      { label: "Channels (DVD rips)", value: "Stereo", why: "AVIs with 5.1 AC-3 audio must be folded to two channels for MP3." },
    ],
    comparison: [
      { feature: "Content", sourceValue: "Video (DivX, Xvid, MJPEG) + audio", targetValue: "Audio only" },
      { feature: "Typical audio codec", sourceValue: "MP3, PCM or AC-3", targetValue: "MP3 (LAME)" },
      { feature: "Size of a 3-min camera clip", sourceValue: "≈ 30-300 MB", targetValue: "≈ 2-3 MB at 128 kbps" },
      { feature: "Needs extra codecs", sourceValue: "Often on modern systems", targetValue: "Never" },
      { feature: "Best for", sourceValue: "Legacy video archives", targetValue: "Listening, sharing, editing" },
    ],
    tips: [
      "If the AVI already contains MP3 audio, the converter still re-encodes it. Choose a bitrate equal to or above the original (192 kbps is safe) to keep the extra loss inaudible.",
      "Some very old camera AVIs use 8-bit or ADPCM audio that hisses. Lowering the volume slightly does not remove hiss, but it can stop clipping when the original was recorded too hot.",
      "Use trim start and end to cut the shaky first seconds of a home video so the MP3 starts right where people begin talking.",
    ],
    faqs: [
      { q: "Is AVI to MP3 conversion free?", a: "Yes, completely. No sign-up, no watermark and no daily cap. You can drop a whole folder of AVIs and download the MP3s as one ZIP." },
      { q: "Does converting AVI to MP3 reduce quality?", a: "If the AVI holds PCM audio, a 192 kbps MP3 is practically indistinguishable for voices. If it already holds MP3 or AC-3, re-encoding adds a small, usually inaudible loss." },
      { q: "My AVI won't play on my Mac. Can I still extract the audio?", a: "Usually yes. Even when QuickTime cannot open an AVI because of the video codec, FFmpeg can typically still read the audio stream and convert it." },
      { q: "Can I convert many old camera videos at once?", a: "Yes. Select or drop all of them together; each file can be up to 1 GB and everything comes back in a single ZIP." },
      { q: "Are my home videos uploaded anywhere?", a: "No. BrowserConvert processes the AVI inside your browser with WebAssembly, so private family recordings never leave your device." },
    ],
    dropzoneHeadline: "Drop your AVI file here to extract MP3",
    dropzoneSubheadline: "MP3 / PCM / AC-3 audio → MP3 up to 320 kbps • Processed on your device",
  },
  {
    slug: "wmv-to-mp3",
    from: "wmv",
    to: "mp3",
    metaTitle: "WMV to MP3 Converter – Free, No Upload",
    metaDescription:
      "Convert WMV to MP3 free in your browser. Turn the WMA audio in Windows Movie Maker projects and old Windows videos into MP3 for any device. No upload required.",
    h1: "Convert WMV to MP3 Online Free",
    subtitle:
      "Extract the WMA soundtrack from Windows Media Video files and save it as an MP3 that plays on iPhone, Mac, Android and in the car.",
    badge: "Video to Audio",
    keywords: ["wmv to mp3", "wmv to mp3 converter", "convert wmv to mp3", "extract audio from wmv", "windows media video to mp3"],
    directAnswer: {
      question: "How can I convert WMV to MP3 on a Mac, PC or phone?",
      answer:
        "Open BrowserConvert in any modern browser, drop the .wmv file in and keep MP3 at 192 kbps. FFmpeg decodes the Windows Media Audio track inside the file and re-encodes it to MP3 on your device, so it works the same on macOS, Windows, iPhone and Android with nothing uploaded.",
    },
    intro: [
      "WMV was the default video format of the Windows XP and Vista era. Windows Movie Maker exported to it, many church services, school recordings and corporate training videos were published as WMV, and plenty of camcorder software saved clips that way. Its audio is almost always Windows Media Audio (WMA), a codec that Apple devices, Android music apps and most car stereos never supported.",
      "Converting WMV to MP3 decodes that WMA track and rewrites it as MP3, so a sermon, presentation or old slideshow soundtrack can be played on today's devices. Since WMV videos tend to be low resolution, the audio is often the most valuable part anyway.",
    ],
    whyConvert: [
      { title: "Play on Apple devices", text: "iPhone, iPad and Mac cannot play WMA audio natively. MP3 opens in Music, Files and QuickTime." },
      { title: "Archive sermons and lectures", text: "Talks distributed as WMV years ago become small MP3s that are easy to put in a podcast feed or share by email." },
      { title: "Reuse Movie Maker projects", text: "Rescue the narration or music from old Windows Movie Maker exports when the original project files are long gone." },
    ],
    settings: [
      { label: "Bitrate", value: "128-192 kbps", why: "WMV audio is commonly WMA at 64-128 kbps; going higher than 192 kbps just makes a bigger file." },
      { label: "Channels", value: "Mono for talks", why: "Lecture and sermon WMVs are single-microphone recordings, so mono halves the size with no loss." },
      { label: "Sample rate", value: "44,100 Hz", why: "WMA in WMV is usually 44.1 kHz already; set it explicitly if your MP3 player is picky about odd rates like 32 kHz." },
    ],
    comparison: [
      { feature: "Content", sourceValue: "Video (WMV7/8/9, VC-1) + audio", targetValue: "Audio only" },
      { feature: "Audio codec", sourceValue: "WMA Standard or WMA Pro", targetValue: "MP3 (LAME)" },
      { feature: "Container", sourceValue: "ASF (Advanced Systems Format)", targetValue: "MP3 with ID3 support" },
      { feature: "Native on iPhone and Mac", sourceValue: "No", targetValue: "Yes" },
      { feature: "Size of a 1-hour talk", sourceValue: "≈ 300 MB-2 GB", targetValue: "≈ 58 MB at 128 kbps" },
    ],
    tips: [
      "WMV files bought or rented from old online stores may be DRM-protected. Those cannot be decoded by FFmpeg and will fail to convert; this is expected.",
      "Low-bitrate WMA (32-64 kbps) already sounds thin. Converting at 128 kbps keeps it as is; higher bitrates will not restore the missing detail.",
      "Long sermon recordings often have silence before the service starts. Set a trim start time to skip it.",
    ],
    faqs: [
      { q: "Is WMV to MP3 conversion free?", a: "Yes. No account, no watermark and no limit on the number of files. Each WMV can be up to 1 GB." },
      { q: "Will converting WMV to MP3 lower the audio quality?", a: "Both WMA and MP3 are lossy, so there is a slight generational loss. At 128-192 kbps it is not noticeable for speech and very hard to hear for music." },
      { q: "Can I convert WMV to MP3 on a Mac without installing software?", a: "Yes. BrowserConvert runs in Safari, Chrome, Firefox or Edge on macOS and needs no Windows Media components or plugins." },
      { q: "Why does my WMV fail to convert?", a: "The most common reason is DRM protection from an old store or rental service. Unprotected WMV files from Movie Maker, cameras and websites convert normally." },
      { q: "Is the WMV uploaded to your servers?", a: "No. Your file is decoded and converted in the browser tab on your own device. Nothing is sent to BrowserConvert or anyone else." },
    ],
    dropzoneHeadline: "Drop your WMV file here to extract MP3",
    dropzoneSubheadline: "WMA audio → MP3 up to 320 kbps • Processed on your device",
  },
  {
    slug: "flv-to-mp3",
    from: "flv",
    to: "mp3",
    metaTitle: "FLV to MP3 Converter – Free, No Upload",
    metaDescription:
      "Convert FLV to MP3 free in your browser. Extract MP3, AAC or Nellymoser audio from old Flash videos and saved live streams with no Flash and no uploading.",
    h1: "Convert FLV to MP3 Online Free",
    subtitle:
      "Flash is gone, but your FLV files are not. Pull the audio out of old Flash videos and stream recordings and keep it as a modern MP3.",
    badge: "Video to Audio",
    keywords: ["flv to mp3", "flv to mp3 converter", "convert flv to mp3", "flash video to mp3", "extract audio from flv"],
    directAnswer: {
      question: "How do I convert FLV to MP3 now that Flash is discontinued?",
      answer:
        "You do not need Flash. Drop the .flv file into BrowserConvert and choose MP3 at 128-192 kbps. FFmpeg compiled to WebAssembly reads the MP3, AAC, Nellymoser or Speex audio track directly, drops the Sorenson, VP6 or H.264 video and saves an MP3 in your browser without uploading anything.",
    },
    intro: [
      "FLV was the format behind almost every web video between 2005 and 2015, from early video sites and e-learning courses to webcam chats and RTMP live streams that OBS or streaming tools saved to disk. Since Adobe ended Flash Player in 2020, many of these files no longer open in a browser, and some players struggle with the older Sorenson Spark or On2 VP6 video codecs.",
      "The audio, though, is usually easy to recover. Most FLVs carry MP3 or AAC, while older webcam and voice chat recordings may use Nellymoser or Speex, which almost nothing plays today. Converting FLV to MP3 turns all of these into a normal audio file you can keep, edit or share.",
    ],
    whyConvert: [
      { title: "Rescue Flash-era archives", text: "Old course videos, interviews and music clips saved as FLV become playable again as MP3 without any Flash software." },
      { title: "Convert obscure codecs", text: "Nellymoser and Speex audio from Flash webcam and chat recordings are unsupported by modern players. MP3 fixes that." },
      { title: "Keep audio from stream recordings", text: "RTMP streams saved as FLV can be turned into MP3 for podcast clips, highlight reels or transcription." },
    ],
    settings: [
      { label: "Bitrate", value: "128 kbps", why: "Most FLV audio was encoded at 64-128 kbps MP3 or AAC to save bandwidth, so 128 kbps keeps everything that is there." },
      { label: "Bitrate (music videos)", value: "192 kbps", why: "Higher-quality FLV music uploads used AAC at up to 160 kbps; 192 kbps MP3 avoids extra loss." },
      { label: "Sample rate", value: "44,100 Hz", why: "Flash audio often used 22,050 Hz or odd rates such as 11,025 Hz. Setting 44,100 Hz gives an MP3 every player handles." },
      { label: "Channels", value: "Mono for webcam recordings", why: "Nellymoser and Speex streams are mono by design; stereo would only double the size." },
    ],
    comparison: [
      { feature: "Content", sourceValue: "Video (Sorenson, VP6, H.264) + audio", targetValue: "Audio only" },
      { feature: "Audio codec", sourceValue: "MP3, AAC, Nellymoser or Speex", targetValue: "MP3 (LAME)" },
      { feature: "Browser playback today", sourceValue: "Not supported (Flash removed)", targetValue: "Supported everywhere" },
      { feature: "Size of a 5-min clip", sourceValue: "≈ 15-100 MB", targetValue: "≈ 4.8 MB at 128 kbps" },
      { feature: "Best for", sourceValue: "Legacy web video", targetValue: "Archiving, listening, editing" },
    ],
    tips: [
      "Many FLVs already contain MP3 audio. The converter re-encodes it rather than copying, so match or exceed the original bitrate to avoid audible loss.",
      "Partially downloaded FLVs often lack an index and may stop early. Try converting anyway; FFmpeg can usually read the audio up to the point where the file was cut.",
      "Choosing 320 kbps for a 64 kbps Flash soundtrack only makes the file bigger. The original detail cannot be restored.",
    ],
    faqs: [
      { q: "Is FLV to MP3 conversion free?", a: "Yes. BrowserConvert is free, with no sign-up, no watermark and no daily limit. Files up to 1 GB each are accepted." },
      { q: "Will the MP3 sound worse than the FLV?", a: "FLV audio is already lossy, so re-encoding adds a tiny loss. At the same or a higher bitrate than the original, you will not hear a difference." },
      { q: "Do I need Flash Player installed?", a: "No. FFmpeg reads the FLV container directly, so the conversion works in any current browser on desktop or mobile." },
      { q: "Can it convert FLV files from old webcam chats?", a: "Yes. Nellymoser and Speex audio tracks are decoded and saved as MP3. Expect telephone-like quality, because those codecs were designed for low-bandwidth voice." },
      { q: "Are my FLV files uploaded?", a: "No. Everything happens inside your browser with WebAssembly. The file stays on your device and is never sent to a server." },
    ],
    dropzoneHeadline: "Drop your FLV file here to extract MP3",
    dropzoneSubheadline: "MP3 / AAC / Nellymoser / Speex → MP3 • Processed on your device",
  },
  {
    slug: "3gp-to-mp3",
    from: "3gp",
    to: "mp3",
    metaTitle: "3GP to MP3 Converter – Free, No Upload",
    metaDescription:
      "Convert 3GP to MP3 free in your browser. Decode AMR or AAC audio from old phone videos and voice recordings into MP3 that plays anywhere. No upload, no sign-up.",
    h1: "Convert 3GP to MP3 Online Free",
    subtitle:
      "Recover the sound from old Nokia, Sony Ericsson and early Android phone videos and voice notes, and save it as a regular MP3.",
    badge: "Video to Audio",
    keywords: ["3gp to mp3", "3gp to mp3 converter", "convert 3gp to mp3", "amr 3gp to mp3", "extract audio from 3gp"],
    directAnswer: {
      question: "How do I convert a 3GP phone video to MP3?",
      answer:
        "Drop the .3gp file into BrowserConvert, select MP3, set Channels to Mono, Sample rate to 22,050 Hz and Bitrate to 64 kbps. FFmpeg decodes the AMR or AAC audio inside the phone video and writes a small MP3 right in your browser, without uploading the file anywhere.",
    },
    intro: [
      "3GP is the video format of the feature-phone era. Nokia, Sony Ericsson, Samsung and early Android phones saved camera videos and voice recordings as 3GP, and MMS video messages were sent in it. To fit on tiny memory cards and slow networks, the audio was usually AMR-NB, a speech codec that records mono sound at just 8 kHz, or low-bitrate AAC on later models.",
      "Most current music players and editing apps will not open AMR at all, which is why old 3GP clips often play silently or not at all on a modern computer. Converting 3GP to MP3 decodes that track into a format everything supports, so the voices in those early clips are easy to keep and share.",
    ],
    whyConvert: [
      { title: "Hear old phone videos again", text: "AMR audio in 3GP clips is unsupported by many players on Windows, Mac and iPhone. MP3 plays everywhere." },
      { title: "Save voice memos and MMS clips", text: "Recordings of family members, early concerts or messages from old phones become a format you can archive safely." },
      { title: "Transcribe or edit speech", text: "Transcription services and audio editors accept MP3 but rarely AMR-NB or AMR-WB." },
    ],
    settings: [
      { label: "Channels", value: "Mono", why: "AMR is a mono codec, and phone microphones of that era were mono. Stereo would only double the file size." },
      { label: "Sample rate", value: "22,050 Hz", why: "AMR-NB is 8 kHz and AMR-WB 16 kHz. Upsampling to 22,050 Hz gives an MP3 every player accepts without wasting space." },
      { label: "Bitrate", value: "64 kbps", why: "AMR-NB tops out at 12.2 kbps, so 64 kbps MP3 captures everything with plenty of headroom." },
      { label: "Bitrate (AAC 3GP)", value: "128 kbps", why: "Later smartphones stored AAC audio in 3GP at 44.1 kHz; use 128 kbps and the original sample rate for those." },
    ],
    comparison: [
      { feature: "Content", sourceValue: "Low-res video (H.263, MPEG-4) + audio", targetValue: "Audio only" },
      { feature: "Audio codec", sourceValue: "AMR-NB, AMR-WB or AAC", targetValue: "MP3 (LAME)" },
      { feature: "Audio sample rate", sourceValue: "8-16 kHz (AMR), up to 48 kHz (AAC)", targetValue: "22,050-48,000 Hz" },
      { feature: "Plays on modern PCs and iPhone", sourceValue: "Often not (AMR)", targetValue: "Yes" },
      { feature: "Size of a 1-min clip", sourceValue: "≈ 1-5 MB", targetValue: "≈ 0.5 MB at 64 kbps" },
    ],
    tips: [
      "An MP3 made from AMR audio will still sound like a phone call. The 8 kHz source has no high frequencies to recover, so a high bitrate does not help.",
      "Old 3GP clips are often quiet. Raise the volume setting a little, but stop before voices start to distort.",
      "Copied a whole phone folder of 3GPs? Drop them all at once and get every MP3 back in a single ZIP.",
    ],
    faqs: [
      { q: "Is 3GP to MP3 conversion free?", a: "Yes. There is no sign-up, no watermark and no daily limit, and batch conversion of many clips is included." },
      { q: "Will the MP3 sound better than the 3GP?", a: "No. Conversion keeps the quality that is there but cannot add detail the phone never recorded. AMR audio stays narrowband speech quality." },
      { q: "Why does my 3GP play without sound on my computer?", a: "Your player probably lacks an AMR decoder. BrowserConvert's FFmpeg engine includes one, so the MP3 output will have audible sound." },
      { q: "Does it work for .3g2 files too?", a: "BrowserConvert officially accepts .3gp. Files with a .3g2 extension use a very similar structure, but they are not on the supported input list." },
      { q: "Are my old phone videos uploaded?", a: "No. The 3GP file is processed entirely in your browser with WebAssembly and never leaves your device." },
    ],
    dropzoneHeadline: "Drop your 3GP file here to extract MP3",
    dropzoneSubheadline: "AMR / AAC phone audio → MP3 • Processed on your device",
  },
  {
    slug: "mp4-to-wav",
    from: "mp4",
    to: "wav",
    metaTitle: "MP4 to WAV Converter – Free, No Upload",
    metaDescription:
      "Convert MP4 to WAV free in your browser. Decode the AAC track of any MP4 into 16-bit PCM WAV for DAWs, transcription and video editors. Nothing is uploaded.",
    h1: "Convert MP4 to WAV Online Free",
    subtitle:
      "Extract the audio from MP4 videos as uncompressed 16-bit WAV, ready for audio editors, sample libraries and transcription tools.",
    badge: "Video to Audio",
    keywords: ["mp4 to wav", "mp4 to wav converter", "convert mp4 to wav", "extract wav from mp4", "mp4 audio to wav"],
    directAnswer: {
      question: "How do I convert MP4 to WAV without losing quality?",
      answer:
        "Drop the .mp4 into BrowserConvert, choose WAV and keep the sample rate on Original. The AAC audio is decoded to 16-bit PCM, so no further compression is added after the MP4's own encoding. The video is ignored and the WAV is created in your browser, with nothing uploaded.",
    },
    intro: [
      "MP4 is the format phones, cameras, screen recorders and video sites use by default, and its audio track is nearly always AAC. AAC is fine for playback, but audio editors, sampler software, some transcription engines and broadcast workflows prefer WAV because it is uncompressed, starts exactly on the first sample and decodes instantly while scrubbing.",
      "Converting MP4 to WAV turns that AAC track into plain 16-bit PCM. Nothing is compressed again, so the WAV is a faithful copy of the MP4's audio as it was encoded. Expect a much larger file than the AAC alone: about 10.1 MB per minute at 44.1 kHz stereo, or roughly 11 MB at 48 kHz.",
    ],
    whyConvert: [
      { title: "Edit in a DAW", text: "Pro Tools, Logic, Ableton and Audacity handle WAV without decoding overhead, which keeps waveform editing and scrubbing responsive." },
      { title: "Better input for transcription", text: "Speech-to-text tools and subtitle software often accept WAV more reliably than MP4 video, and PCM avoids another lossy pass." },
      { title: "Sampling and remixing", text: "Producers grab audio from video clips as WAV so the sample is not degraded again before processing." },
      { title: "Sync in video editors", text: "Separate WAV files from camera MP4s are easy to align and clean up in audio-post software." },
    ],
    settings: [
      { label: "Sample rate", value: "Original (usually 48 kHz)", why: "Video audio is normally 48 kHz. Keeping it avoids resampling and keeps the WAV in sync with the video timeline." },
      { label: "Channels", value: "Original", why: "Keep stereo for music and ambience; choose Mono only for single-mic interviews to halve the size." },
      { label: "Sample rate (CD / music apps)", value: "44,100 Hz", why: "Pick 44.1 kHz if the WAV is headed for a CD project or an app that expects CD-standard audio." },
    ],
    comparison: [
      { feature: "Content", sourceValue: "Video (H.264/HEVC) + audio", targetValue: "Audio only" },
      { feature: "Audio encoding", sourceValue: "AAC (lossy)", targetValue: "16-bit PCM (uncompressed)" },
      { feature: "Audio size per minute", sourceValue: "≈ 1-2 MB (AAC track)", targetValue: "≈ 10.1 MB at 44.1 kHz, ≈ 11 MB at 48 kHz" },
      { feature: "Further compression loss", sourceValue: "—", targetValue: "None added" },
      { feature: "Best for", sourceValue: "Watching and sharing", targetValue: "Editing, sampling, transcription" },
    ],
    tips: [
      "WAV does not improve the sound. It preserves the AAC audio exactly as decoded, including any artifacts already in the MP4.",
      "BrowserConvert writes 16-bit PCM WAV. That covers editing, transcription and CD use; projects that specifically require 24-bit or 32-bit float WAV need another tool.",
      "A long recording becomes a big WAV (a one-hour talk is around 600 MB). Use trim to export only the section you need.",
    ],
    faqs: [
      { q: "Is MP4 to WAV conversion free?", a: "Yes. No account, no watermark and no daily limit. Each MP4 can be up to 1 GB, and multiple files download together as a ZIP." },
      { q: "Is the WAV higher quality than the audio in the MP4?", a: "No. The WAV is a lossless copy of the decoded AAC track, so it matches the MP4's audio exactly. It cannot restore detail that AAC compression removed." },
      { q: "Why is the WAV so much bigger than the MP4's audio?", a: "WAV stores every sample uncompressed. A minute of 16-bit 44.1 kHz stereo is about 10.1 MB, while the same minute of AAC is about 1-2 MB." },
      { q: "Can I convert iPhone or Android MP4 videos to WAV?", a: "Yes, directly on the phone. The converter runs in iOS Safari and Android Chrome; very long videos convert faster on a computer." },
      { q: "Is my MP4 uploaded to a server?", a: "No. The audio is decoded and written to WAV inside your browser. Your video never leaves your device." },
    ],
    dropzoneHeadline: "Drop your MP4 file here to extract WAV",
    dropzoneSubheadline: "AAC audio → 16-bit PCM WAV • Processed on your device",
  },
  {
    slug: "mp4-to-m4a",
    from: "mp4",
    to: "m4a",
    metaTitle: "MP4 to M4A Converter – Free, No Upload",
    metaDescription:
      "Convert MP4 to M4A free in your browser. Save the soundtrack of any MP4 video as an AAC audio file for iTunes, Apple Music and iPhone ringtones. No uploads.",
    h1: "Convert MP4 to M4A Online Free",
    subtitle:
      "Turn MP4 videos into audio-only M4A files that Apple Music, iTunes, iPhone and Android play natively, at a fraction of the size.",
    badge: "Video to Audio",
    keywords: ["mp4 to m4a", "mp4 to m4a converter", "convert mp4 to m4a", "mp4 video to m4a audio", "extract m4a from mp4"],
    directAnswer: {
      question: "How do I convert MP4 to M4A?",
      answer:
        "Drop the .mp4 file into BrowserConvert, select M4A and choose 192 or 256 kbps. The browser decodes the video's audio and encodes a new AAC track in an MP4 audio container with the .m4a extension, leaving the video behind. The whole process runs on your device and nothing is uploaded.",
    },
    intro: [
      "MP4 and M4A are built on the same MPEG-4 container. The difference is that an .m4a file holds only audio, which tells Apple Music, iTunes, the iPhone Files app and car systems to treat it as a song or audiobook rather than a video. People convert MP4 to M4A to move a recorded performance, lecture or video soundtrack into their music library without the bulk of the video.",
      "BrowserConvert re-encodes the audio with FFmpeg's AAC encoder instead of copying the original track, so you can pick the bitrate, trim the clip and adjust the volume on the way. Because both sides are AAC, a bitrate at or above the source (192-256 kbps) keeps the result sounding the same as the video.",
    ],
    whyConvert: [
      { title: "Add videos to your music library", text: "An audio-only M4A shows up as a track in Apple Music and iTunes, with normal playback and playlist support." },
      { title: "Make an iPhone ringtone base", text: "Trim the part of a video you want, export it as M4A and use it as the starting point for a ringtone in GarageBand." },
      { title: "Smaller files for listening", text: "A 10-minute 1080p MP4 of 150 MB or more becomes an M4A of about 14 MB at 192 kbps." },
    ],
    settings: [
      { label: "Bitrate", value: "192 kbps", why: "Phone and camera MP4s usually record AAC at 128-192 kbps, so 192 kbps keeps the re-encode transparent." },
      { label: "Bitrate (music)", value: "256 kbps", why: "For concert clips or music videos, 256 kbps matches the quality level Apple uses for its own music downloads." },
      { label: "Sample rate", value: "Original", why: "MP4 audio is normally 44.1 or 48 kHz, both of which M4A supports without conversion." },
      { label: "Trim", value: "Start / end seconds", why: "Cut intros and outros so the M4A starts exactly where the song or talk begins." },
    ],
    comparison: [
      { feature: "Content", sourceValue: "Video + AAC audio", targetValue: "AAC audio only" },
      { feature: "Container", sourceValue: "MPEG-4 Part 14 (.mp4)", targetValue: "MPEG-4 audio (.m4a)" },
      { feature: "Opens in Apple Music as a song", sourceValue: "No, imported as a video", targetValue: "Yes" },
      { feature: "Size of 10 min (1080p)", sourceValue: "≈ 100-600 MB", targetValue: "≈ 14 MB at 192 kbps" },
      { feature: "Best for", sourceValue: "Watching video", targetValue: "Music library, audiobooks, ringtones" },
    ],
    tips: [
      "The output is AAC, not Apple Lossless (ALAC). If you need a lossless copy of the audio, choose FLAC or WAV instead.",
      "Renaming .mp4 to .m4a sometimes works but keeps the video inside. Converting creates a true audio-only file that players handle correctly.",
      "Converting at a bitrate below the source (for example 96 kbps from a 192 kbps video) is fine for spoken word but will soften music.",
    ],
    faqs: [
      { q: "Is MP4 to M4A conversion free?", a: "Yes. There is no sign-up, no watermark and no daily limit. Files up to 1 GB are supported, and batches download as one ZIP." },
      { q: "Does converting MP4 to M4A lose quality?", a: "The audio is re-encoded from AAC to AAC, which adds a very small loss. At 192 kbps or more it is inaudible for nearly all listeners." },
      { q: "Is the M4A file lossless?", a: "No. BrowserConvert writes AAC audio into the M4A container, not Apple Lossless. Pick FLAC or WAV output if you need lossless." },
      { q: "Will the M4A work on Android and Windows?", a: "Yes. AAC in M4A plays in Android's default players, Windows Media Player, VLC and every major browser." },
      { q: "Is my MP4 uploaded anywhere?", a: "No. BrowserConvert decodes and encodes the audio inside your browser tab, so the video stays private on your device." },
    ],
    dropzoneHeadline: "Drop your MP4 file here to create M4A",
    dropzoneSubheadline: "MP4 video → AAC M4A up to 320 kbps • Processed on your device",
  },
  {
    slug: "mov-to-wav",
    from: "mov",
    to: "wav",
    metaTitle: "MOV to WAV Converter – Free, No Upload",
    metaDescription:
      "Convert MOV to WAV free in your browser. Extract iPhone, QuickTime or camera audio from MOV files as 16-bit PCM WAV for editing and transcription. No upload.",
    h1: "Convert MOV to WAV Online Free",
    subtitle:
      "Pull the audio out of iPhone videos, QuickTime screen recordings and camera MOV files as an uncompressed WAV for any editor.",
    badge: "Video to Audio",
    keywords: ["mov to wav", "mov to wav converter", "convert mov to wav", "quicktime to wav", "iphone video to wav"],
    directAnswer: {
      question: "How do I convert a MOV file to WAV?",
      answer:
        "Drop the .mov file into BrowserConvert, choose WAV and keep the sample rate on Original. FFmpeg decodes the AAC, PCM or ALAC audio in the QuickTime file and writes 16-bit PCM WAV, ignoring the HEVC, H.264 or ProRes video. It all runs in your browser on Mac, Windows, iPhone or Android.",
    },
    intro: [
      "MOV is Apple's QuickTime container. iPhones record video to it, macOS screen recordings land on the desktop as MOV, and many cameras and recorders use it for ProRes or H.264 footage. iPhone clips store AAC audio, while professional cameras and external recorders often write uncompressed or 24-bit PCM, and some Apple workflows use ALAC.",
      "Converting MOV to WAV gives you a standalone audio file that every editor, DAW and transcription service accepts, which is useful when you recorded an interview or a voiceover on an iPhone or need the sound from a screen recording. iPhone 4K videos are huge, so a WAV of a five-minute clip at about 55 MB is far easier to send than the original.",
    ],
    whyConvert: [
      { title: "Use iPhone audio in an editor", text: "Interviews, rehearsals and voiceovers filmed on an iPhone become WAV files that drop straight into Audacity, Logic, Premiere or DaVinci Resolve." },
      { title: "Transcribe screen recordings", text: "QuickTime screen recordings of meetings or tutorials can be turned into WAV for speech-to-text tools that reject video." },
      { title: "Separate camera audio", text: "Get the scratch audio from camera MOV files as WAV for syncing with a separate recorder." },
    ],
    settings: [
      { label: "Sample rate", value: "Original (44.1 or 48 kHz)", why: "iPhone and camera audio is usually 44.1 or 48 kHz. Keeping it preserves sync with the video and avoids resampling." },
      { label: "Channels", value: "Original", why: "iPhones record stereo; keep it for ambience and music, or choose Mono for a single speaker to halve the size." },
      { label: "Volume", value: "Default unless quiet", why: "Phone recordings of distant speakers can be low. A modest boost helps, but too much can clip the 16-bit WAV." },
    ],
    comparison: [
      { feature: "Content", sourceValue: "Video (HEVC, H.264, ProRes) + audio", targetValue: "Audio only" },
      { feature: "Audio encoding", sourceValue: "AAC, PCM or ALAC", targetValue: "16-bit PCM" },
      { feature: "Size of 5 min", sourceValue: "≈ 300 MB-2 GB (4K)", targetValue: "≈ 55 MB at 48 kHz stereo" },
      { feature: "Opens in any DAW or editor", sourceValue: "Depends on video codec", targetValue: "Yes" },
      { feature: "Best for", sourceValue: "Recording and video editing", targetValue: "Audio editing, transcription, archiving" },
    ],
    tips: [
      "Converting an iPhone MOV's AAC audio to WAV keeps the sound exactly as it is but cannot improve it. The benefit is compatibility and editing, not quality.",
      "BrowserConvert's WAV output is 16-bit. Camera MOVs with 24-bit PCM will be reduced to 16-bit, which is fine for dialogue and most music but not ideal for heavy post-production.",
      "4K iPhone clips can exceed 1 GB within a few minutes. Trim on the phone first or split long recordings to stay under the 1 GB per-file limit.",
    ],
    faqs: [
      { q: "Is MOV to WAV conversion free?", a: "Yes. There is no sign-up, no watermark and no daily cap. You can convert several MOV files at once and download a ZIP." },
      { q: "Does converting MOV to WAV keep full quality?", a: "For AAC audio from iPhones, yes: the WAV is a lossless copy of the decoded track. For 24-bit PCM from pro cameras, the output is reduced to 16-bit." },
      { q: "Can I convert MOV to WAV on my iPhone?", a: "Yes. Open BrowserConvert in Safari, pick the video from Photos or Files, and save the WAV to Files. Long 4K clips are quicker on a computer." },
      { q: "Will Live Photos or slow-motion videos work?", a: "Slow-motion MOVs convert normally if they include sound. Live Photo videos are short MOV clips, and many contain only a second or two of audio." },
      { q: "Is my MOV file uploaded anywhere?", a: "No. The audio is extracted inside your browser using WebAssembly, so personal iPhone videos never leave your device." },
    ],
    dropzoneHeadline: "Drop your MOV file here to extract WAV",
    dropzoneSubheadline: "AAC / PCM / ALAC audio → 16-bit WAV • Processed on your device",
  },
  {
    slug: "video-to-mp3",
    from: "video",
    to: "mp3",
    metaTitle: "Video to MP3 Converter – Free, No Upload",
    metaDescription:
      "Extract audio from any video as MP3, free in your browser. Works with MP4, MOV, MKV, WEBM, AVI, WMV, FLV, 3GP and TS files up to 1 GB. Nothing is ever uploaded.",
    h1: "Video to MP3 Converter – Extract Audio from Any Video",
    subtitle:
      "One tool for every video file you have: phone clips, screen recordings, movie rips and old Flash or camcorder videos, saved as MP3 on your own device.",
    badge: "Video to Audio",
    keywords: ["video to mp3", "video to mp3 converter", "extract audio from video", "convert video to mp3", "video to audio converter"],
    directAnswer: {
      question: "How do I extract audio from a video as MP3?",
      answer:
        "Drop any MP4, MOV, MKV, WEBM, AVI, WMV, FLV, 3GP or TS file into BrowserConvert, keep MP3 as the output and choose 192 kbps (320 kbps for music). FFmpeg running in your browser reads the audio track, skips the video and saves an MP3. Files up to 1 GB work, and nothing is uploaded.",
    },
    intro: [
      "Most videos are really two things in one file: a picture stream such as H.264, HEVC, VP9 or AV1, and a separate audio stream. Depending on where the video came from, that audio might be AAC (phones, cameras, MP4 downloads), Opus (browser screen recordings in WebM), AC-3 or DTS (movie rips in MKV), WMA (old Windows videos), AMR (feature-phone 3GP clips) or MP2 and AC-3 (TV recordings in TS). This hub page accepts all of them.",
      "Extracting the audio as MP3 means one result that plays in every car, speaker, phone and editing app, regardless of what was inside the original. BrowserConvert decodes the soundtrack with FFmpeg compiled to WebAssembly and never touches the video frames, so even large files finish quickly and you keep full control of bitrate, channels, volume and trim points.",
    ],
    whyConvert: [
      { title: "Listen without the screen", text: "Lectures, podcasts filmed on video, sermons and concert clips are easier to enjoy as audio on a commute or a run." },
      { title: "One format for mixed sources", text: "Drop a batch of MP4, MOV, MKV and WEBM files together and get consistent MP3s back in a single ZIP." },
      { title: "Feed transcription and editing tools", text: "Speech-to-text services and audio editors work faster with a small MP3 than with a multi-gigabyte video." },
      { title: "Free up storage", text: "Audio at 192 kbps takes about 1.44 MB per minute, typically a small fraction of the original video." },
    ],
    settings: [
      { label: "Bitrate (speech)", value: "128 kbps", why: "Talks, meetings and interviews sound clear at 128 kbps, about 0.96 MB per minute." },
      { label: "Bitrate (music)", value: "192-320 kbps", why: "Use 192 kbps for most music videos and 320 kbps when the source has high-quality AAC, FLAC or PCM audio." },
      { label: "Channels", value: "Stereo for surround sources", why: "MP3 is limited to two channels, so set Stereo when a movie or MKV file has 5.1 audio." },
      { label: "Sample rate", value: "Original", why: "Most video audio is 44.1 or 48 kHz, both standard for MP3. Change it only for very low-rate sources like AMR phone clips." },
    ],
    comparison: [
      { feature: "Content", sourceValue: "Picture + one or more audio tracks", targetValue: "One audio track" },
      { feature: "Audio codecs", sourceValue: "AAC, Opus, Vorbis, AC-3, DTS, WMA, AMR, PCM and more", targetValue: "MP3 (LAME)" },
      { feature: "Size of 10 minutes", sourceValue: "≈ 50 MB-4 GB depending on resolution", targetValue: "≈ 14 MB at 192 kbps" },
      { feature: "Device compatibility", sourceValue: "Varies by codec", targetValue: "Universal" },
      { feature: "Best for", sourceValue: "Watching", targetValue: "Listening, editing, transcription" },
    ],
    tips: [
      "If an MP3 comes out silent, the video probably has no audio track. Screen recordings made without system or microphone audio are the usual cause.",
      "Videos with several audio tracks (common in MKV and TS) yield one MP3 from the main track. Remux the file first if you need a different language.",
      "Need lossless audio for editing instead? Pick WAV or FLAC as the output. Neither will improve lossy video audio, but they avoid adding another lossy step.",
    ],
    faqs: [
      { q: "Is this video to MP3 converter free?", a: "Yes. No sign-up, no watermark and no daily limit. Each video can be up to 1 GB, and batches download as a single ZIP." },
      { q: "Which video formats can I convert to MP3?", a: "MP4, MOV, MKV, WEBM, AVI, WMV, FLV, 3GP and TS are all supported, covering phones, cameras, screen recorders, movie rips and TV recordings." },
      { q: "Will the MP3 sound as good as the video?", a: "Video audio is usually already lossy (AAC, Opus, AC-3), so converting adds a slight loss. At 192 kbps or higher it is inaudible for most listeners." },
      { q: "Can I extract audio from video on my phone?", a: "Yes. The converter works in iOS Safari and Android Chrome. Very large videos convert more comfortably on a laptop or desktop because they need more memory." },
      { q: "Are my videos uploaded to a server?", a: "No. Everything runs in your browser with WebAssembly. Your videos stay on your device, which makes it safe for private recordings and work meetings." },
    ],
    dropzoneHeadline: "Drop any video here to extract MP3",
    dropzoneSubheadline: "MP4, MOV, MKV, WEBM, AVI, WMV, FLV, 3GP, TS → MP3 • Processed on your device",
  },
];
