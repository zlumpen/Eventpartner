import { COUNTRIES, getCountryBySlug } from "@/data/countries";
import { CountryPageClient } from "./CountryPageClient";
import { notFound } from "next/navigation";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd, venueListJsonLd, faqJsonLd } from "@/lib/jsonld";
import { getCountryGuide } from "@/data/countryGuides";
import { CountryGuide } from "@/components/country/CountryGuide";
import { CONFERENCE_PAGES } from "@/data/conferencePages";

// Generate static pages for all countries with data
export function generateStaticParams() {
  return COUNTRIES.map((country) => ({
    slug: country.slug,
  }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const country = getCountryBySlug(slug);
  if (!country) return {};
  const sv = locale === "sv";
  const name = sv ? country.nameSv || country.name : country.name;
  const venueCount = sv ? country.venues.replace(/,/g, " ") : country.venues;
  const guide = getCountryGuide(slug, locale);

  return pageMetadata({
    locale,
    path: `/land/${slug}`,
    title: guide?.seoTitle ?? (sv ? `Eventlokaler i ${name}` : `Event Venues in ${name}`),
    description: guide?.seoDescription ?? (sv
      ? `Hitta de bästa event- och konferenslokalerna i ${name}. ${venueCount} venues tillgängliga. Skicka din förfrågan idag — helt kostnadsfritt.`
      : `Find the best event and conference venues in ${name}. ${country.venues} venues available. Submit your inquiry today — free of charge.`),
    noindex: !guide,
  });
}

export default async function CountryPage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const country = getCountryBySlug(slug);
  if (!country) notFound();

  const sv = locale === "sv";
  const name = sv ? country.nameSv || country.name : country.name;
  const guide = getCountryGuide(slug, locale);
  const confLinks = CONFERENCE_PAGES.map((p) => ({
    href: `/${locale}/konferens/${p.slug}`,
    label: p.label[sv ? "sv" : "en"],
  }));

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "EventPartner", path: `/${locale}` },
            { name: sv ? "Eventlokaler" : "Event venues", path: `/${locale}` },
            { name, path: `/${locale}/land/${slug}` },
          ]),
          venueListJsonLd(
            sv ? `Populära eventlokaler i ${name}` : `Top event venues in ${name}`,
            country.topVenues,
            name,
          ),
          ...(guide ? [faqJsonLd(guide.faqs)] : []),
        ]}
      />
      <CountryPageClient country={country} heading={guide?.seoTitle} guide={guide ? <CountryGuide guide={guide} links={slug === "sweden" && sv ? confLinks : undefined} linksHeading="Konferens efter plats" /> : undefined} />
    </>
  );
}
