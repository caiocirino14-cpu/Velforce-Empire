/* login.js — página de login (depende de global.js e auth.js) */
document.addEventListener("DOMContentLoaded", () => {
  const login = document.getElementById("form-login");
  login.addEventListener("submit", (e) => {
    e.preventDefault();
    const { username, senha, confirmar } = login.elements;
    const bad = [flag(username, !username.value.trim()), flag(senha, !senha.value), flag(confirmar, confirmar.value !== senha.value)];
    if (bad.some(Boolean)) return setMsg(login, "Preencha os campos e confirme a mesma senha.", "error");
    const u = users().find((x) => (x.email === username.value.toLowerCase() || x.nome.toLowerCase() === username.value.trim().toLowerCase()) && x.senha === senha.value);
    if (!u) return setMsg(login, "Usuário ou senha incorretos.", "error");
    store.set("vf_session", { nome: u.nome, email: u.email });
    setMsg(login, `Bem-vindo(a), ${u.nome}!`, "ok");
    setTimeout(() => (location.href = "inicio.html"), 1000);
  });
});
