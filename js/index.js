document.querySelectorAll(".stories-section").forEach((section) => {
  const track = section.querySelector(".stories-list");
  const dotsContainer = section.querySelector(".stories-dots");
  const prevButton = section.querySelector(".stories-prev");
  const nextButton = section.querySelector(".stories-next");

  if (!track || !dotsContainer || !prevButton || !nextButton) return;

  function getPageCount() {
    return Math.max(1, Math.round((track.scrollWidth - track.clientWidth) / track.clientWidth) + 1);
  }

  function updateNavigation() {
    const maxPage = getPageCount() - 1;
    const currentPage = Math.min(maxPage, Math.round(track.scrollLeft / track.clientWidth));

    dotsContainer.querySelectorAll(".stories-dot").forEach((dot, i) => {
      dot.classList.toggle("active", i === currentPage);
      dot.setAttribute("aria-current", i === currentPage ? "true" : "false");
    });

    prevButton.disabled = currentPage === 0;
    nextButton.disabled = currentPage === maxPage;
  }

  function createDots() {
    dotsContainer.innerHTML = "";

    for (let i = 0; i < getPageCount(); i++) {
      const dot = document.createElement("button");
      dot.type = "button";
      dot.className = "stories-dot";
      dot.setAttribute("aria-label", `Gå til side ${i + 1}`);

      dot.addEventListener("click", () => {
        track.scrollTo({
          left: i * track.clientWidth,
          behavior: "smooth",
        });
      });

      dotsContainer.appendChild(dot);
    }

    updateNavigation();
  }

  prevButton.addEventListener("click", () => {
    track.scrollBy({ left: -track.clientWidth, behavior: "smooth" });
  });

  nextButton.addEventListener("click", () => {
    track.scrollBy({ left: track.clientWidth, behavior: "smooth" });
  });

  track.addEventListener("scroll", updateNavigation);
  window.addEventListener("resize", createDots);

  createDots();
});

// Pilene under kommende events bladrer fire kort frem eller tilbage
const eventsListe = document.querySelector(".events-list");
const eventsForrige = document.querySelector(".events-prev");
const eventsNaeste = document.querySelector(".events-next");

if (eventsListe && eventsForrige && eventsNaeste) {
  function opdaterEventsPile() {
    const maks = eventsListe.scrollWidth - eventsListe.clientWidth;
    eventsForrige.disabled = eventsListe.scrollLeft <= 1;
    eventsNaeste.disabled = eventsListe.scrollLeft >= maks - 1;
  }

  eventsForrige.addEventListener("click", () => {
    eventsListe.scrollBy({ left: -eventsListe.clientWidth, behavior: "smooth" });
  });

  eventsNaeste.addEventListener("click", () => {
    eventsListe.scrollBy({ left: eventsListe.clientWidth, behavior: "smooth" });
  });

  eventsListe.addEventListener("scroll", opdaterEventsPile);
  window.addEventListener("resize", opdaterEventsPile);
  opdaterEventsPile();
}
