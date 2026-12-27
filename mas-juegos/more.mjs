// The "More games" page, opened by the games: ?game=<slug>&store=play|itch&lang=es|en
// (hides that game, picks the links, and speaks the game's language).
// Released games point here for good: never move this page or change what these options mean.

export function readOptions(search) {
  const q = new URLSearchParams(search);
  const game = q.get("game") ?? "";
  return {
    game: /^[a-z0-9-]+$/.test(game) ? game : "",
    store: q.get("store") === "itch" ? "itch" : "play",
    lang: ["es", "en"].includes(q.get("lang")) ? q.get("lang") : "",
  };
}

if (typeof document !== "undefined") {
  const { game, store, lang } = readOptions(location.search);
  if (lang) document.documentElement.lang = lang;
  for (const row of document.querySelectorAll("[data-game]")) {
    row.hidden = row.dataset.game === game;
    if (store === "itch") row.querySelector("a").href = row.dataset.itch;
  }
}
