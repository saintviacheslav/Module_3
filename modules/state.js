export const State = {
  images: [],
  displayedImages: [],
  loadBatch: 6,
  activeIndex: -1,
  isResizing: false,
  startX: 0,
  startWidth: 0,
  observer: null,
};

for (let i = 1; i <= 30; i++) {
  const name = `Image ${i}`;
  const src = `https://picsum.photos/id/${i * 3}/1024/768`;
  State.images.push({ name, src });
}


