import type { CountryGuideContent } from "@/data/countryGuides";

/**
 * Server-rendered SEO guide for a country page: intro text, city overview,
 * planning tips and FAQ. Plain HTML (no client JS) so crawlers get all text.
 */
export function CountryGuide({
  guide,
  links,
  linksHeading,
}: {
  guide: CountryGuideContent;
  links?: { href: string; label: string }[];
  linksHeading?: string;
}) {
  return (
    <section className="w-full px-6 md:px-10 pb-16 md:pb-24">
      <div className="max-w-[1100px] mx-auto space-y-14 md:space-y-20">
        {/* Intro */}
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-[var(--text-primary)] mb-5">
            {guide.introHeading}
          </h2>
          <div className="space-y-4 text-[var(--text-muted)] leading-relaxed">
            {guide.intro.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
        </div>

        {/* Cities */}
        <div>
          <h2 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-[var(--text-primary)] mb-6">
            {guide.citiesHeading}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {guide.cities.map((c) => (
              <article
                key={c.name}
                className="rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-6"
              >
                <h3 className="font-display text-xl font-medium text-[var(--text-primary)] mb-3">
                  {c.name}
                </h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{c.text}</p>
              </article>
            ))}
          </div>
          {guide.citiesFootnote && (
            <p className="mt-5 text-sm text-[var(--text-muted)] max-w-3xl leading-relaxed">
              {guide.citiesFootnote}
            </p>
          )}
        </div>

        {/* Planning tips */}
        <div>
          <h2 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-[var(--text-primary)] mb-6">
            {guide.planningHeading}
          </h2>
          <ul className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6">
            {guide.planning.map((tip) => (
              <li key={tip.title}>
                <h3 className="font-medium text-[var(--text-primary)] mb-1">{tip.title}</h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{tip.text}</p>
              </li>
            ))}
          </ul>
        </div>

        {links && links.length > 0 && (
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-[var(--text-primary)] mb-6">
              {linksHeading}
            </h2>
            <ul className="grid grid-cols-1 md:grid-cols-3 gap-4">
              {links.map((l) => (
                <li key={l.href}>
                  <a
                    href={l.href}
                    className="block rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-5 text-[var(--text-primary)] font-medium hover:border-[#81D8D0] transition-colors"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* FAQ */}
        <div className="max-w-3xl">
          <h2 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-[var(--text-primary)] mb-6">
            {guide.faqHeading}
          </h2>
          <div className="divide-y divide-[var(--border-default)] rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)]">
            {guide.faqs.map((f) => (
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
      </div>
    </section>
  );
}
