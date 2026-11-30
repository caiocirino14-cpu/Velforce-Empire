/* global.js — catálogo, favoritos, carrinho, banner e busca (usado em todas as páginas) */
/* ---------- Catálogo de produtos ---------- */
const PRODUCTS = [
  // Tênis
  { id: "t1", cat: "tenis", name: "Tênis masculino Nike Revolution 8", price: 299.99, off: 25, inst: "3X DE 105,26" },
  { id: "t2", cat: "tenis", name: "Tênis unissex Olympikus Corre Max", price: 104.49, off: 0, inst: "3X DE 105,26" },
  { id: "t3", cat: "tenis", name: "Tênis feminino Nike Revolution 8", price: 299.99, off: 0, inst: "3X DE 105,26" },
  { id: "t4", cat: "tenis", name: "Tênis unissex Olympikus Corre 4", price: 499.99, off: 25, inst: "5X DE 90,00" },
  { id: "t5", cat: "tenis", name: "Chuteira Society Nike", price: 299.99, off: 0, inst: "3X DE 105,26" },
  { id: "t6", cat: "tenis", name: "Tênis Puma Running", price: 299.99, off: 25, inst: "3X DE 105,26" },
  // Bolas
  { id: "b1", cat: "bolas", name: "Bola da Nike El Clássico", price: 299.99, off: 25, inst: "3X DE 105,26" },
  { id: "b2", cat: "bolas", name: "Bola de futebol Nike Train", price: 74.9, off: 0, inst: "3X DE 24,96" },
  { id: "b3", cat: "bolas", name: "Bola da Nike edição Seleção do Brasil", price: 120.0, off: 0, inst: "3X DE 40,00" },
  { id: "b4", cat: "bolas", name: "Bola da Nike edição Barcelona", price: 299.99, off: 25, inst: "3X DE 105,26" },
  { id: "b5", cat: "bolas", name: "Bola Nike edição Seleção da França", price: 150.0, off: 0, inst: "3X DE 50,00" },
  { id: "b6", cat: "bolas", name: "Bola de futebol Nike Academy", price: 74.9, off: 25, inst: "3X DE 24,96" },
  // Acessórios
  { id: "a1", cat: "acessorios", name: "Viseira Puma Running Visor Adulto", price: 69.99, off: 25, inst: "1X DE 73,67" },
  { id: "a2", cat: "acessorios", name: "Boné Puma preto", price: 104.49, off: 0, inst: "3X DE 105,26" },
  { id: "a3", cat: "acessorios", name: "Meias Nike cano alto", price: 299.99, off: 0, inst: "3X DE 105,26" },
  { id: "a4", cat: "acessorios", name: "Mochila Nike NK BRSLA M BKPK X", price: 251.99, off: 25, inst: "3X DE 93,33" },
  { id: "a5", cat: "acessorios", name: "Óculos esportivo corrida Bike", price: 299.99, off: 0, inst: "3X DE 105,26" },
  { id: "a6", cat: "acessorios", name: "Smartwatch PEJE ZW01 Tela 1.83\"", price: 299.99, off: 25, inst: "3X DE 105,26" },
  // Camisetas
  { id: "c1", cat: "camisetas", name: "Camiseta Berserk - Guts", price: 80.90, off: 20, inst: "2X DE 40,45" },
  { id: "c2", cat: "camisetas", name: "Camiseta Olympia Berserk", price: 89.90, off: 15, inst: "2X DE 44,95" },
  { id: "c3", cat: "camisetas", name: "Camiseta oversized Neo Tribe", price: 99.90, off: 10, inst: "3X DE 33,30" },
  { id: "c4", cat: "camisetas", name: "Camiseta Berserk Tigre", price: 84.90, off: 20, inst: "2X DE 42,45" },
  { id: "c5", cat: "camisetas", name: "Camiseta Velforce Family", price: 69.90, off: 25, inst: "2X DE 34,95" },
  { id: "c6", cat: "camisetas", name: "Camiseta Olympia Branca", price: 89.90, off: 15, inst: "2X DE 44,95" },
];

/* imagem de cada produto (img/produtos/<id>.jpg); c5 usa a arte do banner */
const IMG_ALIAS = { c5: "c4" };
const imgSrc = (id) => (location.pathname.includes("/pages/") ? "../" : "") + "img/produtos/" + (IMG_ALIAS[id] || id) + ".webp";

const PAGE_SIZE = 6;
const fmt = (n) => "R$ " + n.toFixed(2).replace(".", ",");
const fmtHTML = (n) => "R$ <b>" + n.toFixed(2).replace(".", ",") + "</b>";
const store = {
  get(key, fallback) { try { return JSON.parse(localStorage.getItem(key)) ?? fallback; } catch { return fallback; } },
  set(key, val) { try { localStorage.setItem(key, JSON.stringify(val)); } catch { /* ignora */ } },
};

/* ---------- Favoritos e carrinho ---------- */
function updateBadges() {
  const fav = store.get("vf_fav", []);
  const cart = store.get("vf_cart", []);
  document.querySelectorAll("[data-badge='fav']").forEach((b) => {
    b.textContent = fav.length; b.classList.toggle("show", fav.length > 0);
  });
  document.querySelectorAll("[data-badge='cart']").forEach((b) => {
    b.textContent = cart.length; b.classList.toggle("show", cart.length > 0);
  });
}
function toggleFav(id) {
  const fav = store.get("vf_fav", []);
  const i = fav.indexOf(id);
  i >= 0 ? fav.splice(i, 1) : fav.push(id);
  store.set("vf_fav", fav);
  updateBadges();
  return i < 0;
}
function addToCart(id) {
  const cart = store.get("vf_cart", []);
  cart.push(id);
  store.set("vf_cart", cart);
  updateBadges();
}

/* ---------- Carrossel do banner ---------- */
function initHero() {
  const hero = document.querySelector(".hero");
  if (!hero) return;
  const slides = [...hero.querySelectorAll(".slide")];
  const dots = [...hero.querySelectorAll(".dot")];
  const pauseBtn = hero.querySelector(".pause-btn");
  const arrows = hero.querySelectorAll(".hero-arrow");
  let index = 0, timer = null, paused = false;

  const show = (i) => {
    index = (i + slides.length) % slides.length;
    slides.forEach((s, n) => s.classList.toggle("active", n === index));
    dots.forEach((d, n) => d.classList.toggle("active", n === index));
  };
  const start = () => { stop(); timer = setInterval(() => show(index + 1), 4500); };
  const stop = () => { if (timer) clearInterval(timer); timer = null; };

  dots.forEach((d, n) => d.addEventListener("click", () => { show(n); if (!paused) start(); }));
  arrows.forEach((a) => a.addEventListener("click", () => { show(index + (a.classList.contains("prev") ? -1 : 1)); if (!paused) start(); }));
  if (pauseBtn) {
    pauseBtn.addEventListener("click", () => {
      paused = !paused;
      pauseBtn.setAttribute("aria-pressed", paused);
      pauseBtn.innerHTML = paused
        ? '<svg viewBox="0 0 24 24"><path d="M7 4l13 8-13 8z"/></svg>'
        : '<svg viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
      paused ? stop() : start();
    });
  }
  show(0);
  if (slides.length > 1) start();
}

/* ---------- Busca ---------- */
function initSearch() {
  document.querySelectorAll(".search-form").forEach((f) => {
    f.addEventListener("submit", (e) => {
      e.preventDefault();
      const q = f.querySelector("input").value.trim();
      location.href = (location.pathname.includes("/pages/") ? "" : "pages/") + "busca.html" + (q ? "?q=" + encodeURIComponent(q) : "");
    });
  });
  const q = new URLSearchParams(location.search).get("q");
  if (q && document.body.dataset.page === "busca") {
    const input = document.querySelector(".search-form input");
    if (input) input.value = q;
  }
}


document.addEventListener("DOMContentLoaded", () => {
  updateBadges();
  initHero();
  initSearch();
});
