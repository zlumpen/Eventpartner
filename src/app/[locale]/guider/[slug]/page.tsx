import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { GUIDES, getGuide } from "@/data/guides";
import { CONFERENCE_PAGES } from "@/data/conferencePages";
import { svOnlyMetadata } from "@/lib/seo";
import { JsonLd, breadcrumbJsonLd, faqJsonLd, articleJsonLd } from "@/lib/jsonld";

export function generateStaticParams() {
  return GUIDES.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const guide = getGuide(slug);
  if (!guide || locale !== "sv") return {};
  return svOnlyMetadata({ path: `/guider/${slug}`, title: guide.seoTitle, description: guide.seoDescription });
}

const h2 = "font-display text-2xl md:text-3xl font-medium tracking-tight text-[var(--text-primary)] mb-4";
const card =
  "block rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-6 hover:border-[#81D8D0] transition-colors";

export default async function GuidePage({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const guide = getGuide(slug);
  if (!guide || locale !== "sv") notFound();

  const path = `/sv/guider/${slug}`;
  const related = CONFERENCE_PAGES.filter((p) => guide.relatedConference.includes(p.slug));
  const otherGuides = GUIDES.filter((g) => g.slug !== slug);
  const updated = new Date(guide.updated).toLocaleDateString("sv-SE", { year: "numeric", month: "long", day: "numeric" });

  return (
    <>
      <JsonLd
        data={[
          breadcrumbJsonLd([
            { name: "EventPartner", path: "/sv" },
            { name: "Guider", path: "/sv/guider" },
            { name: guide.title, path },
          ]),
          articleJsonLd({
            title: guide.title,
            description: guide.seoDescription,
            path,
            published: guide.published,
            updated: guide.updated,
          }),
          faqJsonLd(guide.faqs),
        ]}
      />
      <Navbar />
      <main className="min-h-screen bg-[var(--bg-primary)]">
        <article className="w-full pt-32 md:pt-40 pb-16 px-6 md:px-10">
          <div className="max-w-[760px] mx-auto">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-[var(--text-muted)]">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link href="/sv" className="hover:text-[#81D8D0] transition-colors">EventPartner</Link>
                </li>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden />
                <li>
                  <Link href="/sv/guider" className="hover:text-[#81D8D0] transition-colors">Guider</Link>
                </li>
              </ol>
            </nav>

            <h1 className="font-display text-4xl md:text-5xl font-medium tracking-tight text-[var(--text-primary)] leading-[1.05] mb-4">
              {guide.title}
            </h1>
            <p className="text-sm text-[var(--text-dim)] mb-8">
              Uppdaterad <time dateTime={guide.updated}>{updated}</time> · EventPartner
            </p>

            <div className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-6 md:p-7 mb-12 space-y-3 text-[var(--text-primary)] leading-relaxed">
              {guide.summary.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>

            <div className="space-y-12">
              {guide.sections.map((s) => (
                <section key={s.heading}>
                  <h2 className={h2}>{s.heading}</h2>
                  <div className="space-y-4 text-[var(--text-muted)] leading-relaxed">
                    {s.paragraphs?.map((p) => <p key={p}>{p}</p>)}
                    {s.list && (
                      <ul className="list-disc pl-5 space-y-2">
                        {s.list.map((li) => (
                          <li key={li}>{li}</li>
                        ))}
                      </ul>
                    )}
                    {s.link && (
                      <p>
                        <a
                          href={s.link.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--text-primary)] underline decoration-[#81D8D0] underline-offset-4 hover:text-[#81D8D0] transition-colors"
                        >
                          {s.link.label}
                        </a>
                      </p>
                    )}
                  </div>
                </section>
              ))}

              <section>
                <h2 className={h2}>Vanliga frågor</h2>
                <div className="divide-y divide-[var(--border-default)] rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)]">
                  {guide.faqs.map((f) => (
                    <details key={f.question} className="group px-6 py-4">
                      <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-medium text-[var(--text-primary)]">
                        {f.question}
                        <span aria-hidden className="text-[#81D8D0] transition-transform group-open:rotate-45 text-xl leading-none">+</span>
                      </summary>
                      <p className="mt-3 text-sm text-[var(--text-muted)] leading-relaxed">{f.answer}</p>
                    </details>
                  ))}
                </div>
              </section>
            </div>

            <div className="mt-14 text-center py-12 px-8 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)]">
              <h2 className="font-display text-2xl md:text-3xl font-medium text-[var(--text-primary)] mb-3">
                Vill du ha förslag på rätt anläggning?
              </h2>
              <p className="text-[var(--text-muted)] text-sm mb-7 max-w-xl mx-auto">
                Beskriv ert event en gång. Vi återkommer med minst tre handplockade förslag. Det är kostnadsfritt.
              </p>
              <Link
                href="/sv/land/sweden"
                className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#111] text-white font-medium text-sm hover:bg-[#81D8D0] hover:text-black transition-all duration-300"
              >
                Skicka en förfrågan
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </article>

        <section className="w-full px-6 md:px-10 pb-24">
          <div className="max-w-[1100px] mx-auto">
            <h2 className={h2}>Läs vidare</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link href={`/sv/konferens/${p.slug}`} className={card}>
                    <span className="block font-display text-lg font-medium text-[var(--text-primary)] mb-1">{p.label.sv}</span>
                    <span className="block text-sm text-[var(--text-muted)]">{p.teaser.sv}</span>
                  </Link>
                </li>
              ))}
              {otherGuides.map((g) => (
                <li key={g.slug}>
                  <Link href={`/sv/guider/${g.slug}`} className={card}>
                    <span className="block font-display text-lg font-medium text-[var(--text-primary)] mb-1">{g.title}</span>
                    <span className="block text-sm text-[var(--text-muted)]">{g.teaser}</span>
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
