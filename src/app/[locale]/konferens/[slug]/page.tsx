import { notFound } from "next/navigation";
import { CONFERENCE_PAGES, getConferencePage } from "@/data/conferencePages";
import { ConferencePage } from "@/components/conference/ConferencePage";
import { pageMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";

export function generateStaticParams() {
  return CONFERENCE_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const page = getConferencePage(slug);
  if (!page) return {};
  const c = locale === "sv" ? page.sv : page.en;
  return pageMetadata({
    locale,
    path: `/konferens/${slug}`,
    title: c.seoTitle,
    description: c.seoDescription,
  });
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const page = getConferencePage(slug);
  if (!page) notFound();
  const sv = locale === "sv";
  const content = sv ? page.sv : page.en;

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "EventPartner", path: `/${locale}` },
            { name: sv ? "Konferens" : "Conferences", path: `/${locale}/konferens` },
            { name: page.label[sv ? "sv" : "en"], path: `/${locale}/konferens/${slug}` },
          ]),
          faqJsonLd(content.faqs),
        ]}
      />
      <ConferencePage locale={locale} page={page} content={content} />
    </>
  );
}
