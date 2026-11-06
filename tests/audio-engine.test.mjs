import test from "node:test";
import assert from "node:assert/strict";
import { createAudioEngine, sampleAudio, setOutputVolume } from "../src/audio.ts";

test("analisador é conectado antes do ganho de saída e do destino", () => {
  const previous = globalThis.AudioContext;
  const connections = [];
  const destination = { name: "destination" };
  class FakeAudioContext {
    sampleRate = 8_000;
    destination;
    constructor() { this.destination = destination; }
    createMediaElementSource() {
      return { connect: (node) => connections.push(["source", node]) };
    }
    createAnalyser() {
      return {
        fftSize: 2_048,
        frequencyBinCount: 1_024,
        smoothingTimeConstant: 0,
        connect: (node) => connections.push(["analyser", node]),
        getFloatTimeDomainData: (target) => target.set(
          Array.from({ length: target.length }, (_, i) => i % 2 ? -0.25 : 0.25),
        ),
        getByteFrequencyData: (target) => { target.fill(0); target[20] = 255; },
      };
    }
    createGain() {
      return { gain: { value: 1 }, connect: (node) => connections.push(["gain", node]) };
    }
    close() {}
  }
  globalThis.AudioContext = FakeAudioContext;
  try {
    const engine = createAudioEngine({});
    assert.deepEqual(connections.map(([from, to]) => [from, to === destination ? "destination" : to]), [
      ["source", engine.analyser],
      ["analyser", engine.gain],
      ["gain", "destination"],
    ]);
  } finally {
    globalThis.AudioContext = previous;
  }
});

test("volume é limitado a zero–cem por cento sem alterar buffers de análise", () => {
  const waveform = new Float32Array([-0.25, 0, 0.25]);
  const engine = {
    gain: { gain: { value: 1 } }, waveform,
    analyser: {
      fftSize: 2_048,
      getFloatTimeDomainData: (target) => target.set(waveform),
      getByteFrequencyData: (target) => { target.fill(0); target[20] = 255; },
    },
    context: { sampleRate: 8_000 },
    spectrum: new Uint8Array(1_024),
    baseline: 0,
    lastPeakAt: 0,
  };
  setOutputVolume(engine, 0);
  assert.equal(engine.gain.gain.value, 0);
    const silentOutputFeatures = sampleAudio(engine, 1_000);
    assert.ok(silentOutputFeatures.intensity > 0);
    assert.ok(silentOutputFeatures.bass > 0);
  setOutputVolume(engine, 50);
  assert.equal(engine.gain.gain.value, 0.5);
  setOutputVolume(engine, 150);
  assert.equal(engine.gain.gain.value, 1);
  setOutputVolume(engine, 100, true);
  assert.equal(engine.gain.gain.value, 0);
  assert.deepEqual([...engine.waveform], [-0.25, 0, 0.25]);
});
