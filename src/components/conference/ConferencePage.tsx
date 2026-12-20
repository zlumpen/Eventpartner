import Link from "next/link";
import { ArrowRight, ChevronRight } from "lucide-react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import {
  CONFERENCE_PAGES,
  type ConferencePage as ConferencePageData,
  type ConferencePageContent,
} from "@/data/conferencePages";

const h2 =
  "font-display text-2xl md:text-3xl font-medium tracking-tight text-[var(--text-primary)] mb-6";

/** Server-rendered regional conference page. Plain HTML so crawlers get all text. */
export function ConferencePage({
  locale,
  page,
  content,
}: {
  locale: string;
  page: ConferencePageData;
  content: ConferencePageContent;
}) {
  const sv = locale === "sv";
  const related = CONFERENCE_PAGES.filter((p) => p.slug !== page.slug);

  return (
    <>
      <Navbar />
      <main className="min-h-screen bg-[var(--bg-primary)]">
        <section className="w-full pt-32 pb-10 md:pt-40 md:pb-14 px-6 md:px-10">
          <div className="max-w-[1100px] mx-auto">
            <nav aria-label="Breadcrumb" className="mb-8 text-sm text-[var(--text-muted)]">
              <ol className="flex flex-wrap items-center gap-1.5">
                <li>
                  <Link href={`/${locale}`} className="hover:text-[#81D8D0] transition-colors">
                    EventPartner
                  </Link>
                </li>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden />
                <li>
                  <Link href={`/${locale}/konferens`} className="hover:text-[#81D8D0] transition-colors">
                    {sv ? "Konferens" : "Conferences"}
                  </Link>
                </li>
                <ChevronRight className="w-3.5 h-3.5" aria-hidden />
                <li aria-current="page" className="text-[var(--text-primary)]">
                  {page.label[sv ? "sv" : "en"]}
                </li>
              </ol>
            </nav>
            <h1 className="font-display text-4xl md:text-5xl lg:text-6xl font-medium tracking-tight text-[var(--text-primary)] leading-[1] mb-5">
              {content.h1}
            </h1>
            <p className="text-lg md:text-xl text-[var(--text-muted)] max-w-2xl leading-relaxed mb-8">
              {content.lead}
            </p>
            <Link
              href={`/${locale}/land/sweden`}
              className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#111] text-white font-medium text-sm hover:bg-[#81D8D0] hover:text-black transition-all duration-300"
            >
              {content.ctaButton}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>

        <section className="w-full px-6 md:px-10 pb-14">
          <div className="max-w-[1100px] mx-auto space-y-4 text-[var(--text-muted)] leading-relaxed max-w-3xl">
            {content.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </section>

        <section className="w-full px-6 md:px-10 pb-14 md:pb-20">
          <div className="max-w-[1100px] mx-auto">
            <h2 className={h2}>{content.tableHeading}</h2>
            <div className="overflow-x-auto rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)]">
              <table className="w-full min-w-[640px] text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--border-default)] text-[var(--text-dim)]">
                    <th scope="col" className="px-5 py-3 font-medium">{content.colName}</th>
                    <th scope="col" className="px-5 py-3 font-medium">{content.colWhere}</th>
                    <th scope="col" className="px-5 py-3 font-medium">{content.colNote}</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border-default)]">
                  {content.rows.map((r) => (
                    <tr key={r.name}>
                      <th scope="row" className="px-5 py-4 font-medium text-[var(--text-primary)] align-top">
                        {r.name}
                      </th>
                      <td className="px-5 py-4 text-[var(--text-muted)] align-top">{r.where}</td>
                      <td className="px-5 py-4 text-[var(--text-muted)] align-top">{r.note}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-[var(--text-muted)] max-w-3xl leading-relaxed">
              {content.tableFootnote}
            </p>
          </div>
        </section>

        <section className="w-full px-6 md:px-10 pb-14 md:pb-20">
          <div className="max-w-[1100px] mx-auto">
            <h2 className={h2}>{content.tipsHeading}</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
              {content.tips.map((t) => (
                <li key={t.title}>
                  <h3 className="font-medium text-[var(--text-primary)] mb-1">{t.title}</h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">{t.text}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="w-full px-6 md:px-10 pb-14 md:pb-20">
          <div className="max-w-[1100px] mx-auto max-w-3xl">
            <h2 className={h2}>{content.faqHeading}</h2>
            <div className="divide-y divide-[var(--border-default)] rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)]">
              {content.faqs.map((f) => (
                <details key={f.question} className="group px-6 py-4">
                  <summary className="cursor-pointer list-none flex items-center justify-between gap-4 font-medium text-[var(--text-primary)]">
                    {f.question}
                    <span aria-hidden className="text-[#81D8D0] transition-transform group-open:rotate-45 text-xl leading-none">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 text-sm text-[var(--text-muted)] leading-relaxed">{f.answer}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        <section className="w-full px-6 md:px-10 pb-14">
          <div className="max-w-[1100px] mx-auto">
            <h2 className={h2}>{sv ? "Fler konferenssidor" : "More conference pages"}</h2>
            <ul className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {related.map((p) => (
                <li key={p.slug}>
                  <Link
                    href={`/${locale}/konferens/${p.slug}`}
                    className="block rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-6 hover:border-[#81D8D0] transition-colors"
                  >
                    <span className="block font-display text-lg font-medium text-[var(--text-primary)] mb-1">
                      {p.label[sv ? "sv" : "en"]}
                    </span>
                    <span className="block text-sm text-[var(--text-muted)]">{p.teaser[sv ? "sv" : "en"]}</span>
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href={`/${locale}/land/sweden`}
                  className="block rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-6 hover:border-[#81D8D0] transition-colors"
                >
                  <span className="block font-display text-lg font-medium text-[var(--text-primary)] mb-1">
                    {sv ? "Eventlokaler i Sverige" : "Event venues in Sweden"}
                  </span>
                  <span className="block text-sm text-[var(--text-muted)]">
                    {sv ? "Guide till Stockholm, Göteborg och Malmö." : "Guide to Stockholm, Gothenburg and Malmö."}
                  </span>
                </Link>
              </li>
              <li>
                <Link
                  href={`/${locale}/guider`}
                  className="block rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-6 hover:border-[#81D8D0] transition-colors"
                >
                  <span className="block font-display text-lg font-medium text-[var(--text-primary)] mb-1">
                    Guider för konferens och företagsevent
                  </span>
                  <span className="block text-sm text-[var(--text-muted)]">
                    Checklistor och råd om planering, julbord och offerter.
                  </span>
                </Link>
              </li>
            </ul>
          </div>
        </section>

        <section className="w-full px-6 md:px-10 pb-20 md:pb-28">
          <div className="max-w-[1100px] mx-auto text-center py-14 px-8 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)]">
            <h2 className="font-display text-2xl md:text-3xl font-medium text-[var(--text-primary)] mb-3">
              {content.ctaTitle}
            </h2>
            <p className="text-[var(--text-muted)] text-sm mb-8 max-w-xl mx-auto">{content.ctaText}</p>
            <Link
              href={`/${locale}/land/sweden`}
              className="inline-flex items-center gap-2 px-8 py-4 rounded-xl bg-[#111] text-white font-medium text-sm hover:bg-[#81D8D0] hover:text-black transition-all duration-300"
            >
              {content.ctaButton}
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
