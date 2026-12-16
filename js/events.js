// ================================================
// TFDI — events.js
// Pilene under kortene bladrer ét kort frem
// eller tilbage, når der er flere end fire.
// ================================================

const pilKnapper = document.querySelectorAll(".nyt-pil-knap");

pilKnapper.forEach(function (knap) {
  knap.addEventListener("click", function () {
    const liste = document.getElementById(knap.dataset.maal);
    const kort = liste.querySelector(".nyt-kort");
    const afstand = kort.offsetWidth + 24; // kortets bredde + mellemrummet
    const retning = Number(knap.dataset.retning);

    liste.scrollBy({ left: afstand * retning, behavior: "smooth" });
  });
});
