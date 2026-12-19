import { notFound } from "next/navigation";
import { CONFERENCE_PAGES, getConferencePage } from "@/data/conferencePages";
import { ConferencePage } from "@/components/conference/ConferencePage";
import { svOnlyMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd, faqJsonLd } from "@/lib/jsonld";

export function generateStaticParams() {
  return CONFERENCE_PAGES.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const page = getConferencePage(slug);
  if (!page) return {};
  if (locale !== "sv") return {};
  return svOnlyMetadata({ path: `/konferens/${slug}`, title: page.sv.seoTitle, description: page.sv.seoDescription });
}

export default async function Page({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const page = getConferencePage(slug);
  if (!page || locale !== "sv") notFound();
  const sv = true;
  const content = page.sv;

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
