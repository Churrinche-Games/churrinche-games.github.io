import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { readOptions } from "../mas-juegos/more.mjs";

const read = (path) => readFileSync(new URL(`../${path}`, import.meta.url), "utf8");
const page = read("mas-juegos/index.html");

test("a game says who it is, its store and its language", () => {
  assert.deepEqual(readOptions("?game=chin&store=itch&lang=en"), { game: "chin", store: "itch", lang: "en" });
});

test("without them, or with anything else: every game, on Google Play, in the browser's language", () => {
  assert.deepEqual(readOptions(""), { game: "", store: "play", lang: "" });
  assert.deepEqual(readOptions("?game=<b>&store=x&lang=pt"), { game: "", store: "play", lang: "" });
});

test("it has every game on the home page, with its icon and both stores", () => {
  const home = [...read("index.html").matchAll(/<img src="([a-z0-9-]+)\/cover\.png"/g)].map((m) => m[1]);
  const here = [...page.matchAll(/data-game="([a-z0-9-]+)"/g)].map((m) => m[1]);
  assert.ok(home.length >= 7);
  assert.deepEqual([...here].sort(), [...home].sort());
  for (const game of home) {
    readFileSync(new URL(`../${game}/icon.png`, import.meta.url));
    assert.ok(page.includes(`https://play.google.com/store/apps/details?id=com.churrinche.${game}"`), game);
    assert.ok(page.includes(`https://churrinche-games.itch.io/${game}"`), game);
  }
});

// Google Play builds open it, and they must never lead to donations.
test("it never mentions donations nor links to pages that do", () => {
  const shown = page.replace(/<!--[\s\S]*?-->/g, "");
  assert.doesNotMatch(shown, /cafecito|ko-fi|sponsors|donat|donac|apoy|banc[aá]/i);
  assert.doesNotMatch(shown, /href="(\.\.\/|\/|https:\/\/churrinche-games\.github\.io\/?)"/);
});
