# Tak for din indsats (TFDI) – redesign af website

## Om projektet

Dette er vores eksamensprojekt på 2. semester. Vi har redesignet hjemmesiden for foreningen Tak for din indsats (TFDI), som hjælper frontpersonale fra Forsvar, Politi, Fængsel, Brand og Redning, Ambulance og Sygehus samt deres pårørende, når arbejdet sætter spor.

Målet er, at hjemmesiden skal være et trygt sted, hvor man kan genkende sig selv, forstå sine reaktioner og tage det første skridt mod hjælp – også uden en diagnose. Sitet er bygget med HTML, CSS og JavaScript, og symptomerne på Viden-siden hentes fra Supabase.

På sitet kan brugeren:

- finde sin faggruppe og se, hvordan TFDI kan hjælpe
- klikke på symptomer på en illustration og læse om dem
- læse personlige historier i en pop-up og se månedens videohistorie
- udfylde en kontaktformular – også anonymt
- se kommende events og bladre i karruseller
- vælge beløb og frekvens i donationsboksen
- læse bestyrelsens præsentationer i en pop-up

## Links

- [GitHub-repository](https://github.com/Tak-for-din-indsats/Website)
- Live website (Netlify): [indsæt link]
- Figma: [indsæt link]
- Trello: [indsæt link]

## Teknologier

- HTML – semantisk struktur med `header`, `main`, `section`, `article`, `figure`, `dialog` og `footer`.
- CSS – fælles designsystem med CSS-variabler, grid, flexbox og mobile first.
- JavaScript – vanilla JavaScript til pop-ups, karruseller, slidere, formularer og databehandling.
- Supabase REST API – dynamiske data om symptomer.
- Google Fonts – Inter og Chakra Petch.
- Netlify – hosting.
- Git og GitHub – versionsstyring og samarbejde.

## Projektstruktur

```text
Website/
├── index.html              # Forsiden
├── behandling.html         # Brug for hjælp
├── faggrupper.html         # Faggrupper
├── historier.html          # Personlige historier
├── viden.html              # Viden om symptomer og PTSD
├── events.html             # Events
├── om-tfdi.html            # Om os
├── stoet.html              # Støt os
├── css/
│   ├── general.css         # Designsystem: farver, typografi og variabler
│   ├── layout.css          # Header, footer, hero, mønstre og knapper
│   └── [side].css          # Styling til hver enkelt side
├── js/
│   ├── main.js             # Fælles: burgermenu og citatkarrusel
│   └── [side].js           # Funktioner til hver enkelt side
├── images/
│   ├── billeder/           # Fotos i webp
│   ├── grafik/             # Ikoner, illustrationer og prikmønstre i svg
│   ├── logo/               # TFDI's logo
│   ├── favicon/            # Favicons
│   └── videoer/            # Videoerne på Om os og Historier
└── README.md
```

## Hvad gør de vigtigste filer?

Sider

- `index.html` – forsiden med faggrupper, personlige historier, citater, symptomer og events.
- `behandling.html` – "Brug for hjælp" med forløbet, behandlingstilbud og kontaktformular.
- `faggrupper.html` – en sektion til hver af de seks faggrupper.
- `historier.html` – månedens historie som video og 56 kort med portrætter og citater.
- `viden.html` – symptomer, belastningsreaktioner, PTSD og artikler.
- `events.html` – kommende arrangementer og webinarer.
- `om-tfdi.html` – hvem vi er, formål, mission, vision, bestyrelse og frivillige.
- `stoet.html` – medlemskab, donation og bliv frivillig.

CSS

- `general.css` – designsystemet. Farver, skriftstørrelser, afstande og radius ligger som CSS-variabler, så de kan rettes ét sted.
- `layout.css` – de dele, der går igen på alle sider, fx header, footer, hero, prikmønstre og knapper.
- `[side].css` – styling, der kun hører til den enkelte side.

JavaScript

- `main.js` – burgermenuen på mobil og citatkarrusellen på forsiden.
- `index.js` – karrusellerne med historier og events på forsiden.
- `viden.js` – henter symptomer fra Supabase og styrer sliderne.
- `historier.js` – historierne, pop-up'en og knappen "Vis flere historier".
- `om-tfdi.js` – bestyrelsens præsentationer og pop-up'en.
- `behandling.js` – folder behandlingskortene ud og ind.
- `events.js` – pilene, der bladrer i eventkortene.
- `stoet.js` – donationsboksen.

## Hvordan fungerer koden?

### 1. Fælles designsystem

I stedet for at skrive de samme farver og størrelser igen på hver side ligger de som variabler i `general.css`, fx `--moerkeblaa`, `--orange`, `--afstand-md` og `--radius-kort`. Fælles dele som header, footer, knapper og prikmønstre ligger i `layout.css`. Det gør det lettere at holde designet ens og rette det ét sted.

### 2. Data fra Supabase

`viden.js` henter symptomerne fra tabellen `symptoms` i Supabase via REST API'et. Dataene kommer som JSON:

```json
{
  "svg_id": "soevn",
  "title": "Søvnproblemer",
  "description": "Kort beskrivelse af symptomet"
}
```

`svg_id` kobler symptomet til det rigtige område på illustrationen, `title` er symptomets navn, og `description` er teksten i infoboksen.

Flow: Siden loader → data hentes fra Supabase → hvert symptom gemmes med sit `svg_id` som nøgle → brugeren klikker på illustrationen → titel og beskrivelse indsættes i infoboksen.

Hvis forbindelsen fejler, kaster koden en fejl med statuskoden, så det kan ses i konsollen.

### 3. Pop-ups med historier

Historierne ligger som objekter i `historier.js`. Hvert kort på siden har en knap med `data-historie`, fx `data-historie="kamilla"`.

```js
kamilla: {
  navn: "Kamilla",
  rolle: "Ambulanceredder i 10 år",
  titel: "Bag diagnosen",
  kilde: "Citaterne er fra Kamillas videointerview ...",
  tekst: ["Første afsnit", "Andet afsnit"],
},
```

Flow: Brugeren klikker på et kort → nøglen læses fra `data-historie` → historien findes i objektet → navn, rolle, titel, tekst og kilde indsættes → billedet hentes fra kortet med `findFoto()` → pop-up'en åbnes med `showModal()`.

På den måde genbruger vi én pop-up til alle 28 historier i stedet for at lave en side til hver. Bestyrelsens præsentationer på Om os virker på samme måde med `data-person`.

### 4. Mosaikken på historiesiden

Kortene skifter mellem portræt og citat. På desktop med fire kolonner bytter hver anden række plads med `grid-auto-flow: dense` og `grid-column`, så kortene står som et skakbræt. På tablet og mobil med tre kolonner sker det af sig selv. Kun de første fem rækker vises, indtil man klikker "Vis flere historier".

### 5. Karruseller

`index.js` laver prikkerne under karrusellen ud fra, hvor mange sider der er, og slår pilene fra, når man er i starten eller slutningen. Karrusellerne bruger `scrollBy` og `scroll-snap`, så de også kan bladres med touch.

### 6. Formularer – vigtig begrænsning

Kontaktformularen på "Brug for hjælp" har felter til navn, e-mail, emne og besked samt et flueben, hvis man vil skrive anonymt. Derfor er navnet ikke påkrævet. E-mailfelterne bruger `type="email"`, nyhedsbrevet har `required`, og hvert felt har en `<label>`.

Formularerne sender endnu ikke data nogen steder hen. De er en demonstration af brugeroplevelsen, da sitet er en prototype.

## Navngivning og kommentarer

Vi har navngivet filer, klasser, variabler og funktioner på dansk, så de passer til indholdet og er selvforklarende. Æ, ø og å skrives som ae, oe og aa.

- camelCase i JavaScript, fx `visFlereKnap`, `popupKilde`, `bestyrelsePopup`, `findFoto()`, `opdaterKnap()` og `vaelgKnap()`.
- kebab-case i CSS-klasser og filnavne, fx `historie-kort`, `bestyrelse-popup` og `historie-kamilla-ambulance.webp`.

Vi har kommenteret de steder, hvor det hjælper forståelsen, fx ved fetch-kald, DOM-manipulation og CSS-regler, der ikke er selvforklarende. Vi har prøvet ikke at kommentere helt åbenlyse ting.

```js
// Henter data fra tabellen symptoms i Supabase
const response = await fetch(apiurl + "symptoms?select=svg_id,title,description", {
  headers: {
    apikey: key,
  },
});
```

## Kilder og gennemsigtighed

Vi har valgt at bruge rigtige historier i stedet for at digte dem selv.

- Bogen En hverdag i front – beretninger fra first responders (FOA, Politiforbundet, Fængselsforbundet og 3F, 2025). Historierne er gengivet i kort form, og navnene er ændret.
- Egne interviews med frontpersonale. Navne er ændret, hvor personen ønskede det.
- Vores spørgeskema blandt frontpersonale – anonyme svar.
- Videointerview med Kamilla, tidligere ambulanceredder.
- TFDI's nuværende hjemmeside – formål, mission, vision og bestyrelsens præsentationer er hentet fra [takfordinindsats.dk/om-os](https://www.takfordinindsats.dk/om-os).

Kilden står i bunden af hver pop-up og under hvert citat.

## Design og billeder

Alle fotos er i webp, og ikoner og mønstre er svg. Portrætterne er beskåret, så ansigtet er i fokus.

AI-billeder: Portrætterne på historiesiden og faggruppebillederne er AI-genererede. De er markeret med et lille "AI-genereret" som et vandmærke i hjørnet, så vi er åbne om vores billedbrug. Fotos af bestyrelsen er TFDI's egne.

## Digital bæredygtighed og performance

- Fotos i webp, beskåret til den størrelse, de vises i.
- Ingen frameworks – kun HTML, CSS og vanilla JavaScript.
- Genbrug af kode: ét fælles designsystem og én pop-up til alle historier.
- `loading="lazy"` på billederne, så de først hentes, når man scroller ned til dem.
- Kun fem rækker historier vises, indtil man klikker "Vis flere".
- Videoen med Kamillas historie er komprimeret fra 585 MB til 89 MB og har et forsidebillede og `preload="none"`, så den først hentes, når man trykker play.

Videoerne er stadig sitets tungeste filer. Det er en bevidst afvejning, fordi videohistorier gør det lettere at genkende sig selv. Lighthouse-resultater: [indsæt scorer for Performance, Accessibility, Best Practices og SEO]

## Tilgængelighed

- Semantisk HTML og `lang="da"` på alle sider.
- Alt-tekster på billeder med betydning og tom alt-tekst på pynt.
- Pop-ups bygget med `<dialog>`, så fokus, Esc og skærmlæsere virker.
- Skjult tekst (`visually-hidden`) på knapper, der ikke har synlig tekst.
- Labels på alle formularfelter.

## noindex

Alle sider har `<meta name="robots" content="noindex, nofollow">`, så skoleprojektet ikke bliver vist i Google og forvekslet med TFDI's rigtige hjemmeside. Derfor giver Lighthouse et minus under SEO.

## Udfordringer og fejlfinding

- Karruseller: Det var svært at få dem til at bladre rigtigt og vise det rigtige antal prikker på både mobil og desktop. Vi testede i forskellige skærmbredder og rettede beregningen af antal sider.
- Mosaikken: At få portræt og citat til at skifte både med fire og tre kolonner. Løst med `grid-auto-flow: dense` og `grid-column`.
- Videoen: Den var for stor og for lav i lyden. Vi komprimerede den og justerede lydniveauet.
- Rigtige historier: Vi ville ikke bruge opdigtede historier, så vi hentede citater fra bogen og vores interviews og skrev kilden på hver.

Vi har brugt browserens udviklerværktøjer, konsollen og Network-fanen til fejlfinding.

## Mulige forbedringer

- Formularer, der rent faktisk sender beskeden, fx via Supabase.
- Historierne i Supabase i stedet for i JavaScript, så TFDI selv kan tilføje nye.
- Loading state og en synlig fejlbesked, hvis data ikke kan hentes.
- Rigtige fotos af frontpersonale i stedet for AI-genererede billeder.
- Undertekster til videoerne.
- Fjerne ubrugte video- og billedfiler for at gøre sitet lettere.

## Git og samarbejde

Vi har brugt GitHub til at samarbejde og arbejdet i branches, så vi ikke ændrede i de samme filer på samme tid. Branchene er navngivet efter den side, vi arbejdede på, fx `Forsiden`, `Forsiden-færdig`, `Forside-sidste-detaljer-på-mobil`, `behandling`, `omos` og `viden`.

Workflow: Lave en branch → kode en feature → committe → pushe til GitHub → merge til `main`, når det virkede.

## Udviklere

- Anne Rosenvold Tygesen
- Pia Maagaard Hansen
- Kamilla Krattet Nielsen

## Sådan startes projektet

Projektet kræver ingen installation.

1. Klon repositoryet:

   ```bash
   git clone https://github.com/Tak-for-din-indsats/Website.git
   ```

2. Åbn mappen i VS Code.
3. Start Live Server og åbn `index.html`.

Der skal være internetforbindelse for at hente skrifttyper fra Google Fonts og symptomer fra Supabase.

