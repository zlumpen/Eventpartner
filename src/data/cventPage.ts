/**
 * Cvent page content — bilingual (sv/en).
 * Source: "EventPartner · Cvent · Produkter Sverige" sales deck (Dec 2026).
 * Prices: kr per year, excl. VAT. Cvent list prices follow the venue's city.
 */

export type L = { sv: string; en: string };

export type CventGroup = "multiplier" | "visualization" | "intel" | "standalone";

export interface CventProduct {
  num: string;
  group: CventGroup;
  name: string;
  /** English product name when it differs from the Swedish one */
  nameEn?: string;
  /** Screenshot in /public/Images/cvent; products without one get an illustration */
  image?: string;
  /** Main YouTube video (Cvent's channel) shown as a click-to-play player */
  video?: { id: string; title: L };
  /** Secondary links: customer case, live demo */
  links?: { href: string; label: L }[];
  tagline: L;
  description: L;
  example: L;
  bullets: L[];
  stat?: { value: string; label: L };
  includedIn: L;
  bestFor?: { title: L; text: L };
}

export const GROUP_LABEL: Record<CventGroup, L> = {
  multiplier: { sv: "Group Pipeline Multiplier", en: "Group Pipeline Multiplier" },
  visualization: { sv: "Event Visualization", en: "Event Visualization" },
  intel: { sv: "Group Pipeline Intel", en: "Group Pipeline Intel" },
  standalone: { sv: "Fristående", en: "Standalone" },
};

export const PRODUCTS: CventProduct[] = [
  {
    num: "01",
    group: "standalone",
    name: "Diamond Listing",
    video: { id: "pJ-9bCyGtzM", title: { sv: "Så fungerar Cvent Supplier Network", en: "How the Cvent Supplier Network works" } },
    links: [{ href: "https://www.youtube.com/watch?v=_x33NoNvd5A", label: { sv: "Så hittar planerare lokaler på Cvent", en: "How planners find venues on Cvent" } }],
    image: "/Images/cvent/diamond-listing.webp",
    tagline: { sv: "Att synas först.", en: "Be seen first." },
    description: {
      sv: "En högre plats när eventplanerare söker lokal på Cvent, ungefär som att ligga överst på Google.",
      en: "A higher position when event planners search for venues on Cvent — much like ranking at the top of Google.",
    },
    example: {
      sv: "Ett utländskt bolag ska boka en konferens för 40 personer. Planeraren söker på er ort och får 30 träffar. Hon tittar på de första och skickar förfrågan till tre av dem. Ligger ni längre ner ser hon er aldrig.",
      en: "A foreign company is booking a 40-person conference. The planner searches your city and gets 30 results. She looks at the first few and sends an RFP to three of them. If you're further down, she never sees you.",
    },
    bullets: [
      { sv: "Ju fler Diamonds, desto högre placering", en: "More Diamonds, higher placement" },
      { sv: "Plats för fler bilder, planritningar och menyer", en: "Room for more photos, floor plans and menus" },
      { sv: "3 och 4 Diamonds: annons bredvid eller överst i sökningen", en: "3 and 4 Diamonds: ad beside or above the search results" },
    ],
    stat: { value: "6x–34x", label: { sv: "fler förfrågningar i snitt med 1 till 4 Diamonds än med en gratisprofil · Cvent", en: "more RFPs on average with 1–4 Diamonds vs. a free profile · Cvent" } },
    includedIn: { sv: "Alla paket, med 1 till 4 Diamonds", en: "All packages, with 1 to 4 Diamonds" },
  },
  {
    num: "02",
    group: "multiplier",
    name: "Diamond Plus",
    video: { id: "Q9Vz7YdBipM", title: { sv: "Kundcase: Turning Stone Resort & Casino", en: "Customer story: Turning Stone Resort & Casino" } },
    image: "/Images/cvent/diamond-plus.webp",
    tagline: { sv: "Att sticka ut i sökningen.", en: "Stand out in the results." },
    description: {
      sv: "En annons mitt i sökresultatet som lyfter fram en nyhet, till exempel en renovering eller nya lokaler.",
      en: "An ad placed inside the search results that highlights news — a renovation, new meeting rooms, a new restaurant.",
    },
    example: {
      sv: "Planeraren bläddrar bland sökträffarna, där många hotell liknar varandra. Hon stannar vid er annons: ni har just renoverat konferensavdelningen. Hon öppnar er profil och skickar förfrågan.",
      en: "The planner scrolls through results where most hotels look alike. She stops at your ad: you've just renovated the conference floor. She opens your profile and sends an RFP.",
    },
    bullets: [
      { sv: "Annons direkt i sökresultatet", en: "Ad placed directly in the search results" },
      { sv: "Diamonds ger placeringen, Diamond Plus ger budskapet", en: "Diamonds give you the position, Diamond Plus gives you the message" },
    ],
    stat: { value: "Plats 7–8", label: { sv: "annonsen visas mellan sjunde och åttonde träffen på varje sida i sökresultatet för er region · Cvent", en: "the ad appears between the 7th and 8th result on every page for your region · Cvent" } },
    includedIn: { sv: "Premium och Imperium", en: "Premium and Imperium" },
    bestFor: { title: { sv: "Nyheter ni vill visa direkt", en: "News you want seen now" }, text: { sv: "En renovering eller nya lokaler syns redan i sökresultatet.", en: "A renovation or new rooms are visible right in the results." } },
  },
  {
    num: "03",
    group: "multiplier",
    name: "Suggested Ads",
    video: { id: "UI_26rhd29c", title: { sv: "Cvent Supplier Network i praktiken", en: "Cvent Supplier Network in practice" } },
    image: "/Images/cvent/suggested-ads.webp",
    tagline: { sv: "Att synas hos konkurrenten.", en: "Be seen on your competitor's page." },
    description: {
      sv: "Cvent föreslår er för planerare som tittar på liknande anläggningar.",
      en: "Cvent suggests your venue to planners who are looking at similar properties.",
    },
    example: {
      sv: "Planeraren tittar på ett hotell i närheten av er. Hon har aldrig hört talas om er. Då dyker ni upp som förslag: ”Titta också på …”. Hon öppnar er sida och lägger till er i sin förfrågan.",
      en: "The planner is looking at a hotel near you. She's never heard of you. Then you appear as a suggestion: “Also consider…”. She opens your page and adds you to her RFP.",
    },
    bullets: [
      { sv: "Ni syns på konkurrentens sida", en: "You appear on the competitor's page" },
      { sv: "Nya planerare, inte bara de som redan känner er", en: "New planners, not just the ones who already know you" },
    ],
    stat: { value: "85 %", label: { sv: "av förfrågningarna via Suggested Ads kom från planerare som anläggningen inte kände sedan tidigare · Cvent kundcase: Convene", en: "of RFPs via Suggested Ads came from planners the venue had never worked with · Cvent case: Convene" } },
    includedIn: { sv: "Premium och Imperium", en: "Premium and Imperium" },
    bestFor: { title: { sv: "Nya kunder", en: "New customers" }, text: { sv: "Ni når planerare som aldrig hade sökt på er.", en: "You reach planners who would never have searched for you." } },
  },
  {
    num: "04",
    group: "multiplier",
    name: "RFP Showcase",
    video: { id: "c0nKHPGy6zg", title: { sv: "Kundcase: Planner Navigator & RFP Showcase", en: "Customer story: Planner Navigator & RFP Showcase" } },
    image: "/Images/cvent/rfp-showcase.webp",
    tagline: { sv: "Att se förfrågningarna ni missade.", en: "See the RFPs you missed." },
    description: {
      sv: "Ni ser förfrågningar som gick till konkurrenterna men inte till er, och kan ändå lägga ett bud.",
      en: "You see RFPs that went to competitors but not to you — and you can still bid on them.",
    },
    example: {
      sv: "Ett bolag skickar en förfrågan om en konferens till tre hotell i er stad. Ni är inte med. Via RFP Showcase ser ni att förfrågan finns och vad den gäller. Ni lägger ett bud och är med i konkurrensen.",
      en: "A company sends a conference RFP to three hotels in your city. You're not one of them. Through RFP Showcase you see the request and what it covers. You bid, and you're in the race.",
    },
    bullets: [
      { sv: "Se förfrågningar som gick till andra", en: "See RFPs that went to others" },
      { sv: "Lägg bud även när ni inte fick förfrågan", en: "Bid even when you didn't receive the RFP" },
      { sv: "Buda på förfrågningar med era tomma datum", en: "Bid on RFPs that match your open dates" },
      { sv: "Visar efterfrågan i er marknad", en: "Shows the demand in your market" },
    ],
    stat: { value: "3 milj+", label: { sv: "förfrågningar skickades via Cvent under 2025 · Cvent", en: "RFPs were sent through Cvent in 2025 · Cvent" } },
    includedIn: { sv: "Premium och Imperium", en: "Premium and Imperium" },
    bestFor: { title: { sv: "Affärer ni annars aldrig hade sett", en: "Business you'd otherwise never see" }, text: { sv: "När en förfrågan gått till konkurrenterna får ni ändå en chans att vinna den.", en: "When an RFP went to competitors, you still get a chance to win it." } },
  },
  {
    num: "05",
    group: "multiplier",
    name: "Promotions Hub",
    video: { id: "3WxI5hYE_PI", title: { sv: "Kundcase: annonsering på Cvent ger nya affärer", en: "Customer story: CSN Advertising attracts new business" } },
    image: "/Images/cvent/promotions-hub.webp",
    tagline: { sv: "Att lyfta fram era erbjudanden.", en: "Put your offers front and centre." },
    description: {
      sv: "Era erbjudanden samlade på Cvent, med länk direkt till er profil.",
      en: "Your offers collected on Cvent, with a link straight to your profile.",
    },
    example: {
      sv: "Planeraren söker lokal och ser att ni har ett särskilt erbjudande för hösten. Hon klickar sig vidare till er profil och skickar förfrågan.",
      en: "The planner is searching for a venue and sees you have a special autumn offer. She clicks through to your profile and sends an RFP.",
    },
    bullets: [
      { sv: "Alla erbjudanden samlade på ett ställe", en: "All offers in one place" },
      { sv: "Synliga för planerare som söker i er marknad", en: "Visible to planners searching your market" },
      { sv: "Länk direkt till er profil", en: "Direct link to your profile" },
    ],
    stat: { value: "159 000+", label: { sv: "aktiva eventplanerare på Cvent kan se era erbjudanden · Cvent", en: "active event planners on Cvent can see your offers · Cvent" } },
    includedIn: { sv: "Premium och Imperium", en: "Premium and Imperium" },
    bestFor: { title: { sv: "Perioder ni vill fylla", en: "Periods you want to fill" }, text: { sv: "En kampanj eller ett erbjudande når planerarna redan innan de skickar förfrågan.", en: "A campaign or offer reaches planners before they even send the RFP." } },
  },
  {
    num: "06",
    group: "standalone",
    name: "Retargeting & Display",
    video: { id: "jFdP-4nPjKw", title: { sv: "Kundcase: ”Vårt skyltfönster som alltid är öppet”", en: "Customer story: “Our shop window that is always open”" } },
    image: "/Images/cvent/retargeting.webp",
    tagline: { sv: "Att följa med planeraren.", en: "Follow the planner." },
    description: {
      sv: "Annonser som når planerare som besökt Cvent, även efter att de lämnat plattformen.",
      en: "Ads that reach planners who visited Cvent — even after they've left the platform.",
    },
    example: {
      sv: "Planeraren har tittat på hotell i ert land på Cvent och stänger sidan. Några dagar senare ser hon er annons på YouTube. Hon minns er, klickar och går tillbaka till Cvent för att skicka en förfrågan.",
      en: "The planner looked at hotels in your country on Cvent and closed the tab. A few days later she sees your ad on YouTube. She remembers you, clicks, and goes back to Cvent to send an RFP.",
    },
    bullets: [
      { sv: "Når planerare som redan besökt Cvent", en: "Reaches planners who already visited Cvent" },
      { sv: "Videoannonser på YouTube och displayannonser i Googles nätverk", en: "Video ads on YouTube and display ads across the Google network" },
      { sv: "Displayannonser debiteras per klick och offereras separat", en: "Display ads are billed per click and quoted separately" },
    ],
    stat: { value: "10 000", label: { sv: "videovisningar per år ingår i Imperium", en: "video views per year included in Imperium" } },
    includedIn: { sv: "Imperium", en: "Imperium" },
  },
  {
    num: "07",
    group: "visualization",
    name: "3D-visning",
    video: { id: "yN6qSipSVwM", title: { sv: "Cvent fotorealistisk 3D", en: "Cvent photo-realistic 3D" } },
    links: [{ href: "https://pr3d.socialtables.com/room/197054", label: { sv: "Gå runt i en 3D-lokal live", en: "Walk through a 3D venue live" } }],
    image: "/Images/cvent/3d.webp",
    nameEn: "3D Tour",
    tagline: { sv: "Att visa lokalen utan resa.", en: "Show the venue without the trip." },
    description: {
      sv: "En digital rundtur i era lokaler, där planeraren går runt och möblerar själv.",
      en: "A digital walkthrough of your spaces where the planner moves around and sets up the room herself.",
    },
    example: {
      sv: "Planeraren behöver inte flyga hit för en visning. Hon går runt i er konferenssal i 3D, ställer upp 40 stolar och skickar länken till sin chef. Samma dag skickar hon förfrågan.",
      en: "The planner doesn't need to fly in for a site visit. She walks through your conference room in 3D, sets up 40 chairs and sends the link to her boss. She sends the RFP the same day.",
    },
    bullets: [
      { sv: "Rundtur i 3D som ser ut som på riktigt", en: "A 3D tour that looks like the real thing" },
      { sv: "Planeraren möblerar själv, med hjälp av AI", en: "The planner sets up the room herself, with AI assistance" },
      { sv: "Samma rundtur kan visas på er egen hemsida", en: "The same tour can be embedded on your own website" },
    ],
    stat: { value: "+130 %", label: { sv: "fler förfrågningar och +80 % fler vunna förfrågningar, i snitt med Diamond, interaktiva planlösningar och 3D · Cvent", en: "more RFPs and +80% more RFPs won, on average with Diamond, interactive floor plans and 3D · Cvent" } },
    includedIn: { sv: "Premium och Imperium, för möteslokaler upp till 1 850 kvm", en: "Premium and Imperium, for meeting space up to 1,850 sqm" },
  },
  {
    num: "08",
    group: "visualization",
    name: "Interaktiva planlösningar",
    video: { id: "sB1bgtQLsIE", title: { sv: "Så ritar planeraren upp eventet", en: "How the planner designs the event space" } },
    links: [{ href: "https://www.youtube.com/watch?v=q9FpTWkIhh4", label: { sv: "Cvent 3D Diagramming", en: "Cvent 3D Diagramming" } }],
    image: "/Images/cvent/floor-plans.webp",
    nameEn: "Interactive Floor Plans",
    tagline: { sv: "Planeraren ritar själv.", en: "The planner draws it herself." },
    description: {
      sv: "Ett ritverktyg där planeraren ställer upp bord och stolar i era lokaler, med en AI-assistent som hjälper till.",
      en: "A diagramming tool where the planner lays out tables and chairs in your rooms, with an AI assistant helping along.",
    },
    example: {
      sv: "Planeraren skriver att hon väntar 105 gäster. Assistenten lägger direkt ut 15 runda bord och 105 stolar i er sal. Hon provar andra uppställningar och delar planen med sin chef.",
      en: "The planner types that she's expecting 105 guests. The assistant instantly lays out 15 round tables and 105 chairs in your room. She tries other setups and shares the plan with her boss.",
    },
    bullets: [
      { sv: "Planritningar med rätt mått på era salar", en: "Floor plans with the exact dimensions of your rooms" },
      { sv: "AI föreslår uppställning utifrån antal gäster", en: "AI suggests a layout based on guest count" },
      { sv: "Det som lovades är det som byggs upp på plats", en: "What was promised is what gets built on site" },
    ],
    stat: { value: "46 %", label: { sv: "av planerarna påverkas av planritningar och diagram · Cvent Global Planner Sourcing Report 2026", en: "of planners are influenced by floor plans and diagrams · Cvent Global Planner Sourcing Report 2026" } },
    includedIn: { sv: "Premium och Imperium", en: "Premium and Imperium" },
  },
  {
    num: "09",
    group: "intel",
    name: "Planner Navigator",
    video: { id: "LIhroDgzBxk", title: { sv: "Cvent Planner Navigator", en: "Cvent Planner Navigator" } },
    links: [{ href: "https://www.youtube.com/watch?v=g2yaumM6pNI", label: { sv: "Kundcase: Planner Navigator", en: "Customer story: Planner Navigator" } }],
    image: "/Images/cvent/planner-navigator.webp",
    tagline: { sv: "Att hitta planerarna själva.", en: "Find the planners yourself." },
    description: {
      sv: "En lista över eventplanerarna på Cvent: vilka de är, vad de bokar och var.",
      en: "A directory of the event planners on Cvent: who they are, what they book and where.",
    },
    example: {
      sv: "Ett bolag har bokat tre konferenser hos en konkurrent i år, men aldrig frågat er. Verktyget visar planeraren för er och skriver ett första mejl. Vi kontaktar henne på LinkedIn och bokar ett möte.",
      en: "A company has booked three conferences with a competitor this year but never asked you. The tool shows you the planner and drafts a first email. We reach out on LinkedIn and book a meeting.",
    },
    bullets: [
      { sv: "Se vilka som bokar hos konkurrenterna men inte hos er", en: "See who books with competitors but not with you" },
      { sv: "Se vad de brukar boka, och var", en: "See what they usually book, and where" },
      { sv: "Förslag på vem ni ska kontakta, med ett färdigt mejl", en: "Suggestions on who to contact, with a ready-made email" },
    ],
    stat: { value: "159 000+", label: { sv: "aktiva eventplanerare på Cvent, med data om dem i Planner Navigator · Cvent", en: "active event planners on Cvent, with data on them in Planner Navigator · Cvent" } },
    includedIn: { sv: "Growth, Premium och Imperium", en: "Growth, Premium and Imperium" },
  },
  {
    num: "10",
    group: "intel",
    name: "Response Assistant",
    video: { id: "Ca6CDWgGxRo", title: { sv: "Cvent Response Automation", en: "Cvent Response Automation" } },
    image: "/Images/cvent/response-assistant.webp",
    tagline: { sv: "Att svara först.", en: "Respond first." },
    description: {
      sv: "AI som hjälper er svara på förfrågningar på minuter i stället för timmar.",
      en: "AI that helps you answer RFPs in minutes instead of hours.",
    },
    example: {
      sv: "Planeraren skickar förfrågan till flera hotell och har tio egna frågor om mat, teknik och parkering. Assistenten fyller i svaren från er profil och visar vilka förfrågningar som är värda mest. Ni svarar först.",
      en: "The planner sends the RFP to several hotels with ten questions of her own about food, AV and parking. The assistant fills in the answers from your profile and shows which RFPs are worth the most. You respond first.",
    },
    bullets: [
      { sv: "Färdiga svar på planerarens frågor", en: "Ready answers to the planner's questions" },
      { sv: "Förfrågningar poängsätts och prioriteras automatiskt", en: "RFPs are scored and prioritised automatically" },
    ],
    stat: { value: "80 %", label: { sv: "av förfrågningarna vinns av någon av de tre som svarar först · Cvent", en: "of RFPs are won by one of the first three to respond · Cvent" } },
    includedIn: { sv: "Growth, Premium och Imperium", en: "Growth, Premium and Imperium" },
  },
  {
    num: "11",
    group: "intel",
    name: "Business Intelligence",
    video: { id: "o8ZgOH0aTSs", title: { sv: "Kundcase: CSN Business Intelligence", en: "Customer story: CSN Business Intelligence" } },
    image: "/Images/cvent/business-intelligence.webp",
    tagline: { sv: "Att se var ni står.", en: "See where you stand." },
    description: {
      sv: "Cvents analysverktyg som jämför er med konkurrenterna och visar vad som händer med era förfrågningar.",
      en: "Cvent's analytics tool that benchmarks you against competitors and shows what happens to your RFPs.",
    },
    example: {
      sv: "Ni ser att grannhotellet svarar snabbare och vinner fler affärer. Jämförelsen visar exakt var ni tappar, så att ni vet vad ni ska ändra.",
      en: "You see that the hotel next door responds faster and wins more business. The comparison shows exactly where you're losing, so you know what to change.",
    },
    bullets: [
      { sv: "Jämför svarstid, andel vunna och efterfrågan", en: "Compare response time, win rate and demand" },
      { sv: "Se förfrågningar som gick till andra", en: "See RFPs that went to others" },
      { sv: "CventIQ: AI som hjälper er skriva svar", en: "CventIQ: AI that helps you write responses" },
    ],
    stat: { value: "+125 %", label: { sv: "fler förfrågningar för Lake House on Canandaigua · Cvent kundcase", en: "more RFPs for Lake House on Canandaigua · Cvent case study" } },
    includedIn: { sv: "Growth, Premium och Imperium", en: "Growth, Premium and Imperium" },
  },
  {
    num: "12",
    group: "standalone",
    name: "Passkey",
    video: { id: "UkywjMrhVXU", title: { sv: "Cvent Passkey", en: "Cvent Passkey" } },
    image: "/Images/cvent/passkey.webp",
    tagline: { sv: "Att fylla rummen.", en: "Fill the rooms." },
    description: {
      sv: "En bokningssida där konferensdeltagarna bokar sina rum själva, och där varje bokning kan bli värd mer.",
      en: "A booking site where conference attendees book their own rooms — and where every booking can be worth more.",
    },
    example: {
      sv: "Konferensen är bokad med 40 rum. Planeraren skickar en länk till deltagarna, som bokar själva. Flera lägger till en extra natt, uppgraderar rummet eller bokar spa. Ni slipper mata in rumslistan för hand.",
      en: "The conference is booked with 40 rooms. The planner sends a link to the attendees, who book themselves. Several add an extra night, upgrade the room or book the spa. No more typing in rooming lists by hand.",
    },
    bullets: [
      { sv: "Smidigare bokningar: deltagarna bokar via en länk i er design", en: "Smoother bookings: attendees book via a link in your branding" },
      { sv: "Sparar tid: bokningar och rumslistor sköts automatiskt", en: "Saves time: bookings and rooming lists are handled automatically" },
      { sv: "Mer per bokning: extra nätter, uppgraderingar och tillval som spa", en: "More per booking: extra nights, upgrades and add-ons like spa" },
    ],
    stat: { value: "1,6 mkr", label: { sv: "i extra intäkter per år från Passkey för hotellgruppen Dimension Hospitality (150 000 USD) · Cvent kundcase", en: "(USD 150,000) in extra annual revenue from Passkey for hotel group Dimension Hospitality · Cvent case study" } },
    includedIn: { sv: "Tillägg till alla paket · ca 20 kr per rumsbokning", en: "Add-on to all packages · approx. SEK 20 per room booking" },
    bestFor: { title: { sv: "Hotell med hög beläggning", en: "Hotels with high occupancy" }, text: { sv: "När rummen ändå fylls gör Passkey varje gruppbokning värd mer, och teamet sparar tid.", en: "When the rooms fill anyway, Passkey makes every group booking worth more — and the team saves time." } },
  },
];

/* ── Packages ─────────────────────────────────────────────── */

export type PackageId = "minimum" | "growth" | "premium" | "imperium";
export type CityId = "other" | "gothenburg" | "stockholm";

export const CITIES: { id: CityId; label: L }[] = [
  { id: "other", label: { sv: "Övriga orter", en: "Other cities" } },
  { id: "gothenburg", label: { sv: "Storstad (Göteborg)", en: "Major city (Gothenburg)" } },
  { id: "stockholm", label: { sv: "Huvudstad (Stockholm)", en: "Capital (Stockholm)" } },
];

export interface CventPackage {
  id: PackageId;
  name: string;
  diamonds: number;
  highlight?: boolean;
  price: Record<CityId, number>;
  tagline: L;
  cventIncluded: L[];
  epIncluded: L[];
}

export const PACKAGES: CventPackage[] = [
  {
    id: "minimum",
    name: "Minimum",
    diamonds: 1,
    price: { other: 150000, gothenburg: 175000, stockholm: 222000 },
    tagline: { sv: "Kom igång på Cvent, med oss bakom er.", en: "Get started on Cvent, with us behind you." },
    cventIncluded: [
      { sv: "1 Diamond Listing", en: "1 Diamond Listing" },
      { sv: "Top Responder-märkning, garanti och bevakning", en: "Top Responder badge, guarantee and monitoring" },
      { sv: "Egen Customer Success Manager hos Cvent", en: "Dedicated Customer Success Manager at Cvent" },
    ],
    epIncluded: [
      { sv: "1 LinkedIn-konto vi driver · minst 12 bokade möten", en: "1 LinkedIn account we run · min. 12 booked meetings" },
      { sv: "1 LinkedIn-lyft från grundarna", en: "1 LinkedIn boost from the founders" },
      { sv: "1 nyhetsbrev", en: "1 newsletter" },
      { sv: "Delad account manager · 2 strategimöten · 1 workshop", en: "Shared account manager · 2 strategy meetings · 1 workshop" },
      { sv: "Rapport årsvis · svensk support via mejl", en: "Annual report · Swedish support by email" },
    ],
  },
  {
    id: "growth",
    name: "Growth",
    diamonds: 2,
    price: { other: 444000, gothenburg: 503000, stockholm: 578000 },
    tagline: { sv: "Hitta planerarna och svara först.", en: "Find the planners and respond first." },
    cventIncluded: [
      { sv: "2 Diamond Listings", en: "2 Diamond Listings" },
      { sv: "Group Pipeline Intel: Planner Navigator, Response Assistant, Business Intelligence", en: "Group Pipeline Intel: Planner Navigator, Response Assistant, Business Intelligence" },
      { sv: "Top Responder-märkning, garanti och bevakning", en: "Top Responder badge, guarantee and monitoring" },
      { sv: "Egen Customer Success Manager hos Cvent", en: "Dedicated Customer Success Manager at Cvent" },
    ],
    epIncluded: [
      { sv: "2 LinkedIn-konton vi driver · minst 24 bokade möten", en: "2 LinkedIn accounts we run · min. 24 booked meetings" },
      { sv: "2 LinkedIn-lyft från grundarna", en: "2 LinkedIn boosts from the founders" },
      { sv: "2 nyhetsbrev", en: "2 newsletters" },
      { sv: "Delad account manager · 4 strategimöten · 2 workshoppar", en: "Shared account manager · 4 strategy meetings · 2 workshops" },
      { sv: "Rapport halvårsvis · svensk support via mejl och telefon", en: "Semi-annual report · Swedish support by email and phone" },
    ],
  },
  {
    id: "premium",
    name: "Premium",
    diamonds: 3,
    highlight: true,
    price: { other: 1531000, gothenburg: 1713000, stockholm: 1797000 },
    tagline: { sv: "Syns överallt, i 3D, med ett dedikerat lag.", en: "Seen everywhere, in 3D, with a dedicated team." },
    cventIncluded: [
      { sv: "3 Diamond Listings", en: "3 Diamond Listings" },
      { sv: "Group Pipeline Intel: Planner Navigator, Response Assistant, Business Intelligence", en: "Group Pipeline Intel: Planner Navigator, Response Assistant, Business Intelligence" },
      { sv: "Group Pipeline Multiplier: Diamond Plus, Suggested Ads, RFP Showcase, Promotions Hub", en: "Group Pipeline Multiplier: Diamond Plus, Suggested Ads, RFP Showcase, Promotions Hub" },
      { sv: "Event Visualization: 3D-visning och interaktiva planlösningar (upp till 1 850 kvm)", en: "Event Visualization: 3D tour and interactive floor plans (up to 1,850 sqm)" },
      { sv: "Top Responder-märkning, garanti och bevakning", en: "Top Responder badge, guarantee and monitoring" },
    ],
    epIncluded: [
      { sv: "3 LinkedIn-konton vi driver · minst 36 bokade möten", en: "3 LinkedIn accounts we run · min. 36 booked meetings" },
      { sv: "3 LinkedIn-lyft från grundarna", en: "3 LinkedIn boosts from the founders" },
      { sv: "6 nyhetsbrev · 50 videokort med LinkedIn-, mejl- och telefonkampanj", en: "6 newsletters · 50 video cards with LinkedIn, email and phone campaign" },
      { sv: "Dedikerad account manager · 12 strategimöten · workshoppar efter behov", en: "Dedicated account manager · 12 strategy meetings · workshops as needed" },
      { sv: "Rapport kvartalsvis · svensk support via mejl och telefon", en: "Quarterly report · Swedish support by email and phone" },
    ],
  },
  {
    id: "imperium",
    name: "Imperium",
    diamonds: 4,
    price: { other: 2212000, gothenburg: 2503000, stockholm: 2687000 },
    tagline: { sv: "Allt Cvent har. Allt vi har.", en: "Everything Cvent has. Everything we have." },
    cventIncluded: [
      { sv: "4 Diamond Listings", en: "4 Diamond Listings" },
      { sv: "Group Pipeline Intel: Planner Navigator, Response Assistant, Business Intelligence", en: "Group Pipeline Intel: Planner Navigator, Response Assistant, Business Intelligence" },
      { sv: "Group Pipeline Multiplier: Diamond Plus, Suggested Ads, RFP Showcase, Promotions Hub", en: "Group Pipeline Multiplier: Diamond Plus, Suggested Ads, RFP Showcase, Promotions Hub" },
      { sv: "Event Visualization: 3D-visning och interaktiva planlösningar (upp till 1 850 kvm)", en: "Event Visualization: 3D tour and interactive floor plans (up to 1,850 sqm)" },
      { sv: "Videoretargeting, 10 000 visningar", en: "Video retargeting, 10,000 views" },
      { sv: "Top Responder-märkning, garanti och bevakning", en: "Top Responder badge, guarantee and monitoring" },
    ],
    epIncluded: [
      { sv: "4 LinkedIn-konton vi driver · minst 48 bokade möten", en: "4 LinkedIn accounts we run · min. 48 booked meetings" },
      { sv: "4 LinkedIn-lyft från grundarna", en: "4 LinkedIn boosts from the founders" },
      { sv: "12 nyhetsbrev · 100 videokort med LinkedIn-, mejl- och telefonkampanj", en: "12 newsletters · 100 video cards with LinkedIn, email and phone campaign" },
      { sv: "Dedikerad account manager · löpande strategimöten · workshoppar efter behov", en: "Dedicated account manager · ongoing strategy meetings · workshops as needed" },
      { sv: "Rapport kvartalsvis · svensk support via mejl och telefon", en: "Quarterly report · Swedish support by email and phone" },
    ],
  },
];

/* ── Comparison: buy direct vs. a package ─────────────────── */

export const COMPARE_CVENT: { label: L; direct: L; pkg: L }[] = [
  { label: { sv: "Diamonds, 3D, annonser och övriga marknadsföringsprodukter", en: "Diamonds, 3D, ads and all other marketing products" }, direct: { sv: "Listpris", en: "List price" }, pkg: { sv: "Samma listpris", en: "Same list price" } },
  { label: { sv: "Egen Customer Success Manager hos Cvent", en: "Dedicated Customer Success Manager at Cvent" }, direct: { sv: "Ingår", en: "Included" }, pkg: { sv: "Ingår", en: "Included" } },
  { label: { sv: "Top Responder-märkningen på Cvent", en: "Top Responder badge on Cvent" }, direct: { sv: "Går att nå", en: "Achievable" }, pkg: { sv: "Garanteras*", en: "Guaranteed*" } },
];

export const COMPARE_ONLY_US: { label: L; pkg: L; href?: string }[] = [
  { label: { sv: "3x-garanti på förfrågningsvärde", en: "3x guarantee on RFP value" }, pkg: { sv: "I paketen", en: "In the packages" } },
  { label: { sv: "Bokade möten med eventköpare varje månad – garanterat", en: "Booked meetings with event buyers every month – guaranteed" }, pkg: { sv: "I paketen", en: "In the packages" } },
  { label: { sv: "Top Responder-garanti: vi jobbar tills ni når märkningen", en: "Top Responder guarantee: we work until you reach the badge" }, pkg: { sv: "I paketen", en: "In the packages" } },
  { label: { sv: "Top Responder-guide, svarsmallar och bevakning", en: "Top Responder guide, response templates and monitoring" }, pkg: { sv: "I paketen", en: "In the packages" } },
  { label: { sv: "LinkedIn-outreach till de största eventköparna", en: "LinkedIn outreach to the largest event buyers" }, pkg: { sv: "I paketen", en: "In the packages" } },
  { label: { sv: "Videokort med LinkedIn-, mejl- och telefonkampanj", en: "Video cards with LinkedIn, email and phone campaign" }, pkg: { sv: "Premium, Imperium", en: "Premium, Imperium" }, href: "/shop#videokort" },
  { label: { sv: "Nyhetsbrev och LinkedIn-inlägg till 40 000+ kontakter", en: "Newsletters and LinkedIn posts to 40,000+ contacts" }, pkg: { sv: "I paketen", en: "In the packages" } },
  { label: { sv: "Strategi, workshoppar och svensk support hos oss", en: "Strategy, workshops and Swedish support from us" }, pkg: { sv: "I paketen", en: "In the packages" } },
];

/* ── Add-ons ──────────────────────────────────────────────── */

export const ADDONS_CVENT: { label: L; price: L }[] = [
  { label: { sv: "Group Pipeline Intel (3 verktyg)", en: "Group Pipeline Intel (3 tools)" }, price: { sv: "från ca 55 000", en: "from approx. 55,000" } },
  { label: { sv: "Group Pipeline Multiplier (4 annonsytor)", en: "Group Pipeline Multiplier (4 ad placements)" }, price: { sv: "ca 177 000", en: "approx. 177,000" } },
  { label: { sv: "Event Visualization (3D)", en: "Event Visualization (3D)" }, price: { sv: "från ca 67 000", en: "from approx. 67,000" } },
  { label: { sv: "Videoretargeting, 10 000 visningar", en: "Video retargeting, 10,000 views" }, price: { sv: "ca 105 000", en: "approx. 105,000" } },
  { label: { sv: "Passkey, per rumsbokning", en: "Passkey, per room booking" }, price: { sv: "från ca 20 kr", en: "from approx. SEK 20" } },
];

export const ADDONS_EP: { label: L; price: L; href?: string }[] = [
  { label: { sv: "Extra LinkedIn-konto, minst 12 möten", en: "Extra LinkedIn account, min. 12 meetings" }, price: { sv: "12 000 / mån", en: "12,000 / month" } },
  { label: { sv: "50 videokort med kampanj", en: "50 video cards with campaign" }, price: { sv: "ca 231 000", en: "approx. 231,000" }, href: "/shop#videokort" },
  { label: { sv: "Workshop på plats, halvdag", en: "On-site workshop, half day" }, price: { sv: "25 000 + resa", en: "25,000 + travel" } },
  { label: { sv: "Digital workshop", en: "Digital workshop" }, price: { sv: "9 000", en: "9,000" } },
  { label: { sv: "Extra nyhetsbrev", en: "Extra newsletter" }, price: { sv: "10 000 st", en: "10,000 each" } },
];

/* ── Onboarding timeline ──────────────────────────────────── */

export const TIMELINE: { when: L; title: L; text: L }[] = [
  { when: { sv: "Dag 1", en: "Day 1" }, title: { sv: "Avtal", en: "Agreement" }, text: { sv: "Ni signerar avtalet – ett avtal och en samlad faktura för året. Vi bokar uppstartsmötet.", en: "You sign the agreement – one contract and one consolidated invoice for the year. We book the kick-off." } },
  { when: { sv: "Inom 2 veckor", en: "Within 2 weeks" }, title: { sv: "Uppstartsmöte = startdatum", en: "Kick-off = start date" }, text: { sv: "Beroende på paket en personlig uppstartsworkshop med alla som arbetar med ert konto. Här börjar de 12 månaderna.", en: "Depending on package, a personal kick-off workshop with everyone working on your account. The 12 months start here." } },
  { when: { sv: "Vecka 1–2", en: "Week 1–2" }, title: { sv: "Cvents genomgångar", en: "Cvent walkthroughs" }, text: { sv: "Genomgång 1: så sätter ni upp profilen. Genomgång 2: så använder ni plattformen.", en: "Session 1: how to set up your profile. Session 2: how to use the platform." } },
  { when: { sv: "Inom 30 dagar", en: "Within 30 days" }, title: { sv: "Profilen är klar", en: "Profile complete" }, text: { sv: "Bilder, lokaler och all info på plats – redo för förfrågningar.", en: "Photos, rooms and all info in place – ready for RFPs." } },
  { when: { sv: "Månad 1", en: "Month 1" }, title: { sv: "Outreach startar", en: "Outreach starts" }, text: { sv: "LinkedIn-outreach och kampanjkalender igång. Första bokade mötet med en eventköpare.", en: "LinkedIn outreach and campaign calendar live. First booked meeting with an event buyer." } },
  { when: { sv: "Månad 1–12", en: "Month 1–12" }, title: { sv: "Löpande arbete", en: "Ongoing work" }, text: { sv: "Bokade möten varje månad, nyhetsbrev, videokort, strategimöten och rapporter.", en: "Booked meetings every month, newsletters, video cards, strategy meetings and reports." } },
  { when: { sv: "Månad 12", en: "Month 12" }, title: { sv: "Uppföljning", en: "Review" }, text: { sv: "Vi går igenom resultatet mot garantierna och planerar nästa år.", en: "We review results against the guarantees and plan the next year." } },
];

/* ── Contacts ─────────────────────────────────────────────── */

export const CONTACTS = [
  { name: "Pontus Bredal Hansen", role: "CEO", email: "pontus@eventpartner.io" },
  { name: "Malin Berlin", role: "MD", email: "malin@eventpartner.io" },
  { name: "Joakim Ström", role: "CRO", email: "joakim@eventpartner.io" },
];
