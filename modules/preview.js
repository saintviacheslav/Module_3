import { State } from "./state.js";
import { DOM } from "./dom.js";

function updateNavButtons() {
  DOM.prevBtn.disabled = State.activeIndex <= 0;
  DOM.nextBtn.disabled = State.activeIndex >= State.displayedImages.length - 1;
}

export function setActive(index) {
  document
    .querySelectorAll(".image")
    .forEach((el) => el.classList.remove("active"));
  const newActive = document.querySelector(`[data-index="${index}"]`);
  if (newActive) {
    newActive.classList.add("active");
  }
  State.activeIndex = index;
  updatePreview();
}

export function updatePreview() {
  const previewImg = DOM.preview.querySelector("img");
  if (
    State.activeIndex >= 0 &&
    State.activeIndex < State.displayedImages.length
  ) {
    const imgData = State.displayedImages[State.activeIndex];
    if (!previewImg) {
      const img = document.createElement("img");
      DOM.preview.appendChild(img);
    }
    DOM.preview.querySelector("img").src = imgData.src;
    DOM.preview.querySelector("img").alt = imgData.name;
    DOM.closeBtn.style.display = "block";
    document.querySelector(".nav-buttons").style.display = "flex";
    updateNavButtons();
  } else {
    if (previewImg) {
      previewImg.remove();
    }
    DOM.closeBtn.style.display = "none";
    document.querySelector(".nav-buttons").style.display = "none";
  }
}

export function prevImage() {
  if (State.activeIndex > 0) {
    setActive(State.activeIndex - 1);
  }
}

export function nextImage() {
  if (State.activeIndex < State.displayedImages.length - 1) {
    setActive(State.activeIndex + 1);
  }
}

export function initPreview() {
  DOM.closeBtn.addEventListener("click", () => {
    setActive(-1);
  });

  DOM.prevBtn.addEventListener("click", prevImage);
  DOM.nextBtn.addEventListener("click", nextImage);

  document.addEventListener("keydown", (e) => {
    if (
      State.activeIndex >= 0 &&
      (e.key === "ArrowLeft" || e.key === "ArrowRight")
    ) {
      e.preventDefault();
      if (e.key === "ArrowLeft") prevImage();
      else nextImage();
    }
  });

  DOM.preview.addEventListener("dragover", (e) => {
    e.preventDefault();
    DOM.preview.classList.add("drop-zone");
  });

  DOM.preview.addEventListener("dragleave", () => {
    DOM.preview.classList.remove("drop-zone");
  });

  DOM.preview.addEventListener("drop", (e) => {
    e.preventDefault();
    const indexStr = e.dataTransfer.getData("text/plain");
    const index = parseInt(indexStr, 10);
    if (!isNaN(index)) {
      setActive(index);
    }
    DOM.preview.classList.remove("drop-zone");
  });
}
