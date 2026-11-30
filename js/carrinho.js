/* carrinho.js — página do carrinho (depende de global.js) */
function cartCounts() {
  const counts = {};
  store.get("vf_cart", []).forEach((id) => (counts[id] = (counts[id] || 0) + 1));
  return counts;
}
function saveCounts(counts) {
  const arr = [];
  Object.entries(counts).forEach(([id, n]) => { for (let i = 0; i < n; i++) arr.push(id); });
  store.set("vf_cart", arr);
  updateBadges();
}
function renderCart() {
  const counts = cartCounts();
  const box = document.getElementById("cart-items");
  const ids = Object.keys(counts).filter((id) => PRODUCTS.some((p) => p.id === id));
  let qty = 0, total = 0;
  if (!ids.length) {
    box.innerHTML = '<p class="empty-cart">Seu carrinho está vazio. <a href="tenis.html">Ver produtos</a></p>';
  } else {
    box.innerHTML = ids.map((id) => {
      const p = PRODUCTS.find((x) => x.id === id);
      const n = counts[id];
      qty += n; total += p.price * n;
      return `<article class="cart-row" data-id="${id}">
        <div class="ph"><img src="${imgSrc(id)}" alt=""></div>
        <div><div class="name">${p.name}</div><div class="unit">${fmt(p.price)} cada</div>
          <div class="controls"><button class="qty-btn" data-act="dec" aria-label="Diminuir">−</button><span>${n}</span><button class="qty-btn" data-act="inc" aria-label="Aumentar">+</button><button class="remove-btn" data-act="rm">Remover</button></div></div>
        <div class="line-total">${fmt(p.price * n)}</div>
      </article>`;
    }).join("");
  }
  document.getElementById("sum-qty").textContent = qty;
  document.getElementById("sum-total").textContent = fmt(total);
}
document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  document.getElementById("cart-items").addEventListener("click", (e) => {
    const btn = e.target.closest("[data-act]");
    if (!btn) return;
    const id = btn.closest(".cart-row").dataset.id;
    const counts = cartCounts();
    if (btn.dataset.act === "inc") counts[id]++;
    if (btn.dataset.act === "dec") counts[id] = Math.max(0, counts[id] - 1);
    if (btn.dataset.act === "rm") counts[id] = 0;
    if (!counts[id]) delete counts[id];
    saveCounts(counts); renderCart();
  });
  document.getElementById("btn-clear").addEventListener("click", () => { saveCounts({}); renderCart(); });
  document.getElementById("btn-checkout").addEventListener("click", () => {
    const msg = document.getElementById("cart-msg");
    msg.textContent = Object.keys(cartCounts()).length ? "Pedido registrado! (demonstração)" : "Seu carrinho está vazio.";
    msg.style.color = Object.keys(cartCounts()).length ? "#0f7a45" : "#d32f4a";
  });
});
