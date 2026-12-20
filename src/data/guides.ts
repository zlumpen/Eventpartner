/**
 * Guides (articles) under /sv/guider/[slug]. Swedish only for now.
 * Each guide answers a question people actually search for.
 * Keep claims general and checkable. Tax and legal rules: point to the authority, give no advice.
 */

export type GuideSection = {
  heading: string;
  paragraphs?: string[];
  /** Bullet list shown after the paragraphs */
  list?: string[];
  /** Optional source link shown under the section */
  link?: { href: string; label: string };
};

export type Guide = {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  /** One-line teaser for the hub and related links */
  teaser: string;
  /** Short answer shown at the top, before the sections */
  summary: string[];
  sections: GuideSection[];
  faqs: { question: string; answer: string }[];
  /** Slugs of conference pages to link to */
  relatedConference: string[];
  published: string;
  updated: string;
};

export const GUIDES: Guide[] = [
  {
    slug: "konferens-med-overnattning",
    title: "Konferens med övernattning: så planerar du",
    seoTitle: "Konferens med övernattning: så planerar du steg för steg",
    seoDescription:
      "Guide till konferens med övernattning: välj läge, räkna rum, jämför paket och undvik vanliga missar. Med checklista och vanliga frågor.",
    teaser: "Läge, rum, paket och tidsplan. Det här behöver du bestämma innan du ber om offert.",
    summary: [
      "En konferens med övernattning ger gruppen mer tid tillsammans än en dagkonferens. Den kräver också fler beslut: antal rum, måltider, restid och kvällsprogram.",
      "Bestäm datum, antal deltagare, rumsfördelning och budget innan du ber om offert. Då går det att jämföra förslagen rättvist.",
    ],
    sections: [
      {
        heading: "Börja med syftet",
        paragraphs: [
          "Ska gruppen fatta beslut, lära sig något eller lära känna varandra? Svaret styr allt annat. En strategidag behöver lugn och bra mötesrum. En kickoff behöver utrymme för aktiviteter och en gemensam kväll.",
          "Skriv ner syftet i en mening och skicka med det i förfrågan. Det hjälper anläggningen att föreslå rätt lokal och upplägg.",
        ],
      },
      {
        heading: "Välj läge efter hur gruppen reser",
        paragraphs: [
          "Restiden är en del av konferensen. Kommer deltagarna från flera orter kan ett läge nära en flygplats eller en centralstation spara en halv dag. Kommer alla från samma kontor kan en anläggning en timme bort ge mer ro.",
        ],
        list: [
          "Deltagare som flyger in: titta på anläggningar nära flygplatsen.",
          "Deltagare från samma stad: en anläggning på landet eller vid vattnet ger miljöombyte.",
          "Blandad grupp: välj ett läge som går att nå med tåg.",
        ],
      },
      {
        heading: "Räkna rum och måltider",
        paragraphs: [
          "Det vanligaste misstaget är att bara ange antal deltagare. Anläggningen behöver också veta hur många som sover över, om de delar rum och vilka måltider som ska ingå.",
        ],
        list: [
          "Antal enkelrum och dubbelrum.",
          "Ankomst och avresa, med ungefärliga tider.",
          "Måltider: lunch, fika, middag och frukost.",
          "Specialkost och allergier, så långt ni vet.",
          "Behov av grupprum utöver huvudlokalen.",
        ],
      },
      {
        heading: "Förstå vad som ingår i priset",
        paragraphs: [
          "Anläggningar paketerar olika. Ett pris per person kan innehålla lokal, teknik, måltider och logi, eller bara en del av det. Be alltid om en specifikation av vad som ingår och vad som kostar extra.",
          "Fråga särskilt om teknik, grupprum, dryck till middagen och aktiviteter. Det är där skillnaderna mellan två offerter oftast finns.",
        ],
      },
      {
        heading: "Planera kvällen",
        paragraphs: [
          "Kvällen är ofta det deltagarna minns. Bestäm om ni vill ha en gemensam middag, en aktivitet eller fri tid. Fråga vad anläggningen har på plats, till exempel spa, bastu eller uteaktiviteter, och vad som behöver bokas separat.",
        ],
      },
      {
        heading: "Boka i god tid och läs villkoren",
        paragraphs: [
          "Populära datum, särskilt tidig höst och sen vår, bokas tidigt. Ju större grupp, desto tidigare bör du höra av dig.",
          "Läs avbokningsvillkoren innan du bekräftar. Fråga hur sent ni kan ändra antalet deltagare utan kostnad.",
        ],
      },
      {
        heading: "Checklista inför förfrågan",
        list: [
          "Syfte med konferensen, i en mening.",
          "Datum, och om ni har alternativa datum.",
          "Antal deltagare och antal som sover över.",
          "Rumsfördelning: enkelrum och dubbelrum.",
          "Önskat läge och längsta restid.",
          "Budget per person eller totalt.",
          "Måltider, specialkost och kvällsprogram.",
          "Teknik och antal grupprum.",
        ],
      },
    ],
    faqs: [
      {
        question: "Vad ingår i en konferens med övernattning?",
        answer:
          "Det varierar mellan anläggningar. Ofta ingår konferenslokal, måltider och logi i ett pris per person, men teknik, grupprum, dryck och aktiviteter kan kosta extra. Be om en specifikation.",
      },
      {
        question: "Hur långt i förväg ska man boka?",
        answer:
          "Så tidigt som möjligt, särskilt för större grupper och populära perioder som tidig höst och sen vår. Har ni flexibla datum ökar chansen att hitta en bra anläggning.",
      },
      {
        question: "Hur väljer man mellan stad och landet?",
        answer:
          "Utgå från hur deltagarna reser och vad ni vill uppnå. Ett läge nära flyg eller tåg sparar restid. En anläggning utanför stan ger miljöombyte och färre avbrott.",
      },
      {
        question: "Vad kostar det att få förslag via EventPartner?",
        answer:
          "Att skicka en förfrågan till EventPartner är kostnadsfritt. Ni beskriver ert event en gång och får minst tre handplockade förslag.",
      },
    ],
    relatedConference: ["arlanda", "skargarden-stockholm", "slott-stockholm"],
    published: "2026-12-20",
    updated: "2026-12-20",
  },
  {
    slug: "julbord-for-foretag",
    title: "Julbord för företag: planera och boka i tid",
    seoTitle: "Julbord för företag: så planerar och bokar du",
    seoDescription:
      "Guide till företagets julbord: när du ska boka, hur du väljer lokal, vad du ska fråga om och var du hittar reglerna om avdrag.",
    teaser: "När du ska boka, vad du ska fråga om och var reglerna om avdrag finns.",
    summary: [
      "Julbordet är årets mest bokade företagsevent. Bra datum tar slut tidigt, så börja planera redan under hösten.",
      "Bestäm datum, antal gäster och budget först. Välj sedan mellan restaurang, konferensanläggning eller egen lokal med catering.",
    ],
    sections: [
      {
        heading: "Boka tidigt",
        paragraphs: [
          "Torsdagar och fredagar i slutet av november och början av december är mest eftertraktade. Har ni ett bestämt datum bör ni höra av er i god tid. Kan ni tänka er en annan veckodag finns det ofta fler alternativ.",
        ],
      },
      {
        heading: "Välj typ av lokal",
        paragraphs: ["Det finns tre vanliga upplägg, och de passar olika grupper."],
        list: [
          "Restaurang: enkelt för mindre grupper, men ni delar ofta lokalen med andra sällskap.",
          "Konferensanläggning, herrgård eller slott: passar när ni vill kombinera julbordet med möte, aktivitet eller övernattning.",
          "Egen lokal med catering: ger frihet i tider och program, men kräver mer planering.",
        ],
      },
      {
        heading: "Frågor att ställa innan du bokar",
        list: [
          "Får vi egen lokal eller eget avskilt utrymme?",
          "Vad ingår i priset per person, och vad gäller för dryck?",
          "Finns alternativ för vegetarianer, veganer och allergiker?",
          "Vilka tider gäller, och hur länge får vi sitta?",
          "Finns underhållning eller aktivitet att boka till?",
          "Hur fungerar transport och parkering, och går det att övernatta?",
          "Hur sent kan vi ändra antalet gäster?",
        ],
      },
      {
        heading: "Tänk på alla i gruppen",
        paragraphs: [
          "Ett julbord ska fungera för hela personalen. Fråga om specialkost i god tid, se till att det finns alkoholfria alternativ och välj en lokal som alla kan ta sig till och in i.",
        ],
      },
      {
        heading: "Avdrag och skatt: kontrollera med Skatteverket",
        paragraphs: [
          "Vad som gäller för avdrag, moms och förmånsbeskattning vid personalfester och representation bestäms av Skatteverket, och reglerna kan ändras. Vi ger inga skatteråd.",
          "Kontrollera aktuella regler på skatteverket.se eller fråga er redovisningskonsult innan ni lägger budgeten.",
        ],
        link: { href: "https://www.skatteverket.se", label: "Skatteverket: regler för företag" },
      },
      {
        heading: "Checklista",
        list: [
          "Datum och alternativa datum.",
          "Antal gäster.",
          "Budget per person.",
          "Typ av lokal och önskat läge.",
          "Specialkost och alkoholfria alternativ.",
          "Program: tal, underhållning eller aktivitet.",
          "Transport hem eller övernattning.",
        ],
      },
    ],
    faqs: [
      {
        question: "När ska man boka julbord för företaget?",
        answer:
          "Så tidigt som möjligt. Torsdagar och fredagar i slutet av november och början av december bokas först. Börja planera under hösten.",
      },
      {
        question: "Är julbord avdragsgillt för företag?",
        answer:
          "Reglerna för avdrag, moms och förmånsbeskattning bestäms av Skatteverket och kan ändras. Kontrollera vad som gäller på skatteverket.se eller med er redovisningskonsult.",
      },
      {
        question: "Kan man kombinera julbord med konferens?",
        answer:
          "Ja. Många konferensanläggningar, herrgårdar och slott erbjuder julbord tillsammans med möteslokal och övernattning. Ange det i förfrågan.",
      },
      {
        question: "Kan EventPartner hjälpa till att hitta lokal för julbordet?",
        answer:
          "Ja. Beskriv datum, antal gäster och önskemål, så får ni minst tre handplockade förslag. Det är kostnadsfritt att skicka en förfrågan.",
      },
    ],
    relatedConference: ["slott-stockholm", "skargarden-stockholm"],
    published: "2026-12-20",
    updated: "2026-12-20",
  },
  {
    slug: "jamfor-offerter-konferens",
    title: "Så jämför du offerter från konferensanläggningar",
    seoTitle: "Jämför offerter på konferens: checklista och vanliga fällor",
    seoDescription:
      "Så jämför du offerter från konferensanläggningar: vad som ska ingå, vilka frågor du ska ställa och hur du undviker dolda kostnader.",
    teaser: "Två offerter med samma pris kan innehålla helt olika saker. Så jämför du rätt.",
    summary: [
      "Offerter från konferensanläggningar är svåra att jämföra, eftersom varje anläggning paketerar på sitt sätt. Priset per person säger lite om du inte vet vad som ingår.",
      "Skicka samma underlag till alla, be om specifikation och jämför rad för rad. Då ser du de verkliga skillnaderna.",
    ],
    sections: [
      {
        heading: "Skicka samma underlag till alla",
        paragraphs: [
          "Jämförelsen börjar med förfrågan. Får anläggningarna olika information får du offerter som inte går att ställa mot varandra. Skriv ett underlag och skicka exakt samma till alla.",
        ],
        list: [
          "Datum och tider, inklusive ankomst och avresa.",
          "Antal deltagare och antal som sover över.",
          "Möblering och antal grupprum.",
          "Måltider och specialkost.",
          "Teknik: projektor, ljud, hybridmöte.",
          "Kvällsprogram och aktiviteter.",
        ],
      },
      {
        heading: "Be om specifikation, inte bara totalpris",
        paragraphs: [
          "Ett paketpris är bekvämt men döljer skillnader. Be varje anläggning dela upp priset i lokal, måltider, logi, teknik och övrigt. Då ser du var den ena är dyrare och varför.",
        ],
      },
      {
        heading: "Jämför rad för rad",
        paragraphs: ["Lägg offerterna bredvid varandra och gå igenom samma punkter i alla."],
        list: [
          "Lokal: storlek, dagsljus och hur länge ni disponerar den.",
          "Grupprum: ingår de eller kostar de extra?",
          "Teknik: vad ingår, och finns teknisk hjälp på plats?",
          "Måltider: vilka ingår, och vad gäller för dryck?",
          "Logi: rumstyp och om frukost ingår.",
          "Moms: är priserna angivna med eller utan moms?",
        ],
      },
      {
        heading: "Läs villkoren",
        paragraphs: [
          "Det billigaste priset kan ha de hårdaste villkoren. Kontrollera avbokningsregler, hur sent ni kan ändra antalet deltagare och hur länge offerten gäller. Fråga också om datumet är preliminärbokat åt er medan ni bestämmer er.",
        ],
      },
      {
        heading: "Väg in det som inte syns i priset",
        list: [
          "Restid och transport för deltagarna.",
          "Hur väl lokalen passar syftet med mötet.",
          "Bemötande och hur snabbt anläggningen svarar.",
          "Miljömärkning, om det är ett krav hos er.",
          "Referenser från liknande grupper.",
        ],
      },
      {
        heading: "Låt någon annan samla in förslagen",
        paragraphs: [
          "Att skriva underlag, jaga svar och ställa upp en jämförelse tar tid. EventPartner tar emot er förfrågan en gång, söker bland anläggningar och återkommer med minst tre handplockade förslag. Det är kostnadsfritt att skicka en förfrågan.",
        ],
      },
    ],
    faqs: [
      {
        question: "Hur många offerter bör man ta in?",
        answer:
          "Tre är en bra utgångspunkt. Det räcker för att se skillnader i pris och innehåll utan att jämförelsen blir ohanterlig.",
      },
      {
        question: "Vad är vanligast att missa i en offert?",
        answer:
          "Det som kostar extra: grupprum, teknik, dryck till middagen och aktiviteter. Kontrollera också om priserna är med eller utan moms.",
      },
      {
        question: "Hur länge gäller en offert?",
        answer:
          "Det bestämmer anläggningen och ska stå i offerten. Fråga också om datumet hålls åt er under tiden.",
      },
      {
        question: "Kostar det något att få förslag via EventPartner?",
        answer: "Nej, det är kostnadsfritt att skicka en förfrågan. Ni får minst tre handplockade förslag.",
      },
    ],
    relatedConference: ["arlanda", "slott-stockholm"],
    published: "2026-12-20",
    updated: "2026-12-20",
  },
];

export function getGuide(slug: string) {
  return GUIDES.find((g) => g.slug === slug) ?? null;
}
