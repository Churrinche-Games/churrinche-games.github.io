// Light/dark theme. A classic script loaded in <head> so the saved theme
// applies before the first paint. Sets <html data-theme> and wires every
// [data-toggle-theme] button.
(function () {
  var KEY = "theme";

  // A saved theme wins; otherwise follow the system.
  function pickTheme(saved, systemDark) {
    if (saved === "light" || saved === "dark") return saved;
    return systemDark ? "dark" : "light";
  }

  if (typeof module !== "undefined") module.exports = { pickTheme: pickTheme };
  if (typeof document === "undefined") return;

  var saved = null;
  try {
    saved = localStorage.getItem(KEY);
  } catch (e) {
    // Storage blocked: follow the system.
  }
  var media = window.matchMedia("(prefers-color-scheme: dark)");
  var root = document.documentElement;
  root.dataset.theme = pickTheme(saved, media.matches);

  document.addEventListener("DOMContentLoaded", function () {
    document.querySelectorAll("[data-toggle-theme]").forEach(function (button) {
      button.addEventListener("click", function () {
        var next = root.dataset.theme === "dark" ? "light" : "dark";
        root.dataset.theme = next;
        try {
          localStorage.setItem(KEY, next);
        } catch (e) {
          // Storage blocked: the theme still holds for this visit.
        }
      });
    });
  });
})();
