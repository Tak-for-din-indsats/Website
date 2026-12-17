// VIS FLERE HISTORIER

const visFlereKnap = document.querySelector("#vis-flere-knap");
const mosaik = document.querySelector("#historie-mosaik");

// Viser de skjulte historier og fjerner knappen
visFlereKnap.addEventListener("click", function () {
  mosaik.classList.add("vis-alle");
  visFlereKnap.hidden = true;
});

// HISTORIERNE TIL POP-UP'EN
// Beretningerne kommer fra bogen "En hverdag i front – beretninger fra
// first responders" (FOA, Politiforbundet, Fængselsforbundet og 3F, 2025).
// De er genfortalt i kort form. Navnene og billederne er ændret.
// Historierne med fiktiv: true er opdigtede eksempler.

const historier = {
  martin: {
    navn: "Martin",
    rolle: "Politibetjent i 29 år",
    titel: "Kulden fra havnen",
    tekst: [
      "En kold februaraften faldt en mand i havnen på vej hjem til sin familie. Folk på kajen forventede, at vi sprang i. Jeg tog pistolbæltet af og dykkede ned i det sorte, iskolde vand med min kone i tankerne.",
      "Jeg kunne se ham på bunden, men jeg var for kold til at nå ham. Min kollega fik ham op, men det var for sent. Mange på øen kendte ham. Kulden og stilheden fra vandet tog jeg med mig hjem.",
    ],
  },
  sara: {
    navn: "Sara",
    rolle: "Ambulanceredder i 34 år",
    titel: "Det er ikke en del af jobbet",
    tekst: [
      "Vi skulle hjælpe en bevidstløs mand, og det lignede en helt almindelig opgave. Pludselig vågnede han og sparkede ud. Jeg blev ramt og væltede.",
      "Bagefter var der vrede og afmagt. Vi er der for at hjælpe, ikke for at blive angrebet. Hver gang det sker, sætter det sig, både i kroppen og i hovedet, for man begynder at tænke på næste gang.",
    ],
  },
  thomas: {
    navn: "Thomas",
    rolle: "Brandmand i 20 år",
    titel: "Når bægeret fyldes",
    tekst: [
      "På få uger var jeg med til et færdselsuheld og to brande, der alle endte tragisk. Hver for sig kunne jeg håndtere dem, men tilsammen blev det for meget.",
      "Ved den sidste kunne jeg mærke, at noget brast. Jeg græd og forstod ikke, hvorfor jeg reagerede, når vi jo havde gjort det rigtige. I lang tid tvivlede jeg på, om jeg kunne blive ved som brandmand. Jeg fik den støtte, jeg havde brug for, og i dag er jeg ovenpå igen. Men jeg ved nu, hvor tynd grænsen er.",
    ],
  },
  camilla: {
    navn: "Camilla",
    rolle: "Politibetjent i 42 år",
    titel: "En varm sommeraften",
    tekst: [
      "Det var en varm sommeraften, da vi blev kaldt ud til et frontalt sammenstød. Vi skulle spærre vejen af et par hundrede meter væk, så vi stod og så redningsarbejdet på afstand.",
      "Fire ambulancer kørte derfra. Ingen af dem med nogen, der havde overlevet. Jeg havde en uro i maven og en følelse af afmagt. Det var svært at få den smukke aften og det, der skete, til at hænge sammen.",
    ],
  },
  mette: {
    navn: "Mette",
    rolle: "Fængselsbetjent i 20 år",
    titel: "Fanget i frygten",
    tekst: [
      "En uenighed med en indsat blev hurtigt anspændt. Pludselig stod jeg alene, omringet af omkring 15 indsatte. Jeg prøvede at bevare roen, mens pulsen hamrede. Der skete heldigvis ikke noget fysisk, men det var tæt på.",
      "Bagefter blev jeg sygemeldt. Frygten sad i kroppen, især når jeg skulle ind på afdelingen igen. I dag mærker jeg den ikke længere, men jeg husker tydeligt, hvor hurtigt kontrollen kan forsvinde.",
    ],
  },
  ali: {
    navn: "Ali",
    rolle: "Politibetjent i 20 år",
    titel: "Underretningen",
    tekst: [
      "En ung far var omkommet i en ulykke i udlandet, og vi skulle give familien beskeden. Det endte med, at vi måtte fortælle det til flere i familien, inden vi sammen med hans kone kørte hen til deres to små piger.",
      "Pigerne var på alder med mine egne. Da jeg stod foran døren og så deres ansigter, var det, som om jeg så mine egne børn. Opgaven blev pludselig dybt personlig.",
    ],
  },
  louise: {
    navn: "Louise",
    rolle: "Ambulanceredder i 24 år",
    titel: "Da tanken var tom",
    tekst: [
      "Ved Vesterhavet forsøgte vi at genoplive en mand, der var blevet trukket op af vandet. Jeg skulle guide lægehelikopteren ind og stod et øjeblik på afstand og så det hele udefra.",
      "Da han var kørt væk, stod jeg tilbage med en mærkelig tomhed. Der havde været for mange hændelser på kort tid, og jeg var tæt på at føle ligegyldighed. Det skræmte mig. Men det blev også et vendepunkt. Jeg lærte mig selv at kende og lærte, hvor min grænse går.",
    ],
  },
  soeren: {
    navn: "Søren",
    rolle: "Ambulanceredder i 39 år",
    titel: "Ordene blev siddende",
    tekst: [
      "En ung mor var blevet påkørt i et fodgængerfelt. Hun var hårdt kvæstet, men ved bevidsthed, og hun bad om at få sin datter at se. Vi gjorde alt, hvad vi kunne, men hun nåede det ikke.",
      "I situationen var jeg fokuseret på opgaven. Det er sådan, vi beskytter os selv. Men bagefter kom tankerne, og hendes ord blev siddende. I dag kan en tilfældig samtale bringe det hele tilbage.",
    ],
  },
  rasmus: {
    navn: "Rasmus",
    rolle: "Fængselsbetjent i 23 år",
    titel: "Da truslen fik et navn",
    tekst: [
      "En indsat fortalte mig, at han havde fået ordre til at overfalde mig. Mit navn var blevet nævnt. Man tror, man kender risikoen i jobbet, men det er noget helt andet, når truslen bliver personlig.",
      "Bagefter var jeg i konstant beredskab, og frygten fulgte med til og fra arbejde. Jeg fik PTSD og trækker mig stadig fra store forsamlinger. Det har vist mig, hvor vigtigt tid, overskud og opbakning er.",
    ],
  },
  sofie: {
    navn: "Sofie",
    rolle: "Brand og redning i 20 år",
    titel: "Når hverdagen eksploderer",
    tekst: [
      "Det skulle have været en rutineopgave, en brand i skrot og jernaffald. Min kollega var røgdykker, mens jeg stod klar udenfor. Pludselig lød et øredøvende brag, og stykker af jern fløj gennem luften.",
      "Min kollega slap heldigvis uskadt. Men oplevelsen lagde sig som endnu en sten i rygsækken. Vi lærer at håndtere det, men vi glemmer det aldrig.",
    ],
  },
  katrine: {
    navn: "Katrine",
    rolle: "Brand og redning i 20 år",
    titel: "Klar, men uden redskaber",
    tekst: [
      "En mand sad fastklemt efter en arbejdsulykke, og vi havde ikke det udstyr, der skulle til for at få ham fri. Vi måtte vente på hjælp, og tiden føltes uendelig.",
      "At stå klar til at handle uden at kunne gøre noget er noget af det mest magtesløse, jeg har oplevet. Bagefter bør det være en selvfølge at få hjælp til at tale det igennem. Ingen bør stå alene med de billeder.",
    ],
  },
  line: {
    navn: "Line",
    rolle: "Forsvaret",
    titel: "Mit liv gik i stå",
    fiktiv: true,
    tekst: ["Da jeg kom hjem fra udsendelse, gik alle andre videre med deres liv. Jeg stod stille. Jeg mistede lysten til de ting, jeg plejede at holde af.", "Det tog tid at bede om hjælp, men forløbet hos TFDI gav mig en plan og nogen at tale med. Langsomt er tingene begyndt at bevæge sig igen."],
  },
  jonas: {
    navn: "Jonas",
    rolle: "Forsvaret",
    titel: "Da min datter spurgte",
    fiktiv: true,
    tekst: ["Jeg kunne aldrig finde ro og søgte hele tiden det næste kick. En dag spurgte min datter, hvorfor jeg altid var vred. Det ramte mig.", "Jeg tog kontakt til TFDI samme uge. Familien har været med i forløbet, og i dag er der mere ro derhjemme, både for mig og for dem."],
  },
  anders: {
    navn: "Anders",
    rolle: "Sygehus",
    titel: "Den, der skulle hjælpe",
    fiktiv: true,
    tekst: ["Som læge er jeg vant til at være den, andre kommer til. Det var svært at indrømme, at det var mig, der havde brug for hjælp.", "Det hjalp at møde en behandler, der forstod, hvordan hverdagen på et sygehus er. Jeg skulle ikke forklare alt fra bunden."],
  },
  maria: {
    navn: "Maria",
    rolle: "Læge",
    titel: "Jeg kunne ikke slukke for vagten",
    fiktiv: true,
    tekst: ["Selv når jeg havde fri, var hovedet stadig på afdelingen. Jeg tænkte på patienterne og på det, der kunne være gået galt.", "Floating og samtaler har givet mig pauser, hvor kroppen og hovedet kan falde til ro. Jeg har lært at slukke, når jeg går hjem."],
  },
  kristian: {
    navn: "Kristian",
    rolle: "Sygeplejerske",
    titel: "Jeg passede på alle andre",
    fiktiv: true,
    tekst: ["Som sygeplejerske er jeg god til at se, når andre har det svært. Men jeg så ikke mig selv, før kroppen sagde stop.", "Med fysioterapi og samtaler har jeg lært at tage mine egne signaler alvorligt. Jeg passer stadig på andre, men nu også på mig selv."],
  },
  mikkel: {
    navn: "Mikkel",
    rolle: "Sygehus",
    titel: "To år i stilhed",
    fiktiv: true,
    tekst: ["I to år bar jeg rundt på det alene. Jeg var bange for, hvad mine kolleger ville tænke, hvis jeg sagde, at jeg ikke havde det godt.", "Da jeg endelig sagde det højt, mødte jeg forståelse. Jeg ville ønske, jeg havde gjort det meget før."],
  },
};

// POP-UP MED HISTORIEN

const popup = document.querySelector("#historie-popup");
const popupLuk = document.querySelector("#popup-luk");
const popupFoto = document.querySelector("#popup-foto");
const popupNavn = document.querySelector("#popup-navn");
const popupRolle = document.querySelector("#popup-rolle");
const popupTitel = document.querySelector("#popup-titel");
const popupHistorie = document.querySelector("#popup-historie");
const popupKilde = document.querySelector("#popup-kilde");
const aabenKnapper = document.querySelectorAll(".historie-aaben");

// Finder et foto af personen fra et af fotokortene på siden
function findFoto(noegle) {
  const knap = document.querySelector('.historie-kort .historie-aaben[data-historie="' + noegle + '"]');
  if (knap) {
    return knap.closest(".historie-kort").querySelector("img").getAttribute("src");
  }
  return "";
}

// Åbner pop-up'en med den valgte historie
aabenKnapper.forEach(function (knap) {
  knap.addEventListener("click", function () {
    const noegle = knap.dataset.historie;
    const historie = historier[noegle];

    // Stopper, hvis der ikke er en historie til personen endnu
    if (!historie) {
      return;
    }

    popupFoto.src = findFoto(noegle);
    popupNavn.textContent = historie.navn;
    popupRolle.textContent = historie.rolle;
    popupTitel.textContent = historie.titel;

    // Laver et afsnit for hver del af historien
    popupHistorie.innerHTML = "";
    historie.tekst.forEach(function (afsnit) {
      const p = document.createElement("p");
      p.textContent = afsnit;
      popupHistorie.appendChild(p);
    });

    // Viser, om historien er fra bogen eller fiktiv
    if (historie.fiktiv) {
      popupKilde.textContent = "Historien er fiktiv og bruges som eksempel.";
    } else {
      popupKilde.textContent = 'Beretningen er fra bogen "En hverdag i front" (FOA, Politiforbundet, Fængselsforbundet og 3F, 2025) og er gengivet i kort form. Navn og billede er ændret.';
    }

    popup.showModal();
  });
});

// Lukker med krydset
popupLuk.addEventListener("click", function () {
  popup.close();
});

// Lukker, når man klikker uden for boksen
popup.addEventListener("click", function (event) {
  if (event.target === popup) {
    popup.close();
  }
});

/* Beskrivelse af funktioner:
querySelector       Finder et element i HTML
querySelectorAll    Finder alle knapper, der åbner en historie
addEventListener    Lytter efter klik
classList.add       Tilføjer klassen vis-alle, så alle historier vises
hidden              Skjuler knappen, når alle historier er vist
dataset             Læser hvilken historie knappen hører til (data-historie)
closest             Finder det kort, knappen sidder i
textContent         Sætter teksten ind i pop-up'en
createElement       Laver et nyt afsnit til historien
if / else           Vælger kildeteksten ud fra, om historien er fiktiv
appendChild         Sætter afsnittet ind i pop-up'en
showModal           Åbner pop-up'en oven på siden
close               Lukker pop-up'en (Esc-tasten lukker den også)
event.target        Tjekker om man har klikket uden for boksen
*/
