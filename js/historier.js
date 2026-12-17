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
// Historierne med en kilde er fra vores egne interviews.

const historier = {
  julie: {
    navn: "Julie",
    rolle: "Politibetjent i 29 år",
    titel: "Kulden fra havnen",
    tekst: [
      "En kold februaraften faldt en mand i havnen på vej hjem til sin familie. Folk på kajen forventede, at vi sprang i. Jeg tog pistolbæltet af og dykkede ned i det sorte, iskolde vand med min kone i tankerne.",
      "Jeg kunne se ham på bunden, men jeg var for kold til at nå ham. Min kollega fik ham op, men det var for sent. Mange på øen kendte ham. Kulden og stilheden fra vandet tog jeg med mig hjem.",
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
  nadia: {
    navn: "Nadia",
    rolle: "Fængselsbetjent i 20 år",
    titel: "Fanget i frygten",
    tekst: [
      "En uenighed med en indsat blev hurtigt anspændt. Pludselig stod jeg alene, omringet af omkring 15 indsatte. Jeg prøvede at bevare roen, mens pulsen hamrede. Der skete heldigvis ikke noget fysisk, men det var tæt på.",
      "Bagefter blev jeg sygemeldt. Frygten sad i kroppen, især når jeg skulle ind på afdelingen igen. I dag mærker jeg den ikke længere, men jeg husker tydeligt, hvor hurtigt kontrollen kan forsvinde.",
    ],
  },
  hanne: {
    navn: "Hanne",
    rolle: "Politibetjent i 20 år",
    titel: "Underretningen",
    tekst: [
      "En ung far var omkommet i en ulykke i udlandet, og vi skulle give familien beskeden. Det endte med, at vi måtte fortælle det til flere i familien, inden vi sammen med hans kone kørte hen til deres to små piger.",
      "Pigerne var på alder med mine egne. Da jeg stod foran døren og så deres ansigter, var det, som om jeg så mine egne børn. Opgaven blev pludselig dybt personlig.",
    ],
  },
  malik: {
    navn: "Malik",
    rolle: "Fængselsbetjent i 23 år",
    titel: "Da truslen fik et navn",
    tekst: [
      "En indsat fortalte mig, at han havde fået ordre til at overfalde mig. Mit navn var blevet nævnt. Man tror, man kender risikoen i jobbet, men det er noget helt andet, når truslen bliver personlig.",
      "Bagefter var jeg i konstant beredskab, og frygten fulgte med til og fra arbejde. Jeg fik PTSD og trækker mig stadig fra store forsamlinger. Det har vist mig, hvor vigtigt tid, overskud og opbakning er.",
    ],
  },
  sofie: {
    navn: "Sofie",
    rolle: "Brandmand i 20 år",
    titel: "Når hverdagen eksploderer",
    tekst: [
      "Det skulle have været en rutineopgave, en brand i skrot og jernaffald. Min kollega var røgdykker, mens jeg stod klar udenfor. Pludselig lød et øredøvende brag, og stykker af jern fløj gennem luften.",
      "Min kollega slap heldigvis uskadt. Men oplevelsen lagde sig som endnu en sten i rygsækken. Vi lærer at håndtere det, men vi glemmer det aldrig.",
    ],
  },
  rasmus: {
    navn: "Rasmus",
    rolle: "Brandmand i 20 år",
    titel: "Klar, men uden redskaber",
    tekst: [
      "En mand sad fastklemt efter en arbejdsulykke, og vi havde ikke det udstyr, der skulle til for at få ham fri. Vi måtte vente på hjælp, og tiden føltes uendelig.",
      "At stå klar til at handle uden at kunne gøre noget er noget af det mest magtesløse, jeg har oplevet. Bagefter bør det være en selvfølge at få hjælp til at tale det igennem. Ingen bør stå alene med de billeder.",
    ],
  },
  mikkel: {
    navn: "Mikkel",
    rolle: "Politibetjent i knap 10 år",
    titel: "Uden den blå uniform",
    kilde: "Citaterne er fra et interview, vi har lavet i forbindelse med projektet.",
    note: "Billedet er AI-genereret.",
    tekst: [
      "“Da jeg kom hjem, kunne jeg mærke, at der var et eller andet helt galt, men jeg vidste ikke, hvad det var. Jeg tænkte bare, at jeg var træt, fordi jeg ikke havde fået søvn i lang tid og havde været udsat for nogle sindssyge ting uden at kunne slippe speederen.”",
      "“Jeg føler mere, at der er trukket en hætte ned over hovedet på mig, og at jeg konstant er på 80 % energi. Min hjerne får så mange indtryk, at den bliver træt, og så sidder jeg bare i et hjørne som en zombie.”",
      "“Det har været en kamp. Man skal selv råbe op hele vejen, og det er svært, når man i forvejen har det skidt. Det, der gjorde en forskel, var, at nogen rakte ud til mig.”",
      "“Nu skal jeg finde ud af, hvad jeg er for et menneske uden den blå uniform. Det er faktisk okay, at jeg er der i livet, hvor jeg er lige nu.”",
    ],
  },
  soeren: {
    navn: "Søren",
    rolle: "Ambulanceredder i 27 år",
    titel: "Et bål, der ikke skal have mere benzin på",
    kilde: "Citaterne er fra et interview, vi har lavet i forbindelse med projektet.",
    note: "Billedet er AI-genereret.",
    tekst: [
      "“Fire timer senere var vi på vej i ambulance til Tisvildeleje til en, der var druknet. Det var min første dag i Falck. Man skulle være lidt en hård hund for at være i branchen.”",
      "“Jeg tænkte egentlig bare, at jeg blev mere hård i filten – og så begyndte jeg at undgå. Det er ikke tilfredsstillende, når man har ondt i maven, når man skal sætte sig ind i sit arbejdsredskab.”",
      "“Jeg tror, det, der gjorde, at de tog det seriøst, var, at jeg brød grædende sammen til et møde. Jeg fik EMDR-terapi, og det hjalp mig rigtig, rigtig meget.”",
      "“Jeg var nødt til at acceptere, at jeg nok var en blødere mand, end jeg havde forventet. Men det bekom mig egentlig godt. I dag har jeg det godt med at være den, jeg er.”",
    ],
  },
  morten: {
    navn: "Morten",
    rolle: "Ambulanceredder siden han var 21 år",
    titel: "Arbejdet har en pris",
    kilde: "Citaterne er fra et interview, vi har lavet i forbindelse med projektet.",
    note: "Navnet er ændret, og billedet er AI-genereret.",
    tekst: [
      "“Da jeg startede som elev, var kulturen meget anderledes. Dengang var holdningen nærmest, at hvis man ikke kunne klare de oplevelser, man blev udsat for, så var man måske ikke egnet til jobbet. Det var ikke noget, man talte om.”",
      "“Jeg er blevet væsentligt mere introvert med tiden. Arbejdet tager noget fra én, som man ikke altid får igen.”",
      "“Mange af os har oplevet at høre alarmtonen, selvom vi har fri. Jeg har også oplevet at vågne om natten, fordi jeg troede, jeg havde hørt alarmen.”",
      "“Jeg har oplevet situationer, hvor både jeg og min makker har været så påvirkede, at vi har været nødt til at holde ind til siden og tage en pause. Vi har hjulpet hinanden og talt om det undervejs.”",
    ],
  },
  kamilla: {
    navn: "Kamilla",
    rolle: "Ambulanceredder i 10 år",
    titel: "Bag diagnosen",
    kilde: "Citaterne er fra Kamillas videointerview. Se hele videoen ovenover.",
    note: "Billedet er AI-genereret.",
    tekst: [
      "“Mit navn er Kamilla, og jeg er 33 år gammel. Jeg kørte ambulance i 10 år. Der stoppede jeg og fratrådte min stilling som ambulanceredder, fordi jeg fik diagnosen PTSD. Så jeg har gået med de symptomer i lang tid uden at vide, hvad det var.”",
      "“Jeg har haft et ret voldsomt overfald på mit arbejde, hvor vi bliver overfaldet af en psykotisk patient. Jeg har aldrig været så bange i mit liv og måtte flytte hjem til mine forældre for en periode. Jeg kunne ikke være alene. Jeg kunne ikke komme ud ad en dør.”",
      "“Lyden fra vores radioer er en vis frekvens, og den frekvens kan godt være på noget musik eller på en eller anden tone. Så når man også bare går ude i et supermarked, eller hvis man sidder og ser et eller andet program i tv, så kan den trigge den følelse.”",
      "“Jeg fik også at vide, om det her fag nu var noget for mig. Hvis du ikke kan klare mosten, så er det nok ikke et fag for dig. Og det gør jo også, at folk ikke åbner op.”",
      "“Så det skal virkelig være specialiserede psykologer, som forstår traumer, og som forstår krisepsykologi. Så kom jeg til en krisepsykolog, og hun var super dygtig og hjalp mig med at kunne komme ud af døren igen.”",
      "“Jeg kørte hjem derfra. Jeg ringede min mor op og var bare sådan: Mor, jeg kan ikke køre ambulance.”",
      "“Jeg tror på, at PTSD ikke er noget, vi skal være bange for. Det kan være en tilstand, men jo før vi gør noget ved det, jo nemmere kan vi også komme godt videre. Så håber jeg, at der er nogen, der kan genkende det. At de ved, at vi i hvert fald er to, der har det sådan her, og mange, mange flere.”",
    ],
  },
  maria: {
    navn: "Maria",
    rolle: "Sygeplejerske",
    titel: "En usynlig kamp",
    kilde: "Citaterne er fra et interview, vi har lavet i forbindelse med projektet.",
    note: "Navnet er ændret, og billedet er AI-genereret.",
    tekst: [
      "“Min hverdag med PTSD er som at leve med et alarmsystem i kroppen, der ikke altid forstår, at faren er forbi.”",
      "“I starten fik jeg behandling for angst. Jeg troede, at der var noget helt galt med mig, men jeg kunne ikke sætte ord på, hvad der skete.”",
      "“En god dag betyder ikke, at jeg er blevet rask. Et smil betyder ikke, at jeg ikke lider.”",
      "“Samtalerne med psykologen var meget vigtige for mig.”",
    ],
  },
  steffen: {
    navn: "Steffen",
    rolle: "Veteran med 19 års tjeneste",
    titel: "Rust på en bil",
    kilde: "Teksten er skrevet ud fra vores samtale med Steffen fra TFDI's bestyrelse.",
    note: "Billedet er AI-genereret.",
    tekst: [
      "Steffen har 19 års tjeneste i Forsvaret og har været udsendt flere gange. Han blev erklæret behandlingsresistent i Danmark og måtte til udlandet for at få den rette hjælp. I dag sidder han i TFDI's bestyrelse.",
      "Han sammenligner en belastning med rust på en bil. Tørrer man den af i tide, kan bulen rettes, og bilen kan køre videre. Står den i garagen i 19 år, kører den ikke igen.",
    ],
  },
  henrik: {
    navn: "Henrik",
    rolle: "Fængselsbetjent i 23 år",
    titel: "Flammerne i cellen",
    tekst: [
      "“Jeg reagerer stadig på lugten af røg og synet af flammer. Det bringer mig direkte tilbage til den celle, til lydene og varmen.”",
    ],
  },
  anna: {
    navn: "Anna",
    rolle: "Brandmand i 7 år",
    titel: "Pigen med de lyserøde sko",
    tekst: [
      "“Jeg husker kun de lyserøde sko. Hun var et barn, og det kunne lige så godt have været min egen datter.”",
    ],
  },
  louise: {
    navn: "Louise",
    rolle: "Ambulanceredder i 24 år",
    titel: "Den lille dreng på familiecentret",
    tekst: [
      "“Da indsatsen var overstået, ramte stilheden hårdt.”",
    ],
  },
  bo: {
    navn: "Bo",
    rolle: "Fængselsbetjent i 31 år",
    titel: "Stop med de lyserøde glansbilleder",
    tekst: [
      "“Virkeligheden er ikke lyserød. Den er brutal, og den kan ændre et menneske på et øjeblik.”",
    ],
  },
  mette: {
    navn: "Mette",
    rolle: "Fængselsbetjent i 20 år",
    titel: "Når volden koger over",
    tekst: [
      "“I en periode kunne jeg stadig høre den indsattes skrig for mig, som et ekko fra hændelsen.”",
    ],
  },
  katrine: {
    navn: "Katrine",
    rolle: "Brandmand i 20 år",
    titel: "Når alt brænder på én gang",
    tekst: [
      "“Vi kæmpede for at skabe overblik, men situationen ændrede sig konstant.”",
    ],
  },
  line: {
    navn: "Line",
    rolle: "Soldat",
    titel: "Et svar fra vores spørgeskema",
    kilde: "Citatet er et anonymt svar fra vores spørgeskema blandt frontpersonale.",
    note: "Navnet er tilføjet, og billedet er AI-genereret.",
    tekst: [
      "“Ikke alle sår er synlige.”",
    ],
  },
  jesper: {
    navn: "Jesper",
    rolle: "Sygeplejerske",
    titel: "Et svar fra vores spørgeskema",
    kilde: "Citatet er et anonymt svar fra vores spørgeskema blandt frontpersonale.",
    note: "Navnet er tilføjet, og billedet er AI-genereret.",
    tekst: [
      "“Det step er svært at tage, men så snart man har gjort det, bliver det nemmere.”",
    ],
  },
  lene: {
    navn: "Lene",
    rolle: "Læge",
    titel: "Et svar fra vores spørgeskema",
    kilde: "Citatet er et anonymt svar fra vores spørgeskema blandt frontpersonale.",
    note: "Navnet er tilføjet, og billedet er AI-genereret.",
    tekst: [
      "“Jeg ville ønske, at PTSD var lige så synligt som enhver anden somatisk sygdom.”",
    ],
  },
  jonas: {
    navn: "Jonas",
    rolle: "Soldat",
    titel: "Et svar fra vores spørgeskema",
    kilde: "Citatet er et anonymt svar fra vores spørgeskema blandt frontpersonale.",
    note: "Navnet er tilføjet, og billedet er AI-genereret.",
    tekst: [
      "“At man er lige så stærk som alle andre, man er bare blevet ramt hårdt.”",
    ],
  },
  anders: {
    navn: "Anders",
    rolle: "Sygeplejerske",
    titel: "Et svar fra vores spørgeskema",
    kilde: "Citatet er et anonymt svar fra vores spørgeskema blandt frontpersonale.",
    note: "Navnet er tilføjet, og billedet er AI-genereret.",
    tekst: [
      "“Bliv ved, det hjælper og bliver bedre.”",
    ],
  },
  signe: {
    navn: "Signe",
    rolle: "Sygeplejerske",
    titel: "Et svar fra vores spørgeskema",
    kilde: "Citatet er et anonymt svar fra vores spørgeskema blandt frontpersonale.",
    note: "Navnet er tilføjet, og billedet er AI-genereret.",
    tekst: [
      "“At man godt kan leve med det og kan få det bedre.”",
    ],
  },
  eva: {
    navn: "Eva",
    rolle: "Læge",
    titel: "Et svar fra vores spørgeskema",
    kilde: "Citatet er et anonymt svar fra vores spørgeskema blandt frontpersonale.",
    note: "Navnet er tilføjet, og billedet er AI-genereret.",
    tekst: [
      "“Vi taler åbent om risikoen, men taler ikke om det, når vi bliver ramt.”",
    ],
  },
  kenneth: {
    navn: "Kenneth",
    rolle: "Læge",
    titel: "Et svar fra vores spørgeskema",
    kilde: "Citatet er et anonymt svar fra vores spørgeskema blandt frontpersonale.",
    note: "Navnet er tilføjet, og billedet er AI-genereret.",
    tekst: [
      "“Sænk paraderne – ræk ud.”",
    ],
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
const popupNote = document.querySelector("#popup-note");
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

    // Viser, om historien er fra bogen eller fra vores egne interviews
    if (historie.kilde) {
      popupKilde.textContent = historie.kilde;
    } else {
      popupKilde.textContent = 'Beretningen er fra bogen "En hverdag i front" (FOA, Politiforbundet, Fængselsforbundet og 3F, 2025) og er gengivet i kort form.';
    }

    // Lille note om navn og billede
    popupNote.textContent = historie.note || "Navnet er ændret, og billedet er AI-genereret.";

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
if / else           Vælger kildeteksten ud fra, om historien er fra bogen eller et interview
appendChild         Sætter afsnittet ind i pop-up'en
showModal           Åbner pop-up'en oven på siden
close               Lukker pop-up'en (Esc-tasten lukker den også)
event.target        Tjekker om man har klikket uden for boksen
*/
