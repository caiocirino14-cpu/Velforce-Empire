/* recuperar-senha.js — página de recuperação de senha (depende de global.js e auth.js) */
document.addEventListener("DOMContentLoaded", () => {
  const rec = document.getElementById("form-recuperar");
  rec.addEventListener("submit", (e) => {
    e.preventDefault();
    const { email, nome } = rec.elements;
    const bad = [flag(email, !emailOk(email.value)), flag(nome, nome.value.trim().length < 2)];
    if (bad.some(Boolean)) return setMsg(rec, "Informe um e-mail válido e o seu nome.", "error");
    setMsg(rec, "Se os dados estiverem corretos, enviaremos as instruções para o seu e-mail.", "ok");
  });
});
