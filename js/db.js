/* db.js — banco de dados da loja (depende de global.js e frete.js)
   ---------------------------------------------------------------------------
   Simula um banco de dados relacional dentro do navegador:
   - cada TABELA é uma lista de registros com "id" autoincremento e "criado_em";
   - o SCHEMA define campos obrigatórios, campos únicos e chaves estrangeiras (FK);
   - TRANSAÇÃO: se qualquer passo falhar, nada é gravado (rollback);
   - tudo fica salvo no localStorage na chave "vf_db".
   O mesmo modelo escrito em SQL está em database/schema.sql.

   Tabelas: clientes · pedidos · itens_pedido · pagamentos · entregas · trocas
   --------------------------------------------------------------------------- */
const DB = (() => {
  const KEY = "vf_db";
  const SCHEMA = {
    clientes: { obrigatorios: ["nome", "email"], unicos: ["email"] },
    pedidos: { obrigatorios: ["codigo", "cliente_id", "status", "total"], unicos: ["codigo"], fk: { cliente_id: "clientes" } },
    itens_pedido: { obrigatorios: ["pedido_id", "produto_id", "quantidade", "preco_unitario"], fk: { pedido_id: "pedidos" } },
    pagamentos: { obrigatorios: ["pedido_id", "metodo", "status", "valor"], fk: { pedido_id: "pedidos" } },
    entregas: { obrigatorios: ["pedido_id", "cep", "modalidade", "status"], fk: { pedido_id: "pedidos" } },
    trocas: { obrigatorios: ["codigo", "pedido_id", "motivo", "tipo", "status"], unicos: ["codigo"], fk: { pedido_id: "pedidos" } },
  };
  const vazio = () => ({ versao: 1, seq: {}, tabelas: Object.fromEntries(Object.keys(SCHEMA).map((t) => [t, []])) });
  const clone = (x) => JSON.parse(JSON.stringify(x));
  const agora = () => new Date().toISOString();

  function carregar() {
    const d = store.get(KEY, null);
    if (!d || !d.tabelas) return vazio();
    Object.keys(SCHEMA).forEach((t) => { d.tabelas[t] = d.tabelas[t] || []; });
    d.seq = d.seq || {};
    return d;
  }
  let db = carregar();
  let emTransacao = false;
  const gravar = () => { if (!emTransacao) store.set(KEY, db); };
  const tabela = (t) => { if (!SCHEMA[t]) throw new Error(`Tabela inexistente: ${t}`); return db.tabelas[t]; };
  /* where pode ser um objeto ({ email: "x" }) ou uma função (r => r.total > 100) */
  const filtro = (where) => (typeof where === "function" ? where : (r) => Object.entries(where || {}).every(([k, v]) => r[k] === v));

  function validar(t, reg) {
    const s = SCHEMA[t];
    (s.obrigatorios || []).forEach((c) => {
      if (reg[c] === undefined || reg[c] === null || reg[c] === "") throw new Error(`Campo obrigatório: ${t}.${c}`);
    });
    (s.unicos || []).forEach((c) => {
      if (tabela(t).some((r) => r.id !== reg.id && r[c] === reg[c])) throw new Error(`Valor duplicado em ${t}.${c}: ${reg[c]}`);
    });
    Object.entries(s.fk || {}).forEach(([c, ref]) => {
      if (!tabela(ref).some((r) => r.id === reg[c])) throw new Error(`Chave estrangeira inválida: ${t}.${c} → ${ref} #${reg[c]}`);
    });
  }

  return {
    tabelas: Object.keys(SCHEMA),
    schema: SCHEMA,
    /* INSERT */
    inserir(t, dados) {
      const reg = { id: (db.seq[t] || 0) + 1, ...clone(dados), criado_em: dados.criado_em || agora() };
      validar(t, reg);
      db.seq[t] = reg.id;
      tabela(t).push(reg);
      gravar();
      return clone(reg);
    },
    /* UPDATE ... WHERE id = ? */
    atualizar(t, id, mudancas) {
      const reg = tabela(t).find((r) => r.id === id);
      if (!reg) throw new Error(`${t} #${id} não encontrado`);
      const novo = { ...reg, ...clone(mudancas), id, atualizado_em: agora() };
      validar(t, novo);
      Object.assign(reg, novo);
      gravar();
      return clone(reg);
    },
    /* SELECT * FROM t WHERE ... ORDER BY ... */
    selecionar(t, where, ordem) {
      const rs = tabela(t).filter(filtro(where)).map(clone);
      return ordem ? rs.sort(ordem) : rs;
    },
    primeiro(t, where) { const r = tabela(t).find(filtro(where)); return r ? clone(r) : null; },
    buscar(t, id) { return this.primeiro(t, { id }); },
    /* DELETE ... WHERE id = ? */
    excluir(t, id) {
      const lista = tabela(t), i = lista.findIndex((r) => r.id === id);
      if (i < 0) return false;
      lista.splice(i, 1); gravar();
      return true;
    },
    proximoId(t) { return (db.seq[t] || 0) + 1; },
    /* BEGIN ... COMMIT / ROLLBACK */
    transacao(fn) {
      const copia = JSON.stringify(db);
      emTransacao = true;
      try { const r = fn(); emTransacao = false; gravar(); return r; }
      catch (e) { db = JSON.parse(copia); emTransacao = false; throw e; }
    },
    apagarTudo() { db = vazio(); store.set(KEY, db); },
    exportar() { return clone(db.tabelas); },
  };
})();

/* ==========================================================================
   Regras da loja sobre o banco: pedidos, pagamentos, entregas e trocas
   ========================================================================== */
const METODOS = { pix: "Pix", cartao: "Cartão de crédito", boleto: "Boleto bancário" };
const STATUS_PAGAMENTO = { pendente: "Aguardando pagamento", aprovado: "Aprovado", cancelado: "Cancelado" };
const PRAZO_TROCA_DIAS = 30;
const TIPOS_TROCA = { tamanho: "Troca de tamanho", vale: "Vale-compras", reembolso: "Reembolso" };
/* etapas da entrega, na ordem ({cidade}/{uf} são trocados pelo destino) */
const ETAPAS = [
  { id: "confirmado", label: "Pedido confirmado", local: "Loja online Velforce Empire" },
  { id: "pago", label: "Pagamento aprovado", local: "Velforce Pagamentos" },
  { id: "separacao", label: "Em separação", local: "Centro de distribuição Velforce · São Paulo/SP" },
  { id: "enviado", label: "Enviado", local: "Agência de postagem · São Paulo/SP" },
  { id: "transito", label: "Em trânsito", local: "Centro de tratamento · {uf}" },
  { id: "saiu", label: "Saiu para entrega", local: "Unidade de distribuição · {cidade}/{uf}" },
  { id: "entregue", label: "Entregue", local: "{cidade}/{uf}" },
];
const STATUS_PEDIDO = {
  aguardando_pagamento: "Aguardando pagamento", pago: "Pagamento aprovado", separacao: "Em separação", enviado: "Enviado",
  transito: "Em trânsito", saiu: "Saiu para entrega", entregue: "Entregue", cancelado: "Cancelado",
};

const Loja = {
  /* códigos legíveis */
  codigoPedido: (id) => "VF-" + String(id).padStart(6, "0"),
  codigoTroca: (id) => "TR-" + String(id).padStart(5, "0"),
  rastreio: (prefixo = "VF") => prefixo + String(Math.floor(Math.random() * 1e9)).padStart(9, "0") + "BR",

  /* Pix "copia e cola" de demonstração (formato parecido com o real, mas sem validade) */
  pixCopiaECola(valor, codigo) {
    const v = valor.toFixed(2);
    return `00020126360014BR.GOV.BCB.PIX0114velforce.demo520400005303986540${v.length}${v}5802BR5915VELFORCE EMPIRE6009SAO PAULO62${String(codigo.length + 4).padStart(2, "0")}05${String(codigo.length).padStart(2, "0")}${codigo}6304DEMO`;
  },
  /* linha digitável de boleto de demonstração */
  boletoLinha(valor, vencimento) {
    const base = Date.UTC(1997, 9, 7), fator = Math.floor((new Date(vencimento) - base) / 864e5) % 9000 + 1000;
    const rnd = (n) => Array.from({ length: n }, () => Math.floor(Math.random() * 10)).join("");
    return `34191.${rnd(5)} ${rnd(5)}.${rnd(6)} ${rnd(5)}.${rnd(6)} ${rnd(1)} ${fator}${String(Math.round(valor * 100)).padStart(10, "0")}`;
  },
  local(etapa, entrega) {
    return etapa.local.replace("{cidade}", entrega.cidade || "Destino").replace("{uf}", entrega.uf || "BR");
  },

  /* cria o pedido completo em uma única transação */
  criarPedido({ cliente, itens, cupom, subtotal, desconto, frete, endereco, pagamento }) {
    return DB.transacao(() => {
      // 1) cliente (cadastra ou atualiza pelo e-mail)
      const existente = DB.primeiro("clientes", { email: cliente.email });
      const cli = existente ? DB.atualizar("clientes", existente.id, cliente) : DB.inserir("clientes", cliente);
      // 2) pedido
      const total = Math.max(0, subtotal - desconto) + frete.valor;
      const aprovado = pagamento.metodo === "cartao";
      const pedido = DB.inserir("pedidos", {
        codigo: Loja.codigoPedido(DB.proximoId("pedidos")), cliente_id: cli.id,
        status: aprovado ? "pago" : "aguardando_pagamento", subtotal, desconto, cupom: cupom || null, frete: frete.valor, total,
      });
      // 3) itens
      itens.forEach((it) => DB.inserir("itens_pedido", {
        pedido_id: pedido.id, produto_id: it.id, nome: it.p.name, tamanho: it.size || null, quantidade: it.qty, preco_unitario: it.p.price,
      }));
      // 4) pagamento (o número do cartão NUNCA é gravado: só bandeira e 4 últimos dígitos)
      const agora = new Date();
      const pg = { pedido_id: pedido.id, metodo: pagamento.metodo, valor: total, status: aprovado ? "aprovado" : "pendente", parcelas: 1, valor_parcela: total };
      if (pagamento.metodo === "cartao") Object.assign(pg, { parcelas: pagamento.parcelas, valor_parcela: total / pagamento.parcelas, bandeira: pagamento.bandeira, final_cartao: pagamento.final, titular: pagamento.titular, aprovado_em: agora.toISOString() });
      if (pagamento.metodo === "pix") Object.assign(pg, { pix_copia_cola: Loja.pixCopiaECola(total, pedido.codigo), expira_em: new Date(agora.getTime() + 30 * 6e4).toISOString() });
      if (pagamento.metodo === "boleto") { const venc = FRETE.diasUteis(3); Object.assign(pg, { vencimento: venc.toISOString(), boleto_linha: Loja.boletoLinha(total, venc) }); }
      const pagamentoReg = DB.inserir("pagamentos", pg);
      // 5) entrega (com histórico de rastreio)
      const eventos = [{ etapa: "confirmado", data: agora.toISOString(), local: ETAPAS[0].local }];
      if (aprovado) eventos.push({ etapa: "pago", data: agora.toISOString(), local: ETAPAS[1].local });
      DB.inserir("entregas", {
        pedido_id: pedido.id, ...endereco, modalidade: frete.id, valor: frete.valor, prazo_dias: frete.dias, previsao: frete.previsao,
        codigo_rastreio: Loja.rastreio(), status: aprovado ? "pago" : "confirmado", eventos,
      });
      return { pedido, pagamento: pagamentoReg };
    });
  },

  /* junta as tabelas de um pedido (como um JOIN) */
  pedidoCompleto(idOuCodigo) {
    const pedido = typeof idOuCodigo === "number" ? DB.buscar("pedidos", idOuCodigo) : DB.primeiro("pedidos", { codigo: idOuCodigo });
    if (!pedido) return null;
    return {
      pedido,
      cliente: DB.buscar("clientes", pedido.cliente_id),
      itens: DB.selecionar("itens_pedido", { pedido_id: pedido.id }),
      pagamento: DB.primeiro("pagamentos", { pedido_id: pedido.id }),
      entrega: DB.primeiro("entregas", { pedido_id: pedido.id }),
      trocas: DB.selecionar("trocas", { pedido_id: pedido.id }),
    };
  },
  listarPedidos() {
    return DB.selecionar("pedidos", null, (a, b) => b.id - a.id).map((p) => Loja.pedidoCompleto(p.id));
  },
  etapaAtual(entrega) { return entrega.eventos[entrega.eventos.length - 1].etapa; },

  /* simulação: o cliente pagou o Pix/boleto */
  aprovarPagamento(pedidoId) {
    return DB.transacao(() => {
      const pg = DB.primeiro("pagamentos", { pedido_id: pedidoId });
      const en = DB.primeiro("entregas", { pedido_id: pedidoId });
      if (!pg || pg.status !== "pendente") throw new Error("Este pagamento não está pendente.");
      const agora = new Date().toISOString();
      DB.atualizar("pagamentos", pg.id, { status: "aprovado", aprovado_em: agora });
      DB.atualizar("entregas", en.id, { status: "pago", eventos: [...en.eventos, { etapa: "pago", data: agora, local: ETAPAS[1].local }] });
      DB.atualizar("pedidos", pedidoId, { status: "pago" });
    });
  },

  /* simulação: a entrega avança uma etapa */
  avancarEntrega(pedidoId) {
    return DB.transacao(() => {
      const ped = DB.buscar("pedidos", pedidoId);
      const en = DB.primeiro("entregas", { pedido_id: pedidoId });
      if (ped.status === "cancelado") throw new Error("Pedido cancelado.");
      const atual = ETAPAS.findIndex((e) => e.id === Loja.etapaAtual(en));
      if (atual < 1) throw new Error("Aguardando a aprovação do pagamento.");
      if (atual >= ETAPAS.length - 1) throw new Error("O pedido já foi entregue.");
      const prox = ETAPAS[atual + 1], agora = new Date().toISOString();
      const mud = { status: prox.id, eventos: [...en.eventos, { etapa: prox.id, data: agora, local: Loja.local(prox, en) }] };
      if (prox.id === "entregue") mud.entregue_em = agora;
      DB.atualizar("entregas", en.id, mud);
      DB.atualizar("pedidos", pedidoId, { status: prox.id });
      return prox;
    });
  },

  podeCancelar(c) { return c.pedido.status !== "cancelado" && ETAPAS.findIndex((e) => e.id === Loja.etapaAtual(c.entrega)) < 3; },
  cancelarPedido(pedidoId) {
    return DB.transacao(() => {
      const c = Loja.pedidoCompleto(pedidoId);
      if (!Loja.podeCancelar(c)) throw new Error("Este pedido já foi enviado e não pode ser cancelado.");
      DB.atualizar("pedidos", pedidoId, { status: "cancelado" });
      DB.atualizar("pagamentos", c.pagamento.id, { status: "cancelado" });
      DB.atualizar("entregas", c.entrega.id, { status: "cancelado" });
    });
  },

  /* troca grátis: até 30 dias depois da entrega */
  diasDesdeEntrega(entrega) {
    return entrega.entregue_em ? Math.floor((Date.now() - new Date(entrega.entregue_em)) / 864e5) : null;
  },
  podeTrocar(c) {
    if (c.pedido.status === "cancelado") return { ok: false, motivo: "Pedido cancelado" };
    const dias = Loja.diasDesdeEntrega(c.entrega);
    if (dias === null) return { ok: false, motivo: "Disponível após a entrega" };
    if (dias > PRAZO_TROCA_DIAS) return { ok: false, motivo: `Prazo de ${PRAZO_TROCA_DIAS} dias encerrado` };
    const restante = PRAZO_TROCA_DIAS - dias;
    return { ok: true, restante, motivo: `${restante} ${restante === 1 ? "dia restante" : "dias restantes"} para trocar` };
  },
  solicitarTroca({ pedido_id, itens, motivo, tipo, novo_tamanho, observacao }) {
    return DB.transacao(() => {
      const c = Loja.pedidoCompleto(pedido_id);
      const pode = Loja.podeTrocar(c);
      if (!pode.ok) throw new Error(pode.motivo);
      if (!itens.length) throw new Error("Escolha pelo menos um item.");
      const jaPedidos = new Set(c.trocas.filter((t) => t.status !== "cancelada").flatMap((t) => t.itens));
      if (itens.some((i) => jaPedidos.has(i))) throw new Error("Um dos itens já tem uma troca solicitada.");
      return DB.inserir("trocas", {
        codigo: Loja.codigoTroca(DB.proximoId("trocas")), pedido_id, itens, motivo, tipo, novo_tamanho: novo_tamanho || null,
        observacao: observacao || "", status: "aprovada", frete_reverso: 0,
        codigo_postagem: Loja.rastreio("LR"), postar_ate: FRETE.diasUteis(7).toISOString(),
      });
    });
  },
};
