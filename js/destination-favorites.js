document.querySelectorAll("[data-preferuar]").forEach((button) => {
  const storageKey = `${button.dataset.preferuar}-preferuar`;

  function updateButton() {
    const saved = localStorage.getItem(storageKey) === "true";
    button.setAttribute("aria-pressed", String(saved));
    button.textContent = saved ? "♥ Saved to favorites" : "♡ Add to favorites";
  }

  button.addEventListener("click", () => {
    const saved = localStorage.getItem(storageKey) === "true";
    localStorage.setItem(storageKey, String(!saved));
    updateButton();
  });

  updateButton();
  window.addEventListener("pageshow", updateButton);
});
