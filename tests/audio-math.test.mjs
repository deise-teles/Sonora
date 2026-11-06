import test from "node:test";
import assert from "node:assert/strict";
import {
  calculateBandLevel, calculateRms, sanitizeFeatures,
} from "../src/audio-math.ts";
import { sampleAudio } from "../src/audio.ts";

test("silêncio tem amplitude RMS zero", () => {
  assert.equal(calculateRms(new Float32Array(64)), 0);
});

test("RMS de um período senoidal corresponde à amplitude dividida por raiz de dois", () => {
  const amplitude = 0.6;
  const samples = Array.from({ length: 1000 }, (_, i) =>
    amplitude * Math.sin((2 * Math.PI * i) / 1000));
  assert.ok(Math.abs(calculateRms(samples) - amplitude / Math.SQRT2) < 1e-6);
});

test("sinais compostos são combinados pelo quadrado médio", () => {
  const samples = Array.from({ length: 1000 }, (_, i) =>
    0.4 * Math.sin((2 * Math.PI * i) / 1000) +
    0.2 * Math.sin((4 * Math.PI * i) / 1000));
  assert.ok(Math.abs(calculateRms(samples) - Math.sqrt(0.1)) < 1e-6);
});

test("amostras inválidas e fora da faixa não produzem valores não finitos", () => {
  assert.ok(Math.abs(calculateRms([2, -2, Number.NaN, Number.POSITIVE_INFINITY]) -
    Math.SQRT1_2) < 1e-6);
});

test("a banda de graves usa bins abaixo de 250 Hz em 44,1 kHz", () => {
  const spectrum = new Uint8Array(22_050);
  spectrum[20] = 255;
  spectrum[249] = 255;
  spectrum[250] = 255;
  assert.equal(calculateBandLevel(spectrum, 44_100, 44_100, 20, 250), 1);
});

test("bandas acima da Nyquist são limitadas em taxas de amostragem baixas", () => {
  const spectrum = new Uint8Array(4);
  spectrum[2] = 255;
  spectrum[3] = 255;
  assert.equal(calculateBandLevel(spectrum, 8_000, 8, 2_000, 8_000), 100);
});

test("faixas inválidas e métricas extremas são sanitizadas", () => {
  assert.equal(calculateBandLevel(new Uint8Array(4), 0, 8, 200, 100), 0);
  assert.deepEqual(sanitizeFeatures({
    intensity: Number.NaN, bass: -5, mid: 130, high: Number.POSITIVE_INFINITY,
    peak: "sim",
  }), { intensity: 0, bass: 0, mid: 100, high: 0, peak: false });
});

test("amplitude é calculada das amostras PCM float sem quantização de byte", () => {
  const samples = Array.from({ length: 1_000 }, (_, i) =>
    0.5 * Math.sin((2 * Math.PI * i) / 1_000));
  const engine = {
    analyser: {
      fftSize: 2_048,
      getFloatTimeDomainData: (target) => target.set(samples),
      getByteFrequencyData: (target) => target.fill(0),
    },
    context: { sampleRate: 44_100 },
    waveform: new Float32Array(1_000),
    spectrum: new Uint8Array(1_024),
    baseline: 0,
    lastPeakAt: 0,
  };
  assert.equal(sampleAudio(engine, 1_000).intensity, 51);
});
