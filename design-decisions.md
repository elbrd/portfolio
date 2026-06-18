# Design Decisions – Uppstart

Målet med portfolion är att skapa en enkel, trovärdig och långsiktigt hållbar presentation av min bakgrund inom UX, test och frontendutveckling. Fokus ligger på tydlighet, struktur och innehåll snarare än att imponera med visuella effekter.

Tidigt fattades beslutet att hålla informationsarkitekturen enkel och undvika onödigt många sidor. Den nuvarande strukturen består av:

- Home
- About
- Projects

About samlar bakgrund, erfarenhet, tech stack och kontaktinformation på ett ställe istället för att sprida ut liknande innehåll över flera undersidor.

Den visuella riktningen definierades som editorial snarare än traditionell portfolio- eller startupdesign. Inspiration hämtades från redaktionell design, modern schweizisk grafisk formgivning och återhållsam avant-garde-estetik. Ledord genom hela processen har varit:

- Återhållsamhet
- Tydlig hierarki
- Systematik
- Läsbarhet
- Tillgänglighet
- Tidlöshet

Figma Make användes som ett verktyg för att utforska designriktningar och ta fram en första visuell grund. Målet var inte att generera färdig kod utan att hitta en layout och ett designsystem som senare kan implementeras manuellt i React och Tailwind.

Flera designförslag genererades utifrån en gemensam designbrief. Förslagen var relativt lika varandra och följde samma grundprinciper. Efter utvärdering valdes ett av förslagen ut som grund för fortsatt arbete. Beslutet togs att inte kombinera delar från flera olika förslag, utan istället utgå från ett sammanhållet koncept och därefter analysera, dekonstruera och implementera det stegvis.

Nästa steg är att bryta ned designen i:

- Design tokens (typografi, färger, spacing, layoutregler)
- Återanvändbara komponenter
- Sidstruktur
- React- och Tailwind-arkitektur

Designen betraktas som en specifikation och utgångspunkt, inte som ett slutgiltigt facit. Under implementationen kan detaljer justeras om det leder till en enklare, tydligare eller mer hållbar lösning.
