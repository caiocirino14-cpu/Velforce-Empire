/* auth.js — funções compartilhadas pelos formulários (depende de global.js) */
function setMsg(form, text, type) {
  const el = form.querySelector(".form-msg");
  el.textContent = text; el.className = "form-msg " + (type || "");
}
/* marca/desmarca o campo e mostra a mensagem de erro logo abaixo dele */
function flag(input, bad, msg) {
  const field = input.closest(".field");
  field.classList.toggle("invalid", bad);
  let err = field.nextElementSibling;
  if (!err || !err.classList.contains("field-error")) {
    err = document.createElement("small");
    err.className = "field-error";
    field.after(err);
  }
  err.textContent = bad && msg ? msg : "";
  if (!field.dataset.bound) {
    field.dataset.bound = "1";
    input.addEventListener("input", () => flag(input, false));
  }
  return bad;
}
const emailOk = (v) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);
const users = () => store.get("vf_users", []);
