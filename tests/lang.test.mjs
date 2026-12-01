import { test } from "node:test";
import assert from "node:assert/strict";
import { pickLanguage } from "../lang.mjs";

const SUPPORTED = ["es", "en"];
const pick = (saved, preferred) => pickLanguage(saved, preferred, SUPPORTED, "en");

test("a saved pick wins over the browser", () => {
  assert.equal(pick("en", ["es-AR"]), "en");
});

test("an unsupported saved pick is ignored", () => {
  assert.equal(pick("pt", ["es-AR"]), "es");
});

test("the first supported browser language wins", () => {
  assert.equal(pick(null, ["pt-BR", "es-419", "en"]), "es");
});

test("browser languages match on the base, ignoring case", () => {
  assert.equal(pick(null, ["EN-gb"]), "en");
});

test("falls back when nothing is supported", () => {
  assert.equal(pick(null, ["fr", "de"]), "en");
  assert.equal(pick(null, []), "en");
});
