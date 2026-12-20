import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { GUIDES } from "@/data/guides";

/** Homepage section (Swedish only): server-rendered links to the guides. */
export function GuidesTeaser() {
  return (
    <section className="w-full bg-[var(--bg-primary)] px-6 md:px-10 py-20 md:py-28">
      <div className="max-w-[1200px] mx-auto">
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <div>
            <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-[var(--text-dim)] block mb-4">
              Guider
            </span>
            <h2 className="font-display text-3xl md:text-4xl lg:text-5xl font-medium tracking-tight text-[var(--text-primary)] leading-[1.05]">
              Guider för dig som planerar
            </h2>
          </div>
          <Link
            href="/sv/guider"
            className="inline-flex items-center gap-2 text-sm font-medium text-[var(--text-primary)] hover:text-[#81D8D0] transition-colors"
          >
            Alla guider
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        <ul className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {GUIDES.slice(0, 3).map((g) => (
            <li key={g.slug}>
              <Link
                href={`/sv/guider/${g.slug}`}
                className="block h-full rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] p-7 hover:border-[#81D8D0] transition-colors"
              >
                <h3 className="font-display text-xl font-medium text-[var(--text-primary)] mb-2">{g.title}</h3>
                <p className="text-sm text-[var(--text-muted)] leading-relaxed">{g.teaser}</p>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
