import { test } from "node:test";
import assert from "node:assert/strict";
import theme from "../theme.js";

const { pickTheme } = theme;

test("a saved theme wins over the system", () => {
  assert.equal(pickTheme("light", true), "light");
  assert.equal(pickTheme("dark", false), "dark");
});

test("without a saved theme, follow the system", () => {
  assert.equal(pickTheme(null, true), "dark");
  assert.equal(pickTheme(null, false), "light");
});

test("an unknown saved value is ignored", () => {
  assert.equal(pickTheme("sepia", true), "dark");
});
