// All the site's text in English, Swedish and Danish.
// To change a sentence, find it here under en / sv / da.
// The testimonial quote stays in its original English on purpose.

export const LANGS = ["en", "sv", "da"];
export const LANG_NAMES = { en: "English", sv: "Svenska", da: "Dansk" };

const en = {
  meta: {
    home: "Nordic Energy Connection | Karen Marie Sandgren",
    desc: "Karen Marie Sandgren, based in Stockholm, advises on energy, security and the green transition across the Nordics, the Baltic Sea region and the UK: strategic analysis, stakeholder dialogue, conference design and moderation.",
    about: "About", aboutDesc: "Karen Marie Sandgren: strategic advisor, storyteller and facilitator in energy, security and the green transition, based in Stockholm.",
    services: "Services", servicesDesc: "Strategic analysis, stakeholder dialogue, conference design and moderation in energy, security and the green transition.",
    work: "Work", workDesc: "Selected work by Karen Marie Sandgren from Stockholm, across the Nordics, the Baltic Sea region and the UK.",
    contact: "Contact", contactDesc: "Get in touch with Karen Marie Sandgren, Nordic Energy Connection, Stockholm.",
  },
  nav: { home: "Home", about: "About", services: "Services", work: "Work", contact: "Contact", notes: "Notes", cta: "Get in touch", lang: "Language" },
  home: {
    who: "Strategic advisor, Stockholm",
    h1: ["Energy, security", "and the green transition,", "connected."],
    intro: "Advice, dialogue and moderation for organisations working on energy across the Nordics, the Baltic Sea region and the UK.",
    book: "Book a conversation", seeWork: "See her work", founder: "Founder, Nordic Energy Connection",
    statement: "I help companies, organisations and networks make sense of, and shape, the rapidly evolving landscape of the green transition, turning complexity into clarity, strategy and impact.",
    doesKick: "What she does", doesH: "From the first analysis to the moment on stage.",
    cols: [
      { h: "Strategic analysis", p: "Political and market analysis in energy and climate, for organisations that need to understand a market before they move." },
      { h: "Stakeholder dialogue", p: "Networks, roundtables and partnerships that build trust and real progress between public and private actors." },
      { h: "Conferences and moderation", p: "Programmes with a point, briefed speakers and moderation in Danish and English." },
    ],
    howLink: "How she works",
    withKick: "Worked with", withLead: "From new nuclear in Sweden to Danish-British energy conferences since 2016 and the SteelZero launch in Copenhagen.", workLink: "See the work",
    whyKick: "Why a bee?",
    whyBig: "Bees don't work alone. They carry what one place has to the next, and things grow where they have been.",
    whySmall: "It's a fair picture of the work too: connecting people, sectors and countries until something moves. The bee flying around this site is the one from her logo.",
    tryIt: "Try tapping the bee",
    closeH: "Let's talk.", closeP: "A short conversation is the easiest way to find out if and how Karen Marie can help.", closeBtn: "Get in touch",
  },
  about: {
    h1: ["Strategic advisor,", "storyteller and", "facilitator."],
    role: "Founder and strategic advisor, Nordic Energy Connection. Based in Stockholm.",
    p1: "Karen Marie works where politics, markets and sustainability meet, and where communication, positioning and stakeholder engagement decide what actually moves.",
    p2: "From her base in Stockholm she works independently and internationally with clients who want to move the needle and communicate with purpose, from the first analysis to the moment on stage.",
    facts: ["Designing high-level energy conferences since", "Regions: the Nordics, the Baltics and the UK", "Moderation in Danish and English"],
    stage: "On stage.", next: "Next", nextH: "Your conference?", nextP: "Concept, programme and moderation.", nextBtn: "Get in touch",
  },
  services: {
    h1: ["Three ways to", "work together."],
    facing: "What are you facing?", done: "Done before", talk: "Talk about this",
  },
  work: { h1: ["Where she", "works."], selected: "Selected work." },
  contact: { h1: "Let's talk.", lead: "A short conversation is the easiest way to find out if and how Karen Marie can help.", show: "Show email address", write: "Write to Karen Marie" },
  footer: { rights: "Nordic Energy Connection" },
  map: {
    label: "Map of the Nordics, the Baltic Sea region and the UK, with Stockholm as her base and the places she has worked",
    base: "Based in Stockholm",
    cities: { stockholm: "Stockholm", copenhagen: "Copenhagen", london: "London", oslo: "Oslo", helsinki: "Helsinki", tallinn: "Tallinn", riga: "Riga", vilnius: "Vilnius" },
    items: [
      { id: "se", title: "Stockholm, her base", text: "Stakeholder analysis and roadmap for new nuclear in Sweden, for Copenhagen Atomics." },
      { id: "uk", title: "The UK", text: "Danish-British energy conferences with the DK UK Association, since 2016." },
      { id: "dk", title: "Copenhagen", text: "Outreach for the SteelZero launch summit with the Climate Group." },
    ],
  },
  SERVICES: [
    { title: "Strategic analysis and market insight", text: "Political and market analysis within energy and climate, for organisations that need to understand a market before they move into it.", items: ["Briefs and whitepapers", "Scenario development", "Policy and regulatory mapping"], ex: "Analysis of Sweden's nuclear policy for an international energy client." },
    { title: "Stakeholder networks and facilitation", text: "Networks and partnerships that build trust and real progress between public and private actors.", items: ["Network and partnership design", "Roundtables and workshops", "Facilitation of complex collaborations"], ex: "Concept, format and launch of a new cross-sector stakeholder network." },
    { title: "Conference concepts and moderation", text: "Events with purpose, energy and a strategic flow. Not just another speaking slot.", items: ["Narrative and programme design", "Speaker briefing", "Moderation in Danish and English"], ex: "Lead moderator and content designer for a high-level Nordic energy conference." },
  ],
  FACING: [
    { q: "A new market", service: "Strategic analysis and market insight", how: "A clear picture of the policy targets, the rules and the people who decide, before you commit.", case: "Stakeholder analysis and roadmap for Copenhagen Atomics entering the Swedish nuclear market." },
    { q: "The right people", service: "Stakeholder networks and facilitation", how: "The right people around the table, and a format that turns meetings into progress.", case: "Engaging key Nordic climate and industry stakeholders for the SteelZero launch with the Climate Group." },
    { q: "A conference", service: "Conference concepts and moderation", how: "A programme with a point, briefed speakers and a moderator who keeps the energy up, in Danish or English.", case: "Steering Committee Chair for the DK UK Association's energy conferences in 2016, 2018 and 2023." },
  ],
  TOPICS: ["Energy security", "Nuclear energy", "Offshore wind", "Power-to-X", "Defence and resilience", "Industrial decarbonisation", "Bioeconomy", "Nordic and Baltic cooperation"],
  CASES: [
    { who: "Copenhagen Atomics", title: "Stakeholder analysis and roadmap for the Swedish nuclear market", text: "Policy targets, regulatory framework and key stakeholders for a Danish nuclear technology company entering Sweden.", tag: "Market analysis" },
    { who: "DK UK Association", title: "High-level energy conferences, since 2016", text: "Concept, content and steering of Danish-British energy events, most recently \u201cDecarbonising the Industrial Value Chain\u201d (2023).", tag: "Conference design" },
    { who: "Climate Group", title: "SteelZero launch summit, Copenhagen", text: "Strategic advice and outreach to bring key Nordic climate and industry stakeholders to the launch of SteelZero.", tag: "Stakeholder outreach" },
    { who: "Energy security", title: "Energy security and coexistence", text: "Strategic outreach, stakeholder engagement and project management.", tag: "Project management" },
  ],
  APPEARANCES: [
    { year: 2023, title: "Decarbonising the Industrial Value Chain", where: "DK UK Association", role: "Steering Committee Chair" },
    { year: 2022, title: "SteelZero launch summit", where: "Climate Group, Copenhagen", role: "Strategic advisor" },
    { year: 2018, title: "Energy sector conference", where: "DK UK Association", role: "Steering Committee Chair" },
    { year: 2016, title: "Energy sector conference", where: "DK UK Association", role: "Steering Committee Chair" },
  ],
};

const sv = {
  meta: {
    home: "Nordic Energy Connection | Karen Marie Sandgren",
    desc: "Karen Marie Sandgren, baserad i Stockholm, är rådgivare inom energi, säkerhet och grön omställning i Norden, Östersjöregionen och Storbritannien: strategisk analys, intressentdialog, konferensdesign och moderering.",
    about: "Om", aboutDesc: "Karen Marie Sandgren: strategisk rådgivare, berättare och samtalsledare inom energi, säkerhet och grön omställning, baserad i Stockholm.",
    services: "Tjänster", servicesDesc: "Strategisk analys, intressentdialog, konferensdesign och moderering inom energi, säkerhet och grön omställning.",
    work: "Uppdrag", workDesc: "Ett urval av Karen Marie Sandgrens uppdrag från Stockholm, i Norden, Östersjöregionen och Storbritannien.",
    contact: "Kontakt", contactDesc: "Kontakta Karen Marie Sandgren, Nordic Energy Connection, Stockholm.",
  },
  nav: { home: "Hem", about: "Om", services: "Tjänster", work: "Uppdrag", contact: "Kontakt", notes: "Texter", cta: "Hör av dig", lang: "Språk" },
  home: {
    who: "Strategisk rådgivare, Stockholm",
    h1: ["Energi, säkerhet", "och grön omställning,", "i samspel."],
    intro: "Rådgivning, dialog och moderering för organisationer som arbetar med energi i Norden, Östersjöregionen och Storbritannien.",
    book: "Boka ett samtal", seeWork: "Se uppdragen", founder: "Grundare, Nordic Energy Connection",
    statement: "Jag hjälper företag, organisationer och nätverk att förstå och forma den gröna omställningen, ett område i snabb förändring, och att göra komplexitet till tydlighet, strategi och genomslag.",
    doesKick: "Vad hon gör", doesH: "Från den första analysen till ögonblicket på scenen.",
    cols: [
      { h: "Strategisk analys", p: "Politisk analys och marknadsanalys inom energi och klimat, för organisationer som behöver förstå en marknad innan de tar steget." },
      { h: "Intressentdialog", p: "Nätverk, rundabordssamtal och partnerskap som bygger förtroende och verkliga framsteg mellan offentliga och privata aktörer." },
      { h: "Konferenser och moderering", p: "Program med en tydlig poäng, förberedda talare och moderering på danska och engelska." },
    ],
    howLink: "Så arbetar hon",
    withKick: "Har arbetat med", withLead: "Från ny kärnkraft i Sverige till dansk-brittiska energikonferenser sedan 2016 och lanseringen av SteelZero i Köpenhamn.", workLink: "Se uppdragen",
    whyKick: "Varför ett bi?",
    whyBig: "Bin arbetar aldrig ensamma. De bär med sig det en plats har till nästa, och där de har varit växer det.",
    whySmall: "Det är en ganska bra bild av arbetet också: att koppla ihop människor, sektorer och länder tills något händer. Biet som flyger runt på sidan är biet från hennes logotyp.",
    tryIt: "Testa att trycka på biet",
    closeH: "Hör av dig.", closeP: "Ett kort samtal är det enklaste sättet att ta reda på om och hur Karen Marie kan hjälpa till.", closeBtn: "Kontakta henne",
  },
  about: {
    h1: ["Strategisk rådgivare,", "berättare och", "samtalsledare."],
    role: "Grundare och strategisk rådgivare, Nordic Energy Connection. Baserad i Stockholm.",
    p1: "Karen Marie arbetar där politik, marknad och hållbarhet möts, och där kommunikation, positionering och intressentarbete avgör vad som faktiskt rör sig.",
    p2: "Från sin bas i Stockholm arbetar hon självständigt och internationellt med kunder som vill göra skillnad och kommunicera med ett tydligt syfte, från den första analysen till ögonblicket på scenen.",
    facts: ["Har utformat energikonferenser på hög nivå sedan", "Regioner: Norden, Baltikum och Storbritannien", "Moderering på danska och engelska"],
    stage: "På scen.", next: "Nästa", nextH: "Din konferens?", nextP: "Koncept, program och moderering.", nextBtn: "Hör av dig",
  },
  services: {
    h1: ["Tre sätt att", "arbeta tillsammans."],
    facing: "Vad står ni inför?", done: "Gjort tidigare", talk: "Prata om detta",
  },
  work: { h1: ["Där hon", "verkar."], selected: "Ett urval av uppdrag." },
  contact: { h1: "Hör av dig.", lead: "Ett kort samtal är det enklaste sättet att ta reda på om och hur Karen Marie kan hjälpa till.", show: "Visa e-postadress", write: "Skriv till Karen Marie" },
  footer: { rights: "Nordic Energy Connection" },
  map: {
    label: "Karta över Norden, Östersjöregionen och Storbritannien, med Stockholm som bas och platserna där hon har arbetat",
    base: "Baserad i Stockholm",
    cities: { stockholm: "Stockholm", copenhagen: "Köpenhamn", london: "London", oslo: "Oslo", helsinki: "Helsingfors", tallinn: "Tallinn", riga: "Riga", vilnius: "Vilnius" },
    items: [
      { id: "se", title: "Stockholm, hennes bas", text: "Intressentanalys och färdplan för ny kärnkraft i Sverige, för Copenhagen Atomics." },
      { id: "uk", title: "Storbritannien", text: "Dansk-brittiska energikonferenser med DK UK Association sedan 2016." },
      { id: "dk", title: "Köpenhamn", text: "Kontaktarbete inför lanseringen av SteelZero tillsammans med Climate Group." },
    ],
  },
  SERVICES: [
    { title: "Strategisk analys och marknadsinsikt", text: "Politisk analys och marknadsanalys inom energi och klimat, för organisationer som behöver förstå en marknad innan de går in på den.", items: ["Underlag och rapporter", "Scenarioarbete", "Kartläggning av politik och regelverk"], ex: "Analys av svensk kärnkraftspolitik för en internationell energikund." },
    { title: "Intressentnätverk och samtalsledning", text: "Nätverk och partnerskap som bygger förtroende och verkliga framsteg mellan offentliga och privata aktörer.", items: ["Utformning av nätverk och partnerskap", "Rundabordssamtal och workshoppar", "Samtalsledning i komplexa samarbeten"], ex: "Koncept, format och lansering av ett nytt sektorsövergripande intressentnätverk." },
    { title: "Konferenskoncept och moderering", text: "Evenemang med syfte, energi och ett strategiskt flöde. Inte bara ännu en talarplats.", items: ["Berättelse och programupplägg", "Förberedelse av talare", "Moderering på danska och engelska"], ex: "Huvudmoderator och innehållsansvarig för en nordisk energikonferens på hög nivå." },
  ],
  FACING: [
    { q: "En ny marknad", service: "Strategisk analys och marknadsinsikt", how: "En tydlig bild av de politiska målen, reglerna och de som fattar besluten, innan ni bestämmer er.", case: "Intressentanalys och färdplan för Copenhagen Atomics inträde på den svenska kärnkraftsmarknaden." },
    { q: "Rätt personer", service: "Intressentnätverk och samtalsledning", how: "Rätt personer runt bordet, och ett upplägg som gör möten till framsteg.", case: "Engagerade centrala nordiska aktörer inom klimat och industri inför lanseringen av SteelZero med Climate Group." },
    { q: "En konferens", service: "Konferenskoncept och moderering", how: "Ett program med en tydlig poäng, förberedda talare och en moderator som håller energin uppe, på danska eller engelska.", case: "Ordförande i styrgruppen för DK UK Associations energikonferenser 2016, 2018 och 2023." },
  ],
  TOPICS: ["Energisäkerhet", "Kärnkraft", "Havsbaserad vindkraft", "Power-to-X", "Försvar och motståndskraft", "Industrins klimatomställning", "Bioekonomi", "Nordiskt och baltiskt samarbete"],
  CASES: [
    { who: "Copenhagen Atomics", title: "Intressentanalys och färdplan för den svenska kärnkraftsmarknaden", text: "Politiska mål, regelverk och nyckelaktörer för ett danskt kärnteknikföretag som går in på den svenska marknaden.", tag: "Marknadsanalys" },
    { who: "DK UK Association", title: "Energikonferenser på hög nivå sedan 2016", text: "Koncept, innehåll och styrning av dansk-brittiska energievenemang, senast \u201cDecarbonising the Industrial Value Chain\u201d (2023).", tag: "Konferensdesign" },
    { who: "Climate Group", title: "Lanseringen av SteelZero, Köpenhamn", text: "Strategisk rådgivning och kontaktarbete för att få centrala nordiska aktörer inom klimat och industri till lanseringen av SteelZero.", tag: "Intressentarbete" },
    { who: "Energisäkerhet", title: "Energisäkerhet och samexistens", text: "Strategiskt kontaktarbete, intressentarbete och projektledning.", tag: "Projektledning" },
  ],
  APPEARANCES: [
    { year: 2023, title: "Decarbonising the Industrial Value Chain", where: "DK UK Association", role: "Ordförande i styrgruppen" },
    { year: 2022, title: "Lanseringen av SteelZero", where: "Climate Group, Köpenhamn", role: "Strategisk rådgivare" },
    { year: 2018, title: "Konferens för energisektorn", where: "DK UK Association", role: "Ordförande i styrgruppen" },
    { year: 2016, title: "Konferens för energisektorn", where: "DK UK Association", role: "Ordförande i styrgruppen" },
  ],
};

const da = {
  meta: {
    home: "Nordic Energy Connection | Karen Marie Sandgren",
    desc: "Karen Marie Sandgren, med base i Stockholm, rådgiver om energi, sikkerhed og grøn omstilling i Norden, Østersøregionen og Storbritannien: strategisk analyse, interessentdialog, konferencedesign og moderation.",
    about: "Om", aboutDesc: "Karen Marie Sandgren: strategisk rådgiver, fortæller og facilitator inden for energi, sikkerhed og grøn omstilling, med base i Stockholm.",
    services: "Ydelser", servicesDesc: "Strategisk analyse, interessentdialog, konferencedesign og moderation inden for energi, sikkerhed og grøn omstilling.",
    work: "Opgaver", workDesc: "Et udvalg af Karen Marie Sandgrens opgaver fra Stockholm, i Norden, Østersøregionen og Storbritannien.",
    contact: "Kontakt", contactDesc: "Kontakt Karen Marie Sandgren, Nordic Energy Connection, Stockholm.",
  },
  nav: { home: "Forside", about: "Om", services: "Ydelser", work: "Opgaver", contact: "Kontakt", notes: "Noter", cta: "Kontakt mig", lang: "Sprog" },
  home: {
    who: "Strategisk rådgiver, Stockholm",
    h1: ["Energi, sikkerhed", "og grøn omstilling,", "i samspil."],
    intro: "Rådgivning, dialog og moderation for organisationer, der arbejder med energi i Norden, Østersøregionen og Storbritannien.",
    book: "Book en samtale", seeWork: "Se opgaverne", founder: "Stifter, Nordic Energy Connection",
    statement: "Jeg hjælper virksomheder, organisationer og netværk med at forstå og forme den grønne omstilling, et felt i hastig udvikling, og med at gøre kompleksitet til klarhed, strategi og gennemslagskraft.",
    doesKick: "Det gør hun", doesH: "Fra den første analyse til øjeblikket på scenen.",
    cols: [
      { h: "Strategisk analyse", p: "Politisk analyse og markedsanalyse inden for energi og klima, for organisationer, der skal forstå et marked, før de tager skridtet." },
      { h: "Interessentdialog", p: "Netværk, rundbordssamtaler og partnerskaber, der skaber tillid og reelle fremskridt mellem offentlige og private aktører." },
      { h: "Konferencer og moderation", p: "Programmer med en klar pointe, forberedte talere og moderation på dansk og engelsk." },
    ],
    howLink: "Sådan arbejder hun",
    withKick: "Har arbejdet med", withLead: "Fra ny atomkraft i Sverige til dansk-britiske energikonferencer siden 2016 og lanceringen af SteelZero i København.", workLink: "Se opgaverne",
    whyKick: "Hvorfor en bi?",
    whyBig: "Bier arbejder aldrig alene. De bærer det, ét sted har, videre til det næste, og der, hvor de har været, vokser det.",
    whySmall: "Det er også et ret godt billede af arbejdet: at forbinde mennesker, sektorer og lande, indtil noget rykker sig. Bien, der flyver rundt på siden, er bien fra hendes logo.",
    tryIt: "Prøv at trykke på bien",
    closeH: "Lad os tale sammen.", closeP: "En kort samtale er den nemmeste måde at finde ud af, om og hvordan Karen Marie kan hjælpe.", closeBtn: "Kontakt hende",
  },
  about: {
    h1: ["Strategisk rådgiver,", "fortæller og", "facilitator."],
    role: "Stifter og strategisk rådgiver, Nordic Energy Connection. Base i Stockholm.",
    p1: "Karen Marie arbejder der, hvor politik, marked og bæredygtighed mødes, og hvor kommunikation, positionering og interessentarbejde afgør, hvad der rent faktisk rykker sig.",
    p2: "Fra sin base i Stockholm arbejder hun selvstændigt og internationalt med kunder, der vil gøre en forskel og kommunikere med et klart formål, fra den første analyse til øjeblikket på scenen.",
    facts: ["Har udviklet energikonferencer på højt niveau siden", "Regioner: Norden, Baltikum og Storbritannien", "Moderation på dansk og engelsk"],
    stage: "På scenen.", next: "Næste", nextH: "Din konference?", nextP: "Koncept, program og moderation.", nextBtn: "Kontakt mig",
  },
  services: {
    h1: ["Tre måder at", "arbejde sammen på."],
    facing: "Hvad står I over for?", done: "Gjort før", talk: "Tal om det",
  },
  work: { h1: ["Her", "arbejder hun."], selected: "Et udvalg af opgaver." },
  contact: { h1: "Lad os tale sammen.", lead: "En kort samtale er den nemmeste måde at finde ud af, om og hvordan Karen Marie kan hjælpe.", show: "Vis e-mailadresse", write: "Skriv til Karen Marie" },
  footer: { rights: "Nordic Energy Connection" },
  map: {
    label: "Kort over Norden, Østersøregionen og Storbritannien, med Stockholm som base og de steder, hun har arbejdet",
    base: "Base i Stockholm",
    cities: { stockholm: "Stockholm", copenhagen: "København", london: "London", oslo: "Oslo", helsinki: "Helsinki", tallinn: "Tallinn", riga: "Riga", vilnius: "Vilnius" },
    items: [
      { id: "se", title: "Stockholm, hendes base", text: "Interessentanalyse og køreplan for ny atomkraft i Sverige for Copenhagen Atomics." },
      { id: "uk", title: "Storbritannien", text: "Dansk-britiske energikonferencer med DK UK Association siden 2016." },
      { id: "dk", title: "København", text: "Opsøgende arbejde til lanceringen af SteelZero sammen med Climate Group." },
    ],
  },
  SERVICES: [
    { title: "Strategisk analyse og markedsindsigt", text: "Politisk analyse og markedsanalyse inden for energi og klima, for organisationer, der skal forstå et marked, før de går ind på det.", items: ["Notater og rapporter", "Scenarieudvikling", "Kortlægning af politik og regulering"], ex: "Analyse af svensk atomkraftpolitik for en international energikunde." },
    { title: "Interessentnetværk og facilitering", text: "Netværk og partnerskaber, der skaber tillid og reelle fremskridt mellem offentlige og private aktører.", items: ["Udvikling af netværk og partnerskaber", "Rundbordssamtaler og workshops", "Facilitering af komplekse samarbejder"], ex: "Koncept, format og lancering af et nyt tværsektorielt interessentnetværk." },
    { title: "Konferencekoncepter og moderation", text: "Arrangementer med formål, energi og et strategisk flow. Ikke bare endnu et taletidspunkt.", items: ["Fortælling og programdesign", "Forberedelse af talere", "Moderation på dansk og engelsk"], ex: "Hovedmoderator og indholdsansvarlig for en nordisk energikonference på højt niveau." },
  ],
  FACING: [
    { q: "Et nyt marked", service: "Strategisk analyse og markedsindsigt", how: "Et klart billede af de politiske mål, reglerne og dem, der træffer beslutningerne, før I forpligter jer.", case: "Interessentanalyse og køreplan for Copenhagen Atomics' indtog på det svenske atomkraftmarked." },
    { q: "De rette folk", service: "Interessentnetværk og facilitering", how: "De rette folk omkring bordet og et format, der gør møder til fremskridt.", case: "Inddrog centrale nordiske aktører inden for klima og industri til lanceringen af SteelZero med Climate Group." },
    { q: "En konference", service: "Konferencekoncepter og moderation", how: "Et program med en klar pointe, forberedte talere og en moderator, der holder energien oppe, på dansk eller engelsk.", case: "Formand for styregruppen for DK UK Associations energikonferencer i 2016, 2018 og 2023." },
  ],
  TOPICS: ["Energisikkerhed", "Atomkraft", "Havvind", "Power-to-X", "Forsvar og modstandskraft", "Industriens grønne omstilling", "Bioøkonomi", "Nordisk og baltisk samarbejde"],
  CASES: [
    { who: "Copenhagen Atomics", title: "Interessentanalyse og køreplan for det svenske atomkraftmarked", text: "Politiske mål, regulering og nøgleaktører for en dansk atomteknologivirksomhed, der går ind på det svenske marked.", tag: "Markedsanalyse" },
    { who: "DK UK Association", title: "Energikonferencer på højt niveau siden 2016", text: "Koncept, indhold og styring af dansk-britiske energiarrangementer, senest \u201cDecarbonising the Industrial Value Chain\u201d (2023).", tag: "Konferencedesign" },
    { who: "Climate Group", title: "Lanceringen af SteelZero, København", text: "Strategisk rådgivning og opsøgende arbejde for at få centrale nordiske aktører inden for klima og industri til lanceringen af SteelZero.", tag: "Interessentarbejde" },
    { who: "Energisikkerhed", title: "Energisikkerhed og sameksistens", text: "Strategisk opsøgende arbejde, interessentarbejde og projektledelse.", tag: "Projektledelse" },
  ],
  APPEARANCES: [
    { year: 2023, title: "Decarbonising the Industrial Value Chain", where: "DK UK Association", role: "Formand for styregruppen" },
    { year: 2022, title: "Lanceringen af SteelZero", where: "Climate Group, København", role: "Strategisk rådgiver" },
    { year: 2018, title: "Konference for energisektoren", where: "DK UK Association", role: "Formand for styregruppen" },
    { year: 2016, title: "Konference for energisektoren", where: "DK UK Association", role: "Formand for styregruppen" },
  ],
};

export const T = { en, sv, da };

// language-aware link: "/about/" becomes "/sv/about/" on the Swedish site
export const lp = (lang, path = "/") => (lang === "en" ? path : `/${lang}${path}`);

// pages built for every language: "/" for English, "/sv/" and "/da/" for the others
export const langPaths = () => LANGS.map(l => ({ params: { lang: l === "en" ? undefined : l }, props: { lang: l } }));
