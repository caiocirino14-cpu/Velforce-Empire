/* checkout.js — finalizar compra: dados, endereço pelo CEP, frete, pagamento (Pix, cartão até 5x, boleto)
   e gravação do pedido no banco de dados (depende de global.js, frete.js e db.js; digits, cpfValido e máscaras ficam no global.js) */
let resumo = null;

/* ---------- validações do cartão ---------- */
function luhn(num) {
  let s = 0, dobra = false;
  for (let i = num.length - 1; i >= 0; i--) { let d = Number(num[i]); if (dobra) { d *= 2; if (d > 9) d -= 9; } s += d; dobra = !dobra; }
  return s % 10 === 0;
}
function bandeira(num) {
  if (/^(4011|4312|4389|4514|4573|5041|5066|5067|509|6277|6362|6363|650|6516|6550)/.test(num)) return "Elo";
  if (/^(606282|3841)/.test(num)) return "Hipercard";
  if (/^3[47]/.test(num)) return "Amex";
  if (/^(5[1-5]|2(2[2-9]|[3-6]\d|7[01]|720))/.test(num)) return "Mastercard";
  if (/^4/.test(num)) return "Visa";
  return "";
}
function validadeOk(v) {
  const m = /^(\d{2})\/(\d{2})$/.exec(v);
  if (!m || +m[1] < 1 || +m[1] > 12) return false;
  const fim = new Date(2000 + +m[2], +m[1], 1); // primeiro dia do mês seguinte
  return fim > new Date();
}

/* ---------- máscaras ---------- */
const MASKS = {
  telefone: maskTelefone,
  cpf: maskCpf,
  cc_numero: (v) => digits(v).slice(0, 19).replace(/(\d{4})(?=\d)/g, "$1 "),
  cc_validade: (v) => { const d = digits(v).slice(0, 4); return d.length > 2 ? d.slice(0, 2) + "/" + d.slice(2) : d; },
  cc_cvv: (v) => digits(v).slice(0, 4),
};

/* marca o campo como inválido e mostra a mensagem logo abaixo */
function marcar(input, ok, msg) {
  const f = input.closest(".f");
  f.classList.toggle("invalid", !ok);
  let err = f.querySelector(".err-msg");
  if (!ok) { if (!err) { err = document.createElement("small"); err.className = "err-msg"; f.append(err); } err.textContent = msg; }
  else if (err) err.remove();
  return ok;
}

/* ---------- QR Code de demonstração (desenho gerado a partir do código Pix) ---------- */
function qrSVG(text, n = 29) {
  let h = 2166136261;
  for (const ch of text) { h ^= ch.charCodeAt(0); h = Math.imul(h, 16777619); }
  const rnd = () => { h ^= h << 13; h ^= h >>> 17; h ^= h << 5; return (h >>> 0) / 4294967296; };
  const corners = [[0, 0], [n - 7, 0], [0, n - 7]];
  let d = "";
  for (let y = 0; y < n; y++) for (let x = 0; x < n; x++) {
    const c = corners.find(([cx, cy]) => x >= cx - 1 && x <= cx + 7 && y >= cy - 1 && y <= cy + 7);
    let dark;
    if (c) {
      const dx = x - c[0], dy = y - c[1];
      dark = dx >= 0 && dx <= 6 && dy >= 0 && dy <= 6 && (dx === 0 || dx === 6 || dy === 0 || dy === 6 || (dx >= 2 && dx <= 4 && dy >= 2 && dy <= 4));
    } else dark = rnd() < 0.5;
    if (dark) d += `M${x} ${y}h1v1h-1z`;
  }
  return `<svg class="pix-qr" viewBox="-2 -2 ${n + 4} ${n + 4}" role="img" aria-label="QR Code Pix de demonstração"><rect x="-2" y="-2" width="${n + 4}" height="${n + 4}" fill="#fff"/><path d="${d}" fill="#130f47"/></svg>`;
}

/* ---------- resumo lateral ---------- */
function renderSummary() {
  resumo = calcularResumo();
  const r = resumo;
  document.getElementById("co-items").innerHTML = r.items.map((it) => `
    <li>
      <img src="${imgSrc(it.id)}" alt="" class="${imgClass(it.p)}"${posStyle(it.p)}>
      <span><b>${esc(it.p.name)}</b><span class="q">${it.qty} × ${fmt(it.p.price)}</span>${sizeSelectHTML(it)}</span>
      <strong>${fmt(it.p.price * it.qty)}</strong>
    </li>`).join("");
  document.getElementById("co-sub").textContent = fmt(r.sub);
  document.getElementById("co-row-disc").hidden = !r.discount;
  document.getElementById("co-cupom").textContent = r.coupon ? r.coupon.label : "";
  document.getElementById("co-disc").textContent = "− " + fmt(r.discount);
  document.getElementById("co-frete").innerHTML = r.frete ? (r.frete.valor ? fmt(r.frete.valor) : '<span class="ok">Grátis</span>') : '<span class="muted">Informe o CEP</span>';
  document.getElementById("co-prazo").textContent = r.frete ? `${r.frete.nome}: chega ${FRETE.fmtData(r.frete.previsao)}` : "";
  document.getElementById("co-total").textContent = fmt(r.total);
  document.getElementById("co-inst").textContent = installments(r.total).replace(/^ou /, "ou em até ");
  document.getElementById("co-confirm-total").textContent = fmt(r.total);
  renderParcelas();
}
function renderParcelas() {
  const sel = document.getElementById("parcelas");
  const total = resumo.total, n = maxParcelas(total);
  const atual = Number(sel.value) || Math.min(store.get("vf_parcelas", 1), n);
  sel.innerHTML = Array.from({ length: n }, (_, i) => i + 1)
    .map((k) => `<option value="${k}"${k === Math.min(atual, n) ? " selected" : ""}>${k === 1 ? `1x de ${fmt(total)} (à vista)` : `${k}x de ${fmt(total / k)} sem juros`}</option>`).join("");
}
function renderShip() {
  const box = document.getElementById("co-ship");
  if (resumo.frete) box.innerHTML = freteOptionsHTML(resumo.ops, resumo.frete.id, "frete-co");
  else box.innerHTML = '<p class="co-hint">Informe o CEP para ver prazos e valores.</p>';
}

/* ---------- CEP: busca o endereço e calcula o frete ---------- */
let ultimoCep = "";
async function onCep(input, form) {
  const cep = FRETE.limpar(input.value);
  const status = document.getElementById("cep-status");
  if (cep.length < 8) { status.textContent = ""; status.className = "cep-status"; return; }
  if (cep === ultimoCep) return;
  ultimoCep = cep;
  if (!FRETE.valido(cep)) { status.textContent = "CEP inválido"; status.className = "cep-status err"; return; }
  const salvo = FRETE.salvo();
  FRETE.salvar(cep, (salvo && salvo.opcao) || "normal");
  renderSummary(); renderShip();
  status.textContent = "Buscando…"; status.className = "cep-status";
  const end = await FRETE.buscarEndereco(cep);
  if (FRETE.limpar(input.value) !== cep) return; // o cliente já digitou outro CEP
  const F = form.elements;
  if (end && end.cidade) {
    if (end.logradouro) F.logradouro.value = end.logradouro;
    if (end.bairro) F.bairro.value = end.bairro;
    F.cidade.value = end.cidade; F.uf.value = end.uf;
    FRETE.salvar(cep, FRETE.salvo().opcao, { cidade: end.cidade, uf: end.uf, logradouro: end.logradouro, bairro: end.bairro });
    status.textContent = "✓ " + end.cidade + "/" + end.uf; status.className = "cep-status ok";
    (end.logradouro ? F.numero : F.logradouro).focus();
  } else {
    if (end && end.uf && !F.uf.value) F.uf.value = end.uf;
    status.textContent = end && end.naoEncontrado ? "CEP não encontrado" : "Preencha o endereço";
    status.className = "cep-status " + (end && end.naoEncontrado ? "err" : "");
  }
  renderSummary(); renderShip();
}

/* ---------- etapas ---------- */
function validarEtapa1(form) {
  const F = form.elements;
  const regras = [
    [F.nome, (v) => v.trim().split(/\s+/).length >= 2, "Digite nome e sobrenome."],
    [F.email, (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v.trim()), "Digite um e-mail válido, ex.: nome@email.com"],
    [F.telefone, (v) => digits(v).length >= 10, "Digite o telefone com DDD."],
    [F.cpf, cpfValido, "CPF inválido. Confira os números."],
    [F.cep, (v) => FRETE.valido(v), "CEP inválido."],
    [F.logradouro, (v) => v.trim().length >= 3, "Informe a rua."],
    [F.numero, (v) => v.trim().length >= 1, "Informe o número (ou S/N)."],
    [F.bairro, (v) => v.trim().length >= 2, "Informe o bairro."],
    [F.cidade, (v) => v.trim().length >= 2, "Informe a cidade."],
    [F.uf, (v) => !!v, "Escolha o estado."],
  ];
  const ok = regras.map(([el, fn, msg]) => marcar(el, fn(el.value), msg)).every(Boolean);
  const msg = document.getElementById("msg-1");
  if (!ok) { msg.textContent = "Corrija os campos destacados."; form.querySelector(".f.invalid input, .f.invalid select")?.focus(); return false; }
  if (!resumo.frete) { msg.textContent = "Escolha a forma de entrega."; return false; }
  msg.textContent = "";
  return true;
}
function abrirEtapa(n, form) {
  const s1 = document.getElementById("step-1"), s2 = document.getElementById("step-2");
  const F = form.elements;
  if (n === 2) {
    s1.classList.remove("open"); s1.classList.add("done");
    document.getElementById("body-1").hidden = true;
    document.getElementById("edit-1").hidden = false;
    const sum = document.getElementById("sum-1");
    sum.innerHTML = `<b>${esc(F.nome.value.trim())}</b> · ${esc(F.email.value.trim())}<br>${esc(F.logradouro.value.trim())}, ${esc(F.numero.value.trim())}${F.complemento.value.trim() ? " – " + esc(F.complemento.value.trim()) : ""} · ${esc(F.cidade.value.trim())}/${F.uf.value}<br>${resumo.frete.nome} · ${resumo.frete.valor ? fmt(resumo.frete.valor) : "grátis"} · chega ${FRETE.fmtData(resumo.frete.previsao)}`;
    sum.hidden = false;
    s2.classList.add("open");
    document.getElementById("body-2").hidden = false;
    document.getElementById("st-2").className = "done"; document.getElementById("st-3").className = "on";
    s2.scrollIntoView({ behavior: "smooth", block: "start" });
    setTimeout(() => form.querySelector('input[name="metodo"]:checked')?.focus({ preventScroll: true }), 400);
  } else {
    s1.classList.add("open"); s1.classList.remove("done");
    document.getElementById("body-1").hidden = false;
    document.getElementById("edit-1").hidden = true;
    document.getElementById("sum-1").hidden = true;
    s2.classList.remove("open");
    document.getElementById("body-2").hidden = true;
    document.getElementById("st-2").className = "on"; document.getElementById("st-3").className = "";
    s1.scrollIntoView({ behavior: "smooth", block: "start" });
  }
}

function metodoAtual(form) { return form.querySelector('input[name="metodo"]:checked').value; }
function mostrarPainel(form) {
  const m = metodoAtual(form);
  form.querySelectorAll(".pay-panel").forEach((p) => (p.hidden = p.dataset.panel !== m));
  document.getElementById("msg-2").textContent = "";
}
function atualizarCartao(form) {
  const F = form.elements;
  const num = digits(F.cc_numero.value), b = bandeira(num);
  document.getElementById("cc-brand").textContent = b;
  const prev = document.getElementById("cc-preview");
  prev.dataset.brand = b.toLowerCase();
  document.getElementById("cc-brand-prev").textContent = b || "CARTÃO";
  document.getElementById("cc-num-prev").textContent = (num + "•".repeat(Math.max(0, 16 - num.length))).replace(/(.{4})(?=.)/g, "$1 ");
  document.getElementById("cc-name-prev").textContent = F.cc_nome.value.trim().toUpperCase() || "NOME DO TITULAR";
  document.getElementById("cc-exp-prev").textContent = F.cc_validade.value || "MM/AA";
}
function validarPagamento(form) {
  if (metodoAtual(form) !== "cartao") return true;
  const F = form.elements, num = digits(F.cc_numero.value);
  return [
    marcar(F.cc_numero, num.length >= 13 && luhn(num) && !!bandeira(num), "Número de cartão inválido."),
    marcar(F.cc_nome, F.cc_nome.value.trim().split(/\s+/).length >= 2, "Digite o nome como está no cartão."),
    marcar(F.cc_validade, validadeOk(F.cc_validade.value), "Validade inválida ou vencida."),
    marcar(F.cc_cvv, digits(F.cc_cvv.value).length >= 3, "CVV inválido."),
  ].every(Boolean);
}

/* ---------- confirmação ---------- */
function painelPagamento(c) {
  const pg = c.pagamento;
  if (pg.status === "aprovado") {
    return `<div class="panel pay-ok">
      <h3><span class="badge-st ok">✓ Pagamento aprovado</span></h3>
      <dl class="kv">
        <dt>Forma</dt><dd>${METODOS[pg.metodo]}${pg.bandeira ? ` · ${pg.bandeira} final ${pg.final_cartao}` : ""}</dd>
        ${pg.metodo === "cartao" ? `<dt>Parcelas</dt><dd>${pg.parcelas === 1 ? "À vista" : `${pg.parcelas}x de ${fmt(pg.valor_parcela)} sem juros`}</dd>` : ""}
        <dt>Total</dt><dd>${fmt(pg.valor)}</dd>
      </dl>
    </div>`;
  }
  if (pg.metodo === "pix") {
    return `<div class="panel">
      <h3>Pague com Pix <span class="badge-st wait">Aguardando pagamento</span></h3>
      <div class="pix-box">
        ${qrSVG(pg.pix_copia_cola)}
        <div class="pix-info">
          <p>Abra o app do seu banco, escolha <b>Pix › Ler QR Code</b> ou cole o código abaixo.</p>
          <div class="copy-field"><input readonly value="${esc(pg.pix_copia_cola)}" aria-label="Código Pix copia e cola"><button type="button" data-copy>Copiar</button></div>
          <p class="co-hint">Valor <b>${fmt(pg.valor)}</b> · expira em <b class="timer" data-expira="${pg.expira_em}">30:00</b></p>
          <button type="button" class="btn btn-navy" data-aprovar>Simular pagamento aprovado</button>
        </div>
      </div>
    </div>`;
  }
  return `<div class="panel">
    <h3>Boleto bancário <span class="badge-st wait">Aguardando pagamento</span></h3>
    <p>Pague em qualquer banco, lotérica ou app até <b>${new Date(pg.vencimento).toLocaleDateString("pt-BR")}</b>.</p>
    <div class="copy-field"><input readonly value="${esc(pg.boleto_linha)}" aria-label="Linha digitável do boleto"><button type="button" data-copy>Copiar</button></div>
    <p class="co-hint">Valor <b>${fmt(pg.valor)}</b> · compensação em até 2 dias úteis.</p>
    <button type="button" class="btn btn-navy" data-aprovar>Simular pagamento do boleto</button>
  </div>`;
}
function renderDone(pedidoId) {
  const c = Loja.pedidoCompleto(pedidoId), en = c.entrega, ped = c.pedido;
  const box = document.getElementById("co-done");
  box.innerHTML = `
    <div class="done-head">
      <div class="done-check"><svg viewBox="0 0 24 24"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg></div>
      <h2>Pedido <b>${ped.codigo}</b> confirmado!</h2>
      <p>Obrigado, ${esc(c.cliente.nome.split(" ")[0])}. O pedido foi gravado no banco de dados da loja.</p>
    </div>
    <div class="done-pay" id="done-pay">${painelPagamento(c)}</div>
    <div class="panel">
      <h3>Entrega</h3>
      <dl class="kv">
        <dt>Endereço</dt><dd>${esc(en.logradouro)}, ${esc(en.numero)}${en.complemento ? " – " + esc(en.complemento) : ""}<br>${esc(en.bairro)} · ${esc(en.cidade)}/${en.uf} · CEP ${FRETE.formatar(en.cep)}</dd>
        <dt>Modalidade</dt><dd>Entrega ${en.modalidade} · ${en.valor ? fmt(en.valor) : "grátis"}</dd>
        <dt>Previsão</dt><dd>${FRETE.fmtData(en.previsao)} (${en.prazo_dias} dias úteis)</dd>
        <dt>Rastreio</dt><dd><code>${en.codigo_rastreio}</code></dd>
        <dt>Itens</dt><dd>${c.itens.map((i) => `${i.quantidade}× ${esc(i.nome)}${i.tamanho ? ` (${i.tamanho})` : ""}`).join("<br>")}</dd>
      </dl>
      <div class="done-actions">
        <a class="btn btn-gold" href="pedidos.html#${ped.codigo}">Acompanhar pedido</a>
        <a class="btn btn-outline" href="inicio.html">Continuar comprando</a>
      </div>
    </div>`;
  box.hidden = false;
  iniciarTimers(box);
}
function iniciarTimers(root) {
  root.querySelectorAll("[data-expira]").forEach((el) => {
    const fim = new Date(el.dataset.expira).getTime();
    const tick = () => {
      const s = Math.max(0, Math.floor((fim - Date.now()) / 1000));
      el.textContent = s ? `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}` : "expirado";
      return s;
    };
    if (tick()) { const t = setInterval(() => { if (!tick() || !el.isConnected) clearInterval(t); }, 1000); }
  });
}
async function copiar(btn) {
  const input = btn.parentElement.querySelector("input");
  try { await navigator.clipboard.writeText(input.value); }
  catch { input.select(); document.execCommand("copy"); }
  btn.textContent = "Copiado ✓";
  setTimeout(() => (btn.textContent = "Copiar"), 1600);
}

/* ---------- início ---------- */
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("checkout");
  if (!form) return;
  const F = form.elements;
  if (!cartItems().length) {
    document.getElementById("co-layout").hidden = true;
    document.getElementById("co-empty").hidden = false;
    return;
  }
  F.uf.insertAdjacentHTML("beforeend", UFS_LISTA.map((u) => `<option>${u}</option>`).join(""));

  /* preenche com o que já sabemos: sessão, cadastro no banco, rascunho e CEP do carrinho */
  const sessao = store.get("vf_session", null);
  const rascunho = store.get("vf_checkout", {});
  const cliente = DB.primeiro("clientes", { email: rascunho.email || (sessao && sessao.email) || "" }) || {};
  const frete = FRETE.salvo() || {};
  /* dados do perfil (o endereço do perfil só vale se o CEP do carrinho for o mesmo ou não houver CEP calculado) */
  const perfil = currentUser() || {};
  const endPerfil = perfil.endereco && (!frete.cep || frete.cep === perfil.endereco.cep) ? perfil.endereco : {};
  const { senha: _s, endereco: _e, ...perfilDados } = perfil;
  const inicial = { ...cliente, ...perfilDados, ...endPerfil, ...(sessao || {}), ...frete, ...rascunho };
  ["nome", "email", "telefone", "cpf", "cep", "logradouro", "numero", "complemento", "bairro", "cidade", "uf"].forEach((k) => {
    if (inicial[k] && F[k]) F[k].value = MASKS[k] ? MASKS[k](inicial[k]) : k === "cep" ? FRETE.formatar(inicial[k]) : inicial[k];
  });
  /* o frete calculado tem que ser o do CEP que está no formulário */
  const cepForm = FRETE.limpar(F.cep.value);
  if (FRETE.valido(cepForm) && cepForm !== frete.cep) FRETE.salvar(cepForm, frete.opcao || "normal");
  if (FRETE.valido(cepForm)) {
    ultimoCep = cepForm;
    const s = FRETE.salvo(), st = document.getElementById("cep-status");
    st.textContent = s.cidade ? `✓ ${s.cidade}/${s.uf}` : ""; st.className = "cep-status ok";
  }

  renderSummary();
  renderShip();

  /* máscaras e rascunho (o cartão nunca é salvo) */
  form.addEventListener("input", (e) => {
    const el = e.target;
    if (MASKS[el.name]) el.value = MASKS[el.name](el.value);
    if (el.name === "cep") { el.value = FRETE.formatar(el.value); onCep(el, form); }
    if (el.name && el.name.startsWith("cc_")) atualizarCartao(form);
    if (el.closest(".f.invalid")) marcar(el, true);
    if (el.name && !el.name.startsWith("cc_") && !["metodo", "parcelas", "frete-co"].includes(el.name)) {
      const d = store.get("vf_checkout", {}); d[el.name] = el.value; store.set("vf_checkout", d);
    }
  });
  form.addEventListener("change", (e) => {
    const el = e.target;
    if (el.name === "frete-co") { FRETE.salvar(FRETE.limpar(F.cep.value), el.value); renderSummary(); renderShip(); }
    if (el.name === "metodo") mostrarPainel(form);
    if (el.name === "parcelas") store.set("vf_parcelas", Number(el.value));
    if (el.name === "uf") { const d = store.get("vf_checkout", {}); d.uf = el.value; store.set("vf_checkout", d); }
  });
  document.getElementById("co-items").addEventListener("change", (e) => {
    const sel = e.target.closest("[data-size-key]");
    if (sel) { setCartSize(sel.dataset.sizeKey, sel.value); renderSummary(); }
  });

  document.getElementById("to-step-2").addEventListener("click", () => { if (validarEtapa1(form)) abrirEtapa(2, form); });
  document.getElementById("edit-1").addEventListener("click", () => abrirEtapa(1, form));

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const msg = document.getElementById("msg-2");
    if (!validarEtapa1(form)) { abrirEtapa(1, form); return; }
    if (resumo.items.some(needsSize)) { msg.textContent = "Escolha o tamanho de todos os itens no resumo do pedido."; document.querySelector(".co-items .size-pick.missing select")?.focus(); return; }
    if (!validarPagamento(form)) { msg.textContent = "Confira os dados do cartão."; return; }
    const email = F.email.value.trim().toLowerCase();
    /* regra do cupom de primeira compra, consultando o banco */
    if (resumo.code === "REALEZA50") {
      const cli = DB.primeiro("clientes", { email });
      if (cli && DB.primeiro("pedidos", (p) => p.cliente_id === cli.id && p.status !== "cancelado")) {
        msg.textContent = "O cupom REALEZA50 vale só na primeira compra. Remova o cupom no carrinho ou use VELFORCE10.";
        return;
      }
    }
    const metodo = metodoAtual(form), num = digits(F.cc_numero.value);
    const btn = document.getElementById("co-confirm");
    btn.disabled = true; btn.classList.add("loading");
    const txt = btn.innerHTML; btn.textContent = "Processando pagamento…";
    await new Promise((r) => setTimeout(r, 1100));
    btn.disabled = false; btn.classList.remove("loading"); btn.innerHTML = txt;
    if (metodo === "cartao" && num.endsWith("0002")) {
      msg.textContent = "Pagamento recusado pela operadora (simulação). Use outro cartão ou escolha Pix.";
      return;
    }
    try {
      const r = resumo;
      const out = Loja.criarPedido({
        cliente: { nome: F.nome.value.trim(), email, telefone: digits(F.telefone.value), cpf: digits(F.cpf.value) },
        itens: r.items,
        cupom: r.coupon ? r.code : null,
        subtotal: r.sub, desconto: r.discount,
        frete: { id: r.frete.id, valor: r.frete.valor, dias: r.frete.dias, previsao: r.frete.previsao },
        endereco: {
          cep: FRETE.limpar(F.cep.value), logradouro: F.logradouro.value.trim(), numero: F.numero.value.trim(),
          complemento: F.complemento.value.trim(), bairro: F.bairro.value.trim(), cidade: F.cidade.value.trim(), uf: F.uf.value,
        },
        pagamento: metodo === "cartao"
          ? { metodo, parcelas: Number(F.parcelas.value) || 1, bandeira: bandeira(num), final: num.slice(-4), titular: F.cc_nome.value.trim().toUpperCase() }
          : { metodo },
      });
      /* compra concluída: limpa carrinho e cupom */
      store.set("vf_cart", []); store.set("vf_coupon", "");
      updateBadges("[data-badge='cart']");
      document.getElementById("co-layout").hidden = true;
      document.querySelector(".steps").innerHTML = '<span class="done">1 · Carrinho</span><span class="done">2 · Entrega</span><span class="done">3 · Pagamento</span>';
      renderDone(out.pedido.id);
      scrollTo({ top: 0, behavior: "smooth" });
      toast(`Pedido <b>${out.pedido.codigo}</b> registrado! 👑`, { time: 3500 });
    } catch (err) {
      msg.textContent = "Não foi possível gravar o pedido: " + err.message;
    }
  });

  /* ações na tela de confirmação */
  document.getElementById("co-done").addEventListener("click", (e) => {
    const cp = e.target.closest("[data-copy]");
    if (cp) return copiar(cp);
    if (e.target.closest("[data-aprovar]")) {
      const codigo = document.querySelector(".done-head b").textContent;
      const c = Loja.pedidoCompleto(codigo);
      try {
        Loja.aprovarPagamento(c.pedido.id);
        document.getElementById("done-pay").innerHTML = painelPagamento(Loja.pedidoCompleto(c.pedido.id));
        toast("Pagamento aprovado ✓ Seu pedido vai para separação.");
      } catch (err) { toast(err.message, { type: "error" }); }
    }
  });
});
