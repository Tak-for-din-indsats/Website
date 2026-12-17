document.querySelectorAll(".stories-section").forEach((section) => {
  const track = section.querySelector(".stories-list");
  const dotsContainer = section.querySelector(".stories-dots");
  const prevButton = section.querySelector(".stories-prev");
  const nextButton = section.querySelector(".stories-next");

  if (!track || !dotsContainer || !prevButton || !nextButton) return;

  function getPageCount() {
    return Math.max(1, Math.ceil((track.scrollWidth - track.clientWidth) / track.clientWidth) + 1);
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
