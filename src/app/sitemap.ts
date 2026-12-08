import { MetadataRoute } from "next";
import { siteConfig } from "@/lib/config/site";
import { LOCALES, DEFAULT_LOCALE, getLocalizedPath } from "@/i18n";
import { CONVERSION_PAGES } from "@/lib/seo/conversions";
import { COMPETITORS } from "@/lib/seo/alternatives";
import { CONTENT_LAST_UPDATED_ISO } from "@/lib/seo/freshness";

/**
 * Only bump a route's lastmod when that page's actual content changed.
 * Google ignores lastmod when every URL carries an identical stamped date.
 */
const DATE_TRUST_AND_FACT_AUDIT = new Date("2026-12-08T00:00:00.000Z");
const DATE_PROGRAMMATIC_LAUNCH = new Date(`${CONTENT_LAST_UPDATED_ISO}T00:00:00.000Z`);
const DATE_FORMAT_GUIDE = new Date("2026-11-28T00:00:00.000Z");
const DATE_LEGAL_CONTACT = new Date("2026-11-18T00:00:00.000Z");

export default function sitemap(): MetadataRoute.Sitemap {
  // Routes available across all 6 supported locales
  const localizedRoutes: {
    path: string;
    lastModified: Date;
    changeFrequency: "daily" | "weekly" | "monthly";
    priority: number;
  }[] = [
    { path: "", lastModified: DATE_TRUST_AND_FACT_AUDIT, changeFrequency: "weekly", priority: 1.0 },
    { path: "/audio-converter", lastModified: DATE_TRUST_AND_FACT_AUDIT, changeFrequency: "weekly", priority: 0.95 },
    { path: "/mp4-to-mp3", lastModified: DATE_TRUST_AND_FACT_AUDIT, changeFrequency: "weekly", priority: 0.9 },
    { path: "/wav-to-mp3", lastModified: DATE_TRUST_AND_FACT_AUDIT, changeFrequency: "weekly", priority: 0.9 },
    { path: "/m4a-to-mp3", lastModified: DATE_TRUST_AND_FACT_AUDIT, changeFrequency: "weekly", priority: 0.9 },
    { path: "/flac-to-mp3", lastModified: DATE_TRUST_AND_FACT_AUDIT, changeFrequency: "weekly", priority: 0.9 },
    { path: "/mov-to-mp3", lastModified: DATE_TRUST_AND_FACT_AUDIT, changeFrequency: "weekly", priority: 0.9 },
    { path: "/mp3-to-wav", lastModified: DATE_TRUST_AND_FACT_AUDIT, changeFrequency: "weekly", priority: 0.9 },
    { path: "/ogg-to-mp3", lastModified: DATE_TRUST_AND_FACT_AUDIT, changeFrequency: "weekly", priority: 0.9 },
    { path: "/opus-to-mp3", lastModified: DATE_TRUST_AND_FACT_AUDIT, changeFrequency: "weekly", priority: 0.9 },
    { path: "/aac-to-mp3", lastModified: DATE_TRUST_AND_FACT_AUDIT, changeFrequency: "weekly", priority: 0.9 },
    { path: "/audio-cutter", lastModified: DATE_TRUST_AND_FACT_AUDIT, changeFrequency: "monthly", priority: 0.85 },
    { path: "/audio-compressor", lastModified: DATE_TRUST_AND_FACT_AUDIT, changeFrequency: "monthly", priority: 0.85 },
    { path: "/audio-merger", lastModified: DATE_TRUST_AND_FACT_AUDIT, changeFrequency: "monthly", priority: 0.85 },
    { path: "/audio-volume-adjuster", lastModified: DATE_TRUST_AND_FACT_AUDIT, changeFrequency: "monthly", priority: 0.85 },
    { path: "/audio-speed-changer", lastModified: DATE_TRUST_AND_FACT_AUDIT, changeFrequency: "monthly", priority: 0.85 },
    { path: "/audio-bitrate-changer", lastModified: DATE_TRUST_AND_FACT_AUDIT, changeFrequency: "monthly", priority: 0.85 },
    { path: "/format-guide", lastModified: DATE_FORMAT_GUIDE, changeFrequency: "monthly", priority: 0.8 },
    { path: "/about", lastModified: DATE_TRUST_AND_FACT_AUDIT, changeFrequency: "monthly", priority: 0.7 },
    { path: "/contact", lastModified: DATE_LEGAL_CONTACT, changeFrequency: "monthly", priority: 0.6 },
    { path: "/privacy", lastModified: DATE_TRUST_AND_FACT_AUDIT, changeFrequency: "monthly", priority: 0.5 },
    { path: "/terms", lastModified: DATE_LEGAL_CONTACT, changeFrequency: "monthly", priority: 0.5 },
  ];

  // English-only programmatic, technical, and comparison routes (no localized equivalents yet, so no hreflang)
  const englishOnlyRoutes: {
    path: string;
    lastModified: Date;
    changeFrequency: "daily" | "weekly" | "monthly";
    priority: number;
  }[] = [
    { path: "/how-it-works", lastModified: DATE_TRUST_AND_FACT_AUDIT, changeFrequency: "monthly", priority: 0.85 },
    { path: "/conversions", lastModified: DATE_PROGRAMMATIC_LAUNCH, changeFrequency: "weekly", priority: 0.85 },
    ...CONVERSION_PAGES.map((p) => ({
      path: `/${p.slug}`,
      lastModified: DATE_PROGRAMMATIC_LAUNCH,
      changeFrequency: "monthly" as const,
      priority: p.slug === "video-to-mp3" ? 0.9 : 0.8,
    })),
    { path: "/alternatives", lastModified: DATE_PROGRAMMATIC_LAUNCH, changeFrequency: "monthly", priority: 0.7 },
    ...COMPETITORS.map((c) => ({
      path: `/alternatives/${c.slug}`,
      lastModified: DATE_PROGRAMMATIC_LAUNCH,
      changeFrequency: "monthly" as const,
      priority: 0.65,
    })),
  ];

  const sitemapEntries: MetadataRoute.Sitemap = [];

  for (const route of localizedRoutes) {
    const languages: Record<string, string> = {
      "x-default": `${siteConfig.url}${route.path || "/"}`,
      en: `${siteConfig.url}${route.path || "/"}`,
      es: `${siteConfig.url}/es${route.path}`,
      pt: `${siteConfig.url}/pt${route.path}`,
      de: `${siteConfig.url}/de${route.path}`,
      fr: `${siteConfig.url}/fr${route.path}`,
      it: `${siteConfig.url}/it${route.path}`,
    };

    for (const locale of LOCALES) {
      const localeUrl = getLocalizedPath(locale, route.path);
      sitemapEntries.push({
        url: `${siteConfig.url}${localeUrl}`,
        lastModified: route.lastModified,
        changeFrequency: route.changeFrequency,
        priority: locale === DEFAULT_LOCALE ? route.priority : Number((route.priority * 0.95).toFixed(2)),
        alternates: { languages },
      });
    }
  }

  for (const route of englishOnlyRoutes) {
    sitemapEntries.push({
      url: `${siteConfig.url}${route.path}`,
      lastModified: route.lastModified,
      changeFrequency: route.changeFrequency,
      priority: route.priority,
    });
  }

  return sitemapEntries;
}
