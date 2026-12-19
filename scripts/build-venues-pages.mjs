// Builds one pre-rendered venues page per language from public/venues.html,
// so search engines get real text per URL instead of a JavaScript language switch.
// Run: node scripts/build-venues-pages.mjs   (re-run after every edit of public/venues.html)
import { readFileSync, writeFileSync } from "node:fs";
import { JSDOM, VirtualConsole } from "jsdom";

const SRC = "public/venues.html";
const BASE = "https://eventpartner.io";
const HREFLANG = { sv: "sv", en: "en", no: "nb", da: "da" };
const META = {
  sv: {
    title: "Cvent-marknadsföring för hotell och konferensanläggningar | EventPartner",
    description:
      "EventPartner är Cvent Agency Partner. Vi hjälper hotell, konferensanläggningar, herrgårdar och slott att få fler bokningar via Cvent.",
  },
  en: {
    title: "Cvent marketing for hotels and conference venues | EventPartner",
    description:
      "EventPartner is a Cvent Agency Partner. We help hotels, conference venues, manor houses and castles win more bookings through Cvent.",
  },
  no: {
    title: "Cvent-markedsføring for hoteller og konferansesteder | EventPartner",
    description:
      "EventPartner er Cvent Agency Partner. Vi hjelper hoteller, konferansesteder, herregårder og slott med å få flere bookinger via Cvent.",
  },
  da: {
    title: "Cvent-markedsføring til hoteller og konferencesteder | EventPartner",
    description:
      "EventPartner er Cvent Agency Partner. Vi hjælper hoteller, konferencesteder, herregårde og slotte med at få flere bookinger via Cvent.",
  },
};

const source = readFileSync(SRC, "utf8");
const quiet = new VirtualConsole(); // swallow errors from browser APIs jsdom lacks

for (const lang of Object.keys(META)) {
  // 1. Let the page's own script translate a live copy.
  const live = new JSDOM(source, {
    url: `${BASE}/venues?lang=${lang}`,
    runScripts: "dangerously",
    pretendToBeVisual: true,
    virtualConsole: quiet,
  });
  await new Promise((r) => setTimeout(r, 300));
  const L = live.window.document;
  if (L.documentElement.lang !== lang) throw new Error(`script did not switch to ${lang}`);

  // 2. Copy only the translated text into a clean, script-free parse of the source.
  const clean = new JSDOM(source);
  const C = clean.window.document;
  let copied = 0;
  C.querySelectorAll("body [id]").forEach((el) => {
    if (el.children.length && el.querySelector("[id],[data-k],script,form,input,select,video")) return;
    const twin = L.getElementById(el.id);
    if (twin && twin.innerHTML !== el.innerHTML && !el.matches("script,style,video,select,form")) {
      el.innerHTML = twin.innerHTML;
      copied++;
    }
  });
  const pair = (sel, fn) => {
    const a = C.querySelectorAll(sel), b = L.querySelectorAll(sel);
    if (a.length !== b.length) throw new Error(`${sel}: ${a.length} vs ${b.length}`);
    a.forEach((el, i) => fn(el, b[i]));
  };
  pair("[data-k]", (el, t) => { el.innerHTML = t.innerHTML; copied++; });
  pair("[data-alt]", (el, t) => el.setAttribute("alt", t.getAttribute("alt") ?? ""));
  pair("[placeholder]", (el, t) => el.setAttribute("placeholder", t.getAttribute("placeholder")));
  pair("option", (el, t) => { el.textContent = t.textContent; });
  pair(".lang-btn", (el, t) => el.setAttribute("aria-pressed", t.getAttribute("aria-pressed")));

  // 3. Head: language, title, description, canonical, hreflang; drop the noindex.
  C.documentElement.lang = lang; // the page script keys on sv/en/no/da
  C.querySelector("title").textContent = META[lang].title;
  C.querySelector('meta[name="description"]').setAttribute("content", META[lang].description);
  C.querySelector('meta[name="robots"]')?.remove();
  const head = C.head;
  const add = (tag, attrs) => {
    const el = C.createElement(tag);
    Object.entries(attrs).forEach(([k, v]) => el.setAttribute(k, v));
    head.appendChild(el);
  };
  add("link", { rel: "canonical", href: `${BASE}/${lang}/venues` });
  for (const l of Object.keys(META)) add("link", { rel: "alternate", hreflang: HREFLANG[l], href: `${BASE}/${l}/venues` });
  add("link", { rel: "alternate", hreflang: "x-default", href: `${BASE}/en/venues` });
  add("meta", { property: "og:title", content: META[lang].title });
  add("meta", { property: "og:description", content: META[lang].description });
  add("meta", { property: "og:url", content: `${BASE}/${lang}/venues` });
  add("meta", { property: "og:type", content: "website" });

  // 4. Script: this file is always its own language; the flag buttons go to the other URLs.
  let html = "<!DOCTYPE html>\n" + C.documentElement.outerHTML;
  const swap = (a, b) => {
    if (!html.includes(a)) throw new Error("marker missing: " + a);
    html = html.replace(a, b);
  };
  swap("  applyLang(startLang);", `  startLang = '${lang}';\n  applyLang(startLang);`);
  swap(
    "btn.addEventListener('click', () => applyLang(btn.dataset.lang));",
    "btn.addEventListener('click', () => { window.location.href = '/' + btn.dataset.lang + '/venues' + window.location.hash; });",
  );
  writeFileSync(`public/venues-${lang}.html`, html);
  console.log(lang, "ok, translated blocks:", copied, "bytes:", html.length);
}
