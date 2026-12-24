const buttons = document.querySelectorAll(".destination-filters button");
const cards = document.querySelectorAll(".destinations-grid article");

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    const filter = button.dataset.filter;

    cards.forEach((card) => {
      const category = card.querySelector(".destination-category")
        .textContent.trim().toLowerCase();

      card.hidden = filter !== "all" && category !== filter;
    });

    buttons.forEach((item) => {
      item.setAttribute("aria-pressed", String(item === button));
    });
  });
});
const destinationIds = ["ksamil", "theth", "prizren", "ulqin", "rugove", "tetove"];

function updateFavoritesCount() {
  const count = destinationIds.reduce((total, id) => {
    const isFavorite = localStorage.getItem(`${id}-preferuar`) === "true";
    return total + (isFavorite ? 1 : 0);
  }, 0);

  document.querySelector("#favorites-count").textContent =
    `Saved destinations: ${count}`;
}

window.addEventListener("pageshow", updateFavoritesCount);
