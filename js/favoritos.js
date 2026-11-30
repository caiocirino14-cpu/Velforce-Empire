/* favoritos.js — página "Meus favoritos" (depende de global.js) */
const FAV_SORT = {
  recentes: (list) => list.slice().reverse(),
  "menor-preco": (list) => list.slice().sort((a, b) => a.price - b.price),
  "maior-preco": (list) => list.slice().sort((a, b) => b.price - a.price),
  desconto: (list) => list.slice().sort((a, b) => b.off - a.off),
  nome: (list) => list.slice().sort((a, b) => a.name.localeCompare(b.name, "pt-BR")),
};
const SUGGEST_IDS = ["t9", "r1", "b8", "a10", "r13", "t10", "r5", "a8"];

function favList() { return store.get("vf_fav", []).map(byId).filter(Boolean); }

const renderFavPage = () => keepScroll(drawFavPage); // redesenha sem mover a rolagem
function drawFavPage() {
  const grid = document.getElementById("fav-grid");
  const sort = document.getElementById("sort").value;
  const list = FAV_SORT[sort](favList());
  const count = document.getElementById("result-count");
  count.innerHTML = `<b>${list.length}</b> ${list.length === 1 ? "favorito" : "favoritos"}`;
  document.getElementById("fav-all-cart").disabled = !list.length;
  document.getElementById("fav-clear").disabled = !list.length;

  grid.innerHTML = list.length ? list.map(cardHTML).join("") : `
    <div class="empty-fav">
      ${ICON_HEART}
      <p><b>Você ainda não tem favoritos.</b><br>Toque no ♥ de qualquer produto para guardá-lo aqui.</p>
      <a class="btn btn-gold" href="busca.html">Explorar produtos</a>
    </div>`;
  grid.classList.remove("swap"); void grid.offsetWidth; grid.classList.add("swap");
  observeReveal(grid);

  const sum = document.getElementById("fav-summary");
  if (list.length) {
    const total = list.reduce((s, p) => s + p.price, 0);
    const promo = list.filter((p) => p.off).length;
    sum.innerHTML = `Todos juntos: <b>${fmt(total)}</b> · ${installments(total)}${total >= FREE_SHIPPING ? " · <span class=\"ok\">frete grátis</span>" : ""}${promo ? ` · <b>${promo}</b> em promoção` : ""}`;
    sum.hidden = false;
  } else sum.hidden = true;

  const favs = new Set(store.get("vf_fav", []));
  const sug = SUGGEST_IDS.filter((id) => !favs.has(id)).slice(0, 4).map(byId);
  const box = document.getElementById("fav-suggest");
  box.innerHTML = sug.map(cardHTML).join("");
  observeReveal(box);
}

document.addEventListener("DOMContentLoaded", () => {
  const grid = document.getElementById("fav-grid");
  bindCards(grid);
  bindCards(document.getElementById("fav-suggest"));
  renderFavPage();
  document.getElementById("sort").addEventListener("change", renderFavPage);

  /* desfavoritar remove o card da página */
  grid.addEventListener("click", (e) => {
    const fav = e.target.closest("[data-fav]");
    if (!fav || fav.classList.contains("on")) return;
    const card = fav.closest(".card");
    card.animate([{ opacity: 1, transform: "scale(1)" }, { opacity: 0, transform: "scale(.85)" }], { duration: 300, easing: "ease-in" }).onfinish = renderFavPage;
  });
  /* favoritar uma sugestão atualiza a lista */
  document.getElementById("fav-suggest").addEventListener("click", (e) => { if (e.target.closest("[data-fav]")) setTimeout(renderFavPage, 350); });

  document.getElementById("fav-all-cart").addEventListener("click", () => {
    const list = favList();
    if (!list.length) return;
    list.forEach((p) => addToCart(p.id));
    const semTamanho = list.filter((p) => CATS[p.cat].sizes).length;
    toast(`<b>${list.length}</b> ${list.length === 1 ? "produto adicionado" : "produtos adicionados"} ao carrinho <a href="carrinho.html">Ver carrinho</a>${semTamanho ? "<br><small>Escolha os tamanhos no carrinho.</small>" : ""}`, { time: 3500 });
  });

  const clear = document.getElementById("fav-clear");
  let confirmTimer = null;
  clear.addEventListener("click", () => {
    if (!clear.classList.contains("confirm")) {
      clear.classList.add("confirm"); clear.textContent = "Confirmar: limpar tudo?";
      confirmTimer = setTimeout(() => { clear.classList.remove("confirm"); clear.textContent = "Limpar favoritos"; }, 3000);
      return;
    }
    clearTimeout(confirmTimer);
    clear.classList.remove("confirm"); clear.textContent = "Limpar favoritos";
    store.set("vf_fav", []);
    updateBadges("[data-badge='fav']");
    renderFavPage();
    toast("Favoritos limpos");
  });
});
