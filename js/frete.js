/* frete.js — simulação de entrega: CEP → estado, valor e prazo (depende de global.js)
   A loja envia de São Paulo/SP. O 1º dígito do CEP define a região de destino (padrão dos Correios).
   Entrega normal é grátis quando o subtotal chega a FREE_SHIPPING (R$ 299). */
const FRETE = (() => {
  /* faixas de CEP por estado (5 primeiros dígitos) */
  const UFS = [
    [1000, 19999, "SP"], [20000, 28999, "RJ"], [29000, 29999, "ES"], [30000, 39999, "MG"], [40000, 48999, "BA"],
    [49000, 49999, "SE"], [50000, 56999, "PE"], [57000, 57999, "AL"], [58000, 58999, "PB"], [59000, 59999, "RN"],
    [60000, 63999, "CE"], [64000, 64999, "PI"], [65000, 65999, "MA"], [66000, 68899, "PA"], [68900, 68999, "AP"],
    [69000, 69299, "AM"], [69300, 69399, "RR"], [69400, 69899, "AM"], [69900, 69999, "AC"], [70000, 72799, "DF"],
    [72800, 72999, "GO"], [73000, 73699, "DF"], [73700, 76799, "GO"], [76800, 76999, "RO"], [77000, 77999, "TO"],
    [78000, 78899, "MT"], [79000, 79999, "MS"], [80000, 87999, "PR"], [88000, 89999, "SC"], [90000, 99999, "RS"],
  ];
  /* tabela por região: valor base e prazo em dias úteis (normal / expressa) */
  const REGIOES = {
    0: { nome: "Grande São Paulo", normal: [12.9, 3], expressa: [22.9, 1] },
    1: { nome: "Interior de São Paulo", normal: [15.9, 4], expressa: [27.9, 2] },
    2: { nome: "Rio de Janeiro e Espírito Santo", normal: [19.9, 5], expressa: [34.9, 2] },
    3: { nome: "Minas Gerais", normal: [19.9, 5], expressa: [34.9, 2] },
    4: { nome: "Bahia e Sergipe", normal: [28.9, 9], expressa: [49.9, 4] },
    5: { nome: "Pernambuco, Alagoas, Paraíba e Rio Grande do Norte", normal: [31.9, 10], expressa: [54.9, 4] },
    6: { nome: "Norte, Ceará, Piauí e Maranhão", normal: [36.9, 12], expressa: [62.9, 5] },
    7: { nome: "Centro-Oeste e Tocantins", normal: [26.9, 8], expressa: [46.9, 3] },
    8: { nome: "Paraná e Santa Catarina", normal: [21.9, 6], expressa: [38.9, 3] },
    9: { nome: "Rio Grande do Sul", normal: [24.9, 7], expressa: [42.9, 3] },
  };
  const POR_ITEM = 1.5;   // acréscimo por peça a partir da 2ª
  const SEPARACAO = 1;    // dia útil para separar o pedido

  const limpar = (cep) => String(cep || "").replace(/\D/g, "").slice(0, 8);
  const valido = (cep) => /^\d{8}$/.test(limpar(cep)) && Number(limpar(cep).slice(0, 5)) >= 1000;
  const formatar = (cep) => { const d = limpar(cep); return d.length > 5 ? d.slice(0, 5) + "-" + d.slice(5) : d; };
  const ufDoCep = (cep) => { const n = Number(limpar(cep).slice(0, 5)); const f = UFS.find(([a, b]) => n >= a && n <= b); return f ? f[2] : ""; };

  /* soma dias úteis (pula sábado e domingo) */
  function diasUteis(dias, base = new Date()) {
    const d = new Date(base);
    let n = dias;
    while (n > 0) { d.setDate(d.getDate() + 1); if (d.getDay() !== 0 && d.getDay() !== 6) n--; }
    return d;
  }
  const fmtData = (d) => new Date(d).toLocaleDateString("pt-BR", { weekday: "short", day: "2-digit", month: "2-digit" });

  /* opções de entrega para um CEP */
  function opcoes(cep, subtotal, qtd = 1) {
    if (!valido(cep)) return [];
    const reg = REGIOES[limpar(cep)[0]];
    const extra = Math.max(0, qtd - 1) * POR_ITEM;
    const gratis = subtotal >= FREE_SHIPPING;
    return [
      { id: "normal", nome: "Entrega normal", valor: gratis ? 0 : reg.normal[0] + extra, dias: reg.normal[1] + SEPARACAO, gratis },
      { id: "expressa", nome: "Entrega expressa", valor: reg.expressa[0] + extra, dias: reg.expressa[1] + SEPARACAO, gratis: false },
    ].map((o) => ({ ...o, previsao: diasUteis(o.dias).toISOString(), regiao: reg.nome, uf: ufDoCep(cep) }));
  }

  /* endereço pelo CEP (ViaCEP). Sem internet, devolve só o estado. */
  async function buscarEndereco(cep) {
    const d = limpar(cep);
    if (!valido(d)) return null;
    try {
      const ctrl = new AbortController();
      const t = setTimeout(() => ctrl.abort(), 4000);
      const r = await fetch(`https://viacep.com.br/ws/${d}/json/`, { signal: ctrl.signal });
      clearTimeout(t);
      const j = await r.json();
      if (j.erro) return { naoEncontrado: true, uf: ufDoCep(d) };
      return { logradouro: j.logradouro || "", bairro: j.bairro || "", cidade: j.localidade || "", uf: j.uf || ufDoCep(d) };
    } catch {
      return { offline: true, uf: ufDoCep(d) };
    }
  }

  /* máscara 00000-000 enquanto digita */
  function mascara(input) {
    input.addEventListener("input", () => { input.value = formatar(input.value); });
  }

  /* CEP e opção escolhidos pelo cliente (ficam salvos entre carrinho e checkout) */
  const salvo = () => store.get("vf_frete", null);
  const salvar = (cep, opcao, extra = {}) => {
    const atual = salvo() || {}, c = limpar(cep);
    store.set("vf_frete", { ...(atual.cep === c ? atual : {}), ...extra, cep: c, opcao });
  };

  return { limpar, valido, formatar, ufDoCep, opcoes, buscarEndereco, mascara, diasUteis, fmtData, salvo, salvar, REGIOES };
})();

/* totais do pedido (carrinho + cupom + frete escolhido) — usado no carrinho e no checkout */
function calcularResumo() {
  const items = cartItems();
  const qty = items.reduce((s, it) => s + it.qty, 0);
  const sub = items.reduce((s, it) => s + it.p.price * it.qty, 0);
  const code = store.get("vf_coupon", "");
  const coupon = COUPONS[code] || null;
  const discount = coupon && qty ? (sub * coupon.pct) / 100 : 0;
  const sel = FRETE.salvo();
  const ops = sel && FRETE.valido(sel.cep) && qty ? FRETE.opcoes(sel.cep, sub, qty) : [];
  const frete = ops.find((o) => o.id === (sel && sel.opcao)) || ops[0] || null;
  const ship = frete ? frete.valor : qty && sub >= FREE_SHIPPING ? 0 : null; // null = ainda não calculado
  const total = Math.max(0, sub - discount) + (ship || 0);
  return { items, qty, sub, code, coupon, discount, sel, ops, frete, ship, total };
}

/* HTML das opções de entrega (radio cards) — usado no carrinho e no checkout */
function freteOptionsHTML(ops, selecionada, nome = "frete") {
  return ops.map((o) => `
    <label class="ship-opt${o.id === selecionada ? " sel" : ""}">
      <input type="radio" name="${nome}" value="${o.id}"${o.id === selecionada ? " checked" : ""}>
      <span class="so-name">${o.nome}<small>${o.dias} ${o.dias === 1 ? "dia útil" : "dias úteis"} · chega ${FRETE.fmtData(o.previsao)}</small></span>
      <strong class="so-price">${o.valor ? fmt(o.valor) : '<em>Grátis</em>'}</strong>
    </label>`).join("");
}
