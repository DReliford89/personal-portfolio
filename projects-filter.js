// Project filter: buttons update the visible project cards without reloading.
const filterButtons = document.querySelectorAll(".filter-button");
const projectCards = document.querySelectorAll(".project-card");
const filterStatus = document.querySelector("#filter-status");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedFilter = button.dataset.filter;
    let visibleCount = 0;

    filterButtons.forEach((filterButton) => {
      filterButton.setAttribute(
        "aria-pressed",
        String(filterButton === button)
      );
    });

    projectCards.forEach((card) => {
      const shouldShow =
        selectedFilter === "all" ||
        card.dataset.category === selectedFilter;

      card.hidden = !shouldShow;

      if (shouldShow) {
        visibleCount += 1;
      }
    });

    const filterName = button.textContent.trim();
    filterStatus.textContent =
      selectedFilter === "all"
        ? `Showing all ${visibleCount} projects.`
        : `Showing ${visibleCount} project(s) in ${filterName}.`;
  });
});
