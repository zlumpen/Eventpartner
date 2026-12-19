import type { Metadata } from "next";

/**
 * SEO helper — single source of truth for canonical/hreflang/OG metadata.
 * Per wb-seo method: canonical on every indexable page, hreflang for en/sv,
 * OG 1200x630 (auto-generated via [locale]/opengraph-image.tsx), twitter card.
 */

export const SITE_URL = "https://eventpartner.io";
export const SITE_NAME = "EventPartner";
export const LOCALES = ["en", "sv"] as const;

export function pageMetadata({
  locale,
  path,
  title,
  description,
  noindex,
}: {
  locale: string;
  /** Path WITHOUT locale prefix, e.g. "/shop" or "" for the homepage. */
  path: string;
  title: string;
  description: string;
  /** Thin pages: keep out of the index but let crawlers follow links. */
  noindex?: boolean;
}): Metadata {
  const url = `/${locale}${path}`;
  return {
    title,
    description,
    ...(noindex ? { robots: { index: false, follow: true } } : {}),
    alternates: {
      canonical: url,
      languages: {
        en: `/en${path}`,
        sv: `/sv${path}`,
        "x-default": `/en${path}`,
      },
    },
    openGraph: {
      title,
      description,
      url,
      siteName: SITE_NAME,
      type: "website",
      images: [{ url: `/${locale}/opengraph-image`, width: 1200, height: 630 }],
      locale: locale === "sv" ? "sv_SE" : "en_US",
      alternateLocale: locale === "sv" ? "en_US" : "sv_SE",
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [`/${locale}/opengraph-image`],
    },
  };
}

/** Pages that exist in Swedish only (no English counterpart yet). */
export function svOnlyMetadata({ path, title, description }: { path: string; title: string; description: string }): Metadata {
  const base = pageMetadata({ locale: "sv", path, title, description });
  return { ...base, alternates: { canonical: `/sv${path}`, languages: { sv: `/sv${path}` } } };
}
