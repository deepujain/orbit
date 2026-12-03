import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { THEMES, THEME_NAMES, bootScript } from "../src/index.js";

const css = (name) => readFileSync(new URL(`../themes/${name}.css`, import.meta.url), "utf8");
// The shared colour variables a skin sets in the block that starts with this selector.
const block = (text, selector) => {
  const start = text.indexOf(`${selector} {`);
  assert.notEqual(start, -1, `${selector} is missing`);
  const body = text.slice(start, text.indexOf("}", start));
  return new Set([...body.matchAll(/--([a-z][\w-]*):/g)].map((m) => m[1]).filter((v) => !/^(aura|nebula)-/.test(v)));
};

test("Nebula is a skin that can be turned on and saved", () => {
  assert.ok(THEMES.includes("nebula"));
  assert.equal(THEME_NAMES.nebula, "Nebula");
  assert.match(bootScript(), /"nebula"/);
});

test("Nebula repaints every colour variable Aura does, by day and by night", () => {
  const aura = css("aura"), nebula = css("nebula");
  const light = block(aura, '[data-orbit="aura"]'), dark = block(aura, '[data-orbit="aura"]:is(.dark, [data-theme="dark"])');
  const missing = (want, got) => [...want].filter((v) => !got.has(v));
  assert.deepEqual(missing(light, block(nebula, '[data-orbit="nebula"]')), []);
  assert.deepEqual(missing([...dark].filter((v) => v !== "radius"), block(nebula, '[data-orbit="nebula"]:is(.dark, [data-theme="dark"])')), []);
});

test("Nebula keeps to its own attribute", () => {
  const rules = css("nebula").replace(/\/\*[\s\S]*?\*\//g, "").split("}").map((r) => r.split("{")[0].trim()).filter((s) => s && !s.startsWith("@"));
  for (const selector of rules) assert.match(selector, /\[data-orbit="nebula"\]/, selector);
});
