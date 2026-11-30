/* pedidos.js — "Meus pedidos": pedidos do banco, rastreio com simulação de entrega e visão das tabelas
   (depende de global.js, frete.js e db.js) */
const dataHora = (iso) => new Date(iso).toLocaleString("pt-BR", { day: "2-digit", month: "2-digit", hour: "2-digit", minute: "2-digit" });
const abertos = new Set();

function statusBadge(p) {
  const cls = p.status === "entregue" ? "ok" : p.status === "cancelado" ? "bad" : p.status === "aguardando_pagamento" ? "wait" : "info";
  return `<span class="badge-st ${cls}">${STATUS_PEDIDO[p.status]}</span>`;
}
function timelineHTML(c) {
  const feitos = new Map(c.entrega.eventos.map((e) => [e.etapa, e]));
  const atual = Loja.etapaAtual(c.entrega);
  return `<ol class="timeline${c.pedido.status === "cancelado" ? " cancel" : ""}">${ETAPAS.map((et) => {
    const ev = feitos.get(et.id);
    const st = ev ? (et.id === atual ? "now" : "done") : "todo";
    return `<li class="${st}"><span class="tl-dot" aria-hidden="true"></span><div><b>${et.label}</b>${ev ? `<small>${dataHora(ev.data)} · ${esc(ev.local)}</small>` : ""}</div></li>`;
  }).join("")}</ol>`;
}
function pagamentoHTML(p, pg) {
  const pend = pg.status === "pendente" && p.status !== "cancelado";
  return `<dl class="kv">
      <dt>Forma</dt><dd>${METODOS[pg.metodo]}${pg.bandeira ? ` · ${pg.bandeira} final ${pg.final_cartao}` : ""}</dd>
      ${pg.metodo === "cartao" ? `<dt>Parcelas</dt><dd>${pg.parcelas === 1 ? "À vista" : `${pg.parcelas}x de ${fmt(pg.valor_parcela)} sem juros`}</dd>` : ""}
      <dt>Status</dt><dd>${STATUS_PAGAMENTO[pg.status]}${pg.aprovado_em ? ` em ${dataHora(pg.aprovado_em)}` : ""}</dd>
      ${pg.metodo === "boleto" && pend ? `<dt>Vencimento</dt><dd>${new Date(pg.vencimento).toLocaleDateString("pt-BR")}</dd>` : ""}
    </dl>
    ${pend && pg.metodo === "pix" ? `<div class="copy-field"><input readonly value="${esc(pg.pix_copia_cola)}" aria-label="Código Pix copia e cola"><button type="button" data-copy>Copiar</button></div>` : ""}
    ${pend && pg.metodo === "boleto" ? `<div class="copy-field"><input readonly value="${esc(pg.boleto_linha)}" aria-label="Linha digitável do boleto"><button type="button" data-copy>Copiar</button></div>` : ""}`;
}

function pedidoHTML(c) {
  const { pedido: p, itens, pagamento: pg, entrega: en, trocas } = c;
  const troca = Loja.podeTrocar(c);
  const idx = ETAPAS.findIndex((e) => e.id === Loja.etapaAtual(en));
  const podeAvancar = p.status !== "cancelado" && pg.status === "aprovado" && idx < ETAPAS.length - 1;
  const aberto = abertos.has(p.codigo);
  const qtd = itens.reduce((s, i) => s + i.quantidade, 0);
  return `<article class="ped${aberto ? " open" : ""}" id="${p.codigo}" data-id="${p.id}">
    <header class="ped-head">
      <div class="ped-id"><span class="ped-code">${p.codigo}</span><small>${new Date(p.criado_em).toLocaleDateString("pt-BR", { day: "2-digit", month: "long", year: "numeric" })}</small></div>
      ${statusBadge(p)}
      <strong class="ped-total">${fmt(p.total)}</strong>
      <button type="button" class="ped-toggle" data-act="toggle" aria-expanded="${aberto}" aria-controls="${p.codigo}-body">${aberto ? "Ocultar" : "Detalhes"}</button>
    </header>
    <div class="ped-strip">
      <div class="ped-thumbs">${itens.slice(0, 5).map((i) => { const prod = byId(i.produto_id); return `<img src="${imgSrc(i.produto_id)}" alt="${esc(i.nome)}" title="${esc(i.nome)}" class="${prod ? imgClass(prod) : ""}"${posStyle(prod)}>`; }).join("")}</div>
      <span>${qtd} ${qtd === 1 ? "item" : "itens"} · Entrega ${en.modalidade} · ${p.status === "entregue" ? `entregue em ${new Date(en.entregue_em).toLocaleDateString("pt-BR")}` : p.status === "cancelado" ? "cancelado" : `previsão ${FRETE.fmtData(en.previsao)}`}</span>
    </div>
    <div class="ped-body" id="${p.codigo}-body"${aberto ? "" : " hidden"}>
      <section class="ped-track">
        <h3>Rastreio <code>${en.codigo_rastreio}</code></h3>
        ${timelineHTML(c)}
        <div class="ped-actions">
          ${pg.status === "pendente" && p.status !== "cancelado" ? `<button type="button" class="btn btn-gold" data-act="pagar">Simular pagamento ${pg.metodo === "pix" ? "do Pix" : "do boleto"}</button>` : ""}
          ${podeAvancar ? `<button type="button" class="btn btn-navy" data-act="avancar">Avançar entrega ›</button><button type="button" class="btn-link" data-act="entregar">Simular até a entrega</button>` : ""}
          ${Loja.podeCancelar(c) ? `<button type="button" class="btn-link danger" data-act="cancelar">Cancelar pedido</button>` : ""}
        </div>
      </section>
      <section class="ped-info">
        <div class="ped-box">
          <h4>Itens</h4>
          <ul class="ped-itens">${itens.map((i) => `<li><span>${i.quantidade}× ${esc(i.nome)}${i.tamanho ? ` <em>tam. ${i.tamanho}</em>` : ""}</span><b>${fmt(i.preco_unitario * i.quantidade)}</b></li>`).join("")}</ul>
          <dl class="kv"><dt>Subtotal</dt><dd>${fmt(p.subtotal)}</dd>${p.desconto ? `<dt>Cupom ${esc(p.cupom)}</dt><dd>− ${fmt(p.desconto)}</dd>` : ""}<dt>Frete</dt><dd>${p.frete ? fmt(p.frete) : "Grátis"}</dd><dt>Total</dt><dd>${fmt(p.total)}</dd></dl>
        </div>
        <div class="ped-box"><h4>Pagamento</h4>${pagamentoHTML(p, pg)}</div>
        <div class="ped-box">
          <h4>Entrega</h4>
          <p>${esc(c.cliente.nome)}<br>${esc(en.logradouro)}, ${esc(en.numero)}${en.complemento ? " – " + esc(en.complemento) : ""}<br>${esc(en.bairro)} · ${esc(en.cidade)}/${en.uf} · CEP ${FRETE.formatar(en.cep)}</p>
          <p class="muted">Entrega ${en.modalidade} · ${en.prazo_dias} dias úteis · ${en.valor ? fmt(en.valor) : "frete grátis"}</p>
        </div>
        <div class="ped-box">
          <h4>Troca grátis</h4>
          <p class="${troca.ok ? "ok" : "muted"}">${troca.motivo}</p>
          ${trocas.map((t) => `<p class="tr-mini"><span class="badge-st info">${t.codigo}</span> ${TIPOS_TROCA[t.tipo]} · postagem <code>${t.codigo_postagem}</code></p>`).join("")}
          ${troca.ok ? `<a class="tool-btn" href="trocas.html?pedido=${p.codigo}">Solicitar troca</a>` : ""}
        </div>
      </section>
    </div>
  </article>`;
}

const renderPedidos = () => keepScroll(drawPedidos); // redesenha sem mover a rolagem
function drawPedidos() {
  const lista = Loja.listarPedidos();
  const box = document.getElementById("ped-list");
  document.getElementById("ped-count").innerHTML = `<b>${lista.length}</b> ${lista.length === 1 ? "pedido" : "pedidos"}`;
  box.innerHTML = lista.length ? lista.map(pedidoHTML).join("") : `
    <div class="empty-box">
      <p>Você ainda não fez pedidos neste navegador.</p>
      <a class="btn btn-gold" href="busca.html">Explorar produtos</a>
    </div>`;
  renderDB();
}

/* visão das tabelas do banco (para conferir o que foi gravado) */
function celula(v) {
  if (v === null || v === undefined) return '<i class="null">null</i>';
  if (typeof v === "object") { const j = JSON.stringify(v); return `<code title="${esc(j)}">${esc(j.length > 70 ? j.slice(0, 70) + "…" : j)}</code>`; }
  const s = String(v);
  return `<span title="${esc(s)}">${esc(s.length > 34 ? s.slice(0, 34) + "…" : s)}</span>`;
}
function renderDB() {
  const dados = DB.exportar();
  document.getElementById("db-tables").innerHTML = DB.tabelas.map((t) => {
    const rows = dados[t];
    const cols = [...new Set(rows.flatMap((r) => Object.keys(r)))];
    return `<div class="db-table">
      <h4>${t} <small>${rows.length} ${rows.length === 1 ? "registro" : "registros"}</small></h4>
      ${rows.length ? `<div class="db-scroll"><table><thead><tr>${cols.map((c) => `<th>${c}</th>`).join("")}</tr></thead><tbody>${rows.map((r) => `<tr>${cols.map((c) => `<td>${celula(r[c])}</td>`).join("")}</tr>`).join("")}</tbody></table></div>` : '<p class="db-empty">tabela vazia</p>'}
    </div>`;
  }).join("");
}

document.addEventListener("DOMContentLoaded", () => {
  const alvo = decodeURIComponent(location.hash.slice(1));
  const lista = Loja.listarPedidos();
  if (alvo && lista.some((c) => c.pedido.codigo === alvo)) abertos.add(alvo);
  else if (lista[0]) abertos.add(lista[0].pedido.codigo);
  renderPedidos();
  if (alvo) setTimeout(() => document.getElementById(alvo)?.scrollIntoView({ behavior: "smooth", block: "start" }), 300);

  document.getElementById("ped-list").addEventListener("click", async (e) => {
    const cp = e.target.closest("[data-copy]");
    if (cp) {
      const input = cp.parentElement.querySelector("input");
      try { await navigator.clipboard.writeText(input.value); } catch { input.select(); document.execCommand("copy"); }
      cp.textContent = "Copiado ✓"; setTimeout(() => (cp.textContent = "Copiar"), 1600);
      return;
    }
    const btn = e.target.closest("[data-act]");
    if (!btn) return;
    const art = btn.closest(".ped"), id = Number(art.dataset.id), codigo = art.id;
    try {
      if (btn.dataset.act === "toggle") { abertos.has(codigo) ? abertos.delete(codigo) : abertos.add(codigo); }
      if (btn.dataset.act === "pagar") { Loja.aprovarPagamento(id); toast("Pagamento aprovado ✓"); }
      if (btn.dataset.act === "avancar") { const et = Loja.avancarEntrega(id); toast(`${codigo}: <b>${et.label}</b>`); }
      if (btn.dataset.act === "entregar") {
        let et;
        while (ETAPAS.findIndex((x) => x.id === Loja.etapaAtual(Loja.pedidoCompleto(id).entrega)) < ETAPAS.length - 1) et = Loja.avancarEntrega(id);
        toast(`${codigo}: <b>${et.label}</b> ✓ Troca grátis liberada por 30 dias.`, { time: 3500 });
      }
      if (btn.dataset.act === "cancelar") {
        if (!confirm(`Cancelar o pedido ${codigo}?`)) return;
        Loja.cancelarPedido(id); toast(`Pedido ${codigo} cancelado`);
      }
    } catch (err) { toast(err.message, { type: "error" }); }
    renderPedidos();
    document.querySelector(`#${CSS.escape(codigo)} [data-act="${btn.dataset.act}"]`)?.focus({ preventScroll: true });
  });

  document.getElementById("db-reset").addEventListener("click", () => {
    if (!confirm("Apagar todos os pedidos, pagamentos, entregas e trocas gravados neste navegador?")) return;
    DB.apagarTudo(); abertos.clear(); renderPedidos(); toast("Banco de dados apagado");
  });
});
