import test from "node:test";
import assert from "node:assert/strict";
import { drawVisualizer, PALETTES } from "../src/visualizer.ts";
import { DEFAULT_PREFERENCES, SHAPE_OPTIONS } from "../src/preferences.ts";

function makeCanvas() {
  const calls = [];
  const context = {
    globalAlpha: 1,
    setTransform: (...args) => calls.push(["transform", ...args]),
    clearRect: (...args) => calls.push(["clear", ...args]),
    fillRect: (...args) => calls.push(["fillRect", ...args]),
    beginPath: () => calls.push(["begin"]),
    arc: (x, y, radius, start, end) => {
      if (!Number.isFinite(radius) || radius < 0) throw new RangeError("raio inválido");
      calls.push(["arc", x, y, radius, start, end]);
    },
    stroke: () => calls.push(["stroke"]),
    fill: () => calls.push(["fill"]),
    moveTo: (...args) => calls.push(["move", ...args]),
    lineTo: (...args) => calls.push(["line", ...args]),
  };
  Object.defineProperty(context, "lineWidth", {
    set(value) { if (!Number.isFinite(value) || value < 0) throw new RangeError("traço inválido"); },
  });
  return {
    calls,
    canvas: {
      width: 0, height: 0, clientWidth: 320, clientHeight: 240,
      getContext: () => context,
    },
  };
}

test("todas as seis visualizações toleram indicadores fora da escala", () => {
  globalThis.window = { devicePixelRatio: 2 };
  for (const shape of SHAPE_OPTIONS) {
    const { canvas } = makeCanvas();
    assert.doesNotThrow(() => drawVisualizer(canvas, {
      intensity: -1_000_000, bass: -1_000_000, mid: 1_000_000,
      high: Number.NaN, peak: false,
    }, { ...DEFAULT_PREFERENCES, shape: shape.value }, 500));
  }
});

test("todas as sete paletas continuam disponíveis em todas as seis visualizações", () => {
  globalThis.window = { devicePixelRatio: 1 };
  assert.equal(Object.keys(PALETTES).length, 7);
  assert.equal(SHAPE_OPTIONS.length, 6);
  for (const palette of Object.keys(PALETTES)) {
    for (const shape of SHAPE_OPTIONS) {
      const { canvas, calls } = makeCanvas();
      drawVisualizer(canvas, { intensity: 50, bass: 20, mid: 50, high: 80, peak: false },
        { ...DEFAULT_PREFERENCES, palette, shape: shape.value }, 1_000);
      assert.ok(calls.length > 4);
    }
  }
});

test("movimento reduzido mantém desenho igual entre instantes", () => {
  globalThis.window = { devicePixelRatio: 1 };
  for (const shape of SHAPE_OPTIONS) {
    const options = { ...DEFAULT_PREFERENCES, shape: shape.value, reducedMotion: true };
    const first = makeCanvas();
    const second = makeCanvas();
    const values = { intensity: 55, bass: 25, mid: 60, high: 80, peak: true };
    drawVisualizer(first.canvas, values, options, 10);
    drawVisualizer(second.canvas, values, options, 50_000);
    assert.deepEqual(second.calls, first.calls);
  }
});

test("redimensionamento aplica o fator de pixels do dispositivo", () => {
  globalThis.window = { devicePixelRatio: 2 };
  const { canvas } = makeCanvas();
  drawVisualizer(canvas, { intensity: 0, bass: 0, mid: 0, high: 0, peak: false },
    DEFAULT_PREFERENCES, 0);
  assert.equal(canvas.width, 640);
  assert.equal(canvas.height, 480);
});
