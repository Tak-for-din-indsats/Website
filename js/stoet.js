// ================================================
// TFDI — stoet.js
// Donationsboksen: vælg månedligt eller én gang
// og et beløb. Teksten på knappen skifter med.
// ================================================

const frekvensKnapper = document.querySelectorAll(".frekvens-knap");
const beloebKnapper = document.querySelectorAll(".beloeb-knap");
const donationKnap = document.getElementById("donation-knap");

let frekvens = "månedligt";
let beloeb = "200";

// Opdaterer teksten på den orange knap
function opdaterKnap() {
  donationKnap.textContent = "Doner " + beloeb + " kr. " + frekvens;
}

// Markerer den valgte knap i en gruppe
function vaelgKnap(knapper, valgt) {
  knapper.forEach(function (knap) {
    const erValgt = knap === valgt;
    knap.classList.toggle("aktiv", erValgt);
    knap.setAttribute("aria-pressed", erValgt);
  });
}

frekvensKnapper.forEach(function (knap) {
  knap.addEventListener("click", function () {
    frekvens = knap.dataset.frekvens;
    vaelgKnap(frekvensKnapper, knap);
    opdaterKnap();
  });
});

beloebKnapper.forEach(function (knap) {
  knap.addEventListener("click", function () {
    beloeb = knap.dataset.beloeb;
    vaelgKnap(beloebKnapper, knap);
    opdaterKnap();
  });
});
