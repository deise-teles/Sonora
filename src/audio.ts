/**
 * Extrator simples de características sonoras do SONORA.
 *
 * IMPORTANTE: intensidade e bandas são medidas relativas do sinal, NÃO emoções,
 * instrumentos, qualidade musical ou decibéis físicos. Picos de amplitude RMS
 * estimados não devem ser confundidos com BPM ou batidas reconhecidas.
 *
 * Fundamento: Web Audio API / AnalyserNode
 * https://developer.mozilla.org/en-US/docs/Web/API/AnalyserNode
 */
import { calculateBandLevel, calculateRms, sanitizeFeatures } from "./audio-math.ts";

export type Features = {
  intensity: number; // 0 a 100: amplitude RMS normalizada para a interface
  bass: number;      // 0 a 100: magnitude espectral relativa de 20–250 Hz
  mid: number;       // 0 a 100: magnitude relativa de 250–2.000 Hz
  high: number;      // 0 a 100: magnitude relativa de 2.000–8.000 Hz
  peak: boolean;     // pico de amplitude RMS estimado neste instante
};

const BASELINE_ALPHA = 0.08;
const PEAK_MIN_RMS = 0.10;
const PEAK_ABSOLUTE_THRESHOLD = 0.12;
const PEAK_BASELINE_RATIO = 1.5;
const PEAK_COOLDOWN_MS = 320;

export const EMPTY_FEATURES: Features = {
  intensity: 0, bass: 0, mid: 0, high: 0, peak: false,
};

export type AudioEngine = {
  context: AudioContext;
  analyser: AnalyserNode;
  gain: GainNode;
  waveform: Float32Array<ArrayBuffer>;
  spectrum: Uint8Array<ArrayBuffer>;
  baseline: number;
  lastPeakAt: number;
};

/** Conecta apenas uma vez o elemento à análise e depois ao ganho de saída. */
export function createAudioEngine(element: HTMLAudioElement): AudioEngine {
  const context = new AudioContext();
  const source = context.createMediaElementSource(element);
  const analyser = context.createAnalyser();
  const gain = context.createGain();
  analyser.fftSize = 2048;
  // A escala espectral usa a janela de referência definida para esta versão.
  analyser.minDecibels = -100;
  analyser.maxDecibels = -30;
  analyser.smoothingTimeConstant = 0.72;
  source.connect(analyser);
  analyser.connect(gain);
  gain.connect(context.destination);
  return {
    context,
    analyser,
    gain,
    waveform: new Float32Array(analyser.fftSize),
    spectrum: new Uint8Array(analyser.frequencyBinCount),
    baseline: 0,
    lastPeakAt: 0,
  };
}

/** Ajusta apenas a saída audível; a análise continua antes do nó de ganho. */
export function setOutputVolume(engine: AudioEngine, volume: number, muted = false): void {
  const bounded = Number.isFinite(volume) ? Math.max(0, Math.min(100, volume)) : 100;
  engine.gain.gain.value = muted ? 0 : bounded / 100;
}

/**
 * RMS resume a amplitude da janela PCM. A heurística estima um pico quando o
 * RMS ultrapassa 0,10 e também max(0,12; 1,5 × linha de base); a linha de base
 * usa média exponencial com alfa 0,08 e há intervalo mínimo de 320 ms. São
 * limiares exploratórios, não uma detecção de batidas ou BPM.
 */
export function sampleAudio(engine: AudioEngine, now: number): Features {
  engine.analyser.getFloatTimeDomainData(engine.waveform);
  engine.analyser.getByteFrequencyData(engine.spectrum);

  const rms = calculateRms(engine.waveform);
  const previousBaseline = engine.baseline;
  engine.baseline = previousBaseline * (1 - BASELINE_ALPHA) + rms * BASELINE_ALPHA;
  const peak = rms > PEAK_MIN_RMS &&
    rms > Math.max(PEAK_ABSOLUTE_THRESHOLD, previousBaseline * PEAK_BASELINE_RATIO) &&
    now - engine.lastPeakAt > PEAK_COOLDOWN_MS;
  if (peak) engine.lastPeakAt = now;

  return sanitizeFeatures({
    intensity: Math.min(100, Math.round(rms * 145)),
    bass: calculateBandLevel(engine.spectrum, engine.context.sampleRate, engine.analyser.fftSize, 20, 250),
    mid: calculateBandLevel(engine.spectrum, engine.context.sampleRate, engine.analyser.fftSize, 250, 2000),
    high: calculateBandLevel(engine.spectrum, engine.context.sampleRate, engine.analyser.fftSize, 2000, 8000),
    peak,
  });
}
