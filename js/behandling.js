// LÆS MERE PÅ BEHANDLINGSKORTENE

const laesMereKnapper = document.querySelectorAll(".laes-mere-knap");

// Fold kortet ud og ind
laesMereKnapper.forEach(function (knap) {
  knap.addEventListener("click", function () {
    /* Finder kortet og den lange tekst, som knappen styrer */
    const kort = knap.closest(".behandling-card");
    const langTekst = document.querySelector("#" + knap.getAttribute("aria-controls"));

    // Undersøger, om kortet er åbent
    const erAaben = knap.getAttribute("aria-expanded") === "true";

    // Skifter mellem åben og lukket
    langTekst.hidden = erAaben;
    kort.classList.toggle("aaben", !erAaben);
    knap.setAttribute("aria-expanded", !erAaben);
    knap.textContent = erAaben ? "Læs mere +" : "Vis mindre −";
  });
});

/* Beskrivelse af funktioner:
querySelectorAll    Finder alle "Læs mere"-knapper i HTML
forEach             Gennemgår knapperne én ad gangen
addEventListener    Lytter efter klik på knappen
closest             Finder det kort, knappen sidder i
getAttribute        Læser, om kortet er åbent, og hvilken tekst knappen styrer
hidden              Viser eller skjuler den lange tekst
classList.toggle    Tilføjer eller fjerner klassen aaben på kortet
setAttribute        Opdaterer knappens tilstand til skærmlæsere
textContent         Skifter mellem "Læs mere +" og "Vis mindre −"
*/
