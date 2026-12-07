/* ============================================================
   VELFORCE EMPIRE — catálogo, carrinho, frete, pedidos, rastreio e devoluções
   Tudo em localStorage (site de demonstração, sem servidor).
   ============================================================ */

/* ---------- CATÁLOGO ----------
   cat: calcados | bolas | acessorios | camisas
   sub: filtro dentro da categoria
   n:   quantidade de fotos (img/produtos/{id}/{id}-{1..n}.webp, todas 2:3) */
const PRODUCTS = [
  // CAMISAS · Times
  { id:"corinthians-preto", cat:"camisas", sub:"Times", brand:"Corinthians", name:"Camiseta Corinthians Listrada Pepsi Twist", price:189.90, old:249.90, n:4, gender:"Masculino", rating:4.9, reviews:87, sizes:["P","M","G","GG","XG"], color:"Preto e branco" },
  { id:"corinthians-regata", cat:"camisas", sub:"Times", brand:"Corinthians", name:"Regata Corinthians Basquete 10", price:149.90, old:199.90, n:3, gender:"Masculino", rating:4.8, reviews:54, sizes:["P","M","G","GG"], color:"Preto" },
  { id:"corinthians-feminina", cat:"camisas", sub:"Times", brand:"Corinthians", name:"Camiseta Corinthians Feminina Preta", price:179.90, old:229.90, n:4, gender:"Feminino", rating:4.9, reviews:63, sizes:["PP","P","M","G"], color:"Preto" },
  { id:"palmeiras", cat:"camisas", sub:"Times", brand:"Palmeiras", name:"Camiseta Palmeiras Verde Água Feminina", price:179.90, old:229.90, n:4, gender:"Feminino", rating:4.8, reviews:71, sizes:["PP","P","M","G"], color:"Verde água" },
  { id:"chelsea", cat:"camisas", sub:"Times", brand:"Chelsea", name:"Camiseta Chelsea FC Third Preta", price:199.90, old:269.90, n:6, gender:"Unissex", rating:4.7, reviews:48, sizes:["P","M","G","GG"], color:"Preto e laranja", novo:true },
  { id:"brasil", cat:"camisas", sub:"Times", brand:"Seleção Brasileira", name:"Camiseta Seleção Brasileira Amarela", price:219.90, old:289.90, n:4, gender:"Masculino", rating:4.9, reviews:112, sizes:["P","M","G","GG","XG"], color:"Amarelo" },
  { id:"lakers", cat:"camisas", sub:"Times", brand:"NBA", name:"Regata Lakers 23 Roxa", price:189.90, old:249.90, n:4, gender:"Masculino", rating:4.8, reviews:95, sizes:["P","M","G","GG"], color:"Roxo e amarelo" },
  // CAMISAS · Streetwear
  { id:"endgame", cat:"camisas", sub:"Streetwear", brand:"Endgame", name:"Camiseta Oversized Endgame Preta", price:119.90, old:149.90, n:5, gender:"Unissex", rating:4.7, reviews:68, sizes:["P","M","G","GG"], color:"Preto", novo:true },
  { id:"camiseta-preta", cat:"camisas", sub:"Streetwear", brand:"Velforce", name:"Camiseta Básica Preta Premium", price:89.90, old:119.90, n:4, gender:"Masculino", rating:4.6, reviews:41, sizes:["P","M","G","GG"], color:"Preto" },
  { id:"camiseta-dryfit", cat:"camisas", sub:"Streetwear", brand:"Velforce", name:"Camiseta Dry Fit Preta Logo", price:89.90, old:119.90, n:4, gender:"Masculino", rating:4.5, reviews:33, sizes:["P","M","G","GG"], color:"Preto" },
  { id:"camiseta-azul", cat:"camisas", sub:"Streetwear", brand:"Alpha Co", name:"Camiseta Azul Marinho Alpha Co", price:99.90, old:129.90, n:3, gender:"Masculino", rating:4.6, reviews:29, sizes:["P","M","G","GG"], color:"Azul marinho" },
  { id:"camiseta-marrom", cat:"camisas", sub:"Streetwear", brand:"Velforce", name:"Camiseta Marrom Premium", price:99.90, old:129.90, n:3, gender:"Masculino", rating:4.7, reviews:22, sizes:["P","M","G","GG"], color:"Marrom" },
  // CAMISAS · Blusas
  { id:"blusa-branca", cat:"camisas", sub:"Blusas", brand:"Nike", name:"Blusa de Frio Nike Branca Gola Alta", price:159.90, old:199.90, n:3, gender:"Feminino", rating:4.8, reviews:37, sizes:["PP","P","M","G"], color:"Branco", novo:true },
  { id:"blusa-nike", cat:"camisas", sub:"Blusas", brand:"Nike", name:"Blusa de Frio Nike Preta Zíper", price:219.90, old:289.90, n:4, gender:"Feminino", rating:4.9, reviews:56, sizes:["PP","P","M","G"], color:"Preto", novo:true },
  // ACESSÓRIOS
  { id:"garrafa-darkness", cat:"acessorios", sub:"Garrafas", brand:"Darkness", name:"Galão Darkness 2,2 L Preto", price:79.90, old:109.90, n:3, gender:"Unissex", rating:4.8, reviews:34, sizes:["Único"], color:"Preto" },
  { id:"garrafa-nike", cat:"acessorios", sub:"Garrafas", brand:"Nike", name:"Garrafa Nike Hypercharge Preta", price:89.90, old:119.90, n:2, gender:"Unissex", rating:4.7, reviews:28, sizes:["Único"], color:"Preto" },
  { id:"joelheira", cat:"acessorios", sub:"Proteção", brand:"Olympikus", name:"Joelheira Olympikus Branca (par)", price:59.90, old:79.90, n:2, gender:"Unissex", rating:4.6, reviews:19, sizes:["P","M","G"], color:"Branco" },
  { id:"viseira-branca", cat:"acessorios", sub:"Óculos e viseiras", brand:"Velforce", name:"Viseira Esportiva Branca", price:59.90, old:79.90, n:4, gender:"Unissex", rating:4.6, reviews:23, sizes:["Único"], color:"Branco", novo:true },
  { id:"oculos-rosa", cat:"acessorios", sub:"Óculos e viseiras", brand:"Velforce", name:"Óculos Shield Rosa Choque", price:99.90, old:149.90, n:4, gender:"Unissex", rating:4.8, reviews:41, sizes:["Único"], color:"Rosa", novo:true },
  // TÊNIS E CALÇADOS
  { id:"tenis-lightning", cat:"calcados", sub:"Tênis", brand:"Velforce", name:"Tênis Lightning White/Orange", price:299.90, old:399.90, n:4, gender:"Unissex", rating:4.9, reviews:34, sizes:["38","39","40","41","42","43","44"], color:"Branco e laranja", novo:true },
  { id:"tenis-airmax", cat:"calcados", sub:"Tênis", brand:"Nike", name:"Nike Air Max Branco/Preto", price:449.90, old:599.90, n:4, gender:"Unissex", rating:4.8, reviews:89, sizes:["38","39","40","41","42","43","44"], color:"Branco e preto" },
  { id:"tenis-vans", cat:"calcados", sub:"Tênis", brand:"Vans", name:"Vans Old Skool Preto", price:349.90, old:449.90, n:5, gender:"Unissex", rating:4.9, reviews:112, sizes:["36","37","38","39","40","41","42","43"], color:"Preto e branco" },
  { id:"tenis-beige", cat:"calcados", sub:"Tênis", brand:"Nike", name:"Nike Air Max Bege Nude", price:429.90, old:569.90, n:3, gender:"Unissex", rating:4.7, reviews:56, sizes:["36","37","38","39","40","41","42"], color:"Bege" },
  { id:"bota-cat", cat:"calcados", sub:"Botas", brand:"Caterpillar", name:"Bota CAT Couro Caramelo", price:349.90, old:449.90, n:3, gender:"Masculino", rating:4.9, reviews:47, sizes:["38","39","40","41","42","43","44"], color:"Caramelo" },
  { id:"slide-adidas", cat:"calcados", sub:"Chinelos", brand:"Adidas", name:"Chinelo Adidas Adilette Preto", price:129.90, old:179.90, n:4, gender:"Unissex", rating:4.8, reviews:62, sizes:["36","37","38","39","40","41","42","43"], color:"Preto e branco" },
  { id:"slide-nike", cat:"calcados", sub:"Chinelos", brand:"Nike", name:"Chinelo Nike Rosa Claro", price:139.90, old:189.90, n:4, gender:"Feminino", rating:4.7, reviews:41, sizes:["34","35","36","37","38","39","40"], color:"Rosa claro" },
  // BOLAS
  { id:"bola-basket", cat:"bolas", sub:"Basquete", brand:"Spalding", name:"Bola Basquete Spalding React TF-250", price:199.90, old:259.90, n:4, gender:"Unissex", rating:4.9, reviews:53, sizes:["Único"], color:"Laranja", novo:true },
  { id:"bola-soccer", cat:"bolas", sub:"Futebol", brand:"Kagiva", name:"Bola Futebol Society Kagiva", price:89.90, old:119.90, n:2, gender:"Unissex", rating:4.5, reviews:17, sizes:["Único"], color:"Multicolor" },
  { id:"bola-rugby", cat:"bolas", sub:"Rugby", brand:"Gilbert", name:"Bola Rugby Gilbert Oficial", price:149.90, old:199.90, n:3, gender:"Unissex", rating:4.6, reviews:21, sizes:["Único"], color:"Bege" },
];

const CATEGORIES = {
  calcados:   { name:"Tênis",       title:"Tênis & Calçados", desc:"Tênis, botas e chinelos com fotos reais", page:"tenis.html", subs:["Tênis","Botas","Chinelos"] },
  bolas:      { name:"Bolas",       title:"Bolas",            desc:"Basquete, futebol society e rugby",      page:"bolas.html", subs:["Basquete","Futebol","Rugby"] },
  acessorios: { name:"Acessórios",  title:"Acessórios",       desc:"Garrafas, óculos, viseiras e proteção",   page:"acessorios.html", subs:["Garrafas","Óculos e viseiras","Proteção"] },
  camisas:    { name:"Camisas",     title:"Camisas",          desc:"Times, streetwear e blusas de frio",      page:"camisas.html", subs:["Times","Streetwear","Blusas"] },
};

const SIZE_TABLES = {
  roupa: { head:["Tamanho","Tórax (cm)","Comprimento (cm)","Ombro (cm)"],
    rows:[["PP","86–90","66","40"],["P","90–96","69","42"],["M","96–102","72","44"],["G","102–108","74","46"],["GG","108–114","76","48"],["XG","114–120","78","50"]] },
  calcado: { head:["Número BR","Comprimento do pé (cm)","EUR","US masc."],
    rows:[["34","22,0","35","4"],["35","22,7","36","4,5"],["36","23,3","37","5"],["37","24,0","38","6"],["38","24,7","39","6,5"],["39","25,3","40","7"],["40","26,0","41","8"],["41","26,7","42","8,5"],["42","27,3","43","9,5"],["43","28,0","44","10"],["44","28,7","45","11"]] },
  joelheira: { head:["Tamanho","Circunferência do joelho (cm)"], rows:[["P","30–34"],["M","34–38"],["G","38–42"]] },
};

/* Enriquecimento automático: desconto, parcelas, fotos, descrição e ficha técnica */
PRODUCTS.forEach(p => {
  p.off = p.old ? Math.round((1 - p.price / p.old) * 100) : 0;
  p.badge = p.off ? "-" + p.off + "%" : "";
  const n = Math.min(6, Math.max(1, Math.floor(p.price / 40)));
  p.instN = n;
  p.inst = n > 1 ? `ou ${n}x de ${money(p.price / n)} sem juros` : "à vista";
  p.catName = CATEGORIES[p.cat].name;
  p.imgs = Array.from({ length: p.n }, (_, i) => `${p.id}/${p.id}-${i + 1}.webp`);
  p.img = p.imgs[0];
  const descs = {
    Times: `Camiseta de torcedor com tecido leve e respirável, caimento confortável para o dia a dia e para o estádio. Fotos reais, feitas no nosso estúdio, mostram a cor e o caimento exatos da peça.`,
    Streetwear: `Peça de streetwear com malha encorpada, costuras reforçadas e caimento moderno. Combina com jeans, bermuda ou calça de moletom. Fotos autorais, sem filtro de cor.`,
    Blusas: `Blusa de frio macia por dentro, ideal para treinos ao ar livre e dias frescos. Modelagem ajustada que valoriza o corpo sem apertar.`,
    "Tênis": `Tênis com amortecimento confortável para o dia inteiro, cabedal resistente e solado com boa aderência. Fotografado em estúdio para você ver cada detalhe.`,
    Botas: `Bota em couro resistente, palmilha confortável e solado robusto para uso urbano e trabalho.`,
    Chinelos: `Chinelo slide com palmilha anatômica macia e tira firme. Perfeito pós-treino, piscina e dia a dia.`,
    Basquete: `Bola oficial de basquete, tamanho 7, com grip macio e uso indoor/outdoor (all surface).`,
    Futebol: `Bola de futebol society costurada, com boa resposta no toque e durabilidade para gramado sintético.`,
    Rugby: `Bola de rugby oficial, ótima pegada e trajetória estável no chute e no passe.`,
    Garrafas: `Garrafa para treino com vedação contra vazamento, fácil de carregar e de limpar.`,
    "Óculos e viseiras": `Acessório esportivo leve, que protege do sol sem atrapalhar o movimento.`,
    "Proteção": `Joelheira acolchoada (par) para vôlei, futsal e treinos funcionais. Tecido elástico que acompanha o movimento.`,
  };
  p.desc = descs[p.sub] || "";
  p.sizeTable = p.cat === "calcados" ? "calcado" : p.id === "joelheira" ? "joelheira" : p.cat === "camisas" ? "roupa" : null;
  p.specs = [
    ["Marca", p.brand], ["Categoria", CATEGORIES[p.cat].name + " · " + p.sub], ["Cor", p.color],
    ["Gênero", p.gender], ["Tamanhos", p.sizes.join(", ")], ["Código", p.id.toUpperCase()],
  ];
});

/* ---------- UTILITÁRIOS ---------- */
const store = {
  get(k, def) { try { const v = JSON.parse(localStorage.getItem(k)); return v ?? def; } catch { return def; } },
  set(k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch {} },
};
function money(v) { return (+v || 0).toLocaleString("pt-BR", { style:"currency", currency:"BRL" }); }
function esc(s) { return String(s ?? "").replace(/[&<>"']/g, c => ({ "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;" }[c])); }
function inPages() { return location.pathname.includes("/pages/"); }
function getProduct(id) { return PRODUCTS.find(p => p.id === id); }
function imgPath(p, i = 0, big = false) {
  const file = typeof p === "string" ? p : (p.imgs ? p.imgs[i] || p.imgs[0] : p.img);
  return (inPages() ? "../" : "") + "img/produtos/" + (big ? "" : "thumb/") + file;
}
function productUrl(id) { return (inPages() ? "" : "pages/") + "produto.html?id=" + encodeURIComponent(id); }
function pageUrl(page) { return (inPages() ? "" : "pages/") + page; }
function fmtDate(d, opts) { return new Date(d).toLocaleDateString("pt-BR", opts || { day:"2-digit", month:"2-digit", year:"numeric" }); }
function fmtTime(d) { return new Date(d).toLocaleTimeString("pt-BR", { hour:"2-digit", minute:"2-digit" }); }
function hashStr(s) { let h = 0; for (const c of String(s)) h = (h * 31 + c.charCodeAt(0)) | 0; return Math.abs(h); }

/* ---------- CARRINHO / FAVORITOS ---------- */
function getCart() { return store.get("vf_cart", []).filter(i => getProduct(i.id)); }
function setCart(c) { store.set("vf_cart", c); }
function cartCount() { return getCart().reduce((s, i) => s + i.qty, 0); }
function cartSubtotal() { return getCart().reduce((s, i) => s + getProduct(i.id).price * i.qty, 0); }
function favs() { return store.get("vf_fav", []).filter(id => getProduct(id)); }
function isFav(id) { return favs().includes(id); }
function toggleFav(id) {
  const f = favs(); const i = f.indexOf(id);
  if (i >= 0) f.splice(i, 1); else f.push(id);
  store.set("vf_fav", f); return i < 0;
}
function addToCart(id, qty = 1, size = null) {
  const p = getProduct(id); if (!p) return getCart();
  if (!size && p.sizes.length === 1) size = p.sizes[0];
  const cart = getCart();
  const item = cart.find(i => i.id === id && i.size === size);
  if (item) item.qty = Math.min(10, item.qty + qty); else cart.push({ id, qty, size });
  setCart(cart); updateBadges(); return cart;
}
function removeFromCart(id, size) { setCart(getCart().filter(i => !(i.id === id && i.size === size))); updateBadges(); }
function changeQty(id, delta, size) {
  const cart = getCart();
  const item = cart.find(i => i.id === id && i.size === size);
  if (!item) return;
  item.qty = Math.min(10, item.qty + delta);
  setCart(item.qty <= 0 ? cart.filter(i => i !== item) : cart);
  updateBadges();
}
function clearCart() { setCart([]); store.set("vf_coupon", null); updateBadges(); }
function updateBadges() {
  document.querySelectorAll("[data-cart-count]").forEach(el => { const n = cartCount(); el.textContent = n; el.style.display = n ? "flex" : "none"; });
  document.querySelectorAll("[data-fav-count]").forEach(el => { const n = favs().length; el.textContent = n; el.style.display = n ? "flex" : "none"; });
}

/* ---------- SESSÃO ---------- */
function getSession() { return store.get("vf_session", null); }
function setSession(u) { store.set("vf_session", u); }
function logout() { localStorage.removeItem("vf_session"); }
function getUsers() { return store.get("vf_users", [{ nome:"Arthur Dias", email:"arthur.dias@gmail.com", senha:"123456" }]); }
function saveUsers(u) { store.set("vf_users", u); }
function updateProfile(data) {
  const s = getSession(); if (!s) return false;
  const users = getUsers(); const u = users.find(x => x.email === s.email);
  if (u) { Object.assign(u, data); saveUsers(users); }
  setSession({ ...s, ...data }); return true;
}

/* ---------- AVALIAÇÕES / VISTOS ---------- */
function getReviews(pid) { return store.get("vf_reviews_" + pid, []); }
function addReview(pid, r) { const l = getReviews(pid); l.unshift({ ...r, date:new Date().toISOString(), id:Date.now() }); store.set("vf_reviews_" + pid, l); return l; }
function starsHtml(rating, size = 14) {
  let h = "";
  for (let i = 1; i <= 5; i++) {
    const on = i <= Math.floor(rating) || (i === Math.floor(rating) + 1 && rating % 1 >= 0.5);
    h += `<span class="star${on ? " on" : ""}" style="font-size:${size}px">★</span>`;
  }
  return `<span class="stars" aria-label="Nota ${rating} de 5">${h}</span>`;
}
function trackView(id) { let v = store.get("vf_recent", []).filter(x => x !== id); v.unshift(id); store.set("vf_recent", v.slice(0, 10)); }
function getRecent() { return store.get("vf_recent", []).map(getProduct).filter(Boolean); }

/* ---------- FILTROS / BUSCA ---------- */
function norm(s) { return String(s).toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, ""); }
function filterProducts(list, o = {}) {
  let out = [...list];
  if (o.sub) out = out.filter(p => p.sub === o.sub);
  if (o.brands && o.brands.length) out = out.filter(p => o.brands.includes(p.brand));
  if (o.gender) out = out.filter(p => p.gender === o.gender || p.gender === "Unissex");
  if (o.minPrice != null) out = out.filter(p => p.price >= o.minPrice);
  if (o.maxPrice != null) out = out.filter(p => p.price <= o.maxPrice);
  const s = { "price-asc":(a,b)=>a.price-b.price, "price-desc":(a,b)=>b.price-a.price, name:(a,b)=>a.name.localeCompare(b.name), off:(a,b)=>b.off-a.off, rating:(a,b)=>b.rating-a.rating||b.reviews-a.reviews }[o.sort];
  if (s) out.sort(s);
  return out;
}
function getBrands(list) { return [...new Set(list.map(p => p.brand))].sort(); }
function searchProducts(query) {
  const q = norm(query || "").trim(); if (!q) return [];
  const syn = { tenis:"calcados", sapato:"calcados", camisa:"camisas", camiseta:"camisas", time:"times", blusa:"blusas", casaco:"blusas", garrafa:"garrafas" };
  const terms = q.split(/\s+/).map(t => t.replace(/s$/, ""));
  return PRODUCTS.filter(p => {
    const hay = norm(`${p.name} ${p.brand} ${p.cat} ${CATEGORIES[p.cat].name} ${p.sub} ${p.gender} ${p.color} ${p.id}`);
    return terms.every(t => hay.includes(t) || (syn[t] && hay.includes(syn[t])));
  });
}

/* ---------- CUPONS ---------- */
const COUPONS = {
  VELFORCE10:     { type:"percent",  value:10, min:100, desc:"10% de desconto (mín. R$ 100)" },
  EMPIRE20:       { type:"percent",  value:20, min:250, desc:"20% de desconto (mín. R$ 250)" },
  FRETEGRATIS:    { type:"shipping", value:0,  min:0,   desc:"Frete Padrão grátis" },
  PRIMEIRACOMPRA: { type:"fixed",    value:30, min:150, desc:"R$ 30 de desconto (mín. R$ 150)" },
  BOLA15:         { type:"percent",  value:15, min:80,  desc:"15% em bolas e acessórios", cats:["bolas","acessorios"] },
};
function applyCoupon(code, cart = getCart()) {
  const key = String(code || "").trim().toUpperCase();
  const c = COUPONS[key];
  if (!c) return { ok:false, msg:"Cupom inválido" };
  const base = cart.reduce((s, i) => { const p = getProduct(i.id); return s + ((!c.cats || c.cats.includes(p.cat)) ? p.price * i.qty : 0); }, 0);
  if (c.cats && !base) return { ok:false, msg:"Cupom válido só para bolas e acessórios" };
  const sub = cart.reduce((s, i) => s + getProduct(i.id).price * i.qty, 0);
  if (sub < c.min) return { ok:false, msg:`Pedido mínimo de ${money(c.min)} para este cupom` };
  let discount = 0;
  if (c.type === "percent") discount = base * c.value / 100;
  if (c.type === "fixed") discount = Math.min(c.value, sub);
  return { ok:true, code:key, discount:Math.round(discount * 100) / 100, freeShipping:c.type === "shipping", desc:c.desc };
}

/* ---------- FRETE / GEOGRAFIA ---------- */
const ORIGIN = { name:"CD Velforce · Sorocaba/SP", lat:-23.50, lon:-47.46 };
const NATIONAL_HUB = { name:"Centro de distribuição Cajamar/SP", lat:-23.36, lon:-46.88 };
const UF = {
  SP:{ cap:"São Paulo", lat:-23.55, lon:-46.63, hub:null, reg:"SP" },
  RJ:{ cap:"Rio de Janeiro", lat:-22.91, lon:-43.17, hub:["Duque de Caxias/RJ",-22.79,-43.31], reg:"SE" },
  ES:{ cap:"Vitória", lat:-20.32, lon:-40.34, hub:["Serra/ES",-20.13,-40.31], reg:"SE" },
  MG:{ cap:"Belo Horizonte", lat:-19.92, lon:-43.94, hub:["Contagem/MG",-19.93,-44.05], reg:"SE" },
  PR:{ cap:"Curitiba", lat:-25.43, lon:-49.27, hub:["São José dos Pinhais/PR",-25.53,-49.20], reg:"S" },
  SC:{ cap:"Florianópolis", lat:-27.59, lon:-48.55, hub:["Itajaí/SC",-26.91,-48.66], reg:"S" },
  RS:{ cap:"Porto Alegre", lat:-30.03, lon:-51.23, hub:["Canoas/RS",-29.92,-51.18], reg:"S" },
  DF:{ cap:"Brasília", lat:-15.79, lon:-47.88, hub:["Brasília/DF",-15.83,-47.95], reg:"CO" },
  GO:{ cap:"Goiânia", lat:-16.68, lon:-49.25, hub:["Aparecida de Goiânia/GO",-16.82,-49.24], reg:"CO" },
  MT:{ cap:"Cuiabá", lat:-15.60, lon:-56.10, hub:["Várzea Grande/MT",-15.65,-56.13], reg:"CO" },
  MS:{ cap:"Campo Grande", lat:-20.47, lon:-54.62, hub:["Campo Grande/MS",-20.50,-54.68], reg:"CO" },
  TO:{ cap:"Palmas", lat:-10.18, lon:-48.33, hub:["Palmas/TO",-10.25,-48.32], reg:"N" },
  BA:{ cap:"Salvador", lat:-12.97, lon:-38.50, hub:["Simões Filho/BA",-12.78,-38.40], reg:"NE" },
  SE:{ cap:"Aracaju", lat:-10.91, lon:-37.07, hub:["Simões Filho/BA",-12.78,-38.40], reg:"NE" },
  AL:{ cap:"Maceió", lat:-9.67, lon:-35.74, hub:["Cabo de Santo Agostinho/PE",-8.29,-35.03], reg:"NE" },
  PE:{ cap:"Recife", lat:-8.05, lon:-34.88, hub:["Cabo de Santo Agostinho/PE",-8.29,-35.03], reg:"NE" },
  PB:{ cap:"João Pessoa", lat:-7.12, lon:-34.86, hub:["Cabo de Santo Agostinho/PE",-8.29,-35.03], reg:"NE" },
  RN:{ cap:"Natal", lat:-5.79, lon:-35.21, hub:["Parnamirim/RN",-5.91,-35.26], reg:"NE" },
  CE:{ cap:"Fortaleza", lat:-3.73, lon:-38.52, hub:["Maracanaú/CE",-3.87,-38.63], reg:"NE" },
  PI:{ cap:"Teresina", lat:-5.09, lon:-42.80, hub:["Teresina/PI",-5.12,-42.78], reg:"NE" },
  MA:{ cap:"São Luís", lat:-2.53, lon:-44.30, hub:["São Luís/MA",-2.58,-44.21], reg:"NE" },
  PA:{ cap:"Belém", lat:-1.46, lon:-48.50, hub:["Ananindeua/PA",-1.37,-48.37], reg:"N" },
  AP:{ cap:"Macapá", lat:0.03, lon:-51.07, hub:["Ananindeua/PA",-1.37,-48.37], reg:"N" },
  AM:{ cap:"Manaus", lat:-3.12, lon:-60.02, hub:["Manaus/AM",-3.07,-59.95], reg:"N" },
  RR:{ cap:"Boa Vista", lat:2.82, lon:-60.67, hub:["Manaus/AM",-3.07,-59.95], reg:"N" },
  AC:{ cap:"Rio Branco", lat:-9.97, lon:-67.81, hub:["Porto Velho/RO",-8.76,-63.90], reg:"N" },
  RO:{ cap:"Porto Velho", lat:-8.76, lon:-63.90, hub:["Porto Velho/RO",-8.80,-63.85], reg:"N" },
};
const UF_LIST = Object.keys(UF).sort();
const CEP_RANGES = [[1000,19999,"SP"],[20000,28999,"RJ"],[29000,29999,"ES"],[30000,39999,"MG"],[40000,48999,"BA"],[49000,49999,"SE"],[50000,56999,"PE"],[57000,57999,"AL"],[58000,58999,"PB"],[59000,59999,"RN"],[60000,63999,"CE"],[64000,64999,"PI"],[65000,65999,"MA"],[66000,68899,"PA"],[68900,68999,"AP"],[69000,69299,"AM"],[69300,69399,"RR"],[69400,69899,"AM"],[69900,69999,"AC"],[70000,72799,"DF"],[72800,72999,"GO"],[73000,73699,"DF"],[73700,76799,"GO"],[76800,76999,"RO"],[77000,77999,"TO"],[78000,78899,"MT"],[78900,78999,"RO"],[79000,79999,"MS"],[80000,87999,"PR"],[88000,89999,"SC"],[90000,99999,"RS"]];
function cepClean(cep) { return String(cep || "").replace(/\D/g, ""); }
function cepToUF(cep) { const n = +cepClean(cep).slice(0, 5); const r = CEP_RANGES.find(([a, b]) => n >= a && n <= b); return r ? r[2] : null; }
function maskCep(v) { v = cepClean(v).slice(0, 8); return v.length > 5 ? v.slice(0, 5) + "-" + v.slice(5) : v; }

/* Opções de frete por CEP (Padrão e Expressa), com data prevista */
function shippingOptions(cep, subtotal = 0, freeCoupon = false) {
  const c = cepClean(cep);
  if (c.length !== 8) return { ok:false, msg:"Digite um CEP com 8 números" };
  const uf = cepToUF(c);
  if (!uf) return { ok:false, msg:"CEP não encontrado" };
  const n = +c.slice(0, 5);
  const capitalSP = (n >= 1000 && n <= 5999) || (n >= 8000 && n <= 8499);
  const table = { SP:[capitalSP ? 2 : 3, capitalSP ? 12.90 : 15.90], SE:[5, 22.90], S:[5, 24.90], CO:[6, 28.90], NE:[8, 34.90], N:[10, 42.90] };
  const [dias, valor] = table[UF[uf].reg];
  const free = subtotal >= 299 || freeCoupon;
  const opts = [
    { id:"padrao", nome:"Padrão", dias, valor: free ? 0 : valor, valorCheio: valor },
    { id:"expressa", nome:"Expressa", dias: Math.max(1, Math.ceil(dias / 2)), valor: Math.round(valor * 1.75 * 100) / 100 },
  ].map(o => ({ ...o, previsao: addBusinessDays(new Date(), o.dias) }));
  return { ok:true, uf, cep:maskCep(c), regiao: capitalSP ? "São Paulo capital" : (uf === "SP" ? "Estado de São Paulo" : UF[uf].cap + " e região"), opcoes: opts, free };
}
function addBusinessDays(d, n) { const r = new Date(d); let k = 0; while (k < n) { r.setDate(r.getDate() + 1); const w = r.getDay(); if (w !== 0 && w !== 6) k++; } return r; }
function simulateDelivery(cep) { const r = shippingOptions(cep); if (!r.ok) return r; const o = r.opcoes[0]; return { ok:true, dias:o.dias, valor:o.valor, regiao:r.regiao, previsao: fmtDate(o.previsao, { weekday:"long", day:"2-digit", month:"long" }) }; }
/* Endereço real pelo ViaCEP (funciona online; sem internet cai no cálculo por faixa de CEP) */
async function lookupCep(cep) {
  const c = cepClean(cep); if (c.length !== 8) return null;
  try {
    const ctl = new AbortController(); const t = setTimeout(() => ctl.abort(), 3500);
    const r = await fetch(`https://viacep.com.br/ws/${c}/json/`, { signal: ctl.signal }); clearTimeout(t);
    const j = await r.json(); if (j.erro) return null;
    return { rua:j.logradouro, bairro:j.bairro, cidade:j.localidade, uf:j.uf };
  } catch { const uf = cepToUF(c); return uf ? { rua:"", bairro:"", cidade:"", uf } : null; }
}

/* Totais compartilhados com o checkout (mesma regra nos dois lugares) */
function cartTotals() {
  const cart = getCart(), sub = cartSubtotal();
  const code = store.get("vf_coupon", null);
  const coupon = code ? applyCoupon(code, cart) : null;
  const validCoupon = coupon && coupon.ok ? coupon : null;
  const ship = store.get("vf_ship", null);
  const opts = ship ? shippingOptions(ship.cep, sub, validCoupon?.freeShipping) : null;
  const opt = opts && opts.ok ? (opts.opcoes.find(o => o.id === ship.id) || opts.opcoes[0]) : null;
  const discount = validCoupon ? validCoupon.discount : 0;
  return { cart, sub, coupon:validCoupon, couponErr: coupon && !coupon.ok ? coupon : null, opts, opt, discount, frete: opt ? opt.valor : null, total: Math.max(0, sub - discount + (opt ? opt.valor : 0)) };
}

/* Coordenadas aproximadas de cidades (o mapa usa a cidade real quando conhecida; senão, a capital do estado) */
const CITY_COORDS = {
  "boituva/sp":[-23.28,-47.67], "ipero/sp":[-23.35,-47.69], "sorocaba/sp":[-23.50,-47.46], "tatui/sp":[-23.36,-47.86], "itu/sp":[-23.26,-47.30],
  "porto feliz/sp":[-23.21,-47.52], "cerquilho/sp":[-23.17,-47.74], "tiete/sp":[-23.10,-47.71], "campinas/sp":[-22.91,-47.06], "jundiai/sp":[-23.19,-46.88],
  "sao paulo/sp":[-23.55,-46.63], "guarulhos/sp":[-23.46,-46.53], "osasco/sp":[-23.53,-46.79], "santo andre/sp":[-23.66,-46.53], "sao bernardo do campo/sp":[-23.69,-46.56],
  "santos/sp":[-23.96,-46.33], "sao jose dos campos/sp":[-23.18,-45.89], "ribeirao preto/sp":[-21.18,-47.81], "sao jose do rio preto/sp":[-20.81,-49.38],
  "piracicaba/sp":[-22.73,-47.65], "bauru/sp":[-22.31,-49.06], "botucatu/sp":[-22.89,-48.44], "itapetininga/sp":[-23.59,-48.05], "marilia/sp":[-22.21,-49.95],
  "presidente prudente/sp":[-22.12,-51.39], "araraquara/sp":[-21.79,-48.18], "limeira/sp":[-22.56,-47.40], "americana/sp":[-22.74,-47.33], "franca/sp":[-20.54,-47.40],
  "niteroi/rj":[-22.88,-43.10], "petropolis/rj":[-22.51,-43.18], "uberlandia/mg":[-18.91,-48.27], "juiz de fora/mg":[-21.76,-43.35], "contagem/mg":[-19.93,-44.05],
  "londrina/pr":[-23.31,-51.16], "maringa/pr":[-23.42,-51.94], "joinville/sc":[-26.30,-48.85], "blumenau/sc":[-26.92,-49.07], "caxias do sul/rs":[-29.17,-51.18],
  "feira de santana/ba":[-12.27,-38.97], "campina grande/pb":[-7.23,-35.88], "uberaba/mg":[-19.75,-47.93], "anapolis/go":[-16.33,-48.95],
};
function cityCoords(cidade, uf) { const k = norm((cidade || "") + "/" + uf); return CITY_COORDS[k] || null; }

/* ---------- PEDIDOS ---------- */
const HOUR = 3600e3, DAY = 24 * HOUR;
function getOrders() { return store.get("vf_orders", []).map(normalizeOrder); }
function saveOrders(list) { store.set("vf_orders", list); }
function getOrder(id) { return getOrders().find(o => o.id === id); }
function updateOrder(id, fn) { const l = getOrders(); const o = l.find(x => x.id === id); if (o) { fn(o); saveOrders(l); } return o; }
function normalizeOrder(o) {
  // pedidos da versão antiga não tinham itens / rastreio
  o.items = o.items || [];
  o.address = o.address || { nome:o.nome || "Cliente", cep:"01310-100", rua:"Av. Paulista, 1000", bairro:"Bela Vista", cidade:"São Paulo", uf:"SP" };
  o.shipping = o.shipping || { id:"padrao", nome:"Padrão", dias:2, valor:0 };
  o.tracking = o.tracking || trackingCode(o.id);
  o.returns = o.returns || [];
  o.shift = o.shift || 0;
  o.total = o.total || 0;
  return o;
}
function trackingCode(seed) { const h = String(hashStr(seed) * 7919).padStart(11, "0").slice(0, 11); return "BR" + h + "VF"; }
function createOrder({ items, address, shipping, payment, installments, coupon, subtotal, discount, total, email }) {
  const now = Date.now();
  const id = "VF" + String(now).slice(-8);
  const o = normalizeOrder({ id, date:new Date(now).toISOString(), items, address, shipping, payment, installments, coupon, subtotal, discount, total, email, nome:address.nome, method:payment });
  const l = getOrders(); l.unshift(o); saveOrders(l);
  return o;
}

/* Linha do tempo do rastreio: gerada de forma determinística pela data do pedido, prazo e destino.
   "shift" é o avanço de tempo da simulação (botão Avançar / Simular ao vivo). */
function orderRoute(o) {
  const uf = UF[o.address.uf] || UF.SP;
  const pts = [{ ...ORIGIN, kind:"origin" }, { ...NATIONAL_HUB, kind:"hub" }];
  if (uf.hub) pts.push({ name:"Unidade de triagem " + uf.hub[0], lat:uf.hub[1], lon:uf.hub[2], kind:"hub" });
  const c = cityCoords(o.address.cidade, o.address.uf);
  const jitter = (hashStr(o.address.cep) % 100) / 1000;
  pts.push({ name:(o.address.cidade || uf.cap) + "/" + o.address.uf, lat:c ? c[0] : uf.lat + jitter, lon:c ? c[1] : uf.lon - jitter, kind:"dest" });
  return pts;
}
function orderEvents(o) {
  const t0 = new Date(o.date).getTime();
  const T = addBusinessDays(new Date(t0), Math.max(1, o.shipping.dias)).getTime() - t0; // prazo em dias úteis
  const route = orderRoute(o);
  const dest = route[route.length - 1];
  const hubs = route.slice(1, -1);
  const paidAfter = o.payment === "boleto" ? Math.min(18 * HOUR, T * 0.15) : 2 * 60e3;
  const at = f => t0 + paidAfter + f * (T - paidAfter);
  const ev = [
    { key:"placed",  icon:"bag",    title:"Pedido realizado", text:`Pedido #${o.id} recebido pela Velforce.`, t:t0 },
    { key:"paid",    icon:"card",   title:"Pagamento confirmado", text: o.payment === "boleto" ? "Boleto compensado." : o.payment === "pix" ? "Pix aprovado." : "Pagamento no cartão aprovado.", t:t0 + paidAfter },
    { key:"prep",    icon:"box",    title:"Em preparação", text:"Seus produtos estão sendo separados e embalados no " + ORIGIN.name + ".", t:at(0.06) },
    { key:"label",   icon:"box",    title:"Etiqueta emitida", text:"Pacote pronto, aguardando coleta da transportadora VF Express.", t:at(0.14) },
    { key:"shipped", icon:"truck",  title:"Pedido enviado", text:"Coletado pela VF Express em Sorocaba/SP.", t:at(0.20), leg:0, legP:0 },
    { key:"transit", icon:"truck",  title:"Em trânsito", text:"Saiu do " + ORIGIN.name + " com destino a " + NATIONAL_HUB.name + ".", t:at(0.24), leg:0, legP:0 },
  ];
  // hubs intermediários
  const span = 0.76 - 0.30; const step = span / hubs.length;
  hubs.forEach((h, i) => {
    const a = 0.30 + i * step;
    ev.push({ key:"transit", icon:"pin", title:"Chegou ao centro de triagem", text:h.name.startsWith("Centro") ? "Chegou ao " + h.name + "." : "Chegou à " + h.name + ".", t:at(a), leg:i, legP:1 });
    ev.push({ key:"transit", icon:"truck", title:"Em trânsito", text:"Saiu de " + h.name.replace(/^(Centro de distribuição|Unidade de triagem) /, "") + " com destino a " + (i + 1 < hubs.length ? hubs[i + 1].name.replace(/^Unidade de triagem /, "") : dest.name) + ".", t:at(a + step * 0.35), leg:i + 1, legP:0 });
  });
  const dDay = new Date(t0 + T); dDay.setHours(14, 20 + (hashStr(o.id) % 30), 0, 0);
  const deliver = Math.max(dDay.getTime(), at(0.99));
  const out = Math.max(at(0.80), deliver - 5.5 * HOUR);
  ev.push({ key:"local",    icon:"pin",   title:"Chegou na unidade de entrega", text:"Pacote na unidade VF Express de " + dest.name + ".", t:Math.min(at(0.78), out - 6 * HOUR), leg:route.length - 2, legP:0.92 });
  ev.push({ key:"out",      icon:"bike",  title:"Saiu para entrega", text:"O entregador " + ["Carlos","Rafael","Juliana","Marcos","Bruna"][hashStr(o.id) % 5] + " está a caminho do seu endereço. Fique atento!", t:out, leg:route.length - 2, legP:0.92 });
  ev.push({ key:"delivered",icon:"check", title:"Pedido entregue", text:"Entregue para " + (o.address.nome || "o destinatário") + " em " + dest.name + ".", t:deliver, leg:route.length - 2, legP:1 });
  return ev.sort((a, b) => a.t - b.t);
}
const STAGES = [
  { key:"paid",      label:"Pagamento" },
  { key:"prep",      label:"Preparando" },
  { key:"shipped",   label:"Enviado" },
  { key:"transit",   label:"Em trânsito" },
  { key:"out",       label:"Saiu p/ entrega" },
  { key:"delivered", label:"Entregue" },
];
function orderNow(o) { return Date.now() + (o.shift || 0); }
function trackingState(o) {
  const ev = orderEvents(o);
  const now = orderNow(o);
  const done = ev.filter(e => e.t <= now);
  const last = done[done.length - 1] || ev[0];
  const next = ev.find(e => e.t > now) || null;
  // progresso do caminhão no mapa (por trecho da rota)
  const route = orderRoute(o);
  let leg = 0, legP = 0;
  const moving = done.filter(e => e.leg != null);
  if (moving.length) {
    const lm = moving[moving.length - 1];
    leg = lm.leg; legP = lm.legP;
    const nm = ev.find(e => e.t > now && e.leg != null);
    if (nm && lm.legP === 0 && nm.leg === lm.leg) { // em movimento entre dois eventos
      legP = Math.min(1, (now - lm.t) / (nm.t - lm.t)) * nm.legP;
    }
  }
  const stageOrder = ["placed","paid","prep","label","shipped","transit","local","out","delivered"];
  const lastKey = last.key;
  const stageIdx = (() => { const k = lastKey === "label" ? "prep" : lastKey === "local" ? "transit" : lastKey === "placed" ? null : lastKey; return k ? STAGES.findIndex(s => s.key === k) : -1; })();
  return { events:ev, done, last, next, route, leg, legP, stageIdx, delivered:lastKey === "delivered", deliveredAt: lastKey === "delivered" ? last.t : null, eta: ev[ev.length - 1].t, statusKey:lastKey, order:stageOrder.indexOf(lastKey) };
}
function orderStatus(o) {
  if (o.cancelled) return { key:"cancelled", label:"Cancelado", tone:"danger" };
  const st = trackingState(o);
  const openRet = o.returns.find(r => !returnState(o, r).finished);
  if (openRet) return { key:"return", label:"Devolução em andamento", tone:"warn", st };
  if (o.returns.length && o.returns.every(r => returnState(o, r).finished)) return { key:"returned", label: o.returns.some(r => r.type === "troca") ? "Troca concluída" : "Reembolsado", tone:"muted", st };
  const map = { placed:["topay","Aguardando pagamento","warn"], paid:["toship","Pagamento confirmado","info"], prep:["toship","Em preparação","info"], label:["toship","Em preparação","info"], shipped:["shipping","Enviado","info"], transit:["shipping","Em trânsito","info"], local:["shipping","Em trânsito","info"], out:["shipping","Saiu para entrega","info"], delivered:["done", o.received ? "Concluído" : "Entregue","ok"] };
  const [key, label, tone] = map[st.statusKey];
  return { key, label, tone, st };
}
function advanceOrder(id) {
  return updateOrder(id, o => { const st = trackingState(o); if (st.next) o.shift += (st.next.t - orderNow(o)) + 1000; });
}
function resetOrderSim(id) { return updateOrder(id, o => { o.shift = 0; }); }

/* ---------- DEVOLUÇÕES ---------- */
const RETURN_REASONS = ["Tamanho não serviu","Produto com defeito","Produto diferente do anúncio","Chegou danificado","Recebi o item errado","Me arrependi da compra"];
const RETURN_WINDOW_DAYS = 30;
function returnEligibility(o) {
  const st = trackingState(o);
  if (o.cancelled) return { ok:false, msg:"Pedido cancelado." };
  if (!st.delivered) return { ok:false, msg:"A devolução fica disponível assim que o pedido for entregue." };
  const days = (orderNow(o) - st.deliveredAt) / DAY;
  if (days > RETURN_WINDOW_DAYS) return { ok:false, msg:`O prazo de ${RETURN_WINDOW_DAYS} dias após a entrega terminou.` };
  const avail = returnableItems(o);
  if (!avail.length) return { ok:false, msg:"Todos os itens deste pedido já estão em devolução." };
  return { ok:true, daysLeft: Math.ceil(RETURN_WINDOW_DAYS - days), items:avail };
}
function returnableItems(o) {
  return o.items.map(it => {
    const used = o.returns.flatMap(r => r.items).filter(r => r.id === it.id && r.size === it.size).reduce((s, r) => s + r.qty, 0);
    return { ...it, available: it.qty - used };
  }).filter(it => it.available > 0);
}
function requestReturn(orderId, data) {
  let created = null;
  updateOrder(orderId, o => {
    const value = data.items.reduce((s, it) => s + it.price * it.qty, 0);
    created = { id:"DV" + String(Date.now()).slice(-7), date:new Date(orderNow(o)).toISOString(), shift:0, value, postCode: "PV" + String(hashStr(orderId + Date.now())).slice(0, 9), ...data };
    o.returns.push(created);
  });
  return created ? { ok:true, ret:created } : { ok:false, msg:"Pedido não encontrado" };
}
function returnEvents(o, r) {
  const t0 = new Date(r.date).getTime();
  const coleta = r.shipMode === "coleta";
  const refundTxt = r.type === "troca" ? `Novo produto (tamanho ${esc(r.newSize || "—")}) enviado. Acompanhe pelo mesmo pedido.` :
    r.refund === "vale" ? `Vale-compra de ${money(r.value * 1.1)} liberado na sua conta (10% de bônus).` :
    r.refund === "pix" ? `Reembolso de ${money(r.value)} enviado por Pix.` : `Estorno de ${money(r.value)} solicitado à operadora do cartão (aparece em até 2 faturas).`;
  return [
    { key:"req",  title:"Devolução solicitada", text:`Solicitação ${r.id} registrada. Motivo: ${esc(r.reason)}.`, t:t0 },
    { key:"ok",   title:"Devolução aprovada", text: coleta ? "Coleta agendada no seu endereço. Deixe o produto embalado." : `Leve o pacote a uma agência dos Correios com o código de postagem ${r.postCode}. Postagem grátis.`, t:t0 + 3 * HOUR },
    { key:"post", title: coleta ? "Produto coletado" : "Produto postado", text: coleta ? "O entregador retirou o pacote no seu endereço." : "Pacote postado e a caminho do nosso CD.", t:t0 + 1.2 * DAY },
    { key:"recv", title:"Recebido no CD Velforce", text:"Seu produto chegou ao nosso centro de distribuição em Sorocaba/SP.", t:t0 + 3.5 * DAY },
    { key:"insp", title:"Conferência concluída", text:"Produto conferido e aprovado pela nossa equipe.", t:t0 + 4 * DAY },
    { key:"done", title: r.type === "troca" ? "Troca enviada" : "Reembolso concluído", text: refundTxt, t:t0 + 4.4 * DAY },
  ];
}
function returnState(o, r) {
  const ev = returnEvents(o, r); const now = orderNow(o) + (r.shift || 0); // mesmo relógio do pedido
  const done = ev.filter(e => e.t <= now);
  return { events:ev, done, next:ev.find(e => e.t > now) || null, finished: done.length === ev.length, idx: done.length - 1 };
}
function advanceReturn(orderId, retId) {
  updateOrder(orderId, o => { const r = o.returns.find(x => x.id === retId); if (!r) return; const st = returnState(o, r); if (st.next) r.shift += st.next.t - (orderNow(o) + r.shift) + 1000; });
}
function allReturns() { return getOrders().flatMap(o => o.returns.map(r => ({ order:o, ret:r }))).sort((a, b) => new Date(b.ret.date) - new Date(a.ret.date)); }

/* ---------- PEDIDOS DE DEMONSTRAÇÃO ---------- */
function createDemoOrders() {
  const s = getSession() || { nome:"Arthur Dias", email:"arthur.dias@gmail.com" };
  const mk = (daysAgo, ids, addr, ship, pay) => {
    const items = ids.map(([id, size, qty]) => { const p = getProduct(id); return { id, name:p.name, size, qty, price:p.price, img:p.img }; });
    const subtotal = items.reduce((t, i) => t + i.price * i.qty, 0);
    const t = Date.now() - daysAgo * DAY;
    const id = "VF" + String(t).slice(-8);
    return normalizeOrder({ id, date:new Date(t).toISOString(), items, address:{ nome:s.nome, ...addr }, shipping:ship, payment:pay, installments:1, subtotal, discount:0, total:subtotal + ship.valor, email:s.email, nome:s.nome, method:pay });
  };
  const a = mk(6.2, [["tenis-vans","41",1],["camiseta-preta","M",1]], { cep:"01310-100", rua:"Av. Paulista, 1000", bairro:"Bela Vista", cidade:"São Paulo", uf:"SP" }, { id:"padrao", nome:"Padrão", dias:2, valor:0 }, "pix");
  const b = mk(1.6, [["bola-basket","Único",1],["garrafa-darkness","Único",1]], { cep:"30130-010", rua:"Av. Afonso Pena, 1500", bairro:"Centro", cidade:"Belo Horizonte", uf:"MG" }, { id:"padrao", nome:"Padrão", dias:5, valor:22.90 }, "card");
  saveOrders([b, a, ...getOrders()]);
  return [b, a];
}
