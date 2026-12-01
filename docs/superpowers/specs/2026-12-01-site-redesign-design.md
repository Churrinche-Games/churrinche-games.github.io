# Studio site redesign

Date: 2026-12-01. Status: approved design (small change).

## Intent

The landing page should show everything the studio makes, say plainly what the studio is for
(small, free, open-source games made with Godot), and invite visitors to support it with a
donation. Today it is a single column where every line appears twice (Spanish above English), the
game links are a dotted text row that wraps badly, the game cards touch each other, the engraving
art shows up only in small icons, and shared links have no preview.

## Goals

- A game gallery where each game is shown by its store cover art, so the art does the selling, and
  the grid grows as games are added.
- The mission stated in a short "How we make them" row: free with no ads, collects no data, open
  source, made with Godot.
- A bold support band that asks visitors to back the next game, with the three donation links.
- One language at a time, with an ES/EN switch.
- Buttons with icons and labels.

## Non-goals

- No change to the privacy pages' content or URLs (`/<game>/privacy/`). They keep using
  `style.css` and must still look right after the redesign.
- No build step, framework or third-party requests at runtime.

## Anti-goals

- Donation wording that guilt-trips or nags. The band asks once, warmly.
- Anything that makes the page heavier or slower on a phone than it needs to be.

## Approaches considered (for the language switch)

1. **One page, small script (chosen).** Both languages in the markup and a script shows one.
   Adding a game is a single edit.
2. Two pages, `/` and `/en/`. Works without JavaScript and each language is indexed separately,
   but every change has to be made twice.
3. Both languages stacked, as today. No switch, but this doubled text is the main reason the
   page reads as busy.

Juan picked 1.

## Design (from the approved mockup "B with C's band")

Top to bottom:

1. **Top bar:** "Churrinche Games" on the left and the ES · EN switch on the right.
2. **Hero:** the churrinche bird (from game-kit's `docs/brand/churrinche.svg`) and real text, the
   name and the tagline, laid out like `docs/brand/banner-1500x500.png`. It is HTML, not the
   banner image, so it works in dark mode and in both languages.
3. **Games / Juegos:** a responsive grid of tiles. Each tile has the game's cover (copied from
   `<game>/build/store/cover-630x500.png` to `/<game>/cover.png`), the name, a one-line
   description, a solid **Google Play** button (custom, with the Play icon; Juan chose this over
   the official badge), an outlined **Jugar online / Play online** button with the itch.io icon,
   and a small **Código / Source** link with the GitHub icon. No privacy link on the home page:
   each Play listing links to its policy directly. The last tile is a dashed "El próximo juego
   está en camino… / The next game is on its way…" placeholder.
4. **Cómo los hacemos / How we make them:** four pills: free with no ads, collects no data, open
   source, made with Godot.
5. **Support band:** a full-width band in the accent colour headed "Bancá el próximo juego / Back
   the next game", with the existing line about the games staying free, and three buttons, each
   with its own logo: Cafecito (Argentina), GitHub Sponsors, Ko-fi.
6. **Footer:** © Churrinche Games, the studio email, the GitHub org and the itch.io profile.

Language: every text node exists in Spanish and English and the script shows one. On a first
visit the page walks the browser's preferred languages (`navigator.languages`, in order) and picks
the first one the site supports, matching on the base language (`es-AR`, `es-419` → Spanish;
`en-GB` → English). If none is supported it falls back to English. A choice made with the switch
is saved (wrapped in try/catch) and wins over the browser on later visits. `<html lang>` follows
the shown language, and without JavaScript the page shows Spanish. Adding a language later means
adding its strings and its code to the supported list.

Themes: light and dark follow the system, with the existing palette tokens. The bird sits on a
paper-coloured tile in dark mode, since its engraving lines are paper-coloured.

Icons: inline SVG. Google Play, itch.io, GitHub, GitHub Sponsors and Ko-fi come from Simple
Icons (CC0). Cafecito comes from its own logo at `cdn.cafecito.app/imgs/cafecito_logo.svg`.

Link previews: Open Graph and Twitter card tags with the banner (copied to `/banner.png`), the
title and the description.

## Left to the builder

- Exact spacing, breakpoints and type sizes, within the mockup's look and the 44rem-ish reading
  width widened as the grid needs. Must work at phone width with no horizontal scroll.
- How the bilingual markup is structured (e.g. paired `lang` spans hidden by CSS).
- Updating the README (Moneditas, the covers, the banner) and removing dead CSS.
- Checking the privacy pages still render correctly with the new stylesheet.
