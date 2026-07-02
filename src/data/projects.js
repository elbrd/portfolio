// ADMINAPP IMAGES
import adminapp1 from "../assets/projects/adminapplication/adminapp-1.png";
import adminapp2 from "../assets/projects/adminapplication/adminapp-2.png";
import adminapp3 from "../assets/projects/adminapplication/adminapp-3.png";
import adminapp4 from "../assets/projects/adminapplication/adminapp-4.png";

// DESIGNSYSTEM IMAGES
import designsystem1 from "../assets/projects/designsystem/designsystem-1.png";
import designsystem2 from "../assets/projects/designsystem/designsystem-2.png";
import designsystem3 from "../assets/projects/designsystem/designsystem-3.png";

const projects = {
  pageTitle: "Mina projekt",

  projects: [
    // PORTFOLIO
    {
      slug: "portfolio",

      title: "Portfolio",

      overview: {
        title: "Översikt",

        items: [
          {
            label: "Period",
            value: "2026",
          },
          {
            label: "Roll",
            value: "UX Designer & Frontend Developer",
          },
          {
            label: "Uppdragsgivare",
            value: "Eget projekt",
          },
        ],
      },

      summary: [
        "Portfolio webbplatsen utvecklades för att presentera mina projekt och min kompetens inom UX-design och frontendutveckling. Målet var att skapa en tydlig och lättnavigerad upplevelse där innehåll, struktur och visuell hierarki står i fokus.",

        "Projektet omfattade hela processen från koncept och gränssnittsdesign till färdig implementation, där innehåll, komponentstruktur och tekniska lösningar utvecklades som en sammanhållen helhet. Resultatet blev en responsiv och lättunderhållen webbplats där designbeslut kontinuerligt förfinades under projektets gång.",
      ],

      projectdesc: {
        title: "Projektbeskrivning",

        sections: [
          {
            title: "Min roll",

            paragraphs: [
              "Jag ansvarade för hela projektet, från koncept och gränssnittsdesign till implementation och innehållsstruktur. Arbetet omfattade UX-design, visuell design och frontendutveckling med målet att skapa en portfolio som på ett tydligt och professionellt sätt presenterar mina projekt och min kompetens.",

              "Projektet utvecklades iterativt där beslut kontinuerligt omprövades och förfinades i takt med att lösningen växte fram. Designarbetet fortsatte genom hela projektet där nya behov identifierades och omsattes i förbättringar av både gränssnitt och struktur.",

              "Projektet omfattade även framtagning och strukturering av innehåll. Stor vikt lades vid att formulera projektbeskrivningar och organisera information i generella datastrukturer som gjorde innehållet enkelt att underhålla och återanvända.",
            ],
          },

          {
            title: "Mål och målgrupp",

            subsections: [
              {
                title: "Mål",

                paragraphs: [
                  "Målet var att skapa en portfolio som presenterar projekt och kompetenser på ett tydligt och lättillgängligt sätt. Lösningen skulle kombinera ett genomarbetat gränssnitt med en enkel och välstrukturerad implementation som är lätt att vidareutveckla och underhålla.",
                ],
              },

              {
                title: "Målgrupp",

                paragraphs: [
                  "Primär målgrupp är rekryterare, UX-designers och utvecklare som vill få en tydlig bild av min kompetens, mitt arbetssätt och hur jag driver ett projekt från idé till färdig implementation.",
                ],
              },
            ],
          },
        ],
      },

      process: {
        title: "Arbetssätt",

        paragraphs: [
          "Arbetet bedrevs iterativt där design och innehåll utvecklades parallellt. Lösningar utvärderades kontinuerligt utifrån användarupplevelse, återanvändbarhet och projektets faktiska behov.",
        ],

        sections: [
          {
            title: "Koncept och gränssnittsdesign",

            items: [
              "Utforskade olika designriktningar genom tidiga koncept och prototyper.",
              "Vidareutvecklade gränssnittet under implementationen genom att förfina den visuella hierarkin och anpassa lösningen efter innehållets behov. Exempelvis utvecklades rubrikstrukturen för projektsidorna för att bättre stödja ett mer omfattande och varierat innehåll än de tidiga koncepten tog höjd för.",
            ],
          },

          {
            title: "Komponenter och implementation",

            items: [
              "Utvecklade återanvändbara komponenter med fokus på enkelhet, konsekvens och underhållbarhet.",
              "Lät implementationen bli en del av designprocessen där komponenter kontinuerligt utvärderades och förfinades utifrån både användarupplevelse och återanvändbarhet. Exempelvis konsoliderades flera knappvarianter till en gemensam komponent när implementationen visade att samma lösning kunde användas genom hela webbplatsen.",
              "Utökade bildgalleriet med en overlay-vy när behovet av att visa detaljrika bilder i större format identifierades. Tog fram en anpassad design för komponenten som harmonierar med webbplatsens visuella uttryck.",
            ],
          },

          {
            title: "Informationsarkitektur och innehåll",

            items: [
              "Strukturerade webbplatsens innehåll för att göra projekt och information enkla att navigera och förstå.",
              "Tog fram projektbeskrivningar med fokus på att kommunicera projektens syfte, arbetsprocess och resultat på ett tydligt och enhetligt sätt.",
              "Organiserade innehållet i generella datastrukturer som separerar innehåll från presentation och möjliggör en konsekvent struktur mellan projekten.",
            ],
          },

          {
            title: "Tekniska avvägningar",

            items: [
              "Valde tekniska lösningar utifrån projektets faktiska behov snarare än teknisk komplexitet.",
              "Prioriterade en enkel arkitektur med återanvändbara komponenter och generella datastrukturer framför en mer omfattande backendlösning. Eftersom webbplatsens innehåll är statiskt tillförde en backend inget tydligt värde, samtidigt som den valda lösningen blev enklare att underhålla och vidareutveckla.",
            ],
          },
        ],
      },

      skills: {
        title: "Kompetenser",

        items: [
          "UX-design",
          "Informationsarkitektur",
          "Visuell design",
          "Interaktionsdesign",
          "Frontendutveckling",
          "Komponentdesign",
          "Responsiv design",
          "Innehållsmodellering",
          "Datastruktur",
          "Designsystem",
        ],
      },

      result: {
        title: "Resultat",

        paragraphs: [
          "Resultatet blev en responsiv och lättunderhållen portfolio med ett tydligt visuellt uttryck och en genomarbetad informationsstruktur. Genom återanvändbara komponenter och generella datastrukturer skapades en lösning som är enkel att vidareutveckla samtidigt som den ger en konsekvent användarupplevelse.",

          "Det iterativa arbetssättet gjorde det möjligt att kontinuerligt utveckla både design och implementation. Genom att låta implementationen bli en naturlig del av designprocessen kunde gränssnitt, komponenter och innehåll successivt förfinas till en mer sammanhållen helhet.",
        ],
      },

      reflection: {
        title: "Reflektion",

        paragraphs: [
          "Projektet gav mig en djupare förståelse för hur design, innehåll och implementation påverkar varandra genom hela utvecklingsprocessen. Jag såg hur beslut som fattas under designarbetet ofta behöver omprövas när de omsätts i kod och hur implementationen i sin tur kan leda till bättre och mer hållbara designlösningar.",

          "Jag fick också värdefull erfarenhet av att driva ett projekt från idé till färdig produkt. Genom att arbeta med allt från informationsarkitektur och innehåll till komponentdesign, datastruktur och implementation utvecklade jag en större förståelse för hur olika delar samverkar för att skapa en genomtänkt och hållbar digital produkt.",
        ],
      },
    },

    // ADMINAPPLIKATION
    {
      slug: "admin-application",

      title: "Adminapplikation",

      overview: {
        title: "Översikt",

        items: [
          {
            label: "Period",
            value: "2024",
          },
          {
            label: "Roll",
            value: "UX Designer",
          },
          {
            label: "Uppdragsgivare",
            value: "Sekretessbelagt",
          },
        ],
      },

      summary: [
        "Jag arbetade tillsammans med en senior UX-designer i utvecklingen av ett administrativt användargränssnitt baserat på en arkitekturmodell framtagen av lösningsarkitekter. Projektet omfattade informationsarkitektur, användarflöden, prototyper och dokumentation med målet att skapa ett återanvändbart administrationsgränssnitt för flera produkter.",

        "Resultatet blev en lösning med en tydlig informationsstruktur, standardiserade administrativa arbetsflöden och dokumentation som gav stöd för både implementation och vidareutveckling.",
      ],

      projectdesc: {
        title: "Projektbeskrivning",

        sections: [
          {
            title: "Min roll",

            paragraphs: [
              "Jag arbetade som UX-designer med fokus på informationsarkitektur, interaktionsdesign och dokumentation i utvecklingen av ett administrativt användargränssnitt.",

              "Projektet genomfördes tillsammans med en senior UX-designer där vi gemensamt översatte arkitekturmodellen till informationsarkitektur, användarflöden, skisser och prototyper. Jag deltog även i planering och utformning av användartester samt assisterade vid genomförandet genom observation, dokumentation och analys av resultat.",

              "Arbetet skedde i nära samarbete med arkitekter, utvecklare och produktteam för att säkerställa att gränssnittet fungerade både ur ett användar- och implementeringsperspektiv.",
            ],

            subsections: [
              {
                title: "Primära ansvarsområden",

                responsibilities: [
                  {
                    title: "Informationsarkitektur",
                    description:
                      "Bidrog till att översätta arkitekturmodellen till en tydlig informationsstruktur och navigationshierarki för administrativa arbetsuppgifter.",
                  },
                  {
                    title: "Användarflöden",
                    description:
                      "Utformade och vidareutvecklade administrativa arbetsflöden med fokus på tydlighet, konsekvens och återanvändbarhet.",
                  },
                  {
                    title: "Interaktionsdesign",
                    description:
                      "Tog fram skisser och prototyper som vidareutvecklades genom ett iterativt designarbete.",
                  },
                  {
                    title: "Dokumentation och användartester",
                    description:
                      "Deltog i framtagning och utformning av användartester samt producerade dokumentation av användarflöden och designlösningar. Assisterade även vid genomförandet av användartester genom observation, dokumentation och analys.",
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
                  "Målet var att översätta arkitekturmodellen till ett administrativt användargränssnitt med tydliga arbetsflöden och en logisk informationsstruktur. Lösningen skulle stödja administratörers dagliga arbete och samtidigt fungera som ett gemensamt ramverk för flera produktteam.",
                ],
              },

              {
                title: "Målgrupp",

                paragraphs: [
                  "Administratörer och andra interna användare som arbetar med systemets administrativa funktioner. Lösningen utvecklades även för att ge produktteam och utvecklare ett gemensamt underlag för fortsatt design och implementation.",
                ],
              },
            ],
          },
        ],
      },

      process: {
        title: "Arbetssätt",

        paragraphs: [
          "Arbetet genomfördes stegvis där en befintlig arkitekturmodell successivt omsattes till informationsarkitektur, användarflöden och ett administrativt användargränssnitt. Lösningarna utvecklades iterativt genom kontinuerlig dialog med arkitekter, utvecklare och återkoppling från användartester.",
        ],

        sections: [
          {
            title: "Förarbete",

            items: [
              "Fördjupade mig i arkitekturmodellen och dess centrala begrepp.",
              "Kartlade administrativa processer och hur de relaterade till modellen.",
              "Tog fram informationsarkitektur, navigationsstruktur och övergripande användarflöden.",
            ],
          },

          {
            title: "Design",

            items: [
              "Utvecklade skisser och prototyper som successivt omsatte arkitekturmodellen till ett användargränssnitt.",
              "Förfinade användarflöden och interaktioner genom dialog med arkitekter och utvecklare.",
              "Anpassade lösningarna utifrån projektets designsystem och etablerade designprinciper.",
            ],
          },

          {
            title: "Validering och leverans",

            items: [
              "Deltog i planering och utformning av användartester.",
              "Assisterade vid genomförandet genom observation, dokumentation och analys.",
              "Vidareutvecklade användarflöden och gränssnitt utifrån återkoppling från användare och projektteam.",
              "Producerade prototyper och dokumentation som stöd för implementation och fortsatt utveckling.",
            ],
          },
        ],
      },

      skills: {
        title: "Kompetenser",

        items: [
          "Informationsarkitektur",
          "Användarflöden",
          "Interaktionsdesign",
          "Wireframes",
          "Prototyper",
          "Dokumentation",
          "Användartester",
          "Tvärfunktionellt samarbete",
        ],
      },

      result: {
        title: "Resultat",

        paragraphs: [
          "Arbetet bidrog till ett administrativt användargränssnitt med en tydlig informationsstruktur och standardiserade arbetsflöden baserade på arkitekturmodellen. Genom gemensamma navigationsmönster och återanvändbara sidtyper skapades bättre förutsättningar för en konsekvent användarupplevelse och en mer enhetlig implementation mellan produktteamen.",

          "Dokumentationen, prototyperna och de gemensamma designmönstren gav även ett tydligt underlag för fortsatt utveckling och vidareutveckling av administrativa funktioner.",
        ],
      },

      reflection: {
        title: "Reflektion",

        paragraphs: [
          "Projektet gav mig en djupare förståelse för hur en arkitekturmodell kan omsättas till ett användbart administrativt användargränssnitt. Att få följa arbetet från ett abstrakt lösningskoncept via informationsarkitektur, användarflöden och prototyper till färdig implementation gav mig värdefull erfarenhet av hela UX-processen.",

          "Jag insåg också hur viktigt det är att arbeta nära arkitekter, utvecklare och användare genom hela designprocessen. Genom kontinuerlig dialog, användartester och dokumentation kunde lösningarna successivt utvecklas och förfinas, samtidigt som de förblev begripliga för användarna och möjliga att implementera.",
        ],
      },

      gallery: {
        title: "Bildgalleri",

        items: [
          {
            image: adminapp1,
            title: "Navigationsnivåer",
            caption:
              "Översikt över applikationens navigationsnivåer och sidtyper som låg till grund för informationsarkitekturen.",
          },
          {
            image: adminapp2,
            title: "Användarflöden",
            caption:
              "Exempel på förenklade administrativa arbetsflöden som vidareutvecklades till mer detaljerade användarflöden.",
          },
          {
            image: adminapp3,
            title: "Användartester",
            caption: "Översikt över hur användartest planerades.",
          },
          {
            image: adminapp4,
            title: "Dokumenterat användarflöde",
            caption: "Exempel på ett av många dokumenterade arbetsflöden.",
          },
        ],
      },
    },

    // OMFATTANDE DESIGNSYSTEM
    {
      slug: "meridian-design-system",

      title: "Omfattande designsystem",

      overview: {
        title: "Översikt",

        items: [
          {
            label: "Period",
            value: "2024–2025",
          },
          {
            label: "Roll",
            value: "UX Designer",
          },
          {
            label: "Uppdragsgivare",
            value: "Sekretessbelagt",
          },
        ],
      },

      summary: [
        "Efter att en första version av ett nytt designsystem etablerats blev jag en del av arbetet med dess fortsatta utveckling. Jag bidrog till att vidareutveckla informationsarkitekturen, standardisera återkommande användarflöden samt producera och strukturera dokumentation för komponenter och designspecifikationer.",

        "Resultatet blev ett mer lättnavigerat och förvaltningsbart designsystem med tydligare riktlinjer och bättre stöd för en konsekvent design- och utvecklingsprocess.",
      ],

      projectdesc: {
        title: "Projektbeskrivning",

        sections: [
          {
            title: "Min roll",

            paragraphs: [
              "Jag arbetade som UX-designer med fokus på interaktionsdesign, informationsarkitektur och dokumentation, med målet att skapa ett mer enhetligt och lätt förvaltat designsystem.",

              "Jag anslöt till projektet efter att den första versionen av designsystemet etablerats och deltog därefter i dess fortsatta utveckling och förvaltning.",

              "Arbetet skedde i nära samarbete med UX-team, design lead och utvecklare för att säkerställa att lösningarna fungerade både ur ett användar- och implementeringsperspektiv.",
            ],

            subsections: [
              {
                title: "Primära ansvarsområden",

                responsibilities: [
                  {
                    title: "Gemensamma användarflöden",
                    description:
                      "Inventerade, analyserade och dokumenterade gemensamma interaktionsmönster för att skapa en mer konsekvent användarupplevelse mellan produkter.",
                  },
                  {
                    title: "Informationsarkitektur",
                    description:
                      "Bidrog till att strukturera om navigation och innehåll för att göra designsystemet mer lättnavigerat, begripligt och enkelt att förvalta.",
                  },
                  {
                    title: "Komponenter och dokumentation",
                    description:
                      "Designade komponenter samt producerade och vidareutvecklade dokumentation, riktlinjer och designspecifikationer för komponenter.",
                  },
                  {
                    title: "Designspecifikationer",
                    description:
                      "Dokumenterade komponenternas visuella egenskaper genom designspecifikationer baserade på design tokens och bidrog till den fortsatta utvecklingen av token-strukturen.",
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
                  "Målet var att skapa ett lättnavigerat designsystem som fungerar som ett praktiskt arbetsverktyg för flera produktteam. Systemet skulle ge en gemensam grund för enhetlig och återanvändbar design samt erbjuda tydlig dokumentation som är enkel att använda och förvalta.",
                ],
              },

              {
                title: "Målgrupp",

                paragraphs: [
                  "UX-designers som arbetar med framtagning och vidareutveckling av användargränssnitt samt frontend-utvecklare som använder designsystemet vid implementation.",
                ],
              },
            ],
          },
        ],
      },

      process: {
        title: "Arbetssätt",

        paragraphs: [
          "Arbetet bedrevs iterativt där informationsarkitektur, komponenter och dokumentation utvecklades parallellt i takt med att designsystemet växte och nya behov identifierades.",
        ],

        sections: [
          {
            title: "Informationsarkitektur",
            items: [
              "Bidrog till omstruktureringen av navigation och innehåll.",
              "Arbetade för att göra designsystemet mer lättnavigerat, konsekvent och enkelt att underhålla.",
            ],
          },

          {
            title: "Gemensamma användarflöden",
            items: [
              "Inventerade och analyserade hur återkommande användarflöden fungerade i produktfamiljen.",
              "Tog fram gemensamma riktlinjer för återkommande funktioner, exempelvis skapa och redigera, för att skapa en mer konsekvent användarupplevelse mellan produkterna.",
            ],
          },

          {
            title: "Komponenter och dokumentation",
            items: [
              "Designade komponenter utifrån projektets visuella identitet, funktionella krav samt krav på tillgänglighet och återanvändbarhet.",
              "Producerade och vidareutvecklade dokumentation för komponenter, riktlinjer, specifikationer samt interaktioner och användarflöden.",
              "Utformade komponentsidornas innehåll och struktur för att ge tydlig vägledning kring användning och implementation.",
            ],
          },

          {
            title: "Designspecifikationer och tokens",
            items: [
              "Dokumenterade komponenternas visuella egenskaper genom designspecifikationer baserade på design tokens.",
              "Identifierade förbättringsmöjligheter och bidrog till vidareutvecklingen av token-strukturen.",
            ],
          },

          {
            title: "Tvärfunktionellt samarbete",
            items: [
              "Arbetade nära UX-team, design lead och utvecklare för att säkerställa att lösningarna fungerade både ur ett användar- och implementeringsperspektiv.",
              "Utvecklade lösningar iterativt genom kontinuerlig dialog och återkoppling mellan designers och utvecklare.",
            ],
          },
        ],
      },

      skills: {
        title: "Kompetenser",

        items: [
          "Designsystem",
          "Informationsarkitektur",
          "Användarflöden",
          "Dokumentation",
          "Design tokens",
          "Tillgänglighet",
          "Standardisering",
          "Tvärfunktionellt samarbete",
        ],
      },

      result: {
        title: "Resultat",

        paragraphs: [
          "Arbetet bidrog till ett mer moget och lättnavigerat designsystem med en tydligare informationsstruktur, förbättrad dokumentation och gemensamma riktlinjer för komponenter och återkommande användarflöden. Genom gemensamma riktlinjer och förbättrade designspecifikationer skapades bättre förutsättningar för en konsekvent användarupplevelse och en mer enhetlig implementation mellan produktteamen.",

          "Den kontinuerliga vidareutvecklingen av dokumentationen gjorde det också enklare att identifiera förbättringsområden och omsätta dessa i praktiska förändringar av designsystemet.",
        ],
      },

      reflection: {
        title: "Reflektion",

        paragraphs: [
          "Projektet gav mig en djupare förståelse för hur ett designsystem kan skapa struktur och konsekvens i en stor produktfamilj. Jag såg hur tydlig informationsarkitektur, gemensamma riktlinjer och genomarbetad dokumentation gjorde det enklare för designers och utvecklare att arbeta på ett enhetligt sätt.",

          "Jag insåg också att dokumentation inte bara är ett sätt att beskriva befintliga lösningar. Genom att analysera och strukturera innehållet blev dokumentationen ett verktyg för att identifiera brister, driva standardisering och kontinuerligt utveckla designsystemet.",
        ],
      },

      gallery: {
        title: "Bildgalleri",

        items: [
          {
            image: designsystem1,
            title: "Startsida",
            caption:
              "Startsidan för designsystemet med den nya informationsstrukturen och uppdelningen mellan riktlinjer, komponenter och dokumentation.",
          },
          {
            image: designsystem2,
            title: "Informationsarkitektur",
            caption:
              "Tidigt koncept för omstruktureringen av designsystemets informationsarkitektur och innehåll.",
          },
          {
            image: designsystem3,
            title: "Komponentsida",
            caption:
              "Mall för dokumentation av komponenter med översikt, riktlinjer, specifikationer samt interaktioner och användarflöden.",
          },
        ],
      },
    },
  ],
};

export default projects;
