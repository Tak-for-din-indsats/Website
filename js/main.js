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

/* Beskrivelse af funktioner:
querySelector       Finder burgermenu-knappen og navigationen i HTML
addEventListener   Lytter efter klik på burgermenuen
classList.toggle   Tilføjer eller fjerner klassen active
classList.contains  Undersøger, om menuen er åben
setAttribute        Opdaterer knappens tilstand og beskrivelse
*/
