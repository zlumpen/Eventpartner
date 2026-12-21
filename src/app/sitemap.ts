import type { MetadataRoute } from "next";
import { COUNTRIES } from "@/data/countries";
import { CONFERENCE_PAGES } from "@/data/conferencePages";
import { GUIDES } from "@/data/guides";
import { GUIDE_SLUGS } from "@/data/countryGuides";

const BASE = "https://eventpartner.io";
const SITE_CONTENT_UPDATED = "2026-12-21";
const LOCALES = ["en", "sv"] as const;

const STATIC_PATHS = [
  "",
  "/shop",
  "/vip",
  "/cvent",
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
  const guideEntries = [svOnly("/guider"), ...GUIDES.map((g) => svOnly(`/guider/${g.slug}`))];

  // Venues pages: pre-rendered per language (sv, en, no, da)
  const VENUE_LANGS = { sv: "sv", en: "en", no: "nb", da: "da" } as const;
  const venueEntries = Object.keys(VENUE_LANGS).map((l) => ({
    url: `${BASE}/${l}/venues`,
    lastModified: now,
    alternates: {
      languages: Object.fromEntries(
        Object.entries(VENUE_LANGS).map(([path, code]) => [code, `${BASE}/${path}/venues`]),
      ),
    },
  }));

  return [...staticEntries, ...countryEntries, ...conferenceEntries, ...guideEntries, ...venueEntries];
}
