import test from "node:test";
import assert from "node:assert/strict";
import { recordPeak, resetPeakHistory, visiblePeaks } from "../src/peak-history.ts";

test("um pico curto e outro evento ficam visíveis na mesma atualização textual", () => {
  let history = recordPeak([], 110, 1_000);
  history = recordPeak(history, 180, 1_000);
  assert.deepEqual(visiblePeaks(history, 250, 1_000), [110, 180]);
});

test("picos expiram depois da janela de retenção", () => {
  const history = recordPeak([], 110, 1_000);
  assert.deepEqual(visiblePeaks(history, 1_110, 1_000), [110]);
  assert.deepEqual(visiblePeaks(history, 1_111, 1_000), []);
});

test("histórico pode ser reiniciado ao trocar faixa ou buscar", () => {
  assert.deepEqual(resetPeakHistory(), []);
  assert.deepEqual(visiblePeaks(resetPeakHistory(), 1_000, 1_000), []);
});

test("detector identifica sinais sintéticos e aplica intervalo mínimo", async () => {
  const { sampleAudio } = await import("../src/audio.ts");
  const signal = new Uint8Array(8);
  signal.set([160, 96, 160, 96, 160, 96, 160, 96]);
  const engine = {
    analyser: {
      fftSize: 8,
      getByteTimeDomainData: (target) => target.set(signal),
      getByteFrequencyData: (target) => target.fill(0),
    },
    context: { sampleRate: 8_000 },
    waveform: new Uint8Array(8),
    spectrum: new Uint8Array(4),
    baseline: 0,
    lastPeakAt: 0,
  };
  assert.equal(sampleAudio(engine, 1_000).peak, true);
  assert.equal(sampleAudio(engine, 1_100).peak, false);
  assert.equal(sampleAudio(engine, 1_330).peak, true);
});
