import { State } from "./state.js";
import { DOM } from "./dom.js";

function resize(e) {
  if (!State.isResizing) return;
  const diff = e.clientX - State.startX;
  let newWidth = ((State.startWidth + diff) / window.innerWidth) * 100;
  newWidth = Math.max(30, Math.min(80, newWidth));
  DOM.gallery.style.flex = `0 0 ${newWidth}%`;
  DOM.preview.style.flex = `0 0 ${100 - newWidth}%`;
}

function stopResize() {
  State.isResizing = false;
  document.removeEventListener("mousemove", resize);
  document.removeEventListener("mouseup", stopResize);
}

export function initResize() {
  DOM.resizer.addEventListener("mousedown", (e) => {
    State.isResizing = true;
    State.startX = e.clientX;
    State.startWidth = DOM.gallery.offsetWidth;
    document.addEventListener("mousemove", resize);
    document.addEventListener("mouseup", stopResize);
    e.preventDefault();
  });
}


