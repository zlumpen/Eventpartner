"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { useLocale } from "next-intl";
import {
  ArrowRight, Check, Sparkles, Mail, Handshake, Wallet, Percent,
  Target, BadgeCheck, Clock, ShieldCheck,
} from "lucide-react";
import { openBookingPicker } from "@/components/booking/BookingModal";
import { DarkZone } from "@/components/ui/DarkZone";
import {
  PRODUCTS, GROUP_LABEL, PACKAGES, COMPARE_CVENT, COMPARE_ONLY_US,
  ADDONS_CVENT, ADDONS_EP, TIMELINE, CONTACTS,
  type L, type CventProduct,
} from "@/data/cventPage";

const EASE = [0.16, 1, 0.3, 1] as const;
const CVENT_GREEN = "#00EB6A";

const fadeUp = {
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { duration: 0.8, ease: EASE },
};

function Label({ left, right }: { left: string; right?: string }) {
  return (
    <div className="flex justify-between items-center mb-8">
      <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--text-dim)]">{left}</span>
      {right && <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-[var(--text-dim)]">{right}</span>}
    </div>
  );
}

/* ── Simple UI illustrations for products without a Cvent screenshot ── */
function Frame({ children, label }: { children: React.ReactNode; label: string }) {
  return (
    <svg viewBox="0 0 640 400" className="w-full h-auto" role="img" aria-label={label}>
      <rect width="640" height="400" rx="18" fill="#F7F7F8" />
      <rect x="0" y="0" width="640" height="34" rx="18" fill="#ECECEE" />
      <rect x="0" y="17" width="640" height="17" fill="#ECECEE" />
      <circle cx="22" cy="17" r="5" fill="#D5D5D9" /><circle cx="40" cy="17" r="5" fill="#D5D5D9" /><circle cx="58" cy="17" r="5" fill="#D5D5D9" />
      {children}
    </svg>
  );
}

function RfpShowcaseIllustration({ sv }: { sv: boolean }) {
  const rows = sv
    ? [["Konferens · 120 pers · 2 dagar", "Skickad till 3 hotell", "Lägg bud"], ["Kickoff · 60 pers · 1 dag", "Skickad till 4 hotell", "Lägg bud"], ["Styrelsemöte · 18 pers", "Skickad till 2 hotell", "Lägg bud"]]
    : [["Conference · 120 ppl · 2 days", "Sent to 3 hotels", "Bid"], ["Kick-off · 60 ppl · 1 day", "Sent to 4 hotels", "Bid"], ["Board meeting · 18 ppl", "Sent to 2 hotels", "Bid"]];
  return (
    <Frame label="RFP Showcase">
      <text x="32" y="74" fontSize="13" fontFamily="JetBrains Mono, monospace" fill="#94A3B8" letterSpacing="2">{sv ? "FÖRFRÅGNINGAR I ER STAD" : "RFPS IN YOUR CITY"}</text>
      <text x="32" y="104" fontSize="22" fontWeight="600" fontFamily="Inter, sans-serif" fill="#111">{sv ? "Ni fick inte förfrågan – men ni ser den." : "You didn't get the RFP – but you can see it."}</text>
      {rows.map((r, i) => (
        <g key={i} transform={`translate(32 ${132 + i * 76})`}>
          <rect width="576" height="60" rx="10" fill="#fff" stroke="#E5E5EA" />
          <rect x="16" y="20" width="20" height="20" rx="5" fill="#EEF2FF" /><path d="M21 30l4 4 7-8" stroke="#7851A9" strokeWidth="2.2" fill="none" />
          <text x="50" y="27" fontSize="14" fontWeight="600" fontFamily="Inter, sans-serif" fill="#111">{r[0]}</text>
          <text x="50" y="46" fontSize="12" fontFamily="Inter, sans-serif" fill="#777">{r[1]} · {sv ? "inte till er" : "not to you"}</text>
          <rect x="476" y="15" width="84" height="30" rx="15" fill="#00EB6A" />
          <text x="518" y="35" fontSize="13" fontWeight="600" fontFamily="Inter, sans-serif" fill="#0a0a0a" textAnchor="middle">{r[2]}</text>
        </g>
      ))}
    </Frame>
  );
}

function PromotionsHubIllustration({ sv }: { sv: boolean }) {
  const cards = sv
    ? [["Höstkonferens", "Bo 2 nätter, betala 1", "Sep–Nov"], ["Julbord & möte", "Mötesrum ingår", "Dec"], ["Vårkickoff", "15 % på dagkonferens", "Mar–Apr"]]
    : [["Autumn conference", "Stay 2 nights, pay 1", "Sep–Nov"], ["Christmas & meeting", "Meeting room included", "Dec"], ["Spring kick-off", "15% off day conference", "Mar–Apr"]];
  return (
    <Frame label="Promotions Hub">
      <text x="32" y="74" fontSize="13" fontFamily="JetBrains Mono, monospace" fill="#94A3B8" letterSpacing="2">PROMOTIONS HUB</text>
      <text x="32" y="104" fontSize="22" fontWeight="600" fontFamily="Inter, sans-serif" fill="#111">{sv ? "Era erbjudanden – samlade på Cvent." : "Your offers – collected on Cvent."}</text>
      {cards.map((c, i) => (
        <g key={i} transform={`translate(${32 + i * 194} 130)`}>
          <rect width="182" height="230" rx="12" fill="#fff" stroke="#E5E5EA" />
          <rect x="0" y="0" width="182" height="96" rx="12" fill={["#CDEFEA", "#E4DAF3", "#D9F5E5"][i]} />
          <rect x="0" y="60" width="182" height="36" fill={["#CDEFEA", "#E4DAF3", "#D9F5E5"][i]} />
          <rect x="14" y="14" width="72" height="22" rx="11" fill="#111" /><text x="50" y="29" fontSize="11" fontWeight="600" fontFamily="Inter, sans-serif" fill="#fff" textAnchor="middle">{c[2]}</text>
          <text x="14" y="128" fontSize="15" fontWeight="600" fontFamily="Inter, sans-serif" fill="#111">{c[0]}</text>
          <text x="14" y="150" fontSize="12" fontFamily="Inter, sans-serif" fill="#777">{c[1]}</text>
          <rect x="14" y="180" width="110" height="30" rx="15" fill="#7851A9" /><text x="69" y="200" fontSize="12" fontWeight="600" fontFamily="Inter, sans-serif" fill="#fff" textAnchor="middle">{sv ? "Till profilen →" : "To profile →"}</text>
        </g>
      ))}
    </Frame>
  );
}

function PasskeyIllustration({ sv }: { sv: boolean }) {
  return (
    <Frame label="Passkey">
      <text x="32" y="74" fontSize="13" fontFamily="JetBrains Mono, monospace" fill="#94A3B8" letterSpacing="2">{sv ? "ER BOKNINGSSIDA · NORDIC SUMMIT 2027" : "YOUR BOOKING PAGE · NORDIC SUMMIT 2027"}</text>
      <text x="32" y="104" fontSize="22" fontWeight="600" fontFamily="Inter, sans-serif" fill="#111">{sv ? "Deltagarna bokar rummen själva." : "Attendees book their own rooms."}</text>
      <rect x="32" y="128" width="360" height="232" rx="12" fill="#fff" stroke="#E5E5EA" />
      {(sv ? ["Standardrum · 2 nätter", "+ Extra natt", "+ Uppgradering till svit", "+ Spa-paket"] : ["Standard room · 2 nights", "+ Extra night", "+ Upgrade to suite", "+ Spa package"]).map((t, i) => (
        <g key={i} transform={`translate(48 ${150 + i * 44})`}>
          <rect width="20" height="20" rx="5" fill={i === 0 ? "#111" : "#00EB6A"} /><path d="M5 10l4 4 7-8" stroke="#fff" strokeWidth="2.2" fill="none" />
          <text x="32" y="15" fontSize="14" fontWeight={i === 0 ? 600 : 400} fontFamily="Inter, sans-serif" fill="#111">{t}</text>
        </g>
      ))}
      <rect x="48" y="320" width="328" height="30" rx="15" fill="#111" /><text x="212" y="340" fontSize="13" fontWeight="600" fontFamily="Inter, sans-serif" fill="#fff" textAnchor="middle">{sv ? "Boka rum" : "Book room"}</text>
      <rect x="412" y="128" width="196" height="232" rx="12" fill="#0f1a14" />
      <text x="430" y="160" fontSize="11" fontFamily="JetBrains Mono, monospace" fill="#00EB6A" letterSpacing="2">{sv ? "RUMSLISTA" : "ROOMING LIST"}</text>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(430 ${178 + i * 30})`}>
          <rect width="160" height="20" rx="6" fill="#1c2a22" /><rect x="8" y="6" width={70 + i * 9} height="8" rx="4" fill="#3b5244" /><rect x="128" y="6" width="24" height="8" rx="4" fill="#00EB6A" />
        </g>
      ))}
      <text x="430" y="345" fontSize="12" fontFamily="Inter, sans-serif" fill="#9fb3a8">{sv ? "Fylls i automatiskt" : "Filled in automatically"}</text>
    </Frame>
  );
}

function ProductVisual({ p, sv }: { p: CventProduct; sv: boolean }) {
  if (p.image) {
    return (
      <div className="relative rounded-2xl overflow-hidden bg-[#0f1218] border border-[var(--border-default)] shadow-[0_20px_60px_rgba(0,0,0,0.10)]">
        <Image src={p.image} alt={p.name} width={1280} height={900} className="w-full h-auto object-contain" sizes="(min-width: 768px) 50vw, 100vw" />
      </div>
    );
  }
  const el = p.name === "RFP Showcase" ? <RfpShowcaseIllustration sv={sv} /> : p.name === "Promotions Hub" ? <PromotionsHubIllustration sv={sv} /> : <PasskeyIllustration sv={sv} />;
  return <div className="rounded-2xl overflow-hidden border border-[var(--border-default)] shadow-[0_20px_60px_rgba(0,0,0,0.08)]">{el}</div>;
}

export function CventPageContent() {
  const locale = useLocale();
  const sv = locale === "sv";
  const l = sv ? "sv" : "en";
  const tx = (x: L) => x[l];


  return (
    <main className="relative w-full pt-32 md:pt-44 overflow-hidden">

      {/* ══════════════════════════════ HERO ══════════════════════════════ */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-10 mb-24 md:mb-36">
        <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, ease: EASE }}>
          <Label left={sv ? "OFFICIELL CVENT-PARTNER I SKANDINAVIEN" : "OFFICIAL CVENT PARTNER IN SCANDINAVIA"} right="EVENTPARTNER × CVENT" />
        </motion.div>

        <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, ease: EASE }}>
          <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-[#0f1a14] border border-white/5 mb-10">
            <Image src="/Images/logos/cvent-green.png" alt="Cvent" width={64} height={15} className="h-[14px] w-auto" />
            <span className="font-mono text-[10px] uppercase tracking-[0.12em]" style={{ color: CVENT_GREEN }}>
              {sv ? "Tolv produkter · fyra paket" : "Twelve products · four packages"}
            </span>
          </div>

          <h1 className="font-display text-[clamp(2.6rem,6.5vw,5.2rem)] font-medium leading-[0.98] tracking-[-0.02em] text-[var(--text-primary)] max-w-5xl">
            {sv ? "Alla Cvent-produkter." : "Every Cvent product."}<br />
            {sv ? "Samma pris som hos Cvent." : "Same price as Cvent."}<br />
            <span className="text-purple italic font-light">{sv ? "Plus ett lag som bokar mötena." : "Plus a team that books the meetings."}</span>
          </h1>

          <p className="mt-10 text-[var(--text-secondary)] text-lg md:text-xl leading-relaxed max-w-3xl">
            {sv
              ? "Vi är officiell Cvent-partner i Skandinavien. Varje Cvent-produkt kostar exakt lika mycket via oss som direkt hos Cvent – alltid. Skillnaden är vad ni får utöver plattformen: ett team som sitter i ert lag, AI-drivna säljagenter som bokar möten med eventköpare varje månad, svensk support, och garantier som Cvent inte lämnar."
              : "We are an official Cvent partner in Scandinavia. Every Cvent product costs exactly the same through us as directly from Cvent – always. The difference is what you get beyond the platform: a team on your side, AI-driven sales agents that book meetings with event buyers every month, local support, and guarantees Cvent doesn't offer."}
          </p>

          <div className="mt-10 flex flex-wrap gap-3">
            <a href="#paket" className="inline-flex items-center gap-2 rounded-full bg-[#111] text-white px-6 py-3 text-sm font-semibold hover:scale-[1.02] transition-transform">
              {sv ? "Se paketen" : "See the packages"} <ArrowRight className="w-4 h-4" />
            </a>
            <a href="#produkter" className="inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] hover:bg-black/[0.04] transition-colors">
              {sv ? "Alla tolv produkter" : "All twelve products"}
            </a>
            <button onClick={openBookingPicker} className="inline-flex items-center gap-2 rounded-full border border-[var(--border-default)] px-6 py-3 text-sm font-medium text-[var(--text-primary)] hover:bg-black/[0.04] transition-colors">
              {sv ? "Boka ett möte med oss" : "Book a meeting with us"}
            </button>
          </div>
        </motion.div>

        {/* Hero stats */}
        <motion.div {...fadeUp} className="mt-20 grid grid-cols-2 md:grid-cols-4 gap-px bg-[var(--border-default)] rounded-2xl overflow-hidden border border-[var(--border-default)]">
          {[
            { v: "0 kr", t: sv ? "påslag på Cvents listpriser" : "markup on Cvent list prices" },
            { v: "3x", t: sv ? "garanterat förfrågningsvärde på paketpriset" : "guaranteed RFP value on the package price" },
            { v: "12–48", t: sv ? "bokade möten med eventköpare per år" : "booked meetings with event buyers per year" },
            { v: "159 000+", t: sv ? "aktiva eventplanerare på Cvent" : "active event planners on Cvent" },
          ].map((s) => (
            <div key={s.v} className="bg-[var(--bg-card)] p-6 md:p-8">
              <div className="font-display text-3xl md:text-4xl font-medium tracking-tight text-[var(--text-primary)]">{s.v}</div>
              <div className="mt-2 text-sm text-[var(--text-secondary)] leading-snug">{s.t}</div>
            </div>
          ))}
        </motion.div>
      </section>

      {/* ══════════════════════════ SAME PRICE PROMISE ═══════════════════ */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-10 mb-24 md:mb-36">
        <motion.div {...fadeUp}>
          <Label left={sv ? "PRISET" : "THE PRICE"} right={sv ? "SAMMA LISTPRIS. ALLTID." : "SAME LIST PRICE. ALWAYS."} />
          <h2 className="font-display text-[clamp(1.8rem,3.6vw,3rem)] font-medium tracking-tight leading-[1.05] text-[var(--text-primary)] max-w-4xl">
            {sv ? "Vill ni bara ha Cvent? Köp det av oss, till Cvents pris. " : "Just want Cvent? Buy it from us, at Cvent's price. "}
            <span className="text-[var(--text-dim)]">{sv ? "Vill ni ha oss med i laget? Då har vi paketen." : "Want us on the team? That's what the packages are for."}</span>
          </h2>
          <p className="mt-6 text-[var(--text-secondary)] text-lg leading-relaxed max-w-3xl">
            {sv
              ? "Vi säljer självklart alla Cvents produkter styckvis – Diamonds, 3D, annonser, Passkey – till exakt samma listpris som Cvent. Ni får samma Customer Success Manager hos Cvent och samma möjlighet att nå Top Responder-märkningen. Inget påslag, ingen mellanhand i priset."
              : "We of course sell every Cvent product individually – Diamonds, 3D, ads, Passkey – at exactly the same list price as Cvent. You get the same Customer Success Manager at Cvent and the same path to the Top Responder badge. No markup, no middleman in the price."}
          </p>
          <p className="mt-4 text-[var(--text-secondary)] text-lg leading-relaxed max-w-3xl">
            {sv
              ? "Men en Cvent-profil säljer inte sig själv. Därför har vi paketen: där ingår vi – med AI-säljagenter som bokar möten med eventköpare, LinkedIn-outreach, nyhetsbrev, strategi, svensk support och garantier på resultatet. Ni väljer hur mycket av oss ni vill ha med."
              : "But a Cvent profile doesn't sell itself. That's why we have the packages: they include us – with AI sales agents booking meetings with event buyers, LinkedIn outreach, newsletters, strategy, local support and guarantees on the results. You choose how much of us you want on board."}
          </p>
        </motion.div>

        <motion.div {...fadeUp} className="mt-12 rounded-2xl border border-[var(--border-default)] bg-[var(--bg-card)] overflow-hidden">
          <div className="grid grid-cols-[1fr_auto_auto] md:grid-cols-[1.6fr_1fr_1fr] text-[11px] font-mono uppercase tracking-[0.12em] text-[var(--text-dim)] border-b border-[var(--border-default)]">
            <div className="p-4 md:p-5">{sv ? "Cvent-produkter" : "Cvent products"}</div>
            <div className="p-4 md:p-5 text-center">{sv ? "Styckvis via oss" : "Individually via us"}</div>
            <div className="p-4 md:p-5 text-center" style={{ color: CVENT_GREEN }}>{sv ? "I våra paket" : "In our packages"}</div>
          </div>
          {COMPARE_CVENT.map((r) => (
            <div key={r.label.sv} className="grid grid-cols-[1fr_auto_auto] md:grid-cols-[1.6fr_1fr_1fr] border-b border-[var(--border-subtle)] text-sm">
              <div className="p-4 md:p-5 text-[var(--text-primary)]">{tx(r.label)}</div>
              <div className="p-4 md:p-5 text-center text-[var(--text-secondary)]">{tx(r.direct)}</div>
              <div className="p-4 md:p-5 text-center text-[var(--text-primary)] font-medium">{tx(r.pkg)}</div>
            </div>
          ))}
          <div className="grid grid-cols-[1fr_auto_auto] md:grid-cols-[1.6fr_1fr_1fr] text-[11px] font-mono uppercase tracking-[0.12em] text-[var(--text-dim)] border-b border-[var(--border-default)] bg-black/[0.02]">
            <div className="p-4 md:p-5">{sv ? "Det här finns bara i våra paket" : "Only in our packages"}</div>
            <div />
            <div />
          </div>
          {COMPARE_ONLY_US.map((r) => (
            <div key={r.label.sv} className="grid grid-cols-[1fr_auto_auto] md:grid-cols-[1.6fr_1fr_1fr] border-b border-[var(--border-subtle)] last:border-b-0 text-sm">
              <div className="p-4 md:p-5 text-[var(--text-primary)]">{tx(r.label)}</div>
              <div className="p-4 md:p-5 text-center text-[var(--text-muted)]">{sv ? "Finns inte" : "Not available"}</div>
              <div className="p-4 md:p-5 text-center font-medium inline-flex items-center justify-center gap-1.5 text-[var(--text-primary)]">
                <Check className="w-4 h-4" style={{ color: CVENT_GREEN }} /> {tx(r.pkg)}
              </div>
            </div>
          ))}
        </motion.div>
        <p className="mt-3 text-[12px] text-[var(--text-muted)]">{sv ? "* Top Responder-märkningen garanteras när ni följer vår guide. Når ni den inte ändå fortsätter vi jobba med er tills ni gör det." : "* The Top Responder badge is guaranteed when you follow our guide. If you still don't reach it, we keep working with you until you do."}</p>
      </section>

      {/* ══════════════════════════════ PRODUCTS ═════════════════════════ */}
      <section id="produkter" className="max-w-[1200px] mx-auto px-6 md:px-10 mb-24 md:mb-36 scroll-mt-28">
        <motion.div {...fadeUp}>
          <Label left={sv ? "VÅRT URVAL" : "OUR SELECTION"} right={sv ? "12 PRODUKTER" : "12 PRODUCTS"} />
          <h2 className="font-display text-[clamp(1.8rem,3.6vw,3rem)] font-medium tracking-tight leading-[1.05] text-[var(--text-primary)] max-w-4xl">
            {sv ? "Cvent har nästan 100 produkter. Vi har valt ut de tolv som gör mest skillnad." : "Cvent has almost 100 products. We picked the twelve that make the biggest difference."}
          </h2>
          <p className="mt-6 text-[var(--text-secondary)] text-lg leading-relaxed max-w-3xl">
            {sv
              ? "Ni ska inte behöva vara Cvent-experter. Därför förklarar vi varje produkt enkelt: vad den gör, ett exempel från verkligheten, en siffra och vilka paket den ingår i. Följ ett utländskt bolag som planerar en konferens i ert land – från att planeraren söker lokal tills gästerna checkar in."
              : "You shouldn't have to be a Cvent expert. So we explain each product simply: what it does, a real-world example, a number, and which packages include it. Follow a foreign company planning a conference in your country – from the planner's first search until the guests check in."}
          </p>
        </motion.div>

        <div className="mt-16 space-y-6 md:space-y-8">
          {PRODUCTS.map((p, i) => (
            <motion.article
              key={p.num}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-60px" }}
              transition={{ duration: 0.7, ease: EASE }}
              className="rounded-3xl bg-[var(--bg-card)] border border-[var(--border-default)] p-6 md:p-10 grid md:grid-cols-2 gap-8 md:gap-12 items-center"
            >
              <div className={i % 2 === 1 ? "md:order-2" : ""}>
                <ProductVisual p={p} sv={sv} />
              </div>
              <div className={i % 2 === 1 ? "md:order-1" : ""}>
                <div className="flex flex-wrap items-center gap-3 mb-4">
                  <span className="font-mono text-[10px] tracking-[0.12em] text-[var(--text-dim)]">{sv ? "PRODUKT" : "PRODUCT"} {p.num} / 12</span>
                  {p.group !== "standalone" && (
                    <span className="font-mono text-[9px] uppercase tracking-[0.1em] px-2 py-0.5 rounded-full bg-purple/10 text-purple">{tx(GROUP_LABEL[p.group])}</span>
                  )}
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-[var(--text-primary)] leading-tight">
                  {!sv && p.nameEn ? p.nameEn : p.name}. <span className="text-purple">{tx(p.tagline)}</span>
                </h3>
                <p className="mt-3 text-[var(--text-secondary)] text-[16px] leading-relaxed">{tx(p.description)}</p>

                <div className="mt-5 rounded-xl p-5 bg-tiffany/[0.08] border border-tiffany/20">
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-tiffany-dark mb-2">{sv ? "Så funkar det – ett exempel" : "How it works – an example"}</div>
                  <p className="text-[15px] leading-relaxed text-[var(--text-primary)]">{tx(p.example)}</p>
                </div>

                <ul className="mt-5 space-y-2">
                  {p.bullets.map((b) => (
                    <li key={b.sv} className="flex gap-2.5 text-[15px] text-[var(--text-secondary)]">
                      <Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: CVENT_GREEN }} /> {tx(b)}
                    </li>
                  ))}
                </ul>

                {p.stat && (
                  <div className="mt-5 flex flex-wrap items-baseline gap-x-4 gap-y-1 pt-4 border-t border-[var(--border-subtle)]">
                    <span className="font-display text-3xl font-medium tracking-tight text-[var(--text-primary)]">{p.stat.value}</span>
                    <span className="text-sm text-[var(--text-secondary)] max-w-md">{tx(p.stat.label)}</span>
                  </div>
                )}
                {p.bestFor && (
                  <div className="mt-3 text-sm">
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-dim)] mr-2">{sv ? "Bäst för" : "Best for"}</span>
                    <span className="font-medium text-[var(--text-primary)]">{tx(p.bestFor.title)}</span>
                    <span className="text-[var(--text-secondary)]"> — {tx(p.bestFor.text)}</span>
                  </div>
                )}
                <div className="mt-3 text-sm">
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-dim)] mr-2">{sv ? "Ingår i" : "Included in"}</span>
                  <span className="text-[var(--text-primary)]">{tx(p.includedIn)}</span>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
        <p className="mt-4 text-[12px] text-[var(--text-muted)]">{sv ? "Skärmbilder: Cvent. RFP Showcase, Promotions Hub och Passkey visas som illustrationer." : "Screenshots: Cvent. RFP Showcase, Promotions Hub and Passkey are shown as illustrations."}</p>

        {/* CventIQ + Top Responder */}
        <motion.div {...fadeUp} className="mt-12 grid md:grid-cols-2 gap-3">
          <div className="rounded-2xl p-7 md:p-8 bg-[#0f1a14] text-white border border-white/5">
            <div className="flex items-center gap-2 mb-5">
              <Sparkles className="w-4 h-4" style={{ color: CVENT_GREEN }} />
              <span className="font-mono text-[10px] uppercase tracking-[0.12em]" style={{ color: CVENT_GREEN }}>CventIQ · {sv ? "AI i plattformen" : "AI in the platform"}</span>
            </div>
            <h3 className="font-display text-2xl font-medium tracking-tight text-white">{sv ? "AI som gör jobbet åt er." : "AI that does the work for you."}</h3>
            <p className="mt-3 text-white/60 text-[15px] leading-relaxed">
              {sv
                ? "Cvent har AI inbyggt i plattformen och kallar den CventIQ. Ni köper den inte separat – ni möter den i verktygen som ingår i ert paket: planeraren söker med egna ord, Response Assistant fyller i svaren åt er, Planner Navigator föreslår vem ni ska kontakta, och 3D-salen möbleras på sekunder."
                : "Cvent has AI built into the platform and calls it CventIQ. You don't buy it separately – you meet it in the tools included in your package: planners search in their own words, Response Assistant fills in your answers, Planner Navigator suggests who to contact, and the 3D room is set up in seconds."}
            </p>
          </div>
          <div className="rounded-2xl p-7 md:p-8 bg-[var(--bg-card)] border border-[var(--border-default)]">
            <div className="flex items-center gap-2 mb-5">
              <BadgeCheck className="w-4 h-4 text-purple" />
              <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-purple">Top Responder · {sv ? "I alla paket" : "In all packages"}</span>
            </div>
            <h3 className="font-display text-2xl font-medium tracking-tight text-[var(--text-primary)]">{sv ? "Att märkas som snabb på att svara." : "Be marked as fast to respond."}</h3>
            <p className="mt-3 text-[var(--text-secondary)] text-[15px] leading-relaxed">
              {sv
                ? "Ingen produkt, utan en märkning från Cvent. Planerare kan filtrera så att de bara ser anläggningar som har den. 80 % av förfrågningarna vinns av någon av de tre som svarar först. Vi följer upp era svarstider, ger er guide och svarsmallar – och jobbar med er tills ni når märkningen. Det är vår garanti."
                : "Not a product, but a badge from Cvent. Planners can filter to only see venues that have it. 80% of RFPs are won by one of the first three to respond. We track your response times, give you the guide and templates – and keep working with you until you reach the badge. That's our guarantee."}
            </p>
          </div>
        </motion.div>
      </section>

      {/* ══════════════════════════════ PACKAGES (dark) ══════════════════ */}
      <DarkZone>
        <section id="paket" className="max-w-[1200px] mx-auto px-6 md:px-10 py-24 md:py-36 scroll-mt-20">
          <motion.div {...fadeUp}>
            <div className="flex justify-between items-center mb-8">
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/40">{sv ? "VÅRA PAKET" : "OUR PACKAGES"}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/40">{sv ? "VÄLJ HUR MYCKET AV OSS NI VILL HA" : "CHOOSE HOW MUCH OF US YOU WANT"}</span>
            </div>
            <h2 className="font-display text-[clamp(1.8rem,3.6vw,3rem)] font-medium tracking-tight leading-[1.05] text-white max-w-4xl">
              {sv ? "Fyra paket. Cvent-produkterna till listpris – och oss på köpet." : "Four packages. Cvent products at list price – and us included."}
            </h2>
            <p className="mt-6 text-white/60 text-lg leading-relaxed max-w-3xl">
              {sv
                ? "Cvent-produkterna i paketen kostar listpris – samma som hos Cvent. Vår del av paketet, med bokade möten, garantier och support, prissätter vi efter er anläggning och ort. Prata med oss så får ni ett exakt pris."
                : "The Cvent products in the packages cost list price – the same as at Cvent. Our part of the package, with booked meetings, guarantees and support, is priced for your venue and city. Talk to us for an exact quote."}
            </p>
          </motion.div>

          <div className="mt-10 grid md:grid-cols-2 xl:grid-cols-4 gap-3">
            {PACKAGES.map((pk, i) => (
              <motion.div
                key={pk.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.7, ease: EASE, delay: i * 0.06 }}
                className={`relative rounded-2xl p-6 md:p-7 flex flex-col border ${pk.highlight ? "bg-white/[0.07] border-white/20" : "bg-white/[0.03] border-white/[0.08]"}`}
              >
                {pk.highlight && (
                  <span className="absolute -top-3 left-6 font-mono text-[9px] uppercase tracking-[0.12em] px-2.5 py-1 rounded-full text-[#0a0a0a]" style={{ backgroundColor: CVENT_GREEN }}>
                    {sv ? "Mest valt" : "Most popular"}
                  </span>
                )}
                <div className="flex items-center justify-between">
                  <h3 className="font-display text-2xl font-medium tracking-tight text-white">{pk.name}</h3>
                  <span className="font-mono text-[10px] tracking-[0.1em] text-white/40">{pk.diamonds} {pk.diamonds === 1 ? "DIAMOND" : "DIAMONDS"}</span>
                </div>
                <p className="mt-1 text-sm text-white/50">{tx(pk.tagline)}</p>
                <div className="mt-6 pt-5 border-t border-white/[0.08]">
                  <div className="font-mono text-[9px] uppercase tracking-[0.12em] mb-3" style={{ color: CVENT_GREEN }}>{sv ? "Från Cvent · listpris" : "From Cvent · list price"}</div>
                  <ul className="space-y-2">
                    {pk.cventIncluded.map((f) => (
                      <li key={f.sv} className="flex gap-2 text-[13px] text-white/75 leading-snug"><Check className="w-3.5 h-3.5 mt-0.5 shrink-0" style={{ color: CVENT_GREEN }} />{tx(f)}</li>
                    ))}
                  </ul>
                </div>
                <div className="mt-5 pt-5 border-t border-white/[0.08] flex-1">
                  <div className="font-mono text-[9px] uppercase tracking-[0.12em] text-tiffany mb-3">{sv ? "Från EventPartner · ingår" : "From EventPartner · included"}</div>
                  <ul className="space-y-2">
                    {pk.epIncluded.map((f) => (
                      <li key={f.sv} className="flex gap-2 text-[13px] text-white/75 leading-snug"><Check className="w-3.5 h-3.5 mt-0.5 shrink-0 text-tiffany" />{tx(f)}</li>
                    ))}
                  </ul>
                </div>
                <button onClick={openBookingPicker} className={`mt-7 w-full rounded-full py-3 text-sm font-semibold transition-all hover:scale-[1.02] ${pk.highlight ? "bg-white text-[#111]" : "bg-white/[0.08] text-white hover:bg-white/[0.14]"}`}>
                  {sv ? "Prata med oss om " : "Talk to us about "}{pk.name}
                </button>
              </motion.div>
            ))}
          </div>

          {/* ─── Payment models ─── */}
          <motion.div {...fadeUp} className="mt-20">
            <div className="flex justify-between items-center mb-8">
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/40">{sv ? "TVÅ SÄTT ATT BETALA" : "TWO WAYS TO PAY"}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.15em] text-white/40">{sv ? "NI VÄLJER" : "YOUR CHOICE"}</span>
            </div>
            <h2 className="font-display text-[clamp(1.8rem,3.6vw,3rem)] font-medium tracking-tight leading-[1.05] text-white max-w-4xl">
              {sv ? "Betala paketet i förskott – eller betala bara för det vi levererar." : "Pay for the package upfront – or pay only for what we deliver."}
            </h2>
            <div className="mt-10 grid md:grid-cols-2 gap-3">
              <div className="rounded-2xl p-7 md:p-9 border border-white/20 bg-white/[0.06]">
                <div className="flex items-center gap-2 mb-5">
                  <Wallet className="w-4 h-4" style={{ color: CVENT_GREEN }} />
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em]" style={{ color: CVENT_GREEN }}>{sv ? "Alternativ 1 · Förskott" : "Option 1 · Upfront"}</span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-white">{sv ? "Betala upfront. Noll provision." : "Pay upfront. Zero commission."}</h3>
                <p className="mt-4 text-white/60 text-[15px] leading-relaxed">
                  {sv
                    ? "Ni betalar paketet i förskott – ett avtal och en samlad faktura för året. Då tar vi noll provision på allt som kommer in: varje förfrågan, varje bokat möte, varje affär är er, till 100 %. Ni vet exakt vad året kostar och all uppsida är er egen."
                    : "You pay for the package upfront – one agreement and one consolidated invoice for the year. Then we take zero commission on everything that comes in: every RFP, every booked meeting, every deal is yours, 100%. You know exactly what the year costs, and all the upside is yours."}
                </p>
                <ul className="mt-6 space-y-2 text-[14px] text-white/75">
                  <li className="flex gap-2"><Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: CVENT_GREEN }} />{sv ? "0 % provision på alla intäkter via Cvent och våra kampanjer" : "0% commission on all revenue via Cvent and our campaigns"}</li>
                  <li className="flex gap-2"><Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: CVENT_GREEN }} />{sv ? "Fast, förutsägbar kostnad för hela året" : "Fixed, predictable cost for the whole year"}</li>
                  <li className="flex gap-2"><Check className="w-4 h-4 mt-0.5 shrink-0" style={{ color: CVENT_GREEN }} />{sv ? "3x-garantin: når vi inte dit får ni mellanskillnaden som kredit" : "The 3x guarantee: if we fall short, you get the difference as credit"}</li>
                </ul>
              </div>
              <div className="rounded-2xl p-7 md:p-9 border border-white/[0.08] bg-white/[0.03]">
                <div className="flex items-center gap-2 mb-5">
                  <Percent className="w-4 h-4 text-tiffany" />
                  <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-tiffany">{sv ? "Alternativ 2 · Provision" : "Option 2 · Commission"}</span>
                </div>
                <h3 className="font-display text-2xl md:text-3xl font-medium tracking-tight text-white">{sv ? "Betala bara för det vi levererar." : "Pay only for what we deliver."}</h3>
                <p className="mt-4 text-white/60 text-[15px] leading-relaxed">
                  {sv
                    ? "Vill ni hellre dela risken med oss? Då tar vi enbart provision på de affärer vi levererar – förfrågningar och möten som kommer via vårt arbete. Inget resultat, ingen provision. Cvent-produkterna betalas fortfarande till listpris, men vår del av paketet betalar sig självt."
                    : "Prefer to share the risk with us? Then we only take a commission on the business we deliver – RFPs and meetings that come through our work. No results, no commission. The Cvent products are still paid at list price, but our part of the package pays for itself."}
                </p>
                <ul className="mt-6 space-y-2 text-[14px] text-white/75">
                  <li className="flex gap-2"><Check className="w-4 h-4 mt-0.5 shrink-0 text-tiffany" />{sv ? "Provision enbart på affärer vi kan visa att vi levererat" : "Commission only on business we can show we delivered"}</li>
                  <li className="flex gap-2"><Check className="w-4 h-4 mt-0.5 shrink-0 text-tiffany" />{sv ? "Lägre tröskel att komma igång" : "Lower threshold to get started"}</li>
                  <li className="flex gap-2"><Check className="w-4 h-4 mt-0.5 shrink-0 text-tiffany" />{sv ? "Vi tjänar bara pengar när ni gör det" : "We only make money when you do"}</li>
                </ul>
              </div>
            </div>
            <p className="mt-5 text-[12px] text-white/35 max-w-3xl">
              {sv ? "Provisionsnivå och exakta villkor sätts i avtalet. Cvents produkter faktureras alltid till Cvents listpris, oavsett betalmodell." : "Commission level and exact terms are set in the agreement. Cvent products are always invoiced at Cvent's list price, regardless of payment model."}
            </p>
          </motion.div>
        </section>
      </DarkZone>

      {/* ══════════════════════════════ GUARANTEES ═══════════════════════ */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-10 py-24 md:py-36">
        <motion.div {...fadeUp}>
          <Label left={sv ? "GARANTIERNA · I ALLA PAKET" : "THE GUARANTEES · IN ALL PACKAGES"} right={sv ? "12 MÅNADER FRÅN STARTDATUM" : "12 MONTHS FROM START DATE"} />
          <h2 className="font-display text-[clamp(1.8rem,3.6vw,3rem)] font-medium tracking-tight leading-[1.05] text-[var(--text-primary)] max-w-4xl">
            {sv ? "Det här garanterar vi. Det här behöver vi från er." : "This is what we guarantee. This is what we need from you."}
          </h2>
        </motion.div>

        <div className="mt-12 grid md:grid-cols-3 gap-3">
          {[
            {
              icon: Target, v: "3x",
              t: sv ? "Förfrågningar värda 3x paketpriset" : "RFPs worth 3x the package price",
              d: sv
                ? "Mäts som värdet av förfrågningar via Cvent och från våra egna kampanjer, under 12 månader från startdatum. Når vi inte dit får ni mellanskillnaden av er investering som kredit på våra tjänster."
                : "Measured as the value of RFPs via Cvent and from our own campaigns, over 12 months from the start date. If we fall short, you receive the difference as credit on our services.",
            },
            {
              icon: Clock, v: sv ? "1/mån" : "1/mo",
              t: sv ? "Ett bokat möte i månaden per LinkedIn-konto" : "One booked meeting per month per LinkedIn account",
              d: sv
                ? "Genomfört med en eventköpare, i snitt över avtalsåret. Dyker eventköparen inte upp bokar vi ett nytt möte."
                : "Held with an event buyer, on average over the contract year. If the buyer doesn't show, we book a new meeting.",
            },
            {
              icon: ShieldCheck, v: "Top Responder",
              t: sv ? "Vi jobbar med er tills ni når märkningen" : "We work with you until you reach the badge",
              d: sv
                ? "Följer ni vår guide når ni märkningen. Uppfyller ni villkoren men inte når den, fortsätter vi jobba med er tills ni gör det."
                : "Follow our guide and you'll reach the badge. If you meet the conditions but don't get there, we keep working with you until you do.",
            },
          ].map((g) => (
            <motion.div key={g.v} {...fadeUp} className="rounded-2xl p-7 bg-[var(--bg-card)] border border-[var(--border-default)]">
              <g.icon className="w-5 h-5 text-purple mb-5" />
              <div className="font-display text-3xl font-medium tracking-tight text-[var(--text-primary)]">{g.v}</div>
              <div className="mt-2 font-medium text-[var(--text-primary)]">{g.t}</div>
              <p className="mt-3 text-sm text-[var(--text-secondary)] leading-relaxed">{g.d}</p>
            </motion.div>
          ))}
        </div>

        <motion.div {...fadeUp} className="mt-3 rounded-2xl p-7 md:p-8 bg-[var(--bg-card)] border border-[var(--border-default)] grid md:grid-cols-[auto_1fr] gap-6 md:gap-12 items-start">
          <div>
            <div className="flex items-center gap-2 mb-2"><Handshake className="w-4 h-4 text-tiffany-dark" /><span className="font-mono text-[10px] uppercase tracking-[0.12em] text-[var(--text-dim)]">{sv ? "Er del" : "Your part"}</span></div>
            <div className="font-display text-xl font-medium text-[var(--text-primary)]">{sv ? "Fyra saker. Allt annat sköter vi." : "Four things. We handle the rest."}</div>
          </div>
          <ol className="grid sm:grid-cols-2 gap-x-8 gap-y-3 text-[15px] text-[var(--text-secondary)]">
            {[
              sv ? "Var med på båda genomgångarna live" : "Attend both walkthroughs live",
              sv ? "Lägg upp bilder och all info inom 30 dagar" : "Upload photos and all info within 30 days",
              sv ? "Svara på förfrågningar inom 2 arbetsdagar" : "Respond to RFPs within 2 working days",
              sv ? "Följ Top Responder-guiden" : "Follow the Top Responder guide",
            ].map((s, i) => (
              <li key={s} className="flex gap-3"><span className="font-mono text-[11px] text-purple mt-0.5">0{i + 1}</span>{s}</li>
            ))}
          </ol>
        </motion.div>
        <p className="mt-4 text-[12px] text-[var(--text-muted)] max-w-3xl">
          {sv ? "Garantierna lämnas av EventPartner och gäller när ni uppfyllt villkoren. Kredit ges på förfrågningsgarantin. Fullständiga villkor i avtalet." : "Guarantees are provided by EventPartner and apply once you have met the conditions. Credit is given on the RFP guarantee. Full terms in the agreement."}
        </p>
      </section>

      {/* ══════════════════════════════ TIMELINE ═════════════════════════ */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-10 mb-24 md:mb-36">
        <motion.div {...fadeUp}>
          <Label left={sv ? "UPPSTART" : "ONBOARDING"} right={sv ? "SÅ KOMMER NI IGÅNG" : "HOW YOU GET STARTED"} />
          <h2 className="font-display text-[clamp(1.8rem,3.6vw,3rem)] font-medium tracking-tight leading-[1.05] text-[var(--text-primary)] max-w-4xl">
            {sv ? "Från signerat avtal till första bokade mötet inom en månad." : "From signed agreement to the first booked meeting within a month."}
          </h2>
        </motion.div>
        <div className="mt-12 relative">
          <div className="absolute left-[7px] md:left-1/2 top-2 bottom-2 w-px bg-[var(--border-default)]" />
          <div className="space-y-8">
            {TIMELINE.map((s, i) => (
              <motion.div key={s.when.sv} {...fadeUp} className={`relative md:grid md:grid-cols-2 md:gap-12 ${i % 2 ? "" : ""}`}>
                <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 top-1.5 w-[15px] h-[15px] rounded-full border-2 border-[var(--bg-primary)] bg-purple" />
                <div className={`pl-8 md:pl-0 ${i % 2 === 0 ? "md:text-right md:pr-12" : "md:col-start-2 md:pl-12"}`}>
                  <div className="font-mono text-[10px] uppercase tracking-[0.12em] text-purple">{tx(s.when)}</div>
                  <div className="mt-1 font-display text-lg font-medium text-[var(--text-primary)]">{tx(s.title)}</div>
                  <p className="mt-1 text-sm text-[var(--text-secondary)] leading-relaxed">{tx(s.text)}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ══════════════════════════════ ADD-ONS ══════════════════════════ */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-10 mb-24 md:mb-36">
        <motion.div {...fadeUp}>
          <Label left={sv ? "TILLÄGG" : "ADD-ONS"} right={sv ? "BYGG PÅ NÄR NI VILL" : "ADD WHEN YOU WANT"} />
          <h2 className="font-display text-[clamp(1.8rem,3.6vw,3rem)] font-medium tracking-tight leading-[1.05] text-[var(--text-primary)] max-w-4xl">
            {sv ? "Behöver ni mer? Lägg till styckvis." : "Need more? Add it piece by piece."}
          </h2>
        </motion.div>
        <div className="mt-12 grid md:grid-cols-2 gap-3">
          {[
            { title: sv ? "Från Cvent · listpris" : "From Cvent · list price", rows: ADDONS_CVENT, color: CVENT_GREEN },
            { title: sv ? "Från EventPartner" : "From EventPartner", color: "#6AD8D2", rows: ADDONS_EP },
          ].map((grp) => (
            <motion.div key={grp.title} {...fadeUp} className="rounded-2xl bg-[var(--bg-card)] border border-[var(--border-default)] overflow-hidden">
              <div className="px-6 py-4 font-mono text-[10px] uppercase tracking-[0.12em] border-b border-[var(--border-default)]" style={{ color: grp.color === CVENT_GREEN ? "#0a9a48" : "#3fa8a0" }}>{grp.title}</div>
              {grp.rows.map((r) => (
                <div key={r.label.sv} className="flex justify-between gap-6 px-6 py-4 border-b border-[var(--border-subtle)] last:border-b-0 text-[15px]">
                  <span className="text-[var(--text-primary)]">{tx(r.label)}</span>
                </div>
              ))}
            </motion.div>
          ))}
        </div>
        <p className="mt-4 text-[12px] text-[var(--text-muted)]">
          {sv ? "Cvent-tillägg till Cvents listpris. Större anläggningar, fler 3D-lokaler och displayannonser offereras separat." : "Cvent add-ons at Cvent's list price. Larger venues, additional 3D rooms and display ads are quoted separately."}
        </p>
      </section>

      {/* ══════════════════════════════ CTA / CONTACT ════════════════════ */}
      <section className="max-w-[1200px] mx-auto px-6 md:px-10 pb-24 md:pb-36">
        <motion.div {...fadeUp} className="rounded-3xl p-8 md:p-14 bg-[#0f1a14] text-white border border-white/5 relative overflow-hidden">
          <div className="absolute -top-40 -right-40 w-[480px] h-[480px] rounded-full opacity-20 blur-[120px]" style={{ backgroundColor: CVENT_GREEN }} />
          <div className="relative grid lg:grid-cols-[1.2fr_1fr] gap-10 lg:gap-16 items-end">
            <div>
              <Image src="/Images/logos/cvent-green.png" alt="Cvent" width={96} height={22} className="h-[20px] w-auto mb-8" />
              <h2 className="font-display text-[clamp(1.8rem,3.6vw,3rem)] font-medium tracking-tight leading-[1.05] text-white">
                {sv ? "Nästa steg: välj paket, signera, kom igång." : "Next step: pick a package, sign, get started."}
              </h2>
              <p className="mt-5 text-white/60 text-lg leading-relaxed max-w-xl">
                {sv
                  ? "Berätta vilket paket som passar er, så skickar vi avtalet. Ett avtal, en samlad faktura – och vi bokar in er på Cvents första genomgång direkt."
                  : "Tell us which package fits, and we'll send the agreement. One contract, one invoice – and we book you into Cvent's first walkthrough right away."}
              </p>
              <div className="mt-8 flex flex-wrap gap-3">
                <button onClick={openBookingPicker} className="inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold text-[#0a0a0a] hover:scale-[1.02] transition-transform" style={{ backgroundColor: CVENT_GREEN }}>
                  {sv ? "Boka ett möte" : "Book a meeting"} <ArrowRight className="w-4 h-4" />
                </button>
                <a href="mailto:joakim@eventpartner.io?subject=Cvent-paket" className="inline-flex items-center gap-2 rounded-full border border-white/15 px-6 py-3 text-sm font-medium text-white hover:bg-white/[0.06] transition-colors">
                  <Mail className="w-4 h-4" /> {sv ? "Mejla oss" : "Email us"}
                </a>
              </div>
            </div>
            <div className="grid gap-2">
              {CONTACTS.map((c) => (
                <a key={c.email} href={`mailto:${c.email}`} className="flex items-center justify-between gap-4 rounded-xl px-5 py-4 bg-white/[0.05] border border-white/[0.08] hover:bg-white/[0.09] transition-colors">
                  <div>
                    <div className="text-[15px] font-medium">{c.name}</div>
                    <div className="text-[12px] text-white/50">{c.role} · {c.email}</div>
                  </div>
                  <ArrowRight className="w-4 h-4 text-white/40" />
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      </section>
    </main>
  );
}
