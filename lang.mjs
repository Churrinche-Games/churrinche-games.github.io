// Picks the page language and wires the ES · EN switch.
// The page's text exists in every language as sibling elements marked with `lang`;
// style.css shows the ones matching <html lang>.

const SUPPORTED = ["es", "en"];
const FALLBACK = "en";
const KEY = "lang";

// A saved pick wins; otherwise the first supported browser language
// (matched on its base, so "es-AR" is "es"); otherwise the fallback.
export function pickLanguage(saved, preferred, supported, fallback) {
  if (saved && supported.includes(saved)) return saved;
  for (const tag of preferred) {
    const base = String(tag).toLowerCase().split("-")[0];
    if (supported.includes(base)) return base;
  }
  return fallback;
}

function load() {
  try {
    return localStorage.getItem(KEY);
  } catch {
    return null;
  }
}

function save(lang) {
  try {
    localStorage.setItem(KEY, lang);
  } catch {
    // Storage blocked: the pick still holds for this visit.
  }
}

function show(lang) {
  const root = document.documentElement;
  root.lang = lang;
  for (const button of document.querySelectorAll("[data-set-lang]")) {
    button.setAttribute("aria-pressed", String(button.dataset.setLang === lang));
  }
}

if (typeof document !== "undefined") {
  document.documentElement.classList.add("js");
  const preferred = navigator.languages?.length ? navigator.languages : [navigator.language ?? ""];
  show(pickLanguage(load(), preferred, SUPPORTED, FALLBACK));
  for (const button of document.querySelectorAll("[data-set-lang]")) {
    button.addEventListener("click", () => {
      save(button.dataset.setLang);
      show(button.dataset.setLang);
    });
  }
}
