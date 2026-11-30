/* perfil.js — "Meu perfil": dados da conta, endereço principal (CEP com preenchimento automático), senha,
   resumo de pedidos/favoritos e sair (depende de global.js, frete.js e db.js) */
const iniciais = (nome) => nome.trim().split(/\s+/).filter(Boolean).slice(0, 2).map((p) => p[0].toUpperCase()).join("") || "VF";

/* marca o campo como inválido com a mensagem logo abaixo (mesmo padrão do checkout) */
function marcarCampo(input, ok, msg) {
  const f = input.closest(".f");
  f.classList.toggle("invalid", !ok);
  let err = f.querySelector(".err-msg");
  if (!ok) { if (!err) { err = document.createElement("small"); err.className = "err-msg"; f.append(err); } err.textContent = msg; }
  else if (err) err.remove();
  return ok;
}
/* grava alterações no cadastro (vf_users) e mantém a sessão e o banco de dados em sincronia */
function salvarUsuario(emailAntigo, mudancas) {
  const lista = store.get("vf_users", []);
  const i = lista.findIndex((u) => u.email === emailAntigo);
  if (i < 0) throw new Error("Cadastro não encontrado. Entre novamente.");
  lista[i] = { ...lista[i], ...mudancas, atualizado_em: new Date().toISOString() };
  store.set("vf_users", lista);
  store.set("vf_session", { nome: lista[i].nome, email: lista[i].email });
  const cli = DB.primeiro("clientes", { email: emailAntigo });
  if (cli) DB.atualizar("clientes", cli.id, { nome: lista[i].nome, email: lista[i].email, telefone: lista[i].telefone || cli.telefone, cpf: lista[i].cpf || cli.cpf });
  return lista[i];
}

function pedidosDoUsuario(email) {
  return Loja.listarPedidos().filter((c) => c.cliente && c.cliente.email === email);
}

function renderResumo(u) {
  const pedidos = pedidosDoUsuario(u.email);
  document.getElementById("pf-avatar").textContent = iniciais(u.nome);
  document.getElementById("pf-nome").textContent = u.nome;
  document.getElementById("pf-email").textContent = u.email;
  document.getElementById("pf-desde").textContent = u.criado_em ? `Membro da Velforce Family desde ${new Date(u.criado_em).toLocaleDateString("pt-BR", { month: "long", year: "numeric" })}` : "Membro da Velforce Family";
  document.getElementById("st-pedidos").textContent = pedidos.length;
  document.getElementById("st-fav").textContent = store.get("vf_fav", []).length;
  document.getElementById("st-cart").textContent = store.get("vf_cart", []).length;
  document.getElementById("st-trocas").textContent = pedidos.reduce((s, c) => s + c.trocas.length, 0);

  const box = document.getElementById("pf-pedidos");
  box.innerHTML = pedidos.length
    ? `<ul class="pf-ped-list">${pedidos.slice(0, 4).map((c) => `
        <li><a href="pedidos.html#${c.pedido.codigo}">
          <span><b>${c.pedido.codigo}</b><small>${new Date(c.pedido.criado_em).toLocaleDateString("pt-BR")} · ${c.itens.reduce((s, i) => s + i.quantidade, 0)} itens</small></span>
          <span class="pf-ped-st">${STATUS_PEDIDO[c.pedido.status]}</span>
          <strong>${fmt(c.pedido.total)}</strong>
        </a></li>`).join("")}</ul><a class="btn-link" href="pedidos.html">Ver todos os pedidos →</a>`
    : '<p class="co-hint">Você ainda não fez pedidos com este e-mail. <a class="btn-link" href="busca.html">Explorar produtos</a></p>';

  const favs = store.get("vf_fav", []).map(byId).filter(Boolean);
  const grid = document.getElementById("pf-favs");
  grid.innerHTML = favs.length
    ? favs.slice(0, 4).map(cardHTML).join("")
    : '<p class="empty-msg">Nenhum favorito ainda. Toque no ♥ de um produto para guardá-lo aqui.</p>';
  observeReveal(grid);
}

function preencherForm(u) {
  const F = document.getElementById("pf-dados").elements;
  const e = u.endereco || {};
  F.nome.value = u.nome || "";
  F.email.value = u.email || "";
  F.telefone.value = u.telefone ? maskTelefone(u.telefone) : "";
  F.cpf.value = u.cpf ? maskCpf(u.cpf) : "";
  F.nascimento.value = u.nascimento || "";
  F.cep.value = e.cep ? FRETE.formatar(e.cep) : "";
  ["logradouro", "numero", "complemento", "bairro", "cidade", "uf"].forEach((k) => (F[k].value = e[k] || ""));
}

function render() {
  const u = currentUser();
  document.getElementById("perfil-off").hidden = Boolean(u);
  document.getElementById("perfil-on").hidden = !u;
  if (!u) return;
  renderResumo(u);
  preencherForm(u);
}

document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("pf-dados");
  const F = form.elements;
  F.uf.insertAdjacentHTML("beforeend", UFS_LISTA.map((u) => `<option>${u}</option>`).join(""));
  bindCards(document.getElementById("pf-favs"));
  render();

  /* máscaras + CEP com preenchimento automático */
  let ultimoCep = "";
  form.addEventListener("input", async (e) => {
    const el = e.target;
    if (el.name === "telefone") el.value = maskTelefone(el.value);
    if (el.name === "cpf") el.value = maskCpf(el.value);
    if (el.closest(".f.invalid")) marcarCampo(el, true);
    if (el.name !== "cep") return;
    el.value = FRETE.formatar(el.value);
    const cep = FRETE.limpar(el.value), st = document.getElementById("pf-cep-status");
    if (cep.length < 8 || cep === ultimoCep) { if (cep.length < 8) st.textContent = ""; return; }
    ultimoCep = cep;
    if (!FRETE.valido(cep)) { st.textContent = "CEP inválido"; st.className = "cep-status err"; return; }
    st.textContent = "Buscando…"; st.className = "cep-status";
    const end = await FRETE.buscarEndereco(cep);
    if (FRETE.limpar(el.value) !== cep) return;
    if (end && end.cidade) {
      if (end.logradouro) F.logradouro.value = end.logradouro;
      if (end.bairro) F.bairro.value = end.bairro;
      F.cidade.value = end.cidade; F.uf.value = end.uf;
      st.textContent = `✓ ${end.cidade}/${end.uf}`; st.className = "cep-status ok";
      (end.logradouro ? F.numero : F.logradouro).focus({ preventScroll: true });
    } else {
      if (end && end.uf && !F.uf.value) F.uf.value = end.uf;
      st.textContent = end && end.naoEncontrado ? "CEP não encontrado" : "Preencha o endereço"; st.className = "cep-status" + (end && end.naoEncontrado ? " err" : "");
    }
  });

  /* salvar dados pessoais e endereço */
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = currentUser(), msg = document.getElementById("pf-msg");
    if (!u) return render();
    const email = F.email.value.trim().toLowerCase();
    const outros = store.get("vf_users", []).filter((x) => x.email !== u.email);
    const temEndereco = ["cep", "logradouro", "numero", "bairro", "cidade", "uf"].some((k) => F[k].value.trim());
    const regras = [
      [F.nome, F.nome.value.trim().length >= 2, "Digite o seu nome."],
      [F.email, emailValido(email) && !outros.some((x) => x.email === email), emailValido(email) ? "Este e-mail já é usado por outra conta." : "Digite um e-mail válido."],
      [F.telefone, !F.telefone.value || digits(F.telefone.value).length >= 10, "Telefone com DDD."],
      [F.cpf, !F.cpf.value || cpfValido(F.cpf.value), "CPF inválido."],
      [F.cep, !temEndereco || FRETE.valido(F.cep.value), "CEP inválido."],
      [F.logradouro, !temEndereco || F.logradouro.value.trim().length >= 3, "Informe a rua."],
      [F.numero, !temEndereco || F.numero.value.trim().length >= 1, "Informe o número."],
      [F.bairro, !temEndereco || F.bairro.value.trim().length >= 2, "Informe o bairro."],
      [F.cidade, !temEndereco || F.cidade.value.trim().length >= 2, "Informe a cidade."],
      [F.uf, !temEndereco || Boolean(F.uf.value), "Escolha o estado."],
    ];
    const ok = regras.map(([el, cond, m]) => marcarCampo(el, cond, m)).every(Boolean);
    if (!ok) { msg.className = "form-msg error"; msg.textContent = "Corrija os campos destacados."; form.querySelector(".f.invalid input, .f.invalid select")?.focus({ preventScroll: true }); return; }
    try {
      const endereco = temEndereco ? {
        cep: FRETE.limpar(F.cep.value), logradouro: F.logradouro.value.trim(), numero: F.numero.value.trim(), complemento: F.complemento.value.trim(),
        bairro: F.bairro.value.trim(), cidade: F.cidade.value.trim(), uf: F.uf.value,
      } : null;
      const salvo = salvarUsuario(u.email, { nome: F.nome.value.trim(), email, telefone: digits(F.telefone.value), cpf: digits(F.cpf.value), nascimento: F.nascimento.value, endereco });
      keepScroll(() => renderResumo(salvo));
      updateBadges();
      msg.className = "form-msg"; msg.textContent = "✓ Dados salvos.";
      toast("Perfil atualizado ✓");
    } catch (err) { msg.className = "form-msg error"; msg.textContent = err.message; }
  });

  /* alterar senha */
  const fs = document.getElementById("pf-senha");
  fs.addEventListener("input", (e) => { if (e.target.closest(".f.invalid")) marcarCampo(e.target, true); });
  fs.addEventListener("submit", (e) => {
    e.preventDefault();
    const u = currentUser(), S = fs.elements, msg = document.getElementById("pf-senha-msg");
    if (!u) return render();
    const ok = [
      marcarCampo(S.atual, S.atual.value === u.senha, "Senha atual incorreta."),
      marcarCampo(S.nova, S.nova.value.length >= 6, "A nova senha precisa ter no mínimo 6 caracteres."),
      marcarCampo(S.confirma, S.confirma.value === S.nova.value && S.nova.value.length > 0, "As senhas não conferem."),
    ].every(Boolean);
    if (!ok) { msg.className = "form-msg error"; msg.textContent = ""; return; }
    salvarUsuario(u.email, { senha: S.nova.value });
    fs.reset();
    msg.className = "form-msg"; msg.textContent = "✓ Senha alterada.";
    toast("Senha alterada ✓");
  });

  /* sair */
  document.getElementById("pf-sair").addEventListener("click", () => {
    store.set("vf_session", null);
    toast("Você saiu da conta. Até logo! 👑");
    keepScroll(render);
    document.querySelector(".icon-btn[href$='perfil.html']")?.classList.remove("logged");
  });
});
