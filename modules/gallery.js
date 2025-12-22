import { State } from "./state.js";
import { DOM } from "./dom.js";
import { setActive } from "./preview.js";

export function createImageCard(imgData, index) {
  const article = document.createElement("article");
  article.className = "image";
  article.draggable = true;
  article.dataset.index = index.toString();

  article.addEventListener("click", (e) => {
    if (e.target.tagName === "IMG" || e.target.tagName === "P") {
      const currentIndex = parseInt(article.dataset.index, 10);
      setActive(currentIndex);
    }
  });

  article.addEventListener("dragstart", (e) => {
    const currentIndex = article.dataset.index;
    e.dataTransfer.setData("text/plain", currentIndex);
    DOM.dragInfo.textContent = `X: ${Math.round(
      e.clientX
    )}, Y: ${Math.round(e.clientY)}`;
    DOM.dragInfo.style.display = "block";
    document.addEventListener("mousemove", updateDragInfo);
  });

  article.addEventListener("dragend", () => {
    document.removeEventListener("mousemove", updateDragInfo);
    DOM.dragInfo.style.display = "none";
    DOM.preview.classList.remove("drop-zone");
  });

  const figure = document.createElement("figure");
  const img = document.createElement("img");
  img.src = imgData.src;
  img.alt = imgData.name;
  img.loading = "lazy";
  const figcaption = document.createElement("figcaption");
  const p = document.createElement("p");
  p.className = "name";
  p.textContent = imgData.name;
  figcaption.appendChild(p);
  figure.appendChild(img);
  figure.appendChild(figcaption);
  article.appendChild(figure);

  return article;
}

function setupObserver(lastElement) {
  if (State.observer) {
    State.observer.disconnect();
  }
  State.observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        loadImages();
      }
    },
    { threshold: 0.1 }
  );

  State.observer.observe(lastElement);
}

export function loadImages() {
  const start = State.displayedImages.length;
  const end = Math.min(start + State.loadBatch, State.images.length);
  let lastArticle = null;
  for (let i = start; i < end; i++) {
    const imgData = State.images[i];
    const article = createImageCard(imgData, i);
    DOM.imagesList.appendChild(article);
    State.displayedImages.push(imgData);
    lastArticle = article;
  }
  if (end < State.images.length && lastArticle) {
    setupObserver(lastArticle);
  }
}

function updateDragInfo(e) {
  DOM.dragInfo.textContent = `X: ${Math.round(e.clientX)}, Y: ${Math.round(
    e.clientY
  )}`;
}

function checkEndOfList() {
  if (
    State.displayedImages.length === State.images.length &&
    DOM.gallery.scrollTop + DOM.gallery.clientHeight >=
      DOM.gallery.scrollHeight - 1
  ) {
    DOM.backToTop.style.display = "block";
  } else {
    DOM.backToTop.style.display = "none";
  }
}

export function initGallery() {
  DOM.gallery.addEventListener("scroll", checkEndOfList);

  DOM.backToTop.addEventListener("click", () => {
    DOM.gallery.scrollTo({ top: 0, behavior: "smooth" });
  });

  loadImages();
  checkEndOfList();

  DOM.gallery.style.flex = "3";
  DOM.preview.style.flex = "2";
}


