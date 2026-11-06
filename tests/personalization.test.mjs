import assert from "node:assert/strict";
import test from "node:test";
import { parsePreferences, resolveTheme } from "../src/preferences.ts";

test("o tema do sistema respeita a preferência de cor do dispositivo", () => {
  assert.equal(resolveTheme("system", true), "dark");
  assert.equal(resolveTheme("system", false), "light");
  assert.equal(resolveTheme("light", true), "light");
  assert.equal(resolveTheme("dark", false), "dark");
});

test("preferências válidas de cor, forma e tema são preservadas", () => {
  const saved = {
    theme: "light", palette: "aurora", shape: "radial",
    movement: 70, reducedMotion: true,
  };
  assert.deepEqual(parsePreferences(saved, false), saved);
});

test("valores inválidos não quebram a inicialização do aplicativo", () => {
  assert.deepEqual(
    parsePreferences({ theme: "unknown", palette: "invalid", shape: "flash", movement: Infinity }, true),
    { theme: "system", palette: "ocean", shape: "rings", movement: 45, reducedMotion: true },
  );
});

test("preferências de versões anteriores permanecem compatíveis", () => {
  assert.deepEqual(
    parsePreferences({ palette: "sunset", shape: "waves", movement: 30, reducedMotion: false }, true),
    { theme: "system", palette: "sunset", shape: "waves", movement: 30, reducedMotion: false },
  );
});

test("intensidade do movimento é limitada à faixa permitida", () => {
  assert.equal(parsePreferences({ movement: 500 }, false).movement, 100);
  assert.equal(parsePreferences({ movement: -20 }, false).movement, 0);
});
