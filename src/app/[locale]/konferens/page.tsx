import Link from "next/link";
import { ChevronRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CONFERENCE_PAGES } from "@/data/conferencePages";
import { svOnlyMetadata } from "@/lib/seo";
import { notFound } from "next/navigation";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonld";

const COPY = {
  sv: {
    title: "Konferens i Sverige: hitta rätt plats och anläggning",
    description:
      "Hitta konferens i Sverige: nära Arlanda, i Stockholms skärgård och på slott nära Stockholm. Få minst 3 handplockade förslag, kostnadsfritt.",
    crumb: "Konferens",
    h1: "Konferens i Sverige",
    lead: "Välj plats efter hur gruppen reser och vilken miljö ni vill ha. Vi jämför anläggningar och tar fram förslag.",
    all: "Eventlokaler i hela Sverige",
    allText: "Guide till Stockholm, Göteborg och Malmö samt formulär för förfrågan.",
  },
  en: {
    title: "Conference venues in Sweden: find the right place",
    description:
      "Find conference venues in Sweden: near Arlanda, in the Stockholm archipelago and in castles north of Stockholm. Get at least 3 curated proposals, free of charge.",
    crumb: "Conferences",
    h1: "Conference venues in Sweden",
    lead: "Choose a location by how the group travels and the setting you want. We compare venues and put together proposals.",
    all: "Event venues across Sweden",
    allText: "Guide to Stockholm, Gothenburg and Malmö, and the inquiry form.",
  },
} as const;

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "sv") return {};
  return svOnlyMetadata({ path: "/konferens", title: COPY.sv.title, description: COPY.sv.description });
}

export default async function Hub({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "sv") notFound();
  const sv = true;
  const t = COPY.sv;

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "EventPartner", path: `/${locale}` },
          { name: t.crumb, path: `/${locale}/konferens` },
        ])}
      />
      <Navbar />
      <main className="min-h-screen bg-[var(--bg-primary)]">
        <section className="w-full pt-32 pb-12 md:pt-40 md:pb-16 px-6 md:px-10">
          <div className="max-w-[1100px] mx-auto">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-[var(--text-muted)]">
              <ol className="flex items-center gap-1.5">
                <li>
                  <Link href={`/${locale}`} className="hover:text-[#81D8D0] transition-colors">EventPartner</Link>
                </li>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden />
                <li aria-current="page" className="text-[var(--text-primary)]">{t.crumb}</li>
              </ol>
            </nav>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-[var(--text-primary)] leading-[1] mb-5">
              {t.h1}
            </h1>
            <p className="text-lg md:text-xl text-[var(--text-muted)] max-w-2xl leading-relaxed">{t.lead}</p>
          </div>
        </section>
        <section className="w-full px-6 md:px-10 pb-24">
          <div className="max-w-[1100px] mx-auto">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {CONFERENCE_PAGES.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${locale}/konferens/${p.slug}`}
                    className="block h-full rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-7 hover:border-[#81D8D0] transition-colors"
                  >
                    <h2 className="font-display text-xl font-medium text-[var(--text-primary)] mb-2">
                      {p.label[sv ? "sv" : "en"]}
                    </h2>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">{p.teaser[sv ? "sv" : "en"]}</p>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={`/${locale}/land/sweden`}
                  className="block h-full rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-7 hover:border-[#81D8D0] transition-colors"
                >
                  <h2 className="font-display text-xl font-medium text-[var(--text-primary)] mb-2">{t.all}</h2>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">{t.allText}</p>
                </Link>
              </li>
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
