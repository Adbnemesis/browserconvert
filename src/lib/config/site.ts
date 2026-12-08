export interface SiteConfig {
  name: string;
  shortName: string;
  tagline: string;
  description: string;
  url: string;
  author: string;
  links: {
    github?: string;
    twitter?: string;
    kofi?: string;
  };
  contactEmail: string;
  /** Verified official brand profiles only (used for Organization.sameAs). Never list URLs that 404. */
  sameAs: string[];
  ads: {
    enabled: boolean;
    client?: string;
    slots: {
      headerBanner?: string;
      inContent?: string;
      footerBanner?: string;
    };
  };
  privacyPolicyUpdated: string;
  termsUpdated: string;
}

export const siteConfig: SiteConfig = {
  name: "BrowserConvert",
  shortName: "BrowserConvert",
  tagline: "Free Online In-Browser Media & Audio Converter",
  description:
    "Free online audio converter that runs in your browser. Convert MP3, WAV, M4A, FLAC, AAC, OGG and OPUS, or extract audio from MP4, MOV, MKV and WEBM video. No uploads, no sign-up, no daily limits.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://browserconvert.net",
  author: "BrowserConvert Team",
  links: {
    kofi: "https://ko-fi.com/nemistory",
  },
  contactEmail: "contact@browserconvert.net",
  sameAs: (process.env.NEXT_PUBLIC_SAME_AS || "")
    .split(",")
    .map((s) => s.trim())
    .filter(Boolean),
  ads: {
    enabled: process.env.NEXT_PUBLIC_ADS_ENABLED === "true",
    client: process.env.NEXT_PUBLIC_ADSENSE_CLIENT || "",
    slots: {
      headerBanner: process.env.NEXT_PUBLIC_AD_SLOT_HEADER || "demo-header",
      inContent: process.env.NEXT_PUBLIC_AD_SLOT_CONTENT || "demo-content",
      footerBanner: process.env.NEXT_PUBLIC_AD_SLOT_FOOTER || "demo-footer",
    },
  },
  privacyPolicyUpdated: "December 2026",
  termsUpdated: "November 2026",
};
