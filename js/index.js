/* index.js — página de cadastro (depende de global.js e auth.js) */
document.addEventListener("DOMContentLoaded", () => {
  const reg = document.getElementById("form-cadastro");
  reg.addEventListener("submit", (e) => {
    e.preventDefault();
    const { nome, email, senha } = reg.elements;
    const mail = email.value.trim().toLowerCase();
    const emailExists = users().some((u) => u.email === mail);
    const bad = [
      flag(nome, nome.value.trim().length < 2, "Digite o seu nome."),
      flag(email, !emailOk(mail) || emailExists,
        !emailOk(mail) ? "Digite um e-mail completo, ex: nome@email.com" : "Este e-mail já está cadastrado."),
      flag(senha, senha.value.length < 6, "A senha precisa ter no mínimo 6 caracteres."),
    ];
    if (bad.some(Boolean)) return setMsg(reg, "Corrija os campos destacados em vermelho.", "error");
    store.set("vf_users", [...users(), { nome: nome.value.trim(), email: mail, senha: senha.value }]);
    setMsg(reg, "Conta criada com sucesso! Redirecionando para o login...", "ok");
    setTimeout(() => (location.href = "pages/login.html"), 1200);
  });
});
