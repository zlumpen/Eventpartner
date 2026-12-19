/**
 * Regional conference pages (SEO landing pages) under /[locale]/konferens/[slug].
 * Facts in the tables come from each venue's own website (checked Dec 2026).
 * Re-check capacity/distance claims before each content update.
 */

export type ConfRow = { name: string; where: string; note: string };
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
  en: ConferencePageContent;
};

const CTA_SV = {
  ctaTitle: "Vill du ha förslag på rätt anläggning?",
  ctaText:
    "Beskriv ert event en gång: datum, antal gäster och önskemål. Vi söker bland anläggningar och återkommer med minst tre handplockade förslag. Det är kostnadsfritt.",
  ctaButton: "Skicka en förfrågan",
};
const CTA_EN = {
  ctaTitle: "Want proposals for the right venue?",
  ctaText:
    "Describe your event once: date, number of guests and wishes. We search venues and come back with at least three curated proposals. It is free of charge.",
  ctaButton: "Submit an inquiry",
};

const FAQ_FREE_SV: ConfFaq = {
  question: "Vad kostar det att använda EventPartner?",
  answer:
    "Att skicka en förfrågan till EventPartner är kostnadsfritt. Priset på själva anläggningen får ni i förslagen och det varierar med datum, antal gäster och paket.",
};
const FAQ_FREE_EN: ConfFaq = {
  question: "What does it cost to use EventPartner?",
  answer:
    "Submitting an inquiry to EventPartner is free of charge. You get the venue price in the proposals, and it varies with date, number of guests and package.",
};
const FAQ_HOW_SV: ConfFaq = {
  question: "Hur får jag förslag?",
  answer:
    "Du beskriver ditt event en gång. Vi söker bland anläggningar och återkommer med minst tre handplockade förslag som passar datum, gruppstorlek och önskemål.",
};
const FAQ_HOW_EN: ConfFaq = {
  question: "How do I get proposals?",
  answer:
    "You describe your event once. We search venues and come back with at least three curated proposals that fit your date, group size and wishes.",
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
      seoTitle: "Konferens nära Arlanda: anläggningar att jämföra | EventPartner",
      seoDescription:
        "Jämför konferensanläggningar vid och nära Arlanda, från flygplatshotell till slott och kongresscenter. Få minst 3 handplockade förslag, kostnadsfritt.",
      h1: "Konferensanläggning nära Arlanda",
      lead: "Samla gäster som flyger in från hela landet eller Europa, utan lång resa in till stan.",
      intro: [
        "Arlanda är ett naturligt val när deltagarna kommer med flyg. Det finns konferenshotell alldeles intill flygplatsen och anläggningar en bit bort som ger mer ro och miljö för kick-off och längre möten.",
        "Nedan jämför vi några alternativ. Uppgifterna kommer från anläggningarnas egna webbplatser i december 2026. Kontrollera alltid kapacitet och tillgänglighet för just ert datum.",
      ],
      tableHeading: "Konferensanläggningar vid och nära Arlanda",
      colName: "Anläggning",
      colWhere: "Läge",
      colNote: "Enligt anläggningen",
      rows: [
        { name: "Clarion Hotel Arlanda Airport", where: "Vid Arlanda flygplats", note: "44 konferensrum för 2 till 900 personer" },
        { name: "Radisson Blu Arlandia Hotel", where: "Cirka 2 km från flygplatsen, gratis shuttle", note: "24 mötesrum, upp till 244 personer" },
        { name: "Quality Hotel Arlanda XPO", where: "Arlandastad, vid Scandinavian XPO", note: "24 konferensrum, största salen upp till 160 personer" },
        { name: "Scandic Arlandastad", where: "Fem minuter med bil från Arlanda", note: "Mötesrum för upp till 100 deltagare" },
        { name: "Comfort Hotel Arlanda Airport Terminal", where: "Arlandaområdet", note: "Upp till 190 personer" },
        { name: "Johannesbergs Slott", where: "20 minuter från Arlanda, 50 från Stockholm", note: "Konferens med golf och spa" },
        { name: "Aronsborgs Konferenshotell, Bålsta", where: "Cirka 50 minuter från Arlanda", note: "Plats för upp till 500 personer" },
        { name: "Uppsala Konsert & Kongress", where: "Cirka 20 minuter med tåg från Arlanda", note: "Konferens och kongress centralt i Uppsala" },
      ],
      tableFootnote:
        "Uppgifterna är hämtade från anläggningarnas egna sidor i december 2026. Kapacitet beror på upplägg, så fråga alltid om just ert arrangemang.",
      tipsHeading: "Att tänka på när du väljer konferens vid Arlanda",
      tips: [
        { title: "Välj efter hur gästerna reser", text: "Flyger de in är ett hotell vid flygplatsen enklast. Kommer de med tåg eller bil kan en anläggning längre bort ge bättre miljö." },
        { title: "Räkna med restiden", text: "Arlanda Express går till Stockholms central på cirka 18 minuter. Från Arlanda till Uppsala tar tåget ungefär 20 minuter." },
        { title: "Fråga om shuttle och parkering", text: "Flera hotell erbjuder buss till flygplatsen och parkering. Radisson Blu Arlandia anger gratis shuttle. Fråga de andra." },
        { title: "Boka i god tid", text: "Anläggningar nära flygplatsen används ofta för både affärsresor och konferenser. Hör av dig tidigt för ert datum." },
      ],
      faqHeading: "Vanliga frågor om konferens nära Arlanda",
      faqs: [
        { question: "Vilka konferensanläggningar ligger närmast Arlanda?", answer: "Flera konferenshotell ligger i flygplatsens omedelbara närhet, bland dem Clarion Hotel Arlanda Airport, Radisson Blu Arlandia och Quality Hotel Arlanda XPO." },
        { question: "Går det att ha konferens med övernattning nära Arlanda?", answer: "Ja. Hotellen vid flygplatsen har rum, och även slott och konferenshotell i närheten erbjuder övernattning. Ange det i förfrågan." },
        { question: "Hur stor grupp ryms?", answer: "Det varierar mycket, från mindre mötesrum till anläggningar för flera hundra personer. Största kapacitet enligt anläggningarna står i tabellen ovan." },
        { question: "Hur långt är det mellan Arlanda och Stockholm?", answer: "Arlanda Express tar cirka 18 minuter till Stockholms central. Anläggningar längre bort, som Aronsborg i Bålsta, ligger cirka 50 minuter från Arlanda." },
        FAQ_FREE_SV,
        FAQ_HOW_SV,
      ],
      ...CTA_SV,
    },
    en: {
      seoTitle: "Conference venues near Arlanda Airport: compare options | EventPartner",
      seoDescription:
        "Compare conference venues at and near Stockholm Arlanda, from airport hotels to castles and congress centres. Get at least 3 curated proposals, free of charge.",
      h1: "Conference venues near Arlanda Airport",
      lead: "Bring together guests flying in from across Sweden or Europe, without a long trip into the city.",
      intro: [
        "Arlanda is a natural choice when delegates arrive by air. There are conference hotels right next to the airport, and venues a little further away that offer more calm and atmosphere for kick-offs and longer meetings.",
        "Below we compare a few options. The details come from each venue's own website in December 2026. Always check capacity and availability for your specific date.",
      ],
      tableHeading: "Conference venues at and near Arlanda",
      colName: "Venue",
      colWhere: "Location",
      colNote: "According to the venue",
      rows: [
        { name: "Clarion Hotel Arlanda Airport", where: "At Arlanda Airport", note: "44 conference rooms for 2 to 900 people" },
        { name: "Radisson Blu Arlandia Hotel", where: "About 2 km from the airport, free shuttle", note: "24 meeting rooms, up to 244 people" },
        { name: "Quality Hotel Arlanda XPO", where: "Arlandastad, at Scandinavian XPO", note: "24 conference rooms, largest room up to 160 people" },
        { name: "Scandic Arlandastad", where: "Five minutes by car from Arlanda", note: "Meeting rooms for up to 100 participants" },
        { name: "Comfort Hotel Arlanda Airport Terminal", where: "Arlanda area", note: "Up to 190 people" },
        { name: "Johannesbergs Slott", where: "20 minutes from Arlanda, 50 from Stockholm", note: "Conference with golf and spa" },
        { name: "Aronsborgs Konferenshotell, Bålsta", where: "About 50 minutes from Arlanda", note: "Space for up to 500 people" },
        { name: "Uppsala Konsert & Kongress", where: "About 20 minutes by train from Arlanda", note: "Conference and congress in central Uppsala" },
      ],
      tableFootnote:
        "Details are taken from each venue's own pages in December 2026. Capacity depends on the set-up, so always ask about your specific event.",
      tipsHeading: "What to think about when choosing a conference near Arlanda",
      tips: [
        { title: "Choose by how guests travel", text: "If they fly in, a hotel at the airport is simplest. If they come by train or car, a venue further away can offer a better setting." },
        { title: "Count the travel time", text: "The Arlanda Express reaches Stockholm Central in about 18 minutes. The train from Arlanda to Uppsala takes roughly 20 minutes." },
        { title: "Ask about shuttle and parking", text: "Several hotels offer a bus to the airport and parking. Radisson Blu Arlandia states a free shuttle. Ask the others." },
        { title: "Book early", text: "Venues near the airport serve both business travellers and conferences. Get in touch early for your date." },
      ],
      faqHeading: "Frequently asked questions about conferences near Arlanda",
      faqs: [
        { question: "Which conference venues are closest to Arlanda?", answer: "Several conference hotels are right by the airport, including Clarion Hotel Arlanda Airport, Radisson Blu Arlandia and Quality Hotel Arlanda XPO." },
        { question: "Can we have a conference with overnight stay near Arlanda?", answer: "Yes. The hotels at the airport have rooms, and castles and conference hotels nearby also offer accommodation. State it in your inquiry." },
        { question: "How large a group fits?", answer: "It varies widely, from smaller meeting rooms to venues for several hundred people. Capacity according to each venue is in the table above." },
        { question: "How far is it between Arlanda and Stockholm?", answer: "The Arlanda Express takes about 18 minutes to Stockholm Central. Venues further away, such as Aronsborg in Bålsta, are about 50 minutes from Arlanda." },
        FAQ_FREE_EN,
        FAQ_HOW_EN,
      ],
      ...CTA_EN,
    },
  },
  {
    slug: "skargarden-stockholm",
    label: { sv: "Konferens i Stockholms skärgård", en: "Conferences in the Stockholm archipelago" },
    teaser: {
      sv: "Konferens vid vattnet, från spahotell till möte ombord på båt.",
      en: "Conferences by the water, from spa hotels to meetings on board a boat.",
    },
    sv: {
      seoTitle: "Konferens i Stockholms skärgård: anläggningar att jämföra | EventPartner",
      seoDescription:
        "Jämför konferens i Stockholms skärgård: spahotell, historiska anläggningar och möte ombord på båt. Få minst 3 handplockade förslag, kostnadsfritt.",
      h1: "Konferens i Stockholms skärgård",
      lead: "Vatten, natur och en resa dit som blir en del av upplevelsen.",
      intro: [
        "Skärgården ger en annan miljö än stadens konferenshotell. Gruppen kommer bort från vardagen, och det passar kick-offs, strategidagar och möten där ni vill ha ro.",
        "Nedan jämför vi några alternativ. Uppgifterna kommer från anläggningarnas egna webbplatser och från destinationsbolag i december 2026. Kontrollera alltid kapacitet, transport och tillgänglighet för ert datum.",
      ],
      tableHeading: "Konferens i och nära Stockholms skärgård",
      colName: "Anläggning",
      colWhere: "Läge",
      colNote: "Enligt anläggningen",
      rows: [
        { name: "Smådalarö Gård Hotell & Spa", where: "Cirka 50 minuter från Stockholm", note: "12 eventlokaler, spa och aktiviteter" },
        { name: "Vår Gård, Saltsjöbaden", where: "Vid kusten söder om Stockholm", note: "Historisk konferensanläggning" },
        { name: "Hotel Skepparholmen, Nacka", where: "Inre skärgården", note: "Hotell med konferens och pool" },
        { name: "Vaxholm: Fredriksborg Hotell, Hamnkontoret med flera", where: "Vaxholm", note: "Flera mötesplatser samlade av Destination Vaxholm" },
        { name: "Strömma: konferens på båt", where: "Från centrala Stockholm", note: "Frukost, lunch och möte ombord, kan kombineras med Vaxholms kastell" },
      ],
      tableFootnote:
        "Uppgifterna är hämtade från anläggningarnas och destinationsbolagens egna sidor i december 2026. Kapacitet och säsong varierar, så fråga om just ert arrangemang.",
      tipsHeading: "Att tänka på när du planerar konferens i skärgården",
      tips: [
        { title: "Planera transporten", text: "Fråga om gruppen ska åka buss, bil eller båt, och hur lång resan är. Restiden är en del av dagen." },
        { title: "Tänk på årstiden", text: "Utomhusaktiviteter beror på väder. Fråga vad anläggningen erbjuder om vädret byter." },
        { title: "Kombinera möte och aktivitet", text: "Flera anläggningar har spa, mat och aktiviteter på plats. Ange i förfrågan vad ni vill ha, så ingår det i förslagen." },
        { title: "Boka tidigt", text: "Populära datum tar slut. Hör av dig i god tid, särskilt för större grupper." },
      ],
      faqHeading: "Vanliga frågor om konferens i skärgården",
      faqs: [
        { question: "Finns det konferens med övernattning i skärgården?", answer: "Ja. Flera anläggningar, till exempel hotell och spahotell, erbjuder både konferens och övernattning. Ange det i förfrågan." },
        { question: "Hur tar man sig dit?", answer: "Det varierar mellan anläggningarna. Vissa nås med bil eller buss från Stockholm, andra med båt. Fråga i förfrågan så får ni med transporten i förslagen." },
        { question: "Går det att ha möte på båt?", answer: "Ja. Strömma erbjuder konferens ombord på båt i Stockholms skärgård, med frukost, lunch och möte under dagen." },
        { question: "Hur stor grupp ryms?", answer: "Det varierar. Några anläggningar passar mindre grupper, andra flera hundra. Kapaciteten beror på lokal och upplägg." },
        FAQ_FREE_SV,
        FAQ_HOW_SV,
      ],
      ...CTA_SV,
    },
    en: {
      seoTitle: "Conference in the Stockholm archipelago: compare venues | EventPartner",
      seoDescription:
        "Compare conferences in the Stockholm archipelago: spa hotels, historic venues and meetings on board a boat. Get at least 3 curated proposals, free of charge.",
      h1: "Conference in the Stockholm archipelago",
      lead: "Water, nature and a journey there that becomes part of the experience.",
      intro: [
        "The archipelago offers a different setting from city conference hotels. The group gets away from everyday life, which suits kick-offs, strategy days and meetings where you want calm.",
        "Below we compare a few options. The details come from the venues' own websites and from destination companies in December 2026. Always check capacity, transport and availability for your date.",
      ],
      tableHeading: "Conferences in and near the Stockholm archipelago",
      colName: "Venue",
      colWhere: "Location",
      colNote: "According to the venue",
      rows: [
        { name: "Smådalarö Gård Hotell & Spa", where: "About 50 minutes from Stockholm", note: "12 event spaces, spa and activities" },
        { name: "Vår Gård, Saltsjöbaden", where: "On the coast south of Stockholm", note: "Historic conference facility" },
        { name: "Hotel Skepparholmen, Nacka", where: "Inner archipelago", note: "Hotel with conference facilities and a pool" },
        { name: "Vaxholm: Fredriksborg Hotell, Hamnkontoret and more", where: "Vaxholm", note: "Several meeting places collected by Destination Vaxholm" },
        { name: "Strömma: conference on a boat", where: "From central Stockholm", note: "Breakfast, lunch and meeting on board, can be combined with Vaxholm Fortress" },
      ],
      tableFootnote:
        "Details are taken from the venues' and destination companies' own pages in December 2026. Capacity and season vary, so ask about your specific event.",
      tipsHeading: "What to think about when planning a conference in the archipelago",
      tips: [
        { title: "Plan the transport", text: "Ask whether the group travels by bus, car or boat, and how long the journey is. Travel time is part of the day." },
        { title: "Think about the season", text: "Outdoor activities depend on the weather. Ask what the venue offers if the weather changes." },
        { title: "Combine meeting and activity", text: "Several venues have spa, food and activities on site. State what you want in the inquiry so it is included in the proposals." },
        { title: "Book early", text: "Popular dates sell out. Get in touch in good time, especially for larger groups." },
      ],
      faqHeading: "Frequently asked questions about conferences in the archipelago",
      faqs: [
        { question: "Can we have a conference with overnight stay in the archipelago?", answer: "Yes. Several venues, such as hotels and spa hotels, offer both conference and accommodation. State it in your inquiry." },
        { question: "How do we get there?", answer: "It varies between venues. Some are reached by car or bus from Stockholm, others by boat. Ask in your inquiry and transport is included in the proposals." },
        { question: "Can we hold a meeting on a boat?", answer: "Yes. Strömma offers conferences on board a boat in the Stockholm archipelago, with breakfast, lunch and a meeting during the day." },
        { question: "How large a group fits?", answer: "It varies. Some venues suit smaller groups, others several hundred. Capacity depends on the room and set-up." },
        FAQ_FREE_EN,
        FAQ_HOW_EN,
      ],
      ...CTA_EN,
    },
  },
  {
    slug: "slott-norr-om-stockholm",
    label: { sv: "Konferens på slott norr om Stockholm", en: "Castle conferences north of Stockholm" },
    teaser: {
      sv: "Slott och herrgårdar med övernattning, 15 minuter till en timme från stan.",
      en: "Castles and manor houses with accommodation, 15 minutes to an hour from the city.",
    },
    sv: {
      seoTitle: "Konferens på slott norr om Stockholm: jämför | EventPartner",
      seoDescription:
        "Jämför slott och herrgårdar för konferens norr om Stockholm, med avstånd, kapacitet och övernattning. Få minst 3 handplockade förslag, kostnadsfritt.",
      h1: "Konferens på slott norr om Stockholm",
      lead: "Historisk miljö och ro, utan att hamna långt från stan.",
      intro: [
        "Ett slott eller en herrgård ger en annan känsla än ett stadshotell. Många har övernattning, mat och aktiviteter på plats, och ligger från 15 minuter till drygt en timme från Stockholm.",
        "Nedan jämför vi några alternativ. Uppgifterna kommer från anläggningarnas egna webbplatser i december 2026. Kontrollera alltid kapacitet och tillgänglighet för ert datum.",
      ],
      tableHeading: "Slott och herrgårdar för konferens norr om Stockholm",
      colName: "Anläggning",
      colWhere: "Läge",
      colNote: "Enligt anläggningen",
      rows: [
        { name: "Ulfsunda Slott", where: "15 minuter från Stockholms city", note: "Tio mötesrum och 18 gästrum" },
        { name: "Görvälns Slott", where: "30 minuter från Stockholm, i naturreservat vid Mälaren", note: "Boutiquehotell med konferens" },
        { name: "Djursholms slott", where: "20 minuter med bil från centrala Stockholm", note: "Konferens och företagsevent" },
        { name: "Johannesbergs Slott", where: "20 minuter från Arlanda, 50 från Stockholm", note: "Konferens med golf och spa" },
        { name: "Haga Slott", where: "Under en timme från Stockholm", note: "Konferens med lantlig lyx" },
        { name: "Friibergh Herrgård, Örsundsbro", where: "Nordväst om Stockholm", note: "67 rum och 14 konferensrum för grupper upp till 100" },
        { name: "Aronsborgs Konferenshotell, Bålsta", where: "Vid Mälaren, cirka 50 minuter från Stockholm", note: "Plats för upp till 500 personer" },
      ],
      tableFootnote:
        "Uppgifterna är hämtade från anläggningarnas egna sidor i december 2026. Kapacitet beror på upplägg, så fråga alltid om just ert arrangemang.",
      tipsHeading: "Att tänka på när du väljer slott för konferens",
      tips: [
        { title: "Fråga om övernattning", text: "Antalet gästrum skiljer sig mycket. Ulfsunda har 18 rum, Friibergh 67. Ange hur många som ska sova över." },
        { title: "Kolla avstånd och transport", text: "Avståndet från stan varierar från 15 minuter till över en timme. Fråga om buss eller taxi ingår." },
        { title: "Ta med aktiviteter", text: "Flera slott har golf, spa eller andra aktiviteter. Ange vad ni vill, så ingår det i förslagen." },
        { title: "Boka i god tid", text: "Slott med få rum tar slut tidigt på populära datum. Hör av dig tidigt." },
      ],
      faqHeading: "Vanliga frågor om konferens på slott",
      faqs: [
        { question: "Vilka slott kan man ha konferens på nära Stockholm?", answer: "Bland annat Ulfsunda Slott, Görvälns Slott, Djursholms slott, Johannesbergs Slott och Haga Slott. Tabellen ovan visar avstånd och uppgifter enligt anläggningarna." },
        { question: "Går det att övernatta?", answer: "Flera slott och herrgårdar har gästrum, till exempel Ulfsunda med 18 rum och Friibergh Herrgård med 67 rum. Ange antalet i förfrågan." },
        { question: "Hur långt från Stockholm ligger slotten?", answer: "Från cirka 15 minuter till drygt en timme, beroende på anläggning." },
        { question: "Hur stor grupp ryms?", answer: "Det varierar. Friibergh Herrgård anger konferensrum för grupper upp till 100 och Aronsborg plats för upp till 500." },
        FAQ_FREE_SV,
        FAQ_HOW_SV,
      ],
      ...CTA_SV,
    },
    en: {
      seoTitle: "Castle conference venues north of Stockholm: compare | EventPartner",
      seoDescription:
        "Compare castles and manor houses for conferences north of Stockholm, with distance, capacity and accommodation. Get at least 3 curated proposals, free of charge.",
      h1: "Castle conference venues north of Stockholm",
      lead: "Historic setting and calm, without ending up far from the city.",
      intro: [
        "A castle or manor house feels different from a city hotel. Many have accommodation, food and activities on site, and lie from 15 minutes to just over an hour from Stockholm.",
        "Below we compare a few options. The details come from each venue's own website in December 2026. Always check capacity and availability for your date.",
      ],
      tableHeading: "Castles and manor houses for conferences north of Stockholm",
      colName: "Venue",
      colWhere: "Location",
      colNote: "According to the venue",
      rows: [
        { name: "Ulfsunda Slott", where: "15 minutes from central Stockholm", note: "Ten meeting rooms and 18 guest rooms" },
        { name: "Görvälns Slott", where: "30 minutes from Stockholm, in a nature reserve by Lake Mälaren", note: "Boutique hotel with conference facilities" },
        { name: "Djursholms slott", where: "20 minutes by car from central Stockholm", note: "Conferences and corporate events" },
        { name: "Johannesbergs Slott", where: "20 minutes from Arlanda, 50 from Stockholm", note: "Conference with golf and spa" },
        { name: "Haga Slott", where: "Under an hour from Stockholm", note: "Conference with rural luxury" },
        { name: "Friibergh Herrgård, Örsundsbro", where: "North-west of Stockholm", note: "67 rooms and 14 conference rooms for groups up to 100" },
        { name: "Aronsborgs Konferenshotell, Bålsta", where: "By Lake Mälaren, about 50 minutes from Stockholm", note: "Space for up to 500 people" },
      ],
      tableFootnote:
        "Details are taken from each venue's own pages in December 2026. Capacity depends on the set-up, so always ask about your specific event.",
      tipsHeading: "What to think about when choosing a castle for a conference",
      tips: [
        { title: "Ask about accommodation", text: "The number of guest rooms differs a lot. Ulfsunda has 18 rooms, Friibergh 67. State how many will stay overnight." },
        { title: "Check distance and transport", text: "The distance from the city ranges from 15 minutes to over an hour. Ask whether bus or taxi is included." },
        { title: "Add activities", text: "Several castles have golf, spa or other activities. State what you want and it is included in the proposals." },
        { title: "Book early", text: "Castles with few rooms fill up early on popular dates. Get in touch in good time." },
      ],
      faqHeading: "Frequently asked questions about castle conferences",
      faqs: [
        { question: "Which castles can we hold a conference at near Stockholm?", answer: "Among others Ulfsunda Slott, Görvälns Slott, Djursholms slott, Johannesbergs Slott and Haga Slott. The table above shows distances and details according to the venues." },
        { question: "Can we stay overnight?", answer: "Several castles and manor houses have guest rooms, for example Ulfsunda with 18 rooms and Friibergh Herrgård with 67. State the number in your inquiry." },
        { question: "How far from Stockholm are the castles?", answer: "From about 15 minutes to just over an hour, depending on the venue." },
        { question: "How large a group fits?", answer: "It varies. Friibergh Herrgård states conference rooms for groups up to 100 and Aronsborg space for up to 500." },
        FAQ_FREE_EN,
        FAQ_HOW_EN,
      ],
      ...CTA_EN,
    },
  },
];

export function getConferencePage(slug: string) {
  return CONFERENCE_PAGES.find((p) => p.slug === slug) ?? null;
}
