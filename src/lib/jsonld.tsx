import { SITE_URL, SITE_NAME } from "@/lib/seo";

/**
 * JSON-LD (schema.org) helpers. Render with <JsonLd data={...} /> in a server component.
 */

type JsonValue = Record<string, unknown> | Array<Record<string, unknown>>;

export function JsonLd({ data }: { data: JsonValue }) {
  return (
    <script
      type="application/ld+json"
      // Escape "<" so content can never close the script tag.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

export function organizationJsonLd(locale: string) {
  const sv = locale === "sv";
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    legalName: "EventPartner Global AB",
    url: SITE_URL,
    logo: `${SITE_URL}/icon.png`,
    description: sv
      ? "Partner för företagsevent i 175 länder: lokaler, leverantörer och förhandling från start till mål."
      : "Corporate event partner in 175 countries: venues, suppliers and negotiation handled end to end.",
    areaServed: "Worldwide",
    address: { "@type": "PostalAddress", addressLocality: "Stockholm", addressCountry: "SE" },
    sameAs: [
      "https://www.linkedin.com/company/eventpartner-global",
      "https://www.instagram.com/eventpartner.io/",
    ],
    contactPoint: {
      "@type": "ContactPoint",
      email: "bookings@eventpartner.io",
      contactType: "sales",
      availableLanguage: ["Swedish", "English"],
    },
  };
}

export function websiteJsonLd(locale: string) {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    inLanguage: locale === "sv" ? "sv-SE" : "en",
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}

export function breadcrumbJsonLd(items: { name: string; path: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  };
}

export function faqJsonLd(faqs: { question: string; answer: string }[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs
      .filter((f) => f.question && f.answer)
      .map((f) => ({
        "@type": "Question",
        name: f.question,
        acceptedAnswer: { "@type": "Answer", text: f.answer },
      })),
  };
}

export function venueListJsonLd(
  listName: string,
  venues: { name: string; city: string }[],
  countryName: string,
) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: listName,
    itemListElement: venues.map((v, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Place",
        name: v.name,
        address: { "@type": "PostalAddress", addressLocality: v.city, addressCountry: countryName },
      },
    })),
  };
}

/** Article markup for guides. Publisher is the organization defined in organizationJsonLd. */
export function articleJsonLd(a: { title: string; description: string; path: string; published: string; updated: string }) {
  return {
    "@context": "https://schema.org",
    "@type": "Article",
    headline: a.title,
    description: a.description,
    inLanguage: "sv",
    datePublished: a.published,
    dateModified: a.updated,
    mainEntityOfPage: `${SITE_URL}${a.path}`,
    author: { "@id": `${SITE_URL}/#organization` },
    publisher: { "@id": `${SITE_URL}/#organization` },
  };
}
