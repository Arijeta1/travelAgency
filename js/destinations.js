const savedButton = document.querySelector("#favorites-count");
const emptyMessage = document.querySelector("#favorites-empty");
const buttons = document.querySelectorAll(".destination-filters button, #favorites-count");
const cards = Array.from(document.querySelectorAll(".destinations-grid article"), (card) => {
  const href = card.querySelector("h2 a").getAttribute("href");
  const id = href.replace(/\.html$/, "");
  const category = card.querySelector(".destination-category").textContent.trim().toLowerCase();

  return { card, category, storageKey: `${id}-preferuar` };
});

let selectedFilter = "all";

function updateCatalog() {
  const savedCards = new Set(cards.filter(({ storageKey }) => localStorage.getItem(storageKey) === "true"));
  const count = cards.reduce((total, destination) => total + (savedCards.has(destination) ? 1 : 0), 0);

  savedButton.textContent = `Saved destinations: ${count}`;
  emptyMessage.hidden = selectedFilter !== "saved" || count > 0;

  cards.forEach((destination) => {
    const matches = selectedFilter === "saved"
      ? savedCards.has(destination)
      : selectedFilter === "all" || destination.category === selectedFilter;
    destination.card.hidden = !matches;
  });

  buttons.forEach((button) => {
    button.setAttribute("aria-pressed", String(button.dataset.filter === selectedFilter));
  });
}

buttons.forEach((button) => {
  button.addEventListener("click", () => {
    selectedFilter = button.dataset.filter;
    updateCatalog();
  });
});

updateCatalog();
window.addEventListener("pageshow", updateCatalog);
