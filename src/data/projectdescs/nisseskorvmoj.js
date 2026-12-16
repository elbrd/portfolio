export const nisseskorvmoj = {
  slug: "nisses-korvmoj",

  title: "Nisses Korvmoj",

  overview: {
    title: "Översikt",

    items: [
      {
        label: "Period",
        value: "2026",
      },
      {
        label: "Roll",
        value: "Frontend- och backendutveckling",
      },
      {
        label: "Uppdragsgivare",
        value: "Grupprojekt",
      },
    ],
  },

  summary: [
    "Nisses Korvmoj är en fullstackbaserad restaurangapplikation som utvecklades i grupp inom kursen Fullstack webbapplikation med TypeScript. Projektet omfattade utveckling från koncept och planering till en driftsatt applikation, med funktionalitet för både kunder och personal.",

    "Kunder kan utforska menyn, beställa mat och betala online. De kan även komplettera sina beställningar med tillbehör och dryck eller använda en AI-funktion för att generera en helt ny maträtt utifrån egna önskemål. Personalen har tillgång till separata gränssnitt för orderhantering och administration.",
  ],

  projectdesc: {
    title: "Projektbeskrivning",

    sections: [
      {
        title: "Min roll",

        paragraphs: [
          "Projektet genomfördes tillsammans med flera gruppmedlemmar, där arbetet inledningsvis delades upp mellan frontend och backend. Jag arbetade främst med frontend under projektets två första veckor och övergick därefter till backendutveckling under resterande del av projektet.",

          "Utöver det praktiska utvecklingsarbetet tog jag ofta en samordnande roll i gruppen. Jag var involverad i planering och tekniska diskussioner och försökte behålla ett helhetsperspektiv på applikationen, särskilt kring hur frontend, backend och gemensamma datatyper behövde samverka.",
        ],

        subsections: [
          {
            title: "Primära ansvarsområden",

            responsibilities: [
              {
                title: "Frontend och grundstruktur",
                description:
                  "Var delaktig i att sätta upp frontendens grundstruktur, routing och återanvändbara komponenter. Arbetet omfattade bland annat layout, navigering, produktvisning och delar av personalgränssnittet. Implementerade även varukorgens grundläggande logik med Zustand och persist samt hjälpte till med integrationen mot backend för hämtning av meny och orderhantering.",
              },
              {
                title: "AI-baserad maträttsgenerering",
                description:
                  "Utvecklade applikationens AI-funktion från grunden med Groq API. Funktionen låter kunden ange önskemål och välja ingredienser för att generera en ny maträtt, snarare än att bara välja bland restaurangens befintliga produkter. Implementerade även validering av modellens svar med Zod för att säkerställa att resultatet följer applikationens förväntade datastruktur.",
              },
              {
                title: "Orderflöde och administration",
                description:
                  "Vidareutvecklade backendens orderflöde så att det kunde hantera både vanliga menyprodukter och AI-genererade maträtter. Det krävde bland annat olika sätt att skapa och spara ögonblicksbilder av orderinnehållet. Implementerade även endpoints för att skapa, uppdatera och ta bort menyprodukter, hämta ingredienser samt filtrera ordrar utifrån datumintervall.",
              },
            ],
          },
        ],
      },

      {
        title: "Mål och målgrupp",

        subsections: [
          {
            title: "Mål",

            paragraphs: [
              "Målet var att utveckla en modern och användarvänlig beställningslösning för en take away-restaurang. Applikationen skulle förenkla hela beställningsprocessen, från att utforska menyn och välja tillval till att genomföra betalning. AI-funktionen skulle tillföra ett ytterligare sätt att skapa en personlig maträtt utifrån kundens egna önskemål.",
            ],
          },

          {
            title: "Målgrupp",

            paragraphs: [
              "Applikationen riktar sig främst till restaurangens kunder, som ska kunna beställa och betala online. En andra målgrupp är restaurangens personal, som behöver kunna hantera inkommande ordrar och administrera restaurangens meny.",
            ],
          },
        ],
      },
    ],
  },

  process: {
    title: "Arbetssätt",

    paragraphs: [
      "Projektet genomfördes enligt Scrum med en veckas sprintar, planeringsmöten, avstämningar och retrospektiv. Vi använde GitHub Projects för att organisera arbetsuppgifter och arbetade med separata feature-branches och pull requests för att hantera ändringar och kodgranskning.",
    ],

    sections: [
      {
        title: "Planering och grundstruktur",

        items: [
          "Arbetet inleddes med att definiera applikationens funktionalitet, tekniska lösningar och visuella riktning.",
          "Vi etablerade projektets grundstruktur och delade in arbetet i mindre delar för att kunna utveckla och integrera funktionalitet successivt.",
        ],
      },

      {
        title: "Frontendutveckling",

        items: [
          "Inledningsvis låg mitt fokus på frontendens struktur och visuella grund. Jag arbetade med återanvändbara komponenter och layout som sedan kunde användas för att bygga upp applikationens olika sidor.",
          "Därefter utvecklade jag bland annat varukorgens funktionalitet och integrationen mot backend.",
        ],
      },

      {
        title: "Backendutveckling och AI",

        items: [
          "Under projektets senare del arbetade jag främst med backend. Utöver AI-funktionen omfattade arbetet bland annat orderhantering och administrativa endpoints.",
          "En viktig del var att få orderflödet att fungera för både befintliga menyprodukter och maträtter som genererats av AI.",
        ],
      },

      {
        title: "Integration och gemensamma lösningar",

        items: [
          "Vi använde ett monorepo med separata paket för frontend, backend och gemensam kod.",
          "Genom ett delat TypeScript-paket kunde vi återanvända typer och scheman mellan applikationens olika delar. Det krävde viss konfiguration, men underlättade kommunikationen mellan frontend och backend och minskade risken för att de skulle hantera samma data på olika sätt.",
        ],
      },
    ],
  },

  skills: {
    title: "Kompetenser",

    items: [
      "Fullstackutveckling",
      "React",
      "TypeScript",
      "Node.js",
      "Express",
      "MongoDB",
      "Mongoose",
      "REST API",
      "Zustand",
      "TanStack Query",
      "Zod",
      "Groq API",
      "AI-integration",
      "Stripe",
      "Socket.IO",
      "Monorepo",
      "Git",
      "Scrum",
      "Teknisk samordning",
    ],
  },

  result: {
    title: "Resultat",

    paragraphs: [
      "Resultatet blev en driftsatt fullstackapplikation med separata gränssnitt för kunder och personal. Kunder kan utforska restaurangens meny, komplettera sina beställningar med tillbehör och dryck, lägga ordrar och genomföra betalningar via Stripe i testläge. AI-funktionen erbjuder dessutom möjligheten att generera helt nya maträtter utifrån kundens önskemål och valda ingredienser.",

      "Personalen kan hantera inkommande ordrar, uppdatera orderstatus och administrera menyprodukter. Applikationen använder en gemensam TypeScript-struktur för att dela typer och valideringsscheman mellan frontend och backend.",
    ],

    links: [
      {
        site: "Demo",
        url: "https://nisses-korvmoj.vercel.app/",
        linktext: "nisses-korvmoj.vercel.app",
      },
      {
        site: "Github",
        url: "https://github.com/aelreialex/groupexam-fullstack",
        linktext: "github.com/aelreialex/groupexam-fullstack",
      },
    ],
  },

  reflection: {
    title: "Reflektion",

    paragraphs: [
      "Projektet gav mig värdefull erfarenhet av att arbeta med en större fullstackapplikation och att förstå hur olika delar av ett system påverkar varandra. Jag fick möjlighet att återvända till frontendutveckling samtidigt som jag fördjupade mina kunskaper inom backend, databashantering och integrationer.",

      "En viktig lärdom var betydelsen av att förstå och kunna motivera den kod man själv bidrar med. AI-verktyg kan effektivisera utvecklingsarbetet avsevärt, men genererad kod behöver granskas och förstås för att inte skapa onödig komplexitet eller teknisk skuld. Jag tar också med mig vikten av tydlig kommunikation och gemensam förståelse för tekniska beslut i ett grupprojekt.",
    ],
  },
};
