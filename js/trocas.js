/* trocas.js — troca grátis em até 30 dias após a entrega; a solicitação é gravada no banco
   (depende de global.js, frete.js e db.js) */
const fmtDia = (iso) => new Date(iso).toLocaleDateString("pt-BR");

function pedidosValidos() { return Loja.listarPedidos().filter((c) => c.pedido.status !== "cancelado"); }
const itensJaTrocados = (c) => new Set(c.trocas.filter((t) => t.status !== "cancelada").flatMap((t) => t.itens));

function renderSelect(lista, preferido) {
  const sel = document.getElementById("tr-pedido");
  const elegivel = lista.find((c) => Loja.podeTrocar(c).ok);
  const escolhido = lista.find((c) => c.pedido.codigo === preferido) || elegivel || lista[0];
  sel.innerHTML = lista.map((c) => {
    const t = Loja.podeTrocar(c);
    return `<option value="${c.pedido.id}"${c === escolhido ? " selected" : ""}>${c.pedido.codigo} · ${fmtDia(c.pedido.criado_em)} · ${fmt(c.pedido.total)} — ${t.ok ? t.motivo : t.motivo.toLowerCase()}</option>`;
  }).join("");
}

function pedidoAtual() { return Loja.pedidoCompleto(Number(document.getElementById("tr-pedido").value)); }

function renderPedido() {
  const c = pedidoAtual();
  if (!c) return;
  const t = Loja.podeTrocar(c);
  const prazo = document.getElementById("tr-prazo");
  prazo.className = "tr-prazo " + (t.ok ? "ok" : "wait");
  prazo.innerHTML = t.ok
    ? `✓ Entregue em <b>${fmtDia(c.entrega.entregue_em)}</b> · <b>${t.motivo}</b> (até ${fmtDia(new Date(new Date(c.entrega.entregue_em).getTime() + PRAZO_TROCA_DIAS * 864e5))})`
    : `${t.motivo}.${c.pedido.status !== "entregue" ? ` Status atual: <b>${STATUS_PEDIDO[c.pedido.status]}</b>. <a href="pedidos.html#${c.pedido.codigo}">Acompanhar ou simular a entrega</a>` : ""}`;

  const usados = itensJaTrocados(c);
  document.getElementById("tr-itens").innerHTML = c.itens.map((i) => {
    const p = byId(i.produto_id), usado = usados.has(i.id);
    return `<label class="tr-item${usado ? " used" : ""}">
      <input type="checkbox" name="itens" value="${i.id}"${usado || !t.ok ? " disabled" : ""}${c.itens.length === 1 && !usado && t.ok ? " checked" : ""}>
      <img src="${imgSrc(i.produto_id)}" alt="" class="${p ? imgClass(p) : ""}"${posStyle(p)}>
      <span><b>${esc(i.nome)}</b><small>${i.quantidade}× ${fmt(i.preco_unitario)}${i.tamanho ? ` · tam. ${i.tamanho}` : ""}${usado ? " · troca já solicitada" : ""}</small></span>
    </label>`;
  }).join("");
  document.getElementById("tr-enviar").disabled = !t.ok;
  atualizarTamanhos();
}

/* tamanhos possíveis para os itens marcados; sem tamanho (bolas, acessórios), a opção "trocar o tamanho" é desativada */
function atualizarTamanhos() {
  const c = pedidoAtual();
  const form = document.getElementById("troca-form");
  const marcados = [...form.querySelectorAll('input[name="itens"]:checked')].map((x) => c.itens.find((i) => i.id === Number(x.value)));
  const comTamanho = marcados.filter((i) => byId(i.produto_id) && CATS[byId(i.produto_id).cat].sizes);
  const sizes = [...new Set(comTamanho.flatMap((i) => CATS[byId(i.produto_id).cat].sizes))];
  const radioTam = form.querySelector('input[name="tipo"][value="tamanho"]');
  const semTamanho = marcados.length > 0 && !sizes.length;
  radioTam.disabled = semTamanho;
  radioTam.closest(".pay-opt").classList.toggle("off", semTamanho);
  if (semTamanho && radioTam.checked) form.querySelector('input[name="tipo"][value="vale"]').checked = true;
  const atual = comTamanho.length === 1 ? comTamanho[0].tamanho : null;
  document.getElementById("tr-tamanho").innerHTML = '<option value="">Escolha…</option>' + (sizes.length ? sizes : ["P", "M", "G", "GG"]).map((s) => `<option${s === atual ? " disabled" : ""}>${s}${s === atual ? " (atual)" : ""}</option>`).join("");
  document.getElementById("tr-tam-wrap").hidden = !radioTam.checked;
}

function renderLista() {
  const trocas = DB.selecionar("trocas", null, (a, b) => b.id - a.id);
  const box = document.getElementById("tr-lista");
  box.innerHTML = trocas.length ? `<ul class="tr-list">${trocas.map((t) => {
    const c = Loja.pedidoCompleto(t.pedido_id);
    const nomes = t.itens.map((id) => c.itens.find((i) => i.id === id)).filter(Boolean).map((i) => esc(i.nome)).join(", ");
    return `<li>
      <div class="tr-li-head"><b>${t.codigo}</b><span class="badge-st ok">Aprovada</span></div>
      <p>${nomes}</p>
      <small>Pedido ${c.pedido.codigo} · ${TIPOS_TROCA[t.tipo]}${t.novo_tamanho ? ` → ${t.novo_tamanho}` : ""} · ${esc(t.motivo)}</small>
      <small>Postagem grátis: <code>${t.codigo_postagem}</code> até ${fmtDia(t.postar_ate)}</small>
    </li>`;
  }).join("")}</ul>` : '<p class="co-hint">Nenhuma solicitação ainda.</p>';
}

function iniciar(preferido) {
  const lista = pedidosValidos();
  const temPedidos = lista.length > 0;
  document.getElementById("tr-sem-pedidos").hidden = temPedidos;
  document.getElementById("tr-campos").hidden = !temPedidos;
  document.getElementById("tr-ok").hidden = true;
  if (temPedidos) { renderSelect(lista, preferido); renderPedido(); }
  renderLista();
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("troca-form");
  iniciar(new URLSearchParams(location.search).get("pedido"));

  form.addEventListener("change", (e) => {
    if (e.target.id === "tr-pedido") renderPedido();
    if (e.target.name === "itens" || e.target.name === "tipo") atualizarTamanhos();
    if (e.target.closest(".f.invalid")) e.target.closest(".f").classList.remove("invalid");
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const msg = document.getElementById("tr-msg");
    const c = pedidoAtual();
    const itens = [...form.querySelectorAll('input[name="itens"]:checked')].map((x) => Number(x.value));
    const tipo = form.querySelector('input[name="tipo"]:checked').value;
    const motivo = form.elements.motivo.value, tamanho = form.elements.novo_tamanho.value;
    form.querySelectorAll(".f.invalid").forEach((f) => f.classList.remove("invalid"));
    if (!itens.length) { msg.textContent = "Marque pelo menos um item."; return; }
    if (!motivo) { form.elements.motivo.closest(".f").classList.add("invalid"); msg.textContent = "Escolha o motivo da troca."; return; }
    if (tipo === "tamanho" && !tamanho) { form.elements.novo_tamanho.closest(".f").classList.add("invalid"); msg.textContent = "Escolha o novo tamanho."; return; }
    try {
      const t = Loja.solicitarTroca({ pedido_id: c.pedido.id, itens, motivo, tipo, novo_tamanho: tipo === "tamanho" ? tamanho : null, observacao: form.elements.obs.value.trim() });
      msg.textContent = "";
      form.reset();
      document.getElementById("tr-campos").hidden = true;
      const ok = document.getElementById("tr-ok");
      ok.innerHTML = `
        <div class="done-check small"><svg viewBox="0 0 24 24"><path d="M9 16.2 4.8 12l-1.4 1.4L9 19 21 7l-1.4-1.4z"/></svg></div>
        <h3>Troca <b>${t.codigo}</b> aprovada!</h3>
        <p>Leve o produto a qualquer agência dos Correios <b>até ${fmtDia(t.postar_ate)}</b> e informe o código de postagem. O envio é grátis.</p>
        <div class="copy-field"><input readonly value="${t.codigo_postagem}" aria-label="Código de postagem"><button type="button" data-copy>Copiar</button></div>
        <dl class="kv"><dt>Pedido</dt><dd>${c.pedido.codigo}</dd><dt>Você escolheu</dt><dd>${TIPOS_TROCA[t.tipo]}${t.novo_tamanho ? ` → tamanho ${t.novo_tamanho}` : ""}</dd><dt>Motivo</dt><dd>${esc(t.motivo)}</dd></dl>
        <div class="done-actions"><button type="button" class="btn btn-gold" data-nova>Nova solicitação</button><a class="btn btn-outline" href="pedidos.html#${c.pedido.codigo}">Ver pedido</a></div>`;
      ok.hidden = false;
      renderLista();
      toast(`Troca <b>${t.codigo}</b> registrada ✓`);
    } catch (err) { msg.textContent = err.message; }
  });

  document.getElementById("tr-ok").addEventListener("click", async (e) => {
    const cp = e.target.closest("[data-copy]");
    if (cp) {
      const input = cp.parentElement.querySelector("input");
      try { await navigator.clipboard.writeText(input.value); } catch { input.select(); document.execCommand("copy"); }
      cp.textContent = "Copiado ✓"; setTimeout(() => (cp.textContent = "Copiar"), 1600);
    }
    if (e.target.closest("[data-nova]")) iniciar();
  });
});
