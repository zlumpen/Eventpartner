/**
 * Regional conference pages (SEO landing pages) under /[locale]/konferens/[slug].
 * Swedish only for now: English versions get their own English URLs later.
 * Every row was checked in Dec 2026 against the page named in `source`.
 * Re-check before each content update; drop a figure rather than guess it.
 */

export type ConfRow = { name: string; where: string; note: string; /** page the facts were checked against */ source: string };
export type ConfTip = { title: string; text: string };
export type ConfFaq = { question: string; answer: string };

export type ConferencePageContent = {
  seoTitle: string;
  seoDescription: string;
  h1: string;
  lead: string;
  intro: string[];
  tableHeading: string;
  colName: string;
  colWhere: string;
  colNote: string;
  rows: ConfRow[];
  tableFootnote: string;
  tipsHeading: string;
  tips: ConfTip[];
  faqHeading: string;
  faqs: ConfFaq[];
  ctaTitle: string;
  ctaText: string;
  ctaButton: string;
};

export type ConferencePage = {
  slug: string;
  /** Short label used in the hub and in related links */
  label: { sv: string; en: string };
  teaser: { sv: string; en: string };
  sv: ConferencePageContent;
};

const CTA_SV = {
  ctaTitle: "Vill du ha förslag på rätt anläggning?",
  ctaText:
    "Beskriv ert event en gång: datum, antal gäster och önskemål. Vi söker bland anläggningar och återkommer med minst tre handplockade förslag. Det är kostnadsfritt.",
  ctaButton: "Skicka en förfrågan",
};

const COLS = { colName: "Anläggning", colWhere: "Läge", colNote: "Kort om" };
const FOOTNOTE =
  "Uppgifterna kommer från anläggningarnas, hotellkedjornas eller besöksorganisationernas egna sidor och kontrollerades i december 2026. Kapacitet beror på upplägg, så fråga alltid om just ert arrangemang.";

const FAQ_FREE_SV: ConfFaq = {
  question: "Vad kostar det att använda EventPartner?",
  answer:
    "Att skicka en förfrågan till EventPartner är kostnadsfritt. Priset på själva anläggningen får ni i förslagen och det varierar med datum, antal gäster och paket.",
};
const FAQ_HOW_SV: ConfFaq = {
  question: "Hur får jag förslag?",
  answer:
    "Du beskriver ditt event en gång. Vi söker bland anläggningar och återkommer med minst tre handplockade förslag som passar datum, gruppstorlek och önskemål.",
};

export const CONFERENCE_PAGES: ConferencePage[] = [
  {
    slug: "arlanda",
    label: { sv: "Konferens nära Arlanda", en: "Conferences near Arlanda" },
    teaser: {
      sv: "Flygplatshotell, slott och kongresscenter inom rimligt avstånd från Arlanda.",
      en: "Airport hotels, castles and congress centres within reach of Arlanda.",
    },
    sv: {
      seoTitle: "Konferens nära Arlanda: anläggningar att jämföra",
      seoDescription:
        "Jämför konferensanläggningar vid och nära Arlanda, från flygplatshotell till slott och kongresscenter. Få minst 3 handplockade förslag, kostnadsfritt.",
      h1: "Konferensanläggning nära Arlanda",
      lead: "Samla gäster som flyger in från hela landet eller Europa, utan lång resa in till stan.",
      intro: [
        "Arlanda är ett naturligt val när deltagarna kommer med flyg. Det finns konferenshotell alldeles intill flygplatsen och anläggningar en bit bort som ger mer ro för kick-off och längre möten.",
        "Nedan jämför vi några alternativ. Kontrollera alltid kapacitet och tillgänglighet för just ert datum.",
      ],
      tableHeading: "Konferensanläggningar vid och nära Arlanda",
      ...COLS,
      rows: [
        { name: "Radisson Blu Arlandia Hotel", where: "Cirka 2 km från flygplatsen, gratis buss", note: "24 mötesrum, upp till 244 personer", source: "radissonhotels.com" },
        { name: "Scandic Arlandastad", where: "Fem minuter med bil från Arlanda", note: "Största mötesrummet rymmer upp till 100 personer", source: "scandichotels.com" },
        { name: "Clarion Hotel Arlanda Airport", where: "Arlanda flygplats", note: "Stort konferenshotell, upp till 2 200 personer enligt kedjan", source: "strawberryhotels.com" },
        { name: "Quality Hotel Arlanda XPO", where: "Arlandastad", note: "Upp till 550 personer enligt kedjan", source: "strawberryhotels.com" },
        { name: "Johannesbergs Slott", where: "20 minuter från Arlanda, 50 från Stockholm", note: "Konferens med golf och spa", source: "roslagen.se" },
        { name: "Aronsborgs Konferenshotell, Bålsta", where: "Cirka 40 minuter från flygplatsen enligt hotellet", note: "Eventytor för upp till 500 personer, 196 hotellrum", source: "strawberryhotels.com" },
        { name: "Uppsala Konsert & Kongress", where: "Centrala Uppsala, 18 minuter från Arlanda", note: "Konferens och kongress", source: "ukk.se" },
      ],
      tableFootnote: FOOTNOTE,
      tipsHeading: "Att tänka på när du väljer konferens vid Arlanda",
      tips: [
        { title: "Välj efter hur gästerna reser", text: "Flyger de in är ett hotell vid flygplatsen enklast. Kommer de med tåg eller bil kan en anläggning längre bort ge bättre miljö." },
        { title: "Räkna med restiden", text: "Avstånden skiljer sig mycket, från några minuter till runt 40 minuter. Fråga hur gruppen tar sig från terminalen." },
        { title: "Fråga om buss och parkering", text: "Radisson Blu Arlandia anger gratis buss till flygplatsen. Fråga övriga hotell vad som gäller." },
        { title: "Boka i god tid", text: "Anläggningar nära flygplatsen används för både affärsresor och konferenser. Hör av dig tidigt för ert datum." },
      ],
      faqHeading: "Vanliga frågor om konferens nära Arlanda",
      faqs: [
        { question: "Vilka konferensanläggningar ligger nära Arlanda?", answer: "Bland annat Clarion Hotel Arlanda Airport, Radisson Blu Arlandia, Quality Hotel Arlanda XPO och Scandic Arlandastad. Tabellen ovan visar fler alternativ en bit bort." },
        { question: "Går det att ha konferens med övernattning nära Arlanda?", answer: "Ja. Hotellen vid flygplatsen har rum, och även slott och konferenshotell i närheten erbjuder övernattning. Ange det i förfrågan." },
        { question: "Hur stor grupp ryms?", answer: "Det varierar mycket, från mindre mötesrum till anläggningar för flera hundra personer. Uppgifter per anläggning står i tabellen ovan." },
        { question: "Finns det alternativ utanför flygplatsområdet?", answer: "Ja. Johannesbergs Slott anger 20 minuter från Arlanda och Uppsala Konsert & Kongress 18 minuter." },
        FAQ_FREE_SV,
        FAQ_HOW_SV,
      ],
      ...CTA_SV,
    },
  },
  {
    slug: "skargarden-stockholm",
    label: { sv: "Konferens i Stockholms skärgård", en: "Conferences in the Stockholm archipelago" },
    teaser: {
      sv: "Konferens vid vattnet, från spahotell till konferensdag på Vaxholms Kastell.",
      en: "Conferences by the water, from spa hotels to a conference day at Vaxholm Fortress.",
    },
    sv: {
      seoTitle: "Konferens i Stockholms skärgård: anläggningar att jämföra",
      seoDescription:
        "Jämför konferens i Stockholms skärgård: spahotell, anläggningar vid vattnet och konferensdag med båt till Vaxholm. Få minst 3 förslag, kostnadsfritt.",
      h1: "Konferens i Stockholms skärgård",
      lead: "Vatten, natur och en resa dit som blir en del av upplevelsen.",
      intro: [
        "Skärgården ger en annan miljö än stadens konferenshotell. Gruppen kommer bort från vardagen, och det passar kick-offer, strategidagar och möten där ni vill ha ro.",
        "Nedan jämför vi några alternativ. Kontrollera alltid kapacitet, transport och tillgänglighet för ert datum.",
      ],
      tableHeading: "Konferens i och nära Stockholms skärgård",
      ...COLS,
      rows: [
        { name: "Smådalarö Gård Hotell & Spa", where: "Cirka 50 minuter från centrala Stockholm", note: "Tio lokaler för 2 till 150 deltagare, spa och aktiviteter", source: "smadalarogard.se" },
        { name: "Strömma: konferens på Vaxholms Kastell", where: "Båt från Nybrokajen i Stockholm", note: "Båtresa, konferensdag med lunch och möjlighet till middagskryssning hem", source: "stromma.com" },
        { name: "Vår Gård Saltsjöbaden", where: "Saltsjöbaden", note: "Svanenmärkt konferensanläggning med boende", source: "svanen.se" },
        { name: "Skepparholmen Nacka", where: "Saltsjö-Boo, Nacka", note: "Spa- och konferenshotell vid vattnet", source: "scanmagazine.co.uk" },
      ],
      tableFootnote: FOOTNOTE,
      tipsHeading: "Att tänka på när du planerar konferens i skärgården",
      tips: [
        { title: "Planera transporten", text: "Fråga om gruppen ska åka buss, bil eller båt, och hur lång resan är. Restiden är en del av dagen." },
        { title: "Tänk på årstiden", text: "Utomhusaktiviteter beror på väder. Fråga vad anläggningen erbjuder om vädret slår om." },
        { title: "Kombinera möte och aktivitet", text: "Flera anläggningar har spa, mat och aktiviteter på plats. Ange i förfrågan vad ni vill ha, så ingår det i förslagen." },
        { title: "Boka tidigt", text: "Populära datum tar slut. Hör av dig i god tid, särskilt för större grupper." },
      ],
      faqHeading: "Vanliga frågor om konferens i skärgården",
      faqs: [
        { question: "Finns det konferens med övernattning i skärgården?", answer: "Ja. Flera anläggningar erbjuder både konferens och boende, till exempel Smådalarö Gård och Vår Gård Saltsjöbaden. Ange det i förfrågan." },
        { question: "Hur tar man sig dit?", answer: "Det varierar mellan anläggningarna. Vissa nås med bil eller buss från Stockholm, andra med båt. Fråga i förfrågan så får ni med transporten i förslagen." },
        { question: "Går det att åka båt till konferensen?", answer: "Ja. Strömma erbjuder ett upplägg med båt från Nybrokajen till Vaxholms Kastell, konferensdag med lunch och båt tillbaka." },
        { question: "Hur stor grupp ryms?", answer: "Det varierar. Smådalarö Gård anger lokaler för 2 till 150 deltagare. Kapaciteten beror på lokal och upplägg." },
        FAQ_FREE_SV,
        FAQ_HOW_SV,
      ],
      ...CTA_SV,
    },
  },
  {
    slug: "slott-stockholm",
    label: { sv: "Konferens på slott nära Stockholm", en: "Castle conferences near Stockholm" },
    teaser: {
      sv: "Slott och herrgårdar med konferens, från 15 minuter till en knapp timme från stan.",
      en: "Castles and manor houses with conference facilities, 15 minutes to an hour from the city.",
    },
    sv: {
      seoTitle: "Konferens på slott nära Stockholm: jämför slott och herrgårdar",
      seoDescription:
        "Jämför slott och herrgårdar för konferens nära och norr om Stockholm, med avstånd, lokaler och boende. Få minst 3 handplockade förslag, kostnadsfritt.",
      h1: "Konferens på slott nära Stockholm",
      lead: "Historisk miljö och ro, utan att hamna långt från stan.",
      intro: [
        "Ett slott eller en herrgård ger en annan känsla än ett stadshotell. Många har boende, mat och aktiviteter på plats. De flesta här ligger norr och nordväst om Stockholm, från 15 minuter till en knapp timme bort.",
        "Nedan jämför vi några alternativ. Kontrollera alltid kapacitet och tillgänglighet för ert datum.",
      ],
      tableHeading: "Slott och herrgårdar för konferens nära Stockholm",
      ...COLS,
      rows: [
        { name: "Ulfsunda Slott", where: "15 minuter från Stockholms city", note: "Slottshotell med konferens, 54 hotellrum", source: "ulfsundaslott.se" },
        { name: "Görvälns Slott", where: "30 minuter från Stockholms city, omgivet av naturreservat", note: "Åtta konferensrum och boende", source: "gorvalnsslott.se" },
        { name: "Djursholms slott", where: "Cirka 20 minuter med bil från centrala Stockholm", note: "Konferens och företagsevent, upp till 110 sittande gäster", source: "danderyd.se" },
        { name: "Johannesbergs Slott", where: "20 minuter från Arlanda, 50 från Stockholm", note: "Konferens med golf och spa", source: "roslagen.se" },
        { name: "Haga Slott", where: "Under en timme från Stockholm", note: "18 konferensrum och 83 gästrum", source: "hagaslott.se" },
        { name: "Friiberghs Herrgård", where: "Örsundsbro", note: "Herrgård med konferens", source: "cvent.com" },
      ],
      tableFootnote: FOOTNOTE,
      tipsHeading: "Att tänka på när du väljer slott för konferens",
      tips: [
        { title: "Fråga om boende", text: "Antalet rum skiljer sig mycket mellan slotten. Ange hur många som ska sova över." },
        { title: "Kolla avstånd och transport", text: "Avståndet från stan varierar från 15 minuter till en knapp timme. Fråga om buss eller taxi ingår." },
        { title: "Ta med aktiviteter", text: "Flera slott har golf, spa eller andra aktiviteter. Ange vad ni vill, så ingår det i förslagen." },
        { title: "Boka i god tid", text: "Slott med få rum tar slut tidigt på populära datum. Hör av dig tidigt." },
      ],
      faqHeading: "Vanliga frågor om konferens på slott",
      faqs: [
        { question: "Vilka slott kan man ha konferens på nära Stockholm?", answer: "Bland annat Ulfsunda Slott, Görvälns Slott, Djursholms slott, Johannesbergs Slott och Haga Slott. Tabellen ovan visar läge och uppgifter." },
        { question: "Går det att övernatta?", answer: "Ja, på flera av dem. Ulfsunda Slott anger 54 hotellrum och Haga Slott 83 gästrum. Ange antalet i förfrågan." },
        { question: "Hur långt från Stockholm ligger slotten?", answer: "Från cirka 15 minuter till en knapp timme, beroende på anläggning." },
        { question: "Hur stor grupp ryms?", answer: "Det varierar med lokal och upplägg. Djursholms slott anger upp till 110 sittande gäster i sin största sal." },
        FAQ_FREE_SV,
        FAQ_HOW_SV,
      ],
      ...CTA_SV,
    },
  },
];

export function getConferencePage(slug: string) {
  return CONFERENCE_PAGES.find((p) => p.slug === slug) ?? null;
}
