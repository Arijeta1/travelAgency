const initializeStoryToggle = () => {
  const storyButton = document.querySelector("#story-button");
  const storyDetails = document.querySelector("#story-details");
  const storyLabel = storyButton?.querySelector("[data-story-label]");

  if (!storyButton || !storyDetails || !storyLabel) {
    return;
  }

  storyDetails.hidden = true;
  storyButton.hidden = false;

  storyButton.addEventListener("click", () => {
    const isOpen = storyButton.getAttribute("aria-expanded") === "true";

    storyButton.setAttribute("aria-expanded", String(!isOpen));
    storyDetails.hidden = isOpen;
    storyLabel.textContent = isOpen ? "Read our story" : "Close our story";
  });
};

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", initializeStoryToggle, { once: true });
} else {
  initializeStoryToggle();
}
