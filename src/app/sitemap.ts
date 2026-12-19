import type { MetadataRoute } from "next";
import { COUNTRIES } from "@/data/countries";
import { CONFERENCE_PAGES } from "@/data/conferencePages";
import { GUIDE_SLUGS } from "@/data/countryGuides";

const BASE = "https://eventpartner.io";
const SITE_CONTENT_UPDATED = "2026-12-19";
const LOCALES = ["en", "sv"] as const;

const STATIC_PATHS = [
  "",
  "/shop",
  "/vip",
  "/customize",
  "/faq",
  "/about",
  "/leadership",
  "/careers",
  "/help",
  "/security",
  "/ai-assistant",
];

export default function sitemap(): MetadataRoute.Sitemap {
  // Stable date: bump SITE_CONTENT_UPDATED when page content actually changes,
  // so Google gets a real freshness signal instead of "changed on every deploy".
  const now = new Date(SITE_CONTENT_UPDATED);

  const entry = (path: string): MetadataRoute.Sitemap[number][] =>
    LOCALES.map((locale) => ({
      url: `${BASE}/${locale}${path}`,
      lastModified: now,
      alternates: {
        languages: {
          en: `${BASE}/en${path}`,
          sv: `${BASE}/sv${path}`,
        },
      },
    }));

  const staticEntries = STATIC_PATHS.flatMap(entry);
  const countryEntries = COUNTRIES.filter((c) => GUIDE_SLUGS.includes(c.slug)).flatMap((c) =>
    entry(`/land/${c.slug}`),
  );

  // Swedish only for now (no English versions yet)
  const svOnly = (path: string): MetadataRoute.Sitemap[number] => ({
    url: `${BASE}/sv${path}`,
    lastModified: now,
  });
  const conferenceEntries = [
    svOnly("/konferens"),
    ...CONFERENCE_PAGES.map((p) => svOnly(`/konferens/${p.slug}`)),
  ];

  return [...staticEntries, ...countryEntries, ...conferenceEntries];
}
