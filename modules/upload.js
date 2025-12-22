import { State } from "./state.js";
import { DOM } from "./dom.js";
import { createImageCard } from "./gallery.js";
import { updatePreview } from "./preview.js";

export function initUpload() {
  DOM.addBtn.addEventListener("click", () => {
    const name = DOM.imageName.value.trim();
    const file = DOM.imageFile.files[0];
    if (name && file) {
      const src = URL.createObjectURL(file);
      const newImg = { name, src };
      State.images.unshift(newImg);
      const newArticle = createImageCard(newImg, 0);
      DOM.imagesList.insertBefore(newArticle, DOM.imagesList.firstChild);
      State.displayedImages.unshift(newImg);

      if (State.activeIndex >= 0) {
        State.activeIndex += 1;
      }

      const allCards = document.querySelectorAll(".image");
      allCards.forEach((el, idx) => {
        el.dataset.index = idx.toString();
      });

      if (State.activeIndex >= 0 && State.activeIndex < allCards.length) {
        allCards.forEach((card) => card.classList.remove("active"));
        const activeCard = document.querySelector(
          `[data-index="${State.activeIndex}"]`
        );
        if (activeCard) {
          activeCard.classList.add("active");
        }
        updatePreview();
      }

      DOM.imageName.value = "";
      DOM.imageFile.value = "";
    }
  });
}


