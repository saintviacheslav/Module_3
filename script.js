let images = [];
for (let i = 1; i <= 30; i++) {
  const name = `Image ${i}`;
  const src = `https://picsum.photos/id/${i * 3}/150/150`;
  images.push({ name, src });
}

let displayedImages = [];
let loadBatch = 6;
let activeIndex = -1;
let isResizing = false;
let startX = 0;
let startWidth = 0;
let observer = null;

const gallery = document.getElementById("gallery");
const imagesList = document.getElementById("imagesList");
const preview = document.getElementById("preview");
const closeBtn = document.getElementById("closeBtn");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const backToTop = document.getElementById("backToTop");
const dragInfo = document.getElementById("dragInfo");
const resizer = document.getElementById("resizer");
const addBtn = document.getElementById("addBtn");
const imageName = document.getElementById("imageName");
const imageFile = document.getElementById("imageFile");

function loadImages() {
  const start = displayedImages.length;
  const end = Math.min(start + loadBatch, images.length);
  let lastArticle = null;
  for (let i = start; i < end; i++) {
    const imgData = images[i];
    const article = createImageCard(imgData, i);
    imagesList.appendChild(article);
    displayedImages.push(imgData);
    lastArticle = article;
  }
  if (end < images.length && lastArticle) {
    setupObserver(lastArticle);
  }
}

function createImageCard(imgData, index) {
  const article = document.createElement("article");
  article.className = "image";
  article.draggable = true;
  article.dataset.index = index.toString();

  article.addEventListener("click", (e) => {
    const currentIndex = parseInt(article.dataset.index);
    setActive(currentIndex);
  });

  article.addEventListener("dragstart", (e) => {
    const currentIndex = article.dataset.index;
    e.dataTransfer.setData("text/plain", currentIndex);
    dragInfo.style.display = "block";
    dragInfo.textContent = `X: ${Math.round(e.clientX)}, Y: ${Math.round(e.clientY)}`;
    document.addEventListener("mousemove", updateDragInfo);
  });

  article.addEventListener("dragend", () => {
    document.removeEventListener("mousemove", updateDragInfo);
    dragInfo.style.display = "none";
    preview.classList.remove("drop-zone");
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
  if (observer) {
    observer.disconnect();
  }
  observer = new IntersectionObserver(
    (entries) => {
      if (entries[0].isIntersecting) {
        loadImages();
      }
    },
    { threshold: 0.1 }
  );

  observer.observe(lastElement);
}

function setActive(index) {
  document
    .querySelectorAll(".image")
    .forEach((el) => el.classList.remove("active"));
  const newActive = document.querySelector(`[data-index="${index}"]`);
  if (newActive) {
    newActive.classList.add("active");
  }
  activeIndex = index;
  updatePreview();
}

function updatePreview() {
  const previewImg = preview.querySelector("img");
  if (activeIndex >= 0 && activeIndex < images.length) {
    const imgData = images[activeIndex];
    if (!previewImg) {
      const img = document.createElement("img");
      preview.appendChild(img);
    }
    preview.querySelector("img").src = imgData.src;
    preview.querySelector("img").alt = imgData.name;
    closeBtn.style.display = "block";
    document.querySelector(".nav-buttons").style.display = "flex";
    updateNavButtons();
  } else {
    if (previewImg) {
      previewImg.remove();
    }
    closeBtn.style.display = "none";
    document.querySelector(".nav-buttons").style.display = "none";
  }
}

function updateNavButtons() {
  prevBtn.disabled = activeIndex <= 0;
  nextBtn.disabled = activeIndex >= images.length - 1;
}

function prevImage() {
  if (activeIndex > 0) {
    setActive(activeIndex - 1);
  }
}

function nextImage() {
  if (activeIndex < images.length - 1) {
    setActive(activeIndex + 1);
  }
}

closeBtn.addEventListener("click", () => {
  setActive(-1);
});

prevBtn.addEventListener("click", prevImage);
nextBtn.addEventListener("click", nextImage);

document.addEventListener("keydown", (e) => {
  if (activeIndex >= 0 && (e.key === "ArrowLeft" || e.key === "ArrowRight")) {
    e.preventDefault();
    if (e.key === "ArrowLeft") prevImage();
    else nextImage();
  }
});

preview.addEventListener("dragover", (e) => {
  e.preventDefault();
  preview.classList.add("drop-zone");
});

preview.addEventListener("dragleave", () => {
  preview.classList.remove("drop-zone");
});

preview.addEventListener("drop", (e) => {
  e.preventDefault();
  const indexStr = e.dataTransfer.getData("text/plain");
  const index = parseInt(indexStr);
  if (!isNaN(index)) {
    setActive(index);
  }
  preview.classList.remove("drop-zone");
});

function updateDragInfo(e) {
  if (dragInfo) {
    dragInfo.textContent = `X: ${Math.round(e.clientX)}, Y: ${Math.round(e.clientY)}`;
    dragInfo.style.display = "block";
  }
}

function checkEndOfList() {
  if (
    displayedImages.length === images.length &&
    gallery.scrollTop + gallery.clientHeight >= gallery.scrollHeight - 1
  ) {
    backToTop.style.display = "block";
  } else {
    backToTop.style.display = "none";
  }
}

gallery.addEventListener("scroll", checkEndOfList);

backToTop.addEventListener("click", () => {
  gallery.scrollTo({ top: 0, behavior: "smooth" });
});

resizer.addEventListener("mousedown", (e) => {
  isResizing = true;
  startX = e.clientX;
  const main = document.querySelector("main");
  startWidth = gallery.offsetWidth;
  document.addEventListener("mousemove", resize);
  document.addEventListener("mouseup", stopResize);
  e.preventDefault();
});

function resize(e) {
  if (!isResizing) return;
  const main = document.querySelector("main");
  const mainWidth = main.offsetWidth;
  const diff = e.clientX - startX;
  let newWidth = ((startWidth + diff) / mainWidth) * 100;
  newWidth = Math.max(30, Math.min(80, newWidth)); 
  gallery.style.flex = `0 0 ${newWidth}%`;
  preview.style.flex = `1 1 0`;
}

function stopResize() {
  isResizing = false;
  document.removeEventListener("mousemove", resize);
  document.removeEventListener("mouseup", stopResize);
}

addBtn.addEventListener("click", () => {
  const name = imageName.value.trim();
  const file = imageFile.files[0];
  if (name && file) {
    const src = URL.createObjectURL(file);
    const newImg = { name, src };
    images.unshift(newImg);
    const newArticle = createImageCard(newImg, 0);
    imagesList.insertBefore(newArticle, imagesList.firstChild);
    displayedImages.unshift(newImg);

    if (activeIndex >= 0) {
      activeIndex += 1;
    }

    const allCards = document.querySelectorAll(".image");
    allCards.forEach((el) => {
      const imgSrc = el.querySelector("img").src;
      const imgIndex = images.findIndex((img) => img.src === imgSrc);
      if (imgIndex !== -1) {
        el.dataset.index = imgIndex.toString();
      }
    });

    if (activeIndex >= 0) {
      const allCards = document.querySelectorAll(".image");
      allCards.forEach((card) => card.classList.remove("active"));
      const activeCard = document.querySelector(
        `[data-index="${activeIndex}"]`
      );
      if (activeCard) {
        activeCard.classList.add("active");
      }
      updatePreview();
    }

    imageName.value = "";
    imageFile.value = "";
  }
});

loadImages();
checkEndOfList();

gallery.style.flex = "3";
preview.style.flex = "2";
