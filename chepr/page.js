/** Language from ?lang=, then the saved choice, then Armenian. */
function initialLang() {
  const q = new URLSearchParams(location.search).get("lang");
  if (q === "en" || q === "hy") return q;
  try { return localStorage.getItem("lang") === "en" ? "en" : "hy"; } catch { return "hy"; }
}

function show(lang) {
  document.documentElement.lang = lang;
  document.getElementById("lang").textContent = lang === "hy" ? "EN" : "ՀԱՅ";
}

show(initialLang());
document.getElementById("lang").addEventListener("click", () => {
  const lang = document.documentElement.lang === "hy" ? "en" : "hy";
  try { localStorage.setItem("lang", lang); } catch { /* private mode */ }
  show(lang);
});
