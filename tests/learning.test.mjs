import test from "node:test";
import assert from "node:assert/strict";
import { EDUCATIONAL_FREQUENCIES, LEARNING_STEPS, createSinePath } from "../src/learning.ts";

test("guia tem seis etapas educativas e frequências de exemplo conhecidas", () => {
  assert.equal(LEARNING_STEPS.length, 6);
  assert.deepEqual(EDUCATIONAL_FREQUENCIES.map(({ hz }) => hz), [120, 1_000, 5_000]);
});

test("formas de onda determinísticas aumentam ciclos com a frequência", () => {
  const paths = EDUCATIONAL_FREQUENCIES.map(({ hz }) => createSinePath(hz, 0.004));
  assert.ok(paths.every((path) => path.startsWith("M ")));
  assert.ok(paths[2].length > paths[1].length);
  assert.ok(paths[1].length > paths[0].length);
  assert.equal(createSinePath(-1, 0.004), "");
});
