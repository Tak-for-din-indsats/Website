// BURGERMENU

const menuButton = document.querySelector("#menu-button");
const burgerNavigation = document.querySelector("#burger-navigation");

// Åbn og luk burgermenuen
menuButton.addEventListener("click", function () {
  /* Lytter efter klik på burgermenuen */
  burgerNavigation.classList.toggle("active");

  // Opdaterer knappens tilstand
  const isOpen = burgerNavigation.classList.contains("active");

  menuButton.setAttribute("aria-expanded", isOpen);

  // Opdaterer beskrivelsen til skærmlæsere
  menuButton.setAttribute("aria-label", isOpen ? "Luk menu" : "Åbn menu");
});

// =========================================
// CITATKARRUSEL – FORSIDE
// =========================================

const quotes = [
  {
    text: "Til sidst kunne jeg ikke genkende mig selv.",
    author: "Søren, Ambulanceredder",
  },
  {
    text: "Det var først, da jeg rakte ud, at jeg forstod, hvor meget jeg havde brug for hjælp.",
    author: "Mikkel, Politibetjent",
  },
  {
    text: "Man skal ikke vente, til det hele vælter.",
    author: "Lars, Brandmand",
  },
  {
    text: "Det er okay at bede om hjælp. Det gør dig ikke mindre stærk.",
    author: "Anders, Soldat",
  },
];

const quoteText = document.querySelector(".quote-text");
const quoteAuthor = document.querySelector(".quote-author");
const quoteDots = document.querySelectorAll(".quote-dot");

let currentQuote = 0;

function showQuote(index) {
  // Stopper, hvis siden ikke har citatkarrusellen
  if (!quoteText) return;

  quoteText.textContent = quotes[index].text;
  quoteAuthor.textContent = quotes[index].author;

  quoteDots.forEach((dot, i) => {
    dot.classList.toggle("active", i === index);

    if (i === index) {
      dot.setAttribute("aria-current", "true");
    } else {
      dot.removeAttribute("aria-current");
    }
  });

  currentQuote = index;
}

// Klik på prikkerne
quoteDots.forEach((dot, index) => {
  dot.addEventListener("click", () => {
    showQuote(index);
  });
});

// Automatisk skift hvert 8. sekund
setInterval(() => {
  const nextQuote = (currentQuote + 1) % quotes.length;
  showQuote(nextQuote);
}, 5000);

/* Beskrivelse af funktioner:
querySelector       Finder burgermenu-knappen og navigationen i HTML
addEventListener   Lytter efter klik på burgermenuen
classList.toggle   Tilføjer eller fjerner klassen active
classList.contains  Undersøger, om menuen er åben
setAttribute        Opdaterer knappens tilstand og beskrivelse
*/
