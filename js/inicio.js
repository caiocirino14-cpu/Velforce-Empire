/* index.js — página inicial (depende de global.js) */
/* ---------- Sliders horizontais (home) ---------- */
function initSliders() {
  document.querySelectorAll(".slider").forEach((s) => {
    const track = s.querySelector(".track");
    const step = () => Math.max(track.clientWidth * 0.6, 200);
    s.querySelector(".arrow.prev")?.addEventListener("click", () => track.scrollBy({ left: -step(), behavior: "smooth" }));
    s.querySelector(".arrow.next")?.addEventListener("click", () => track.scrollBy({ left: step(), behavior: "smooth" }));
  });
}


document.addEventListener("DOMContentLoaded", initSliders);
