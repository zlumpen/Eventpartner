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
  norway: {
    sv: {
      seoTitle: "Konferenslokaler och eventlokaler i Norge",
      seoDescription:
        "Hitta konferenslokal, kongresscenter eller eventlokal i Oslo, Bergen, Trondheim och resten av Norge. Skicka en förfrågan så får du minst 3 handplockade förslag — kostnadsfritt.",
      introHeading: "Boka event och konferens i Norge",
      intro: [
        "Norge har ett brett utbud för möten och event, från stora kongresscenter och arenor som tar flera tusen besökare till anläggningar vid fjordarna för kick-offs och företagsresor. Avstånden är stora och många gäster behöver resa, så valet av ort och lokal påverkar hela upplevelsen.",
        "Via EventPartner beskriver du ditt event en gång — datum, antal gäster och typ av arrangemang — så söker vi bland lokaler i hela landet och återkommer med minst tre handplockade förslag. Att skicka en förfrågan är kostnadsfritt.",
      ],
      citiesHeading: "Populära städer för event i Norge",
      cities: [
        {
          name: "Oslo",
          text: "Oslo med omnejd har flest alternativ. The Qube Conference Centre ligger vid Oslo lufthavn Gardermoen och passar när gästerna flyger in, NOVA Spektrum i Lillestrøm rymmer över 20 000 besökare strax utanför huvudstaden, och Oslofjord Convention Center vid Oslofjorden är ett val för konferenser där man vill kombinera möte och boende på samma plats.",
        },
        {
          name: "Bergen",
          text: "Grieghallen Conference Centre i Bergen tar upp till 3 500 gäster i centrala staden. Bergen är populärt för event där omgivningarna med fjordar och berg är en del av upplevelsen.",
        },
        {
          name: "Trondheim",
          text: "Trondheim Spektrum är en av Norges större evenemangsanläggningar med plats för omkring 8 500 personer, och staden är ett naturligt val för arrangemang i Midtnorge.",
        },
      ],
      citiesFootnote:
        "Vi söker i hela Norge, inte bara i de största städerna. Vill ni ha Stavanger, Tromsø, Kristiansand eller en anläggning långt ute i naturen skriver ni det i förfrågan.",
      planningHeading: "Att tänka på när du planerar event i Norge",
      planning: [
        {
          title: "Räkna in resorna",
          text: "Avstånden i Norge är stora. Välj ort efter var gästerna kommer ifrån och hur de tar sig dit, och ta gärna en lokal nära en flygplats eller station om många reser.",
        },
        {
          title: "Planera efter säsongen",
          text: "Julebord är en stor tradition och bokas i november och december. Under sommaren, särskilt juli, är det semestertid i många branscher, så konferenser och kick-offs förläggs oftast till övriga delar av året.",
        },
        {
          title: "Boka i god tid",
          text: "Större konferenser och populära anläggningar bör bokas många månader i förväg. Små grupper vinner också på att höra av sig tidigt.",
        },
        {
          title: "Berätta vad som är viktigt",
          text: "Antal gäster, datum, budgetnivå och önskemål om mat, boende eller teknik gör att förslagen blir träffsäkra från början.",
        },
      ],
      faqHeading: "Vanliga frågor om event i Norge",
      faqs: [
        {
          question: "Hur hittar jag en konferenslokal i Norge?",
          answer:
            "Skicka en förfrågan via formuläret högst upp på sidan med datum, antal gäster och typ av event. EventPartner söker bland lokaler i Norge och återkommer med minst tre handplockade förslag.",
        },
        {
          question: "Kostar det något att skicka en förfrågan?",
          answer:
            "Nej, att skicka en förfrågan till EventPartner är kostnadsfritt och förpliktar inte till något.",
        },
        {
          question: "Vilka städer i Norge kan ni hjälpa till med?",
          answer:
            "Vi söker i hela landet. Vanliga val för event är Oslo, Bergen och Trondheim, men du kan ange vilken stad eller region som helst i förfrågan.",
        },
        {
          question: "Hur stora event kan ni hjälpa till med?",
          answer:
            "Allt från små grupper till stora konferenser och mässor. Bland de större lokalerna i Norge finns NOVA Spektrum i Lillestrøm med plats för över 20 000 besökare.",
        },
        {
          question: "Finns det lokaler nära flygplatsen i Oslo?",
          answer:
            "Ja. The Qube Conference Centre ligger vid Oslo lufthavn Gardermoen och är ett vanligt val när gäster flyger in till mötet.",
        },
        {
          question: "Kan ni hjälpa till med julebord, kick-off eller företagsmiddag?",
          answer:
            "Ja. Du kan ange typ av event i förfrågan, till exempel konferens, kick-off, gala, middag, julbord, teambuilding eller mässa.",
        },
      ],
    },
    en: {
      seoTitle: "Conference and Event Venues in Norway",
      seoDescription:
        "Find a conference venue, congress centre or event space in Oslo, Bergen, Trondheim and across Norway. Submit an inquiry and get at least 3 curated proposals — free of charge.",
      introHeading: "Book an event or conference in Norway",
      intro: [
        "Norway has a wide range of venues for meetings and events, from large congress centres and arenas hosting thousands of visitors to fjord-side venues for kick-offs and company trips. Distances are long and many guests need to travel, so the choice of city and venue shapes the whole experience.",
        "With EventPartner you describe your event once — dates, number of guests and type of event — and we search venues across the country and come back with at least three curated proposals. Submitting an inquiry is free of charge.",
      ],
      citiesHeading: "Popular cities for events in Norway",
      cities: [
        {
          name: "Oslo",
          text: "Oslo and the surrounding area has the most options. The Qube Conference Centre sits at Oslo Airport Gardermoen and suits events where guests fly in, NOVA Spektrum in Lillestrøm holds over 20,000 visitors just outside the capital, and Oslofjord Convention Center by the Oslofjord is a choice for conferences that combine meetings and accommodation on one site.",
        },
        {
          name: "Bergen",
          text: "Grieghallen Conference Centre in central Bergen welcomes up to 3,500 guests. Bergen is popular for events where the surrounding fjords and mountains are part of the experience.",
        },
        {
          name: "Trondheim",
          text: "Trondheim Spektrum is one of Norway's larger event venues with room for around 8,500 people, and the city is a natural choice for events in central Norway.",
        },
      ],
      citiesFootnote:
        "We search all of Norway, not just the largest cities. If you want Stavanger, Tromsø, Kristiansand or a venue far out in nature, just say so in your inquiry.",
      planningHeading: "What to consider when planning an event in Norway",
      planning: [
        {
          title: "Factor in travel",
          text: "Distances in Norway are long. Choose the city based on where your guests are coming from and how they travel, and consider a venue near an airport or station if many are travelling.",
        },
        {
          title: "Plan around the season",
          text: "Julebord (company Christmas dinners) is a big tradition, booked in November and December. In summer, especially July, many industries are on holiday, so conferences and kick-offs are usually held at other times of the year.",
        },
        {
          title: "Book early",
          text: "Larger conferences and popular venues should be booked many months ahead. Smaller groups also benefit from reaching out early.",
        },
        {
          title: "Tell us what matters",
          text: "Number of guests, dates, budget level and any wishes for catering, accommodation or technology help us send accurate proposals from the start.",
        },
      ],
      faqHeading: "Frequently asked questions about events in Norway",
      faqs: [
        {
          question: "How do I find a conference venue in Norway?",
          answer:
            "Submit an inquiry using the form at the top of the page with your dates, number of guests and event type. EventPartner searches venues in Norway and comes back with at least three curated proposals.",
        },
        {
          question: "Does it cost anything to submit an inquiry?",
          answer:
            "No, submitting an inquiry to EventPartner is free of charge and does not commit you to anything.",
        },
        {
          question: "Which cities in Norway can you help with?",
          answer:
            "We search across the whole country. Common choices for events are Oslo, Bergen and Trondheim, but you can name any city or region in your inquiry.",
        },
        {
          question: "How large an event can you help with?",
          answer:
            "Anything from small groups to large conferences and exhibitions. Among Norway's larger venues is NOVA Spektrum in Lillestrøm, with room for over 20,000 visitors.",
        },
        {
          question: "Are there venues near Oslo Airport?",
          answer:
            "Yes. The Qube Conference Centre is located at Oslo Airport Gardermoen and is a common choice when guests fly in for the meeting.",
        },
        {
          question: "Can you help with a julebord, kick-off or company dinner?",
          answer:
            "Yes. You can choose the event type in the inquiry, for example conference, kick-off, gala, dinner, Christmas dinner, team building or exhibition.",
        },
      ],
    },
  },
  denmark: {
    sv: {
      seoTitle: "Konferenslokaler och eventlokaler i Danmark",
      seoDescription:
        "Hitta konferenslokal, kongresscenter eller eventlokal i Köpenhamn, Aarhus, Aalborg och resten av Danmark. Skicka en förfrågan så får du minst 3 handplockade förslag — kostnadsfritt.",
      introHeading: "Boka event och konferens i Danmark",
      intro: [
        "Danmark är ett litet land med goda förbindelser, vilket gör det enkelt att samla gäster från hela Norden. Utbudet sträcker sig från Bella Center i Köpenhamn, ett av Nordens största kongresscenter, till regionala konferensanläggningar i Jylland för kick-offs och företagsevent.",
        "Via EventPartner beskriver du ditt event en gång — datum, antal gäster och typ av arrangemang — så söker vi bland lokaler i hela landet och återkommer med minst tre handplockade förslag. Att skicka en förfrågan är kostnadsfritt.",
      ],
      citiesHeading: "Populära städer för event i Danmark",
      cities: [
        {
          name: "Köpenhamn",
          text: "Huvudstaden har störst utbud. Bella Center rymmer över 30 000 besökare, Tivoli Congress Center ligger centralt intill Tivoli och Øksnehallen i Kødbyen är ett mer karaktärsfullt alternativ för mässor och event. Köpenhamns flygplats ligger nära staden, och med tåg över Öresundsbron når gäster från södra Sverige staden snabbt.",
        },
        {
          name: "Fredericia",
          text: "Messe C / Fredericia Conference Center ligger centralt i landet, mellan Jylland och Fyn, och passar arrangemang där gäster kommer från både östra och västra Danmark. Anläggningen tar över 8 000 besökare.",
        },
        {
          name: "Aalborg",
          text: "Aalborg Kongres & Kultur Center är norra Jyllands främsta plats för konferenser och större event, med plats för över 4 000 gäster.",
        },
      ],
      citiesFootnote:
        "Vi söker i hela Danmark. Vill ni ha Aarhus, Odense eller en anläggning på landsbygden eller vid kusten skriver ni det i förfrågan.",
      planningHeading: "Att tänka på när du planerar event i Danmark",
      planning: [
        {
          title: "Välj plats efter gästernas resor",
          text: "Köpenhamn passar internationella gäster och dem som kommer från Sverige. För deltagare från hela Danmark kan en central plats som Fredericia vara smidigare.",
        },
        {
          title: "Planera efter säsongen",
          text: "Julfrokost är en stor tradition hos danska företag och bokas i november och december. Under sommaren, särskilt juli, är det semestertid i många branscher.",
        },
        {
          title: "Boka i god tid",
          text: "Större konferenser och populära lokaler bör bokas många månader i förväg. Även mindre grupper vinner på att höra av sig tidigt.",
        },
        {
          title: "Berätta vad som är viktigt",
          text: "Antal gäster, datum, budgetnivå och önskemål om mat, boende eller teknik gör att förslagen blir träffsäkra från början.",
        },
      ],
      faqHeading: "Vanliga frågor om event i Danmark",
      faqs: [
        {
          question: "Hur hittar jag en konferenslokal i Danmark?",
          answer:
            "Skicka en förfrågan via formuläret högst upp på sidan med datum, antal gäster och typ av event. EventPartner söker bland lokaler i Danmark och återkommer med minst tre handplockade förslag.",
        },
        {
          question: "Kostar det något att skicka en förfrågan?",
          answer:
            "Nej, att skicka en förfrågan till EventPartner är kostnadsfritt och förpliktar inte till något.",
        },
        {
          question: "Vilka städer i Danmark kan ni hjälpa till med?",
          answer:
            "Vi söker i hela landet. Vanliga val för event är Köpenhamn, Fredericia och Aalborg, men du kan ange vilken stad eller region som helst i förfrågan.",
        },
        {
          question: "Hur stora event kan ni hjälpa till med?",
          answer:
            "Allt från små grupper till stora konferenser och mässor. Bella Center i Köpenhamn rymmer över 30 000 besökare.",
        },
        {
          question: "Går det bra att hålla event i Köpenhamn för gäster från Sverige?",
          answer:
            "Ja. Köpenhamn nås med tåg över Öresundsbron från södra Sverige, vilket gör staden till ett vanligt val för gäster från båda länderna.",
        },
        {
          question: "Kan ni hjälpa till med julfrokost, kick-off eller företagsmiddag?",
          answer:
            "Ja. Du kan ange typ av event i förfrågan, till exempel konferens, kick-off, gala, middag, julbord, teambuilding eller mässa.",
        },
      ],
    },
    en: {
      seoTitle: "Conference and Event Venues in Denmark",
      seoDescription:
        "Find a conference venue, congress centre or event space in Copenhagen, Aarhus, Aalborg and across Denmark. Submit an inquiry and get at least 3 curated proposals — free of charge.",
      introHeading: "Book an event or conference in Denmark",
      intro: [
        "Denmark is a compact country with excellent connections, which makes it easy to gather guests from across the Nordics. Venues range from Bella Center in Copenhagen, one of the largest congress centres in the Nordics, to regional conference venues in Jutland for kick-offs and company events.",
        "With EventPartner you describe your event once — dates, number of guests and type of event — and we search venues across the country and come back with at least three curated proposals. Submitting an inquiry is free of charge.",
      ],
      citiesHeading: "Popular cities for events in Denmark",
      cities: [
        {
          name: "Copenhagen",
          text: "The capital has the widest choice. Bella Center holds over 30,000 visitors, Tivoli Congress Center sits centrally next to Tivoli, and Øksnehallen in the Meatpacking District is a more characterful option for exhibitions and events. Copenhagen Airport is close to the city, and guests from southern Sweden can reach it quickly by train across the Øresund Bridge.",
        },
        {
          name: "Fredericia",
          text: "Messe C / Fredericia Conference Center is centrally placed between Jutland and Funen, and suits events where guests come from both eastern and western Denmark. The venue holds over 8,000 visitors.",
        },
        {
          name: "Aalborg",
          text: "Aalborg Kongres & Kultur Center is North Jutland's main venue for conferences and larger events, with room for over 4,000 guests.",
        },
      ],
      citiesFootnote:
        "We search all of Denmark. If you want Aarhus, Odense or a venue in the countryside or on the coast, just say so in your inquiry.",
      planningHeading: "What to consider when planning an event in Denmark",
      planning: [
        {
          title: "Pick the location based on guest travel",
          text: "Copenhagen suits international guests and those arriving from Sweden. For attendees from across Denmark, a central location such as Fredericia can be easier.",
        },
        {
          title: "Plan around the season",
          text: "Julefrokost (the Christmas lunch) is a big tradition at Danish companies and is booked in November and December. In summer, especially July, many industries are on holiday.",
        },
        {
          title: "Book early",
          text: "Larger conferences and popular venues should be booked many months ahead. Smaller groups also benefit from reaching out early.",
        },
        {
          title: "Tell us what matters",
          text: "Number of guests, dates, budget level and any wishes for catering, accommodation or technology help us send accurate proposals from the start.",
        },
      ],
      faqHeading: "Frequently asked questions about events in Denmark",
      faqs: [
        {
          question: "How do I find a conference venue in Denmark?",
          answer:
            "Submit an inquiry using the form at the top of the page with your dates, number of guests and event type. EventPartner searches venues in Denmark and comes back with at least three curated proposals.",
        },
        {
          question: "Does it cost anything to submit an inquiry?",
          answer:
            "No, submitting an inquiry to EventPartner is free of charge and does not commit you to anything.",
        },
        {
          question: "Which cities in Denmark can you help with?",
          answer:
            "We search across the whole country. Common choices for events are Copenhagen, Fredericia and Aalborg, but you can name any city or region in your inquiry.",
        },
        {
          question: "How large an event can you help with?",
          answer:
            "Anything from small groups to large conferences and exhibitions. Bella Center in Copenhagen holds over 30,000 visitors.",
        },
        {
          question: "Is Copenhagen a good choice for guests from Sweden?",
          answer:
            "Yes. Copenhagen is reachable by train across the Øresund Bridge from southern Sweden, which makes it a common choice for guests from both countries.",
        },
        {
          question: "Can you help with a julefrokost, kick-off or company dinner?",
          answer:
            "Yes. You can choose the event type in the inquiry, for example conference, kick-off, gala, dinner, Christmas dinner, team building or exhibition.",
        },
      ],
    },
  },
  finland: {
    sv: {
      seoTitle: "Konferenslokaler och eventlokaler i Finland",
      seoDescription:
        "Hitta konferenslokal, kongresscenter eller eventlokal i Helsingfors, Tammerfors, Åbo och resten av Finland. Skicka en förfrågan så får du minst 3 handplockade förslag — kostnadsfritt.",
      introHeading: "Boka event och konferens i Finland",
      intro: [
        "Finland har ett starkt utbud för möten och event, med stora mässcentrum och kongresshus i Helsingfors och flera regionala städer som är bra alternativ till huvudstaden. Många finska event bygger också på lokala traditioner, till exempel bastu, vilket kan vara en del av upplevelsen för gäster från andra länder.",
        "Via EventPartner beskriver du ditt event en gång — datum, antal gäster och typ av arrangemang — så söker vi bland lokaler i hela landet och återkommer med minst tre handplockade förslag. Att skicka en förfrågan är kostnadsfritt.",
      ],
      citiesHeading: "Populära städer för event i Finland",
      cities: [
        {
          name: "Helsingfors",
          text: "Huvudstaden har störst utbud. Messukeskus Helsinki är Finlands största mässcentrum med plats för över 50 000 besökare, Finlandiahuset ligger centralt och Paasitorni är ett karaktärsfullt konferenshus. Flygplatsen i Vanda har goda förbindelser, vilket gör Helsingfors till förstahandsvalet för internationella gäster.",
        },
        {
          name: "Tammerfors",
          text: "Tampere Hall är ett av Nordens större kongress- och konserthus med plats för över 5 000 gäster. Staden ligger ungefär två timmar med tåg från Helsingfors och är ett bra val för event utanför huvudstaden.",
        },
        {
          name: "Åbo",
          text: "Logomo i Åbo rymmer över 3 500 gäster och passar för konferenser och större arrangemang i sydvästra Finland. Åbo ligger ungefär två timmar från Helsingfors.",
        },
      ],
      citiesFootnote:
        "Vi söker i hela Finland. Vill ni ha Oulu, Rovaniemi, Lahtis, Kuopio eller en anläggning i skärgården eller Lappland skriver ni det i förfrågan.",
      planningHeading: "Att tänka på när du planerar event i Finland",
      planning: [
        {
          title: "Planera efter finska högtider",
          text: "Midsommaren i slutet av juni och semestermånaden juli är semestertider och svåra att boka affärsevent under. Pikkujoulu, de finska julfesterna, bokas i november och december.",
        },
        {
          title: "Räkna in bastun",
          text: "Bastu är en naturlig del av många finska event och kan vara en uppskattad del av programmet. Säg till i förfrågan om ni vill ha det.",
        },
        {
          title: "Boka i god tid",
          text: "Större konferenser och populära lokaler bör bokas många månader i förväg. Även mindre grupper vinner på att höra av sig tidigt.",
        },
        {
          title: "Berätta vad som är viktigt",
          text: "Antal gäster, datum, budgetnivå och önskemål om mat, boende eller teknik gör att förslagen blir träffsäkra från början.",
        },
      ],
      faqHeading: "Vanliga frågor om event i Finland",
      faqs: [
        {
          question: "Hur hittar jag en konferenslokal i Finland?",
          answer:
            "Skicka en förfrågan via formuläret högst upp på sidan med datum, antal gäster och typ av event. EventPartner söker bland lokaler i Finland och återkommer med minst tre handplockade förslag.",
        },
        {
          question: "Kostar det något att skicka en förfrågan?",
          answer:
            "Nej, att skicka en förfrågan till EventPartner är kostnadsfritt och förpliktar inte till något.",
        },
        {
          question: "Vilka städer i Finland kan ni hjälpa till med?",
          answer:
            "Vi söker i hela landet. Vanliga val för event är Helsingfors, Tammerfors och Åbo, men du kan ange vilken stad eller region som helst i förfrågan.",
        },
        {
          question: "Hur stora event kan ni hjälpa till med?",
          answer:
            "Allt från små grupper till stora konferenser och mässor. Messukeskus Helsinki rymmer över 50 000 besökare.",
        },
        {
          question: "Kan ni ordna bastu som del av eventet?",
          answer:
            "Det kan du ange som önskemål i förfrågan, så tar vi med det när vi letar efter lokaler som passar.",
        },
        {
          question: "Kan ni hjälpa till med pikkujoulu, kick-off eller företagsmiddag?",
          answer:
            "Ja. Du kan ange typ av event i förfrågan, till exempel konferens, kick-off, gala, middag, julbord, teambuilding eller mässa.",
        },
      ],
    },
    en: {
      seoTitle: "Conference and Event Venues in Finland",
      seoDescription:
        "Find a conference venue, congress centre or event space in Helsinki, Tampere, Turku and across Finland. Submit an inquiry and get at least 3 curated proposals — free of charge.",
      introHeading: "Book an event or conference in Finland",
      intro: [
        "Finland has a strong offering for meetings and events, with large exhibition centres and congress halls in Helsinki and several regional cities that make good alternatives to the capital. Many Finnish events also draw on local traditions such as sauna, which can be a memorable part of the experience for international guests.",
        "With EventPartner you describe your event once — dates, number of guests and type of event — and we search venues across the country and come back with at least three curated proposals. Submitting an inquiry is free of charge.",
      ],
      citiesHeading: "Popular cities for events in Finland",
      cities: [
        {
          name: "Helsinki",
          text: "The capital has the widest choice. Messukeskus Helsinki is Finland's largest exhibition centre with room for over 50,000 visitors, Finlandia Hall is centrally located, and Paasitorni is a characterful conference house. The airport in Vantaa has strong connections, which makes Helsinki the first choice for international guests.",
        },
        {
          name: "Tampere",
          text: "Tampere Hall is one of the larger congress and concert halls in the Nordics, with room for over 5,000 guests. The city is about two hours by train from Helsinki and is a good choice for events outside the capital.",
        },
        {
          name: "Turku",
          text: "Logomo in Turku holds over 3,500 guests and suits conferences and larger events in south-west Finland. Turku is about two hours from Helsinki.",
        },
      ],
      citiesFootnote:
        "We search all of Finland. If you want Oulu, Rovaniemi, Lahti, Kuopio or a venue in the archipelago or Lapland, just say so in your inquiry.",
      planningHeading: "What to consider when planning an event in Finland",
      planning: [
        {
          title: "Plan around Finnish holidays",
          text: "Midsummer at the end of June and the July holiday month are holiday periods and hard times for business events. Pikkujoulu, the Finnish pre-Christmas parties, are booked in November and December.",
        },
        {
          title: "Consider the sauna",
          text: "Sauna is a natural part of many Finnish events and can be an appreciated part of the programme. Mention it in your inquiry if you want it.",
        },
        {
          title: "Book early",
          text: "Larger conferences and popular venues should be booked many months ahead. Smaller groups also benefit from reaching out early.",
        },
        {
          title: "Tell us what matters",
          text: "Number of guests, dates, budget level and any wishes for catering, accommodation or technology help us send accurate proposals from the start.",
        },
      ],
      faqHeading: "Frequently asked questions about events in Finland",
      faqs: [
        {
          question: "How do I find a conference venue in Finland?",
          answer:
            "Submit an inquiry using the form at the top of the page with your dates, number of guests and event type. EventPartner searches venues in Finland and comes back with at least three curated proposals.",
        },
        {
          question: "Does it cost anything to submit an inquiry?",
          answer:
            "No, submitting an inquiry to EventPartner is free of charge and does not commit you to anything.",
        },
        {
          question: "Which cities in Finland can you help with?",
          answer:
            "We search across the whole country. Common choices for events are Helsinki, Tampere and Turku, but you can name any city or region in your inquiry.",
        },
        {
          question: "How large an event can you help with?",
          answer:
            "Anything from small groups to large conferences and exhibitions. Messukeskus Helsinki holds over 50,000 visitors.",
        },
        {
          question: "Can you arrange a sauna as part of the event?",
          answer:
            "You can state it as a wish in your inquiry, and we take it into account when looking for venues that fit.",
        },
        {
          question: "Can you help with a pikkujoulu, kick-off or company dinner?",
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
