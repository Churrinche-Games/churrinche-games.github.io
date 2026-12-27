# churrinche-games.github.io

The Churrinche Games website: a landing page and each game's privacy policy (es + en), served by
GitHub Pages from `main`. Plain HTML and CSS, no build step.

- `index.html`, `style.css`: the landing page. Every text is there in Spanish and English
  (`<span lang="es">` / `<span lang="en">`); `lang.mjs` shows one, picked from a saved choice, then
  the browser's languages, then English. Without JavaScript it shows Spanish.
- `bird.svg`, `logo.png`, `banner.png` (link previews): from game-kit's `docs/brand/`.
- `<game>/cover.png` (the game's `build/store/cover-630x500.png`), `<game>/icon.png`,
  `<game>/privacy/` (kept in step with the game's `docs/privacy-policy.md`). Games: Bichoku, Moneditas,
  Comealfajores, Teros, Acequias, Chin, Telar.
- `mas-juegos/`: the page that "More games" opens inside the games (`?game=<slug>&store=play|itch&lang=es|en`).
  Released games point to it for good: never move it. No donations there, nor links to the home page.
- Adding a game: copy its cover and its icon (192 px), add an `<article class="game">` before the "next game"
  tile, a row at the top of `mas-juegos/index.html`, and its privacy page. A test checks both lists match.
- `theme.js`: light/dark, following the system until the visitor flips it (saved; the privacy pages load it too).
- Tests: `node --test tests/` (Node 26).

Questions or problems with a game: open an issue here.
