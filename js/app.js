/* ============================================================
   VELFORCE EMPIRE — interface compartilhada
   ============================================================ */

/* ---------- ÍCONES (traço, herdam a cor do texto) ---------- */
const ICONS = {
  home:'<path d="M3 10.5 12 3l9 7.5"/><path d="M5 9.5V20a1 1 0 0 0 1 1h4v-6h4v6h4a1 1 0 0 0 1-1V9.5"/>',
  sneaker:'<path d="M2.5 15.5c0-.9.6-1.6 1.5-1.8l3.4-.7 2.4-4.1c.3-.5 1-.6 1.4-.2l1.1 1c1.7 1.5 3.8 2.4 6 2.6l.9.1c1.2.1 2.3 1.1 2.3 2.4v1.7c0 .6-.4 1-1 1h-17c-.6 0-1-.4-1-1z"/><path d="M2.5 16.4h19"/><path d="M10.7 11.4 9.4 13.2"/><path d="M13.2 12.6l-1.1 1.6"/>',
  ball:'<circle cx="12" cy="12" r="9"/><path d="M3 12h18"/><path d="M12 3v18"/><path d="M5.6 5.6c2.7 2.4 2.7 10.4 0 12.8"/><path d="M18.4 5.6c-2.7 2.4-2.7 10.4 0 12.8"/>',
  glasses:'<path d="M2 10h20"/><path d="M3 10l.8 4.2A2.3 2.3 0 0 0 6 16h2.6a2.3 2.3 0 0 0 2.2-1.6L11.4 12h1.2l.6 2.4A2.3 2.3 0 0 0 15.4 16H18a2.3 2.3 0 0 0 2.2-1.8L21 10"/><path d="M4 10 5.5 7"/><path d="M20 10l-1.5-3"/>',
  shirt:'<path d="M8.5 3.5 4 5.5 2 10l3 1.6 1-1V20.5h12V10.6l1 1L22 10l-2-4.5-4.5-2c-.4 1.6-1.8 2.7-3.5 2.7S8.9 5.1 8.5 3.5z"/>',
  spark:'<path d="M12 2.5l1.9 5.6 5.6 1.9-5.6 1.9L12 17.5l-1.9-5.6L4.5 10l5.6-1.9z"/><path d="M19 16l.8 2.2L22 19l-2.2.8L19 22l-.8-2.2L16 19l2.2-.8z"/>',
  heart:'<path d="M12 20.5s-7.5-4.6-9.2-9.4C1.6 7.6 3.8 4.5 7 4.5c2 0 3.6 1.1 5 3 1.4-1.9 3-3 5-3 3.2 0 5.4 3.1 4.2 6.6-1.7 4.8-9.2 9.4-9.2 9.4z"/>',
  cart:'<path d="M3 4h2.2l2.3 11h10.8l2.2-8H6.3"/><circle cx="9.5" cy="19.5" r="1.4"/><circle cx="17" cy="19.5" r="1.4"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c.8-4 4-6 8-6s7.2 2 8 6"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.5-4.5"/>',
  truck:'<path d="M2 6.5h12v10H2z"/><path d="M14 9.5h4.2l3.3 3.6v3.4H14"/><circle cx="6" cy="18" r="1.9"/><circle cx="17.5" cy="18" r="1.9"/>',
  card:'<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M2.5 9.5h19"/><path d="M6 15h4"/>',
  swap:'<path d="M4 8h13l-3.5-3.5"/><path d="M20 16H7l3.5 3.5"/>',
  shield:'<path d="M12 2.8 4.5 5.8v5.5c0 4.6 3.1 8.6 7.5 9.9 4.4-1.3 7.5-5.3 7.5-9.9V5.8z"/><path d="m8.8 12 2.3 2.3 4.3-4.6"/>',
  box:'<path d="M3.5 7.5 12 3l8.5 4.5v9L12 21l-8.5-4.5z"/><path d="M3.5 7.5 12 12l8.5-4.5"/><path d="M12 12v9"/>',
  pin:'<path d="M12 21.5s7-6.2 7-11.5a7 7 0 1 0-14 0c0 5.3 7 11.5 7 11.5z"/><circle cx="12" cy="10" r="2.6"/>',
  check:'<circle cx="12" cy="12" r="9"/><path d="m7.8 12.3 2.8 2.8 5.6-6"/>',
  bag:'<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6.5a3 3 0 0 1 6 0V8"/>',
  bike:'<circle cx="5.5" cy="17" r="3"/><circle cx="18.5" cy="17" r="3"/><path d="M5.5 17 9 10h6l3.5 7"/><path d="M9 10 7.8 7H6"/><path d="M15 10l-1.5-3h2.5"/>',
  close:'<path d="M6 6l12 12M18 6 6 18"/>',
  left:'<path d="m15 5-7 7 7 7"/>', right:'<path d="m9 5 7 7-7 7"/>',
  zoom:'<circle cx="11" cy="11" r="7"/><path d="m20.5 20.5-4.5-4.5M8 11h6M11 8v6"/>',
  share:'<circle cx="18" cy="5.5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="18.5" r="2.5"/><path d="m8.2 10.8 7.6-4M8.2 13.2l7.6 4"/>',
  ruler:'<path d="M3 16.5 16.5 3 21 7.5 7.5 21z"/><path d="m7 12.5 2 2M10 9.5l2 2M13 6.5l2 2"/>',
  copy:'<rect x="8.5" y="8.5" width="12" height="12" rx="2"/><path d="M5.5 15.5h-1a1.5 1.5 0 0 1-1.5-1.5V5a1.5 1.5 0 0 1 1.5-1.5h9A1.5 1.5 0 0 1 15 5v1"/>',
  bot:'<rect x="4" y="7.5" width="16" height="12" rx="3"/><path d="M12 7.5V4"/><circle cx="12" cy="3.3" r="1"/><circle cx="9" cy="13" r="1.3"/><circle cx="15" cy="13" r="1.3"/><path d="M9.5 16.5h5"/>',
  menu:'<path d="M3.5 6.5h17M3.5 12h17M3.5 17.5h17"/>',
  clock:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  camera:'<path d="M4 7.5h3l1.5-2.5h7L17 7.5h3a1 1 0 0 1 1 1V19a1 1 0 0 1-1 1H4a1 1 0 0 1-1-1V8.5a1 1 0 0 1 1-1z"/><circle cx="12" cy="13.2" r="3.6"/>',
  play:'<path d="M7 4.5v15l12-7.5z"/>', forward:'<path d="M4 5v14l8-7zM12 5v14l8-7z"/>', reset:'<path d="M4 12a8 8 0 1 0 2.4-5.7"/><path d="M4 4v4.5h4.5"/>',
  tag:'<path d="M3 12.5V4a1 1 0 0 1 1-1h8.5L21 11.5 12.5 20z"/><circle cx="7.5" cy="7.5" r="1.4"/>',
};
function icon(name, size = 22, cls = "") {
  return `<svg class="ic ${cls}" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${ICONS[name] || ""}</svg>`;
}
const SOCIAL = {
  Instagram:['https://instagram.com/velforce.empire','<path d="M7.8 2h8.4A5.8 5.8 0 0 1 22 7.8v8.4a5.8 5.8 0 0 1-5.8 5.8H7.8A5.8 5.8 0 0 1 2 16.2V7.8A5.8 5.8 0 0 1 7.8 2zm-.2 2A3.6 3.6 0 0 0 4 7.6v8.8A3.6 3.6 0 0 0 7.6 20h8.8a3.6 3.6 0 0 0 3.6-3.6V7.6A3.6 3.6 0 0 0 16.4 4zm9.65 1.5a1.25 1.25 0 1 1 0 2.5 1.25 1.25 0 0 1 0-2.5zM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>'],
  TikTok:['https://tiktok.com/@velforce.empire','<path d="M16.6 5.82A4.28 4.28 0 0 1 15.54 3h-3.09v12.4a2.59 2.59 0 0 1-2.59 2.5c-1.42 0-2.6-1.16-2.6-2.6 0-1.72 1.66-3.01 3.37-2.48V9.66c-3.45-.46-6.47 2.22-6.47 5.64 0 3.33 2.76 5.7 5.69 5.7 3.14 0 5.69-2.55 5.69-5.7V9.01a7.35 7.35 0 0 0 4.3 1.38V7.3s-1.88.09-3.24-1.48z"/>'],
  YouTube:['https://youtube.com/@velforceempire','<path d="M21.6 7.2a2.5 2.5 0 0 0-1.8-1.8C18.2 5 12 5 12 5s-6.2 0-7.8.4A2.5 2.5 0 0 0 2.4 7.2 26 26 0 0 0 2 12a26 26 0 0 0 .4 4.8 2.5 2.5 0 0 0 1.8 1.8C5.8 19 12 19 12 19s6.2 0 7.8-.4a2.5 2.5 0 0 0 1.8-1.8A26 26 0 0 0 22 12a26 26 0 0 0-.4-4.8zM10 15V9l5.2 3z"/>'],
  X:['https://x.com/velforceempire','<path d="M18.24 2.25h3.31l-7.23 8.26 8.5 11.24h-6.65l-5.21-6.82-5.97 6.82H1.68l7.73-8.84L1.25 2.25h6.83l4.71 6.23zm-1.16 17.52h1.83L7.08 4.13H5.12z"/>'],
  Facebook:['https://facebook.com/velforceempire','<path d="M22 12a10 10 0 1 0-11.56 9.88v-6.99H7.9V12h2.54V9.8c0-2.5 1.49-3.89 3.78-3.89 1.09 0 2.24.2 2.24.2v2.46h-1.26c-1.24 0-1.63.77-1.63 1.56V12h2.78l-.44 2.89h-2.34v6.99A10 10 0 0 0 22 12z"/>'],
};

/* ---------- CABEÇALHO ---------- */
const ANNOUNCEMENTS = [
  [ "truck", "<strong>Frete grátis</strong> para todo o Brasil em compras acima de R$ 299" ],
  [ "tag",   "Cupom <strong>VELFORCE10</strong>: 10% off acima de R$ 100 · <strong>EMPIRE20</strong>: 20% acima de R$ 250" ],
  [ "swap",  "<strong>Troca e devolução grátis</strong> em até 30 dias após a entrega" ],
  [ "card",  "Parcele em <strong>até 6x sem juros</strong> no cartão · Pix com aprovação na hora" ],
  [ "pin",   "<strong>Rastreie seu pedido</strong> em tempo real, do nosso CD até a sua porta" ],
];
const NAV = [
  ["inicio","Início","index.html","home"], ["calcados","Tênis","tenis.html","sneaker"], ["bolas","Bolas","bolas.html","ball"],
  ["acessorios","Acessórios","acessorios.html","glasses"], ["camisas","Camisas","camisas.html","shirt"],
  ["lancamentos","Lançamentos","lancamentos.html","spark"], ["favoritos","Favoritos","favoritos.html","heart"],
];
function navHref(page) { return page === "index.html" ? (inPages() ? "../index.html" : "index.html") : pageUrl(page); }

function buildHeader(active = "") {
  const base = inPages() ? "../" : "";
  const s = getSession();
  return `
  <div class="announce" id="announce" role="region" aria-label="Avisos">
    <button class="announce-nav" data-ann="-1" aria-label="Aviso anterior">${icon("left", 16)}</button>
    <div class="announce-track">${ANNOUNCEMENTS.map(([ic, t], i) => `<p class="announce-item${i ? "" : " on"}">${icon(ic, 16)}<span>${t}</span></p>`).join("")}</div>
    <button class="announce-nav" data-ann="1" aria-label="Próximo aviso">${icon("right", 16)}</button>
  </div>
  <header class="header">
    <button class="icon-btn menu-toggle" id="menu-toggle" aria-label="Abrir menu" aria-expanded="false">${icon("menu")}</button>
    <a href="${base}index.html" class="logo" aria-label="Velforce Empire, página inicial">
      <img src="${base}img/logo-velforce.png" alt="" width="44" height="44">
      <span class="logo-text">VELFORCE<small>EMPIRE</small></span>
    </a>
    <form class="search-box" action="${pageUrl("busca.html")}" method="get" role="search" autocomplete="off">
      <input type="search" name="q" id="search-q" placeholder="Buscar tênis, camisas de time, bolas..." aria-label="Buscar produtos">
      <button type="submit" aria-label="Buscar">${icon("search", 19)}</button>
      <div class="search-suggest" id="search-suggest" hidden></div>
    </form>
    <div class="header-icons">
      <a href="${pageUrl("pedidos.html")}" class="icon-btn hide-sm" title="Meus pedidos e rastreio">${icon("truck")}</a>
      <a href="${pageUrl("favoritos.html")}" class="icon-btn" title="Favoritos">${icon("heart")}<span class="badge" data-fav-count>0</span></a>
      <a href="${pageUrl(s ? "conta.html" : "login.html")}" class="icon-btn" title="${s ? esc(s.nome || "Minha conta") : "Entrar"}">${icon("user")}</a>
      <a href="${pageUrl("carrinho.html")}" class="icon-btn" title="Carrinho">${icon("cart")}<span class="badge" data-cart-count>0</span></a>
    </div>
  </header>
  <nav class="nav" id="main-nav" aria-label="Categorias">
    ${NAV.map(([k, label, page]) => `<a href="${navHref(page)}" class="${active === k ? "active" : ""}">${label}</a>`).join("")}
  </nav>`;
}

function buildFooter() {
  return `
  <footer class="footer">
    <div class="footer-grid">
      <div class="footer-about">
        <a href="${inPages() ? "../" : ""}index.html" class="footer-brand"><span>VELFORCE</span> EMPIRE</a>
        <p>Artigos esportivos com alma de realeza. Performance e estilo para quem treina como campeão.</p>
        <div class="social">
          ${Object.entries(SOCIAL).map(([n, [url, path]]) => `<a href="${url}" target="_blank" rel="noopener" aria-label="${n}" title="${n}"><svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">${path}</svg></a>`).join("")}
        </div>
      </div>
      <div>
        <h4>Loja</h4>
        ${NAV.slice(1).map(([, label, page]) => `<a href="${navHref(page)}">${label}</a>`).join("")}
      </div>
      <div>
        <h4>Ajuda</h4>
        <a href="${pageUrl("pedidos.html")}">Meus pedidos</a>
        <a href="${pageUrl("rastreio.html")}">Rastrear pedido</a>
        <a href="${pageUrl("devolucoes.html")}">Trocas e devoluções</a>
        <a href="${pageUrl("faq.html")}">Perguntas frequentes</a>
        <a href="${pageUrl("contato.html")}">Contato</a>
        <a href="${pageUrl("sobre.html")}">Sobre nós</a>
      </div>
      <div>
        <h4>Atendimento</h4>
        <p>Seg a sex · 9h às 18h</p>
        <p>WhatsApp (11) 99999-0000</p>
        <p>contato@velforce.empire</p>
        <h4 class="mt">Pagamento</h4>
        <div class="pay-badges"><span>Pix</span><span>Visa</span><span>Master</span><span>Elo</span><span>Amex</span><span>Boleto</span></div>
      </div>
    </div>
    <div class="footer-bottom">
      <span>© 2026 Velforce Empire · CNPJ 12.345.678/0001-90</span>
      <span>Compra segura · Entrega para todo o Brasil</span>
    </div>
  </footer>
  <div class="float-stack">
    <div id="vf-ai"></div>
    <a href="https://wa.me/5511999990000?text=Ol%C3%A1!%20Vim%20pelo%20site%20Velforce" class="fab fab-wa" target="_blank" rel="noopener" aria-label="Falar no WhatsApp" title="WhatsApp">
      <svg viewBox="0 0 24 24" width="28" height="28" fill="#fff" aria-hidden="true"><path d="M12.04 2a9.9 9.9 0 0 0-8.6 14.86L2.05 22l5.25-1.38A9.9 9.9 0 1 0 12.04 2zm0 1.67a8.24 8.24 0 0 1 0 16.48 8.2 8.2 0 0 1-4.19-1.15l-.3-.17-3.12.82.83-3.04-.2-.32a8.24 8.24 0 0 1 6.98-12.62zM8.68 7.38c-.16 0-.43.06-.66.31-.22.25-.87.85-.87 2.07s.89 2.39 1 2.56c.12.17 1.76 2.67 4.25 3.73 2.05.88 2.47.7 2.92.66.45-.04 1.45-.59 1.65-1.16.2-.57.2-1.06.14-1.16-.06-.1-.22-.16-.45-.28-.24-.11-1.45-.72-1.67-.8-.22-.08-.39-.12-.56.12-.17.25-.64.8-.78.96-.14.17-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.18-.71-.63-1.19-1.41-1.33-1.65-.14-.24-.01-.37.1-.49.11-.11.24-.28.36-.42.12-.14.16-.25.24-.41.08-.17.04-.31-.02-.43-.06-.11-.56-1.35-.76-1.84-.2-.48-.4-.42-.56-.43h-.48z"/></svg>
    </a>
  </div>
  <div class="cookie-bar" id="cookie-bar" role="dialog" aria-label="Cookies">
    <p>Usamos cookies para lembrar seu carrinho e melhorar sua experiência.</p>
    <button class="btn-gold btn-sm" id="cookie-ok">Aceitar</button>
  </div>`;
}

function initPage(activeNav) {
  const shell = document.getElementById("shell");
  if (shell) {
    shell.insertAdjacentHTML("afterbegin", buildHeader(activeNav));
    document.body.insertAdjacentHTML("beforeend", buildFooter());
  }
  updateBadges();
  bindProductActions();
  initAnnounce();
  initSearchSuggest();
  initAI();
  const toggle = document.getElementById("menu-toggle"), nav = document.getElementById("main-nav");
  toggle?.addEventListener("click", () => { const o = nav.classList.toggle("open"); toggle.setAttribute("aria-expanded", o); });
  if (!localStorage.getItem("vf_cookies")) {
    const bar = document.getElementById("cookie-bar"); bar?.classList.add("show");
    document.getElementById("cookie-ok")?.addEventListener("click", () => { localStorage.setItem("vf_cookies", "1"); bar.classList.remove("show"); });
  }
}

function initAnnounce() {
  const box = document.getElementById("announce"); if (!box) return;
  const items = [...box.querySelectorAll(".announce-item")]; let i = 0, timer;
  const go = d => { items[i].classList.remove("on"); i = (i + d + items.length) % items.length; items[i].classList.add("on"); };
  const start = () => { clearInterval(timer); timer = setInterval(() => go(1), 4500); };
  box.querySelectorAll("[data-ann]").forEach(b => b.onclick = () => { go(+b.dataset.ann); start(); });
  box.addEventListener("mouseenter", () => clearInterval(timer));
  box.addEventListener("mouseleave", start);
  start();
}

function initSearchSuggest() {
  const input = document.getElementById("search-q"), box = document.getElementById("search-suggest");
  if (!input || !box) return;
  const q0 = new URLSearchParams(location.search).get("q"); if (q0 && location.pathname.endsWith("busca.html")) input.value = q0;
  input.addEventListener("input", () => {
    const list = searchProducts(input.value).slice(0, 6);
    if (!input.value.trim()) { box.hidden = true; return; }
    box.innerHTML = list.length ? list.map(p => `<a href="${productUrl(p.id)}"><img src="${imgPath(p)}" alt=""><span><b>${esc(p.name)}</b><small>${money(p.price)}</small></span></a>`).join("") + `<button type="submit" class="see-all">Ver todos os resultados para “${esc(input.value)}”</button>`
      : `<p class="empty">Nenhum produto para “${esc(input.value)}”</p>`;
    box.hidden = false;
  });
  document.addEventListener("click", e => { if (!e.target.closest(".search-box")) box.hidden = true; });
}

/* ---------- TOAST ---------- */
function toast(msg, link) {
  let t = document.querySelector(".vf-toast");
  if (!t) { t = document.createElement("div"); t.className = "vf-toast"; t.setAttribute("role", "status"); document.body.appendChild(t); }
  t.innerHTML = esc(msg) + (link ? ` <a href="${link[1]}">${esc(link[0])}</a>` : "");
  t.classList.add("show"); clearTimeout(t._tm); t._tm = setTimeout(() => t.classList.remove("show"), link ? 3800 : 2400);
}

/* ---------- CARDS DE PRODUTO ---------- */
function renderProductCard(p) {
  const totalRevs = p.reviews + getReviews(p.id).length;
  return `
  <article class="product-card" data-id="${p.id}">
    <div class="product-img">
      <a href="${productUrl(p.id)}" class="product-img-link" aria-label="${esc(p.name)}">
        <img src="${imgPath(p, 0)}" alt="${esc(p.name)}" loading="lazy" width="600" height="900">
        ${p.imgs[1] ? `<img class="alt" src="${imgPath(p, 1)}" alt="" loading="lazy" width="600" height="900">` : ""}
      </a>
      <div class="product-tags">
        ${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}
        ${p.novo ? `<span class="product-badge novo">Novo</span>` : ""}
      </div>
      <button class="fav-btn ${isFav(p.id) ? "active" : ""}" data-fav="${p.id}" aria-label="Favoritar ${esc(p.name)}">${icon("heart", 18)}</button>
      <button class="quick-view-btn" data-qv="${p.id}">${icon("zoom", 15)} Visualizar</button>
    </div>
    <div class="product-body">
      <span class="product-cat">${esc(p.brand)}</span>
      <h3 class="product-name"><a href="${productUrl(p.id)}">${esc(p.name)}</a></h3>
      <div class="product-rating">${starsHtml(p.rating, 12)}<span>${p.rating.toFixed(1)} (${totalRevs})</span></div>
      <div class="product-prices">
        ${p.old ? `<span class="product-old">${money(p.old)}</span>` : ""}
        <span class="product-price">${money(p.price)}</span>
      </div>
      <div class="product-inst">${p.inst}</div>
      <button class="btn-add" data-add="${p.id}">${icon("cart", 16)} ${p.sizes.length > 1 ? "Escolher tamanho" : "Adicionar ao carrinho"}</button>
    </div>
  </article>`;
}
function renderProducts(list, container, emptyHtml) {
  if (!container) return;
  container.innerHTML = list.length ? list.map(renderProductCard).join("")
    : (emptyHtml || `<div class="empty-state">${icon("search", 40)}<p>Nenhum produto encontrado com esses filtros.</p></div>`);
}
let _bound = false;
function bindProductActions() {
  if (_bound) return; _bound = true;
  document.addEventListener("click", e => {
    const fav = e.target.closest("[data-fav]");
    if (fav) {
      e.preventDefault();
      const on = toggleFav(fav.dataset.fav);
      document.querySelectorAll(`[data-fav="${fav.dataset.fav}"]`).forEach(b => b.classList.toggle("active", on));
      updateBadges();
      toast(on ? "Adicionado aos favoritos" : "Removido dos favoritos", on ? ["Ver favoritos", pageUrl("favoritos.html")] : null);
      return;
    }
    const add = e.target.closest("[data-add]");
    if (add) {
      const p = getProduct(add.dataset.add);
      if (p.sizes.length > 1) { openQuickView(p.id); return; }
      addToCart(p.id, 1, p.sizes[0]);
      toast("Adicionado ao carrinho", ["Ver carrinho", pageUrl("carrinho.html")]);
      return;
    }
    const qv = e.target.closest("[data-qv]");
    if (qv) { e.preventDefault(); openQuickView(qv.dataset.qv); }
  });
}

/* ---------- GALERIA (página de produto e visualização rápida) ---------- */
function galleryHtml(p, { thumbsSide = true } = {}) {
  return `
  <div class="gallery${thumbsSide ? " side" : ""}" data-gallery="${p.id}">
    <div class="g-thumbs" role="tablist" aria-label="Fotos do produto">
      ${p.imgs.map((_, i) => `<button class="g-thumb${i ? "" : " on"}" data-gi="${i}" aria-label="Foto ${i + 1} de ${p.imgs.length}"><img src="${imgPath(p, i)}" alt="" loading="lazy"></button>`).join("")}
    </div>
    <div class="g-main">
      <div class="g-track">${p.imgs.map((_, i) => `<div class="g-slide"><img src="${imgPath(p, i, true)}" alt="${esc(p.name)} — foto ${i + 1}" ${i ? 'loading="lazy"' : ""} width="1000" height="1500"></div>`).join("")}</div>
      <div class="g-lens" aria-hidden="true"></div>
      <button class="g-arrow prev" aria-label="Foto anterior">${icon("left", 20)}</button>
      <button class="g-arrow next" aria-label="Próxima foto">${icon("right", 20)}</button>
      <button class="g-full" aria-label="Ver em tela cheia">${icon("zoom", 18)}<span>Tela cheia</span></button>
      <span class="g-count">1 / ${p.imgs.length}</span>
    </div>
  </div>`;
}
function mountGallery(root, p) {
  const track = root.querySelector(".g-track"), main = root.querySelector(".g-main"), lens = root.querySelector(".g-lens");
  const thumbs = [...root.querySelectorAll(".g-thumb")], count = root.querySelector(".g-count");
  let i = 0;
  const go = n => {
    i = (n + p.imgs.length) % p.imgs.length;
    track.style.transform = `translateX(-${i * 100}%)`;
    thumbs.forEach((t, k) => t.classList.toggle("on", k === i));
    thumbs[i]?.scrollIntoView({ block:"nearest", inline:"nearest" });
    count.textContent = `${i + 1} / ${p.imgs.length}`;
  };
  thumbs.forEach(t => { t.onclick = () => go(+t.dataset.gi); t.onmouseenter = () => matchMedia("(hover:hover)").matches && go(+t.dataset.gi); });
  root.querySelector(".g-arrow.prev").onclick = () => go(i - 1);
  root.querySelector(".g-arrow.next").onclick = () => go(i + 1);
  root.querySelector(".g-full").onclick = () => openLightbox(p, i);
  if (p.imgs.length < 2) root.querySelectorAll(".g-arrow").forEach(b => b.hidden = true);
  // zoom com lupa (desktop): a foto grande aparece ampliada sob o cursor
  main.addEventListener("mousemove", e => {
    if (!matchMedia("(hover:hover) and (min-width:900px)").matches || e.target.closest("button")) { lens.classList.remove("on"); return; }
    const r = main.getBoundingClientRect(), x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    lens.style.backgroundImage = `url("${imgPath(p, i, true)}")`;
    lens.style.backgroundPosition = `${x * 100}% ${y * 100}%`;
    lens.classList.add("on");
  });
  main.addEventListener("mouseleave", () => lens.classList.remove("on"));
  main.addEventListener("click", e => { if (!e.target.closest("button")) openLightbox(p, i); });
  swipe(main, d => go(i + d));
  return { go };
}
function swipe(el, cb) {
  let x0 = null, y0 = null;
  el.addEventListener("touchstart", e => { x0 = e.touches[0].clientX; y0 = e.touches[0].clientY; }, { passive:true });
  el.addEventListener("touchend", e => {
    if (x0 == null) return;
    const dx = e.changedTouches[0].clientX - x0, dy = e.changedTouches[0].clientY - y0;
    if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy)) cb(dx < 0 ? 1 : -1);
    x0 = null;
  });
}

/* Tela cheia: setas, teclado, deslizar, clique para ampliar e arrastar */
function openLightbox(p, start = 0) {
  let i = start, zoomed = false;
  const lb = document.createElement("div");
  lb.className = "lightbox"; lb.setAttribute("role", "dialog"); lb.setAttribute("aria-label", "Fotos de " + p.name);
  lb.innerHTML = `
    <div class="lb-top"><span class="lb-title">${esc(p.name)}</span><span class="lb-count"></span><button class="lb-close" aria-label="Fechar">${icon("close", 24)}</button></div>
    <div class="lb-stage"><img alt=""></div>
    <button class="lb-arrow prev" aria-label="Anterior">${icon("left", 28)}</button>
    <button class="lb-arrow next" aria-label="Próxima">${icon("right", 28)}</button>
    <div class="lb-thumbs">${p.imgs.map((_, k) => `<button data-k="${k}"><img src="${imgPath(p, k)}" alt="Foto ${k + 1}"></button>`).join("")}</div>
    <p class="lb-hint">Clique na foto para ampliar · use ← → ou deslize</p>`;
  document.body.appendChild(lb); document.body.style.overflow = "hidden";
  const img = lb.querySelector(".lb-stage img"), stage = lb.querySelector(".lb-stage");
  const show = n => {
    i = (n + p.imgs.length) % p.imgs.length; zoomed = false; stage.classList.remove("zoomed"); img.style.transformOrigin = "";
    img.src = imgPath(p, i, true); img.alt = `${p.name} — foto ${i + 1}`;
    lb.querySelector(".lb-count").textContent = `${i + 1} / ${p.imgs.length}`;
    lb.querySelectorAll(".lb-thumbs button").forEach((b, k) => b.classList.toggle("on", k === i));
  };
  const close = () => { lb.remove(); document.body.style.overflow = ""; document.removeEventListener("keydown", key); };
  const key = e => { if (e.key === "Escape") close(); if (e.key === "ArrowLeft") show(i - 1); if (e.key === "ArrowRight") show(i + 1); };
  document.addEventListener("keydown", key);
  lb.querySelector(".lb-close").onclick = close;
  lb.querySelector(".lb-arrow.prev").onclick = () => show(i - 1);
  lb.querySelector(".lb-arrow.next").onclick = () => show(i + 1);
  lb.querySelectorAll(".lb-thumbs button").forEach(b => b.onclick = () => show(+b.dataset.k));
  img.onclick = e => {
    zoomed = !zoomed; stage.classList.toggle("zoomed", zoomed);
    if (zoomed) { const r = img.getBoundingClientRect(); img.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`; }
  };
  stage.addEventListener("mousemove", e => {
    if (!zoomed) return; const r = stage.getBoundingClientRect();
    img.style.transformOrigin = `${(e.clientX - r.left) / r.width * 100}% ${(e.clientY - r.top) / r.height * 100}%`;
  });
  stage.addEventListener("click", e => { if (e.target === stage) close(); });
  swipe(stage, d => !zoomed && show(i + d));
  show(i);
  lb.querySelector(".lb-close").focus();
}

/* ---------- SELETOR DE TAMANHO ---------- */
function sizesHtml(p, selected) {
  if (p.sizes.length === 1) return `<div class="sizes-single">Tamanho único</div>`;
  return `<div class="sizes" role="radiogroup" aria-label="Tamanho">${p.sizes.map(s => `<button type="button" class="size-btn${s === selected ? " active" : ""}" data-size="${s}" role="radio" aria-checked="${s === selected}">${s}</button>`).join("")}</div>`;
}
function bindSizes(root, onPick) {
  root.querySelectorAll(".size-btn").forEach(b => b.onclick = () => {
    root.querySelectorAll(".size-btn").forEach(x => { x.classList.remove("active"); x.setAttribute("aria-checked", "false"); });
    b.classList.add("active"); b.setAttribute("aria-checked", "true"); onPick(b.dataset.size);
  });
}
function openSizeGuide(p) {
  const t = SIZE_TABLES[p.sizeTable]; if (!t) return;
  openModal(`<h2 class="modal-title">${icon("ruler", 22)} Guia de tamanhos</h2>
    <p class="muted small">${p.sizeTable === "calcado" ? "Meça o pé do calcanhar até a ponta do dedo maior, em pé, no fim do dia." : "Medidas da peça, em centímetros. Em dúvida entre dois tamanhos, escolha o maior."}</p>
    <div class="table-wrap"><table class="size-table"><thead><tr>${t.head.map(h => `<th>${h}</th>`).join("")}</tr></thead>
    <tbody>${t.rows.map(r => `<tr class="${p.sizes.includes(r[0]) ? "" : "na"}">${r.map(c => `<td>${c}</td>`).join("")}</tr>`).join("")}</tbody></table></div>
    <p class="muted small">Linhas apagadas: tamanho indisponível para este produto.</p>`);
}
function openModal(html, cls = "") {
  const m = document.createElement("div");
  m.className = "modal " + cls; m.setAttribute("role", "dialog");
  m.innerHTML = `<div class="modal-backdrop"></div><div class="modal-box"><button class="modal-close" aria-label="Fechar">${icon("close", 22)}</button>${html}</div>`;
  document.body.appendChild(m); document.body.style.overflow = "hidden";
  const close = () => { m.remove(); if (!document.querySelector(".modal,.lightbox")) document.body.style.overflow = ""; document.removeEventListener("keydown", key); };
  const key = e => e.key === "Escape" && close();
  document.addEventListener("keydown", key);
  m.querySelector(".modal-backdrop").onclick = close; m.querySelector(".modal-close").onclick = close;
  m.close = close; return m;
}

/* ---------- VISUALIZAÇÃO RÁPIDA ---------- */
function openQuickView(id) {
  const p = getProduct(id); if (!p) return;
  let size = p.sizes.length === 1 ? p.sizes[0] : null, qty = 1;
  const m = openModal(`
    <div class="qv">
      ${galleryHtml(p, { thumbsSide:false })}
      <div class="qv-info">
        <span class="product-cat">${esc(p.brand)} · ${esc(p.sub)}</span>
        <h2>${esc(p.name)}</h2>
        <div class="product-rating">${starsHtml(p.rating, 14)}<span>${p.rating.toFixed(1)} · ${p.reviews + getReviews(p.id).length} avaliações</span></div>
        <div class="qv-price">${p.old ? `<s>${money(p.old)}</s>` : ""}<strong>${money(p.price)}</strong>${p.badge ? `<span class="product-badge">${p.badge}</span>` : ""}</div>
        <p class="muted small">${p.inst}</p>
        <div class="opt-label"><span>Tamanho${size ? "" : ": <em>selecione</em>"}</span>${p.sizeTable ? `<button class="link-btn" data-guide>${icon("ruler", 15)} Guia de tamanhos</button>` : ""}</div>
        ${sizesHtml(p, size)}
        <div class="qty-row"><span>Quantidade</span><div class="qty-ctrl"><button data-q="-1" aria-label="Diminuir">−</button><span id="qv-qty">1</span><button data-q="1" aria-label="Aumentar">+</button></div></div>
        <p class="form-error" id="qv-err" hidden>Escolha um tamanho para continuar.</p>
        <button class="btn-gold btn-block" id="qv-add">${icon("cart", 18)} Adicionar ao carrinho</button>
        <a href="${productUrl(p.id)}" class="btn-outline btn-block">Ver página completa do produto</a>
      </div>
    </div>`, "modal-wide");
  mountGallery(m.querySelector(".gallery"), p);
  bindSizes(m, s => { size = s; m.querySelector("#qv-err").hidden = true; m.querySelector(".opt-label em")?.remove(); });
  m.querySelectorAll("[data-q]").forEach(b => b.onclick = () => { qty = Math.max(1, Math.min(10, qty + +b.dataset.q)); m.querySelector("#qv-qty").textContent = qty; });
  m.querySelector("[data-guide]")?.addEventListener("click", () => openSizeGuide(p));
  m.querySelector("#qv-add").onclick = () => {
    if (!size) { m.querySelector("#qv-err").hidden = false; m.querySelector(".sizes").classList.add("shake"); setTimeout(() => m.querySelector(".sizes")?.classList.remove("shake"), 500); return; }
    addToCart(p.id, qty, size); m.close();
    toast(`Adicionado ao carrinho (tam. ${size})`, ["Ver carrinho", pageUrl("carrinho.html")]);
  };
}

/* ---------- PÁGINAS DE CATEGORIA (template único) ---------- */
function initShop({ active, title, desc, base, chips = [], chipField = "sub", empty }) {
  initPage(active);
  const root = document.getElementById("shop");
  const params = new URLSearchParams(location.search);
  let chip = params.get("f") || "";
  if (chip && !chips.includes(chip)) chip = "";
  root.innerHTML = `
    <div class="page-hero"><h1>${title}</h1><p>${desc}</p></div>
    <section class="section shop">
      ${chips.length ? `<div class="chips" role="tablist">${["", ...chips].map(c => `<button class="chip${c === chip ? " on" : ""}" data-chip="${esc(c)}">${c || "Todos"}</button>`).join("")}</div>` : ""}
      <div class="shop-layout">
        <aside class="filters" id="filters">
          <div class="filters-head"><h3>Filtros</h3><button class="link-btn" id="btn-clear">Limpar</button></div>
          <div class="filter-group"><strong>Marca</strong><div id="brand-filters"></div></div>
          <div class="filter-group"><strong>Gênero</strong>
            ${["", "Masculino", "Feminino"].map(g => `<label><input type="radio" name="gender" value="${g}" ${g ? "" : "checked"}> ${g || "Todos"}</label>`).join("")}</div>
          <div class="filter-group"><strong>Preço</strong>
            <label><input type="radio" name="price" value="" checked> Todos</label>
            <label><input type="radio" name="price" value="0-100"> Até R$ 100</label>
            <label><input type="radio" name="price" value="100-200"> R$ 100 a R$ 200</label>
            <label><input type="radio" name="price" value="200-350"> R$ 200 a R$ 350</label>
            <label><input type="radio" name="price" value="350-99999"> Acima de R$ 350</label></div>
        </aside>
        <div>
          <div class="toolbar">
            <button class="btn-outline btn-sm filters-toggle" id="filters-toggle">Filtros</button>
            <span class="count-label" id="count"></span>
            <label class="sort"><span>Ordenar</span><select id="sort">
              <option value="">Relevância</option><option value="rating">Mais bem avaliados</option><option value="price-asc">Menor preço</option>
              <option value="price-desc">Maior preço</option><option value="off">Maior desconto</option><option value="name">Nome A–Z</option></select></label>
          </div>
          <div class="products" id="lista"></div>
        </div>
      </div>
    </section>`;
  const baseList = typeof base === "function" ? base() : base;
  const brandBox = root.querySelector("#brand-filters");
  const renderBrands = () => {
    const list = chip ? baseList.filter(p => p[chipField] === chip) : baseList;
    const sel = [...root.querySelectorAll('input[name="brand"]:checked')].map(i => i.value);
    brandBox.innerHTML = getBrands(list).map(b => `<label><input type="checkbox" name="brand" value="${esc(b)}" ${sel.includes(b) ? "checked" : ""}> ${esc(b)} <small>${list.filter(p => p.brand === b).length}</small></label>`).join("");
  };
  const apply = () => {
    const brands = [...root.querySelectorAll('input[name="brand"]:checked')].map(i => i.value);
    const price = root.querySelector('input[name="price"]:checked').value;
    const o = { sort:root.querySelector("#sort").value, brands, gender:root.querySelector('input[name="gender"]:checked').value };
    if (price) { const [a, b] = price.split("-").map(Number); o.minPrice = a; o.maxPrice = b; }
    let list = chip ? baseList.filter(p => p[chipField] === chip) : baseList;
    list = filterProducts(list, o);
    root.querySelector("#count").textContent = list.length + (list.length === 1 ? " produto" : " produtos");
    renderProducts(list, root.querySelector("#lista"), baseList.length ? null : empty);
  };
  root.querySelectorAll("[data-chip]").forEach(b => b.onclick = () => {
    chip = b.dataset.chip; root.querySelectorAll(".chip").forEach(c => c.classList.toggle("on", c === b));
    const u = new URL(location.href); chip ? u.searchParams.set("f", chip) : u.searchParams.delete("f"); history.replaceState(null, "", u);
    renderBrands(); apply();
  });
  root.querySelector("#filters").addEventListener("change", apply);
  root.querySelector("#sort").addEventListener("change", apply);
  root.querySelector("#filters-toggle").onclick = () => root.querySelector("#filters").classList.toggle("open");
  root.querySelector("#btn-clear").onclick = () => {
    root.querySelectorAll('input[name="brand"]').forEach(i => i.checked = false);
    root.querySelector('input[name="price"][value=""]').checked = true;
    root.querySelector('input[name="gender"][value=""]').checked = true;
    root.querySelector("#sort").value = ""; apply();
  };
  renderBrands(); apply();
}

/* ---------- ASSISTENTE (respostas locais) ---------- */
function initAI() {
  const ai = document.getElementById("vf-ai"); if (!ai || ai.dataset.ready) return; ai.dataset.ready = 1;
  ai.innerHTML = `
    <div id="ai-panel" role="dialog" aria-label="Assistente Velforce">
      <div class="ai-header"><span>${icon("bot", 18)} Assistente Velforce</span><button id="ai-close" aria-label="Fechar">${icon("close", 18)}</button></div>
      <div id="ai-messages" aria-live="polite"><div class="ai-msg bot">Olá! Posso ajudar com produtos, tamanhos, frete, rastreio, cupons ou devoluções.</div></div>
      <div class="ai-quick">${["Rastrear pedido","Cupons","Devolução","Tamanhos"].map(q => `<button>${q}</button>`).join("")}</div>
      <form id="ai-form"><input id="ai-input" placeholder="Digite sua pergunta..." autocomplete="off" aria-label="Pergunta"><button type="submit" aria-label="Enviar">${icon("right", 18)}</button></form>
    </div>
    <button class="fab fab-ai" id="ai-toggle" aria-label="Abrir assistente" title="Assistente">${icon("bot", 26)}</button>`;
  const send = msg => {
    const box = document.getElementById("ai-messages");
    box.insertAdjacentHTML("beforeend", `<div class="ai-msg user">${esc(msg)}</div>`);
    setTimeout(() => { box.insertAdjacentHTML("beforeend", `<div class="ai-msg bot">${aiReply(msg)}</div>`); box.scrollTop = box.scrollHeight; }, 450);
    box.scrollTop = box.scrollHeight;
  };
  document.getElementById("ai-toggle").onclick = () => { ai.classList.toggle("open"); if (ai.classList.contains("open")) document.getElementById("ai-input").focus(); };
  document.getElementById("ai-close").onclick = () => ai.classList.remove("open");
  ai.querySelectorAll(".ai-quick button").forEach(b => b.onclick = () => send(b.textContent));
  document.getElementById("ai-form").onsubmit = e => { e.preventDefault(); const i = document.getElementById("ai-input"); if (i.value.trim()) send(i.value.trim()); i.value = ""; };
}
function aiReply(q) {
  const t = norm(q);
  const L = (txt, page) => `<a href="${pageUrl(page)}">${txt}</a>`;
  if (/rastre|pedido|onde esta|chega/.test(t)) return `Acompanhe tudo em ${L("Meus pedidos", "pedidos.html")}: cada pedido tem mapa e linha do tempo da entrega, do nosso CD até a sua porta.`;
  if (/cupom|desconto|promo/.test(t)) return "Cupons ativos: VELFORCE10 (10% acima de R$ 100), EMPIRE20 (20% acima de R$ 250), PRIMEIRACOMPRA (R$ 30 off acima de R$ 150), FRETEGRATIS e BOLA15 (bolas e acessórios). Aplique no carrinho.";
  if (/frete|entrega|prazo|cep/.test(t)) return "O frete é calculado pelo CEP na página do produto e no carrinho. Acima de R$ 299 o frete Padrão é grátis. Prazos de 2 dias úteis (SP capital) a 10 dias (Norte).";
  if (/tamanho|medida|numero|size/.test(t)) return "Cada produto tem um Guia de tamanhos ao lado da escolha do tamanho. Camisas vão de PP a XG; calçados de 34 a 44.";
  if (/devol|troca|reembolso|arrepend/.test(t)) return `Você tem 30 dias após a entrega para trocar ou devolver, com postagem grátis. Solicite em ${L("Trocas e devoluções", "devolucoes.html")}.`;
  if (/corinthians|palmeiras|chelsea|brasil|selecao|lakers|time/.test(t)) return `Temos Corinthians, Palmeiras, Chelsea, Seleção e Lakers em ${L("Camisas → Times", "camisas.html?f=Times")}.`;
  if (/bola|basquete|futebol|rugby/.test(t)) return `Bola Spalding de basquete, Kagiva de society e Gilbert de rugby em ${L("Bolas", "bolas.html")}.`;
  if (/tenis|bota|chinelo|slide|vans|air max/.test(t)) return `Vans Old Skool, Nike Air Max, Tênis Lightning, Bota CAT e chinelos em ${L("Tênis", "tenis.html")}.`;
  if (/garrafa|joelheira|oculos|viseira|acessorio/.test(t)) return `Garrafas, óculos, viseira e joelheira em ${L("Acessórios", "acessorios.html")}.`;
  if (/pix|cartao|boleto|parcel|pagamento/.test(t)) return "Aceitamos Pix (aprovação na hora), cartão em até 6x sem juros e boleto.";
  if (/ola|oi|bom dia|boa tarde|boa noite|ajuda/.test(t)) return "Olá! Pergunte sobre produtos, frete, rastreio, cupons ou devoluções.";
  return `Não entendi bem. Tente a ${L("busca", "busca.html")}, fale no WhatsApp ou pergunte sobre frete, cupons, tamanhos ou devoluções.`;
}

/* ---------- CARD DE PEDIDO (Meus pedidos / Minha conta) ---------- */
function orderCardHtml(o) {
  const st = orderStatus(o), ts = st.st || trackingState(o);
  const elig = returnEligibility(o);
  const thumb = it => { const p = getProduct(it.id); return p ? imgPath(p) : imgPath(it.img || ""); };
  return `
  <article class="order-card" data-order="${o.id}">
    <div class="order-head">
      <div><b>Pedido #${o.id}</b> <span class="muted">· ${fmtDate(o.date)} · ${o.items.reduce((s, i) => s + i.qty, 0) || "—"} ${o.items.reduce((s, i) => s + i.qty, 0) === 1 ? "item" : "itens"}</span></div>
      <span class="pill ${st.tone}">${st.label}</span>
    </div>
    <a class="order-latest" href="${pageUrl("rastreio.html")}?id=${o.id}">
      ${icon(ts.delivered ? "check" : "truck", 18)}
      <span><b>${esc(ts.last.title)}</b> · ${esc(ts.last.text)} <span class="muted">${fmtDate(ts.last.t, { day:"2-digit", month:"2-digit" })} ${fmtTime(ts.last.t)}</span></span>
      <span class="go">Rastrear ›</span>
    </a>
    <div class="order-items">${o.items.length ? o.items.map(it => `
      <div class="oi"><img src="${thumb(it)}" alt=""><div><b>${esc(it.name)}</b><small>Tam. ${esc(it.size)} · ${it.qty}x</small></div><span>${money(it.price * it.qty)}</span></div>`).join("")
      : `<p class="muted small" style="padding:10px 0">Pedido da versão anterior do site (itens não registrados).</p>`}</div>
    <div class="order-foot">
      <div class="total">Total do pedido <b>${money(o.total)}</b></div>
      <div class="order-actions">
        ${ts.delivered && !o.received && !o.returns.length ? `<button class="btn-gold btn-sm" data-receive="${o.id}">Confirmar recebimento</button>` : ""}
        ${elig.ok ? `<a class="btn-outline btn-sm" href="${pageUrl("devolucoes.html")}?order=${o.id}">Trocar ou devolver</a>` : ""}
        ${o.returns.length ? `<a class="btn-outline btn-sm" href="${pageUrl("devolucoes.html")}#minhas">Ver devolução</a>` : ""}
        ${ts.delivered && o.items[0] ? `<a class="btn-dark btn-sm" href="${productUrl(o.items[0].id)}#tabs">Avaliar</a>` : ""}
        ${!ts.delivered ? `<a class="btn-gold btn-sm" href="${pageUrl("rastreio.html")}?id=${o.id}">${icon("truck", 16)} Rastrear</a>` : ""}
        ${o.items.length ? `<button class="btn-dark btn-sm" data-rebuy="${o.id}">Comprar novamente</button>` : ""}
      </div>
    </div>
  </article>`;
}
function bindOrderActions(root, rerender) {
  root.addEventListener("click", e => {
    const rc = e.target.closest("[data-receive]");
    if (rc) { updateOrder(rc.dataset.receive, o => o.received = new Date().toISOString()); toast("Recebimento confirmado. Obrigado!"); rerender(); return; }
    const rb = e.target.closest("[data-rebuy]");
    if (rb) { const o = getOrder(rb.dataset.rebuy); o.items.forEach(i => getProduct(i.id) && addToCart(i.id, i.qty, i.size)); toast("Itens adicionados ao carrinho", ["Ver carrinho", pageUrl("carrinho.html")]); }
  });
}
