import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GUIDES } from "@/data/guides";
import { svOnlyMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd } from "@/lib/jsonld";

const TITLE = "Guider för konferens och företagsevent";
const DESCRIPTION =
  "Praktiska guider för dig som planerar konferens, kickoff eller julbord: checklistor, vanliga frågor och råd om hur du jämför anläggningar.";

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "sv") return {};
  return svOnlyMetadata({ path: "/guider", title: TITLE, description: DESCRIPTION });
}

export default async function GuidesHub({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (locale !== "sv") notFound();

  return (
    <>
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "EventPartner", path: "/sv" },
          { name: "Guider", path: "/sv/guider" },
        ])}
      />
      <Navbar />
      <main className="min-h-screen bg-[var(--bg-primary)]">
        <section className="w-full pt-32 pb-12 md:pt-40 md:pb-16 px-6 md:px-10">
          <div className="max-w-[1100px] mx-auto">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-[var(--text-muted)]">
              <ol className="flex items-center gap-1.5">
                <li>
                  <Link href="/sv" className="hover:text-[#81D8D0] transition-colors">EventPartner</Link>
                </li>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden />
                <li aria-current="page" className="text-[var(--text-primary)]">Guider</li>
              </ol>
            </nav>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-[var(--text-primary)] leading-[1] mb-5">
              {TITLE}
            </h1>
            <p className="text-lg md:text-xl text-[var(--text-muted)] max-w-2xl leading-relaxed">
              Praktiska råd för dig som planerar konferens, kickoff eller julbord.
            </p>
          </div>
        </section>
        <section className="w-full px-6 md:px-10 pb-24">
          <div className="max-w-[1100px] mx-auto">
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {GUIDES.map((g) => (
                <li key={g.slug}>
                  <Link
                    href={`/sv/guider/${g.slug}`}
                    className="block h-full rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-7 hover:border-[#81D8D0] transition-colors"
                  >
                    <h2 className="font-display text-xl font-medium text-[var(--text-primary)] mb-2">{g.title}</h2>
                    <p className="text-sm text-[var(--text-muted)] leading-relaxed">{g.teaser}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
