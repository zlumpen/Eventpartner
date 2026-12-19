/**
 * Extended SEO content for country pages (rendered below the venue grid).
 * One entry per country slug, per locale. Add a country here and its page
 * automatically gets the guide section + FAQ schema.
 */

export type GuideCity = { name: string; text: string };
export type GuideTip = { title: string; text: string };
export type GuideFaq = { question: string; answer: string };

export type CountryGuideContent = {
  /** Optional keyword-focused overrides for <title> and meta description */
  seoTitle?: string;
  seoDescription?: string;
  introHeading: string;
  intro: string[];
  citiesHeading: string;
  cities: GuideCity[];
  citiesFootnote?: string;
  planningHeading: string;
  planning: GuideTip[];
  faqHeading: string;
  faqs: GuideFaq[];
};

type LocaleGuides = { en: CountryGuideContent; sv: CountryGuideContent };

const GUIDES: Record<string, LocaleGuides> = {
  sweden: {
    sv: {
      seoTitle: "Konferenslokaler och eventlokaler i Sverige",
      seoDescription:
        "Hitta konferenslokal, mässhall eller eventlokal i Stockholm, Göteborg, Malmö och resten av Sverige. Skicka en förfrågan så får du minst 3 handplockade förslag — kostnadsfritt.",
      introHeading: "Boka event och konferens i Sverige",
      intro: [
        "Sverige har ett av Nordens mest utvecklade utbud för möten och event. Från stora mässhallar och kongresscenter som tar tiotusentals besökare till mindre konferensanläggningar för kick-offs, styrelsemöten och företagsmiddagar. Det gör det enkelt att hitta något som passar, men också svårt att överblicka när du ska jämföra lokaler, kapacitet och tillgänglighet.",
        "Via EventPartner beskriver du ditt event en gång — datum, antal gäster och typ av arrangemang — så söker vi bland lokaler i hela landet och återkommer med minst tre handplockade förslag. Att skicka en förfrågan är kostnadsfritt.",
      ],
      citiesHeading: "Populära städer för event i Sverige",
      cities: [
        {
          name: "Stockholm",
          text: "Huvudstaden har störst utbud, från Stockholmsmässan i Älvsjö med plats för över 30 000 besökare till Stockholm Waterfront Congress Centre alldeles intill Centralstationen. Scandinavian XPO ligger nära Arlanda och passar när gästerna kommer flygande. Stockholm är det naturliga valet för större konferenser, internationella möten och företagsevent där många ska resa in.",
        },
        {
          name: "Göteborg",
          text: "Svenska Mässan och Gothia Towers ligger samlade i centrala Göteborg, med mässhallar, kongressytor och hotell i samma område. Det gör staden bra för arrangemang där gäster ska övernatta och slippa transporter mellan lokal och hotell. Från Stockholm tar snabbtåget ungefär tre timmar.",
        },
        {
          name: "Malmö",
          text: "Malmömässan ligger i stadsdelen Hyllie, med bra tågförbindelser. Via Öresundsbron når du Köpenhamn och Köpenhamns flygplats på under en halvtimme med tåg, vilket gör Malmö intressant för event med internationella gäster i södra Sverige och Danmark.",
        },
      ],
      citiesFootnote:
        "Vi söker inte bara i de tre största städerna. Behöver ni en lokal i en mindre stad, på landsbygden eller i fjällen tar ni bara med det i förfrågan.",
      planningHeading: "Att tänka på när du planerar event i Sverige",
      planning: [
        {
          title: "Boka i god tid",
          text: "Större konferenser och mässor bör bokas många månader i förväg. Även mindre grupper vinner på att höra av sig tidigt, särskilt under säsongens populäraste veckor.",
        },
        {
          title: "Räkna med säsong",
          text: "Kick-offs och konferenser samlas ofta under hösten och början av året, medan julbord bokas i november och december. Under sommaren, särskilt juli, är det tyst i många branscher och många gäster är på semester.",
        },
        {
          title: "Välj ort efter gästernas resor",
          text: "Tänk på var gästerna reser från. Stockholm och Arlanda passar internationella deltagare, Göteborg och Malmö kan vara bättre för en mer regional målgrupp.",
        },
        {
          title: "Berätta vad som är viktigt",
          text: "Antal gäster, datum, budgetnivå och önskemål om mat, boende eller teknik gör att förslagen blir träffsäkra redan från början.",
        },
      ],
      faqHeading: "Vanliga frågor om event i Sverige",
      faqs: [
        {
          question: "Hur hittar jag en konferenslokal i Sverige?",
          answer:
            "Skicka en förfrågan via formuläret högst upp på sidan med datum, antal gäster och typ av event. EventPartner söker bland lokaler i Sverige och återkommer med minst tre handplockade förslag.",
        },
        {
          question: "Kostar det något att skicka en förfrågan?",
          answer:
            "Nej, att skicka en förfrågan till EventPartner är kostnadsfritt och förpliktar inte till något.",
        },
        {
          question: "Hur snabbt får jag förslag på lokaler?",
          answer:
            "Vi arbetar med snabba svar. När din förfrågan är inskickad söker vi lokaler som passar och återkommer med minst tre förslag.",
        },
        {
          question: "Vilka städer i Sverige kan ni hjälpa till med?",
          answer:
            "Vi söker i hela landet. De största orterna för event är Stockholm, Göteborg och Malmö, men du kan ange vilken stad eller region som helst i förfrågan.",
        },
        {
          question: "Hur stora event kan ni hjälpa till med?",
          answer:
            "Allt från små grupper med några få personer till stora konferenser och mässor. Bland de större lokalerna i Sverige finns Stockholmsmässan med plats för över 30 000 besökare.",
        },
        {
          question: "Kan ni hjälpa till med kick-off, julbord eller företagsmiddag?",
          answer:
            "Ja. Du kan ange typ av event i förfrågan, till exempel konferens, kick-off, gala, middag, julbord, teambuilding eller mässa.",
        },
      ],
    },
    en: {
      seoTitle: "Conference and Event Venues in Sweden",
      seoDescription:
        "Find a conference venue, exhibition hall or event space in Stockholm, Gothenburg, Malmö and across Sweden. Submit an inquiry and get at least 3 curated proposals — free of charge.",
      introHeading: "Book an event or conference in Sweden",
      intro: [
        "Sweden has one of the most developed meeting and event markets in the Nordics. Options range from large exhibition halls and congress centres that host tens of thousands of visitors to smaller conference venues for kick-offs, board meetings and company dinners. That makes it easy to find something that fits, but hard to compare venues, capacity and availability on your own.",
        "With EventPartner you describe your event once — dates, number of guests and type of event — and we search venues across the country and come back with at least three curated proposals. Submitting an inquiry is free of charge.",
      ],
      citiesHeading: "Popular cities for events in Sweden",
      cities: [
        {
          name: "Stockholm",
          text: "The capital has the widest choice, from Stockholmsmässan in Älvsjö with room for over 30,000 visitors to Stockholm Waterfront Congress Centre right next to the Central Station. Scandinavian XPO is close to Arlanda Airport and suits events where guests fly in. Stockholm is the natural choice for larger conferences, international meetings and corporate events with many travelling attendees.",
        },
        {
          name: "Gothenburg",
          text: "Svenska Mässan and Gothia Towers sit together in central Gothenburg, with exhibition halls, congress space and hotels in one area. That makes the city a strong choice when guests stay overnight and you want to avoid transfers between venue and hotel. The fast train from Stockholm takes about three hours.",
        },
        {
          name: "Malmö",
          text: "Malmömässan is in the Hyllie district, with good rail connections. Across the Øresund Bridge, Copenhagen and Copenhagen Airport are under half an hour away by train, which makes Malmö interesting for events with international guests in southern Sweden and Denmark.",
        },
      ],
      citiesFootnote:
        "We don't only search the three largest cities. If you need a venue in a smaller town, the countryside or the mountains, just mention it in your inquiry.",
      planningHeading: "What to consider when planning an event in Sweden",
      planning: [
        {
          title: "Book early",
          text: "Larger conferences and exhibitions should be booked many months ahead. Smaller groups also benefit from reaching out early, especially for the busiest weeks of the season.",
        },
        {
          title: "Plan around the season",
          text: "Kick-offs and conferences often cluster in autumn and early in the year, while Christmas dinners are booked in November and December. In summer, especially July, many industries go quiet and many guests are on holiday.",
        },
        {
          title: "Pick the city based on guest travel",
          text: "Think about where your guests are travelling from. Stockholm and Arlanda suit international attendees, while Gothenburg and Malmö can work better for a more regional audience.",
        },
        {
          title: "Tell us what matters",
          text: "Number of guests, dates, budget level and any wishes for catering, accommodation or technology help us send accurate proposals from the start.",
        },
      ],
      faqHeading: "Frequently asked questions about events in Sweden",
      faqs: [
        {
          question: "How do I find a conference venue in Sweden?",
          answer:
            "Submit an inquiry using the form at the top of the page with your dates, number of guests and event type. EventPartner searches venues in Sweden and comes back with at least three curated proposals.",
        },
        {
          question: "Does it cost anything to submit an inquiry?",
          answer:
            "No, submitting an inquiry to EventPartner is free of charge and does not commit you to anything.",
        },
        {
          question: "How quickly will I get venue proposals?",
          answer:
            "We work with fast turnaround. Once your inquiry is submitted we look for matching venues and come back with at least three proposals.",
        },
        {
          question: "Which cities in Sweden can you help with?",
          answer:
            "We search across the whole country. The biggest event destinations are Stockholm, Gothenburg and Malmö, but you can name any city or region in your inquiry.",
        },
        {
          question: "How large an event can you help with?",
          answer:
            "Anything from small groups of a few people to large conferences and exhibitions. Among Sweden's larger venues is Stockholmsmässan, with room for over 30,000 visitors.",
        },
        {
          question: "Can you help with a kick-off, Christmas dinner or company dinner?",
          answer:
            "Yes. You can choose the event type in the inquiry, for example conference, kick-off, gala, dinner, Christmas dinner, team building or exhibition.",
        },
      ],
    },
  },
};

export function getCountryGuide(slug: string, locale: string): CountryGuideContent | null {
  const entry = GUIDES[slug];
  if (!entry) return null;
  return locale === "sv" ? entry.sv : entry.en;
}
