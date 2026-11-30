/* produtos.js — renderização da grade de produtos (depende de global.js) */
/* ---------- Cards de produto ---------- */
function cardHTML(p) {
  const isFav = store.get("vf_fav", []).includes(p.id);
  return `
  <div class="card-wrap">
    <article class="card" data-id="${p.id}">
      ${p.off ? `<span class="tag-off">${p.off}% off</span>` : ""}
      <button class="fav-toggle ${isFav ? "on" : ""}" aria-label="Favoritar ${p.name}" data-fav="${p.id}">
        <svg viewBox="0 0 24 24"><path d="M12 21s-7.5-4.6-9.6-9.2C.9 8.3 3 4.5 6.6 4.5c2 0 3.5 1 4.4 2.4h2c.9-1.4 2.4-2.4 4.4-2.4 3.6 0 5.7 3.800 4.2 7.300C19.500 16.400 12 21 12 21z"/></svg>
      </button>
      <div class="ph"><img src="${imgSrc(p.id)}" alt="${p.name.replace(/"/g, "&quot;")}" loading="lazy"></div>
      <div class="info">
        <a class="name" href="#">${p.name}</a>
        <span class="price">${fmtHTML(p.price)}</span>
        <span class="installment">ou ${p.inst}</span>
        <button class="add-cart" data-cart="${p.id}">Adicionar ao carrinho</button>
      </div>
    </article>
  </div>`;
}

function renderGrid(list, page = 1) {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  const start = (page - 1) * PAGE_SIZE;
  const slice = list.slice(start, start + PAGE_SIZE);
  grid.innerHTML = slice.length
    ? slice.map(cardHTML).join("")
    : `<p class="empty-msg">Nenhum produto encontrado.</p>`;

  const pag = document.getElementById("pagination");
  if (pag) {
    const total = Math.max(1, Math.ceil(list.length / PAGE_SIZE));
    const set = [...new Set([1, 2, 3, page - 1, page, page + 1, total].filter((n) => n >= 1 && n <= total))].sort((a, b) => a - b);
    const shown = total <= 5 ? Array.from({ length: total }, (_, k) => k + 1) : (page <= 2 ? [1, 2, 3, total] : set.filter((n) => n !== 2 || page === 3));
    let html = "", prev = 0;
    shown.forEach((n) => {
      if (n - prev > 1) html += '<span class="gap">…</span>';
      html += `<button class="${n === page ? "active" : ""}" data-page="${n}" aria-label="Página ${n}"${n === page ? ' aria-current="page"' : ""}>${n}</button>`;
      prev = n;
    });
    if (page < total) html += `<button class="next-page" data-page="${page + 1}">Próximo</button>`;
    pag.innerHTML = html;
    pag.querySelectorAll("button").forEach((b) =>
      b.addEventListener("click", () => { renderGrid(list, +b.dataset.page); window.scrollTo({ top: 0, behavior: "smooth" }); }));
  }
}

function initProductPage(cat) {
  const grid = document.getElementById("product-grid");
  if (!grid) return;
  let list;
  if (cat === "busca") {
    const q = (new URLSearchParams(location.search).get("q") || "").trim().toLowerCase();
    const label = document.getElementById("search-label");
    if (label) label.textContent = q ? `“${q}”` : "Todos os produtos";
    list = PRODUCTS.filter((p) => !q || p.name.toLowerCase().includes(q));
  } else {
    list = PRODUCTS.filter((p) => p.cat === cat);
  }
  renderGrid(list);

  grid.addEventListener("click", (e) => {
    const fav = e.target.closest("[data-fav]");
    if (fav) { fav.classList.toggle("on", toggleFav(fav.dataset.fav)); return; }
    const cart = e.target.closest("[data-cart]");
    if (cart) {
      addToCart(cart.dataset.cart);
      const old = cart.textContent;
      cart.textContent = "Adicionado ✓";
      setTimeout(() => (cart.textContent = old), 1200);
    }
    if (e.target.closest("a.name")) e.preventDefault();
  });
}

