let currentLang = localStorage.getItem("lang") || "th";

function setLanguage(lang) {
  currentLang = lang;
  localStorage.setItem("lang", lang);

  document.querySelectorAll("[data-lang]").forEach(el => {
    const key = el.getAttribute("data-lang");
    el.innerHTML = LANG[lang][key];
  });
}

document.addEventListener("DOMContentLoaded", () => {
  setLanguage(currentLang);
});