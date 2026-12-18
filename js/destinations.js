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
