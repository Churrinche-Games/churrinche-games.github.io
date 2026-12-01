# Site Redesign Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Rebuild the landing page as a game gallery with a mission row, a support band and an ES/EN switch.

**Architecture:** Plain HTML and CSS served by GitHub Pages, no build. The only script is
`lang.mjs`: a pure `pickLanguage` function (tested with `node --test`) plus a few lines that apply
it to the page. Both languages are in the markup as sibling elements with `lang="es"` / `lang="en"`;
CSS hides the one that doesn't match `<html lang>`.

**Tech Stack:** HTML, CSS, vanilla JS (ES module), Node 26 `node --test` for the one pure function.

**Spec:** `docs/superpowers/specs/2026-12-01-site-redesign-design.md`

## Global Constraints

- No build step, no framework, no third-party requests at runtime; icons inline SVG.
- Supported languages: `["es", "en"]`; fallback `en`; without JavaScript the page shows Spanish.
- Privacy page URLs `/<game>/privacy/` unchanged and still render correctly with `style.css`.
- Light and dark follow the system with the existing tokens (`--paper`, `--line`, `--accent`, `--shade`).
- Works at phone width (360px) with no horizontal scroll.
- Commits as the repo's configured noreply identity; no push.

## Review Focus

- Visitor with no JS: Spanish only shows, the switch is hidden (it can't work).
- Storage blocked (private mode, Safari ITP): the page still picks the browser language and the switch still toggles for the visit.
- Browser languages like `es-419`, `EN-gb`, or an empty list: matched case-insensitively on the base, empty → `en`.
- A saved value that is no longer supported (e.g. `"pt"` from a future build rolled back): ignored, falls back to browser detection.
- Dark mode: the bird stays visible (paper tile), the support band's buttons stay readable.

---

### Task 1: Language picking

**Files:**
- Create: `lang.mjs`
- Test: `tests/lang.test.mjs`

**Interfaces:**
- Produces: `export function pickLanguage(saved: string|null, preferred: readonly string[], supported: readonly string[], fallback: string): string`; on load in a browser, `lang.mjs` sets `document.documentElement.lang`, wires every `[data-set-lang]` button, and saves the pick under localStorage key `"lang"` (all storage access in try/catch).

- [ ] **Step 1: Write the failing tests** in `tests/lang.test.mjs`, importing `pickLanguage` from `../lang.mjs`:
  - saved `"en"`, preferred `["es-AR"]` → `"en"` (a saved pick wins)
  - saved `"pt"`, preferred `["es-AR"]` → `"es"` (unsupported saved pick ignored)
  - saved `null`, preferred `["pt-BR", "es-419", "en"]` → `"es"` (first supported wins)
  - saved `null`, preferred `["EN-gb"]` → `"en"` (case-insensitive base match)
  - saved `null`, preferred `["fr", "de"]` → `"en"`; preferred `[]` → `"en"` (fallback)
- [ ] **Step 2:** Run `node --test tests/` → FAIL (module not found).
- [ ] **Step 3:** Implement `pickLanguage` and the browser wiring in `lang.mjs`. Guard the wiring with `typeof document !== "undefined"` so Node can import it.
- [ ] **Step 4:** Run `node --test tests/` → all pass.
- [ ] **Step 5:** Commit `lang.mjs tests/lang.test.mjs`.

### Task 2: The page

**Files:**
- Modify: `index.html` (rewrite), `style.css` (rewrite, keep privacy-page rules: `.lang` section divider, body width, links)
- Create: `bird.svg` (copy of game-kit `docs/brand/churrinche.svg`), `banner.png` (game-kit `docs/brand/banner-1500x500.png`), `bichoku/cover.png`, `moneditas/cover.png` (each game's `build/store/cover-630x500.png`)

**Interfaces:**
- Consumes: `lang.mjs` (`<script type="module" src="lang.mjs">`), buttons `<button data-set-lang="es|en">`.

- [ ] **Step 1:** Copy the assets.
- [ ] **Step 2:** Write `index.html` following the spec's six parts (top bar with switch, HTML hero with the bird, games grid with covers + Play / Play online / Source and the dashed next-game tile, "How we make them" pills, support band with Cafecito / GitHub Sponsors / Ko-fi logos, footer with email, GitHub org, itch.io profile). Text in paired `<span lang="es">…</span><span lang="en">…</span>`. Head: description, Open Graph (`og:title`, `og:description`, `og:image` = `https://churrinche-games.github.io/banner.png`, `og:url`, `og:type` website) and `twitter:card` = `summary_large_image`.
- [ ] **Step 3:** Write `style.css`: `html.bilingual[lang="es"] body [lang="en"], html.bilingual[lang="en"] body [lang="es"] { display:none }` (only `index.html` has `class="bilingual"` on `<html>`, so the privacy pages, which mark their English section `lang="en"`, are untouched); hide the switch under `html:not(.js)` (lang.mjs adds class `js`). Bird on a `--paper`-coloured tile in dark mode. Icons as inline SVG with `fill="currentColor"` (Cafecito keeps its colours).
- [ ] **Step 4:** Screenshot with headless Chrome at 1280px and 375px, light and dark, plus `bichoku/privacy/` — check: no horizontal scroll, cards don't touch, bird visible in dark, privacy page shows both languages as before.
- [ ] **Step 5:** Commit.

### Task 3: README

- [ ] **Step 1:** Update `README.md`: the files (covers, banner, bird, lang.mjs), Moneditas, how to add a game (tile + cover copy), and `node --test tests/`.
- [ ] **Step 2:** Commit.
