import type { Features } from "./audio";

/**
 * Calcula RMS como amplitude relativa de amostras normalizadas em [-1, 1].
 * O valor não é pressão sonora nem decibéis calibrados; entradas inválidas são
 * tratadas como silêncio e valores finitos são limitados à faixa de áudio.
 */
export function calculateRms(samples: ArrayLike<number>): number {
  if (!Number.isFinite(samples.length) || samples.length <= 0) return 0;
  let sumSquares = 0;
  let count = 0;
  for (let i = 0; i < samples.length; i += 1) {
    const value = samples[i];
    count += 1;
    if (Number.isFinite(value)) {
      const bounded = Math.max(-1, Math.min(1, value));
      sumSquares += bounded * bounded;
    }
  }
  return count === 0 ? 0 : Math.sqrt(sumSquares / count);
}

/**
 * Resume a média das magnitudes em bytes do AnalyserNode numa banda em hertz.
 * A escala 0–100 é relativa ao intervalo de bytes do analisador, não energia
 * física. O limite de Nyquist e bins inexistentes são excluídos do cálculo.
 */
export function calculateBandLevel(
  spectrum: ArrayLike<number>,
  sampleRate: number,
  fftSize: number,
  lowHz: number,
  highHz: number,
): number {
  if (!Number.isFinite(sampleRate) || sampleRate <= 0 ||
      !Number.isFinite(fftSize) || fftSize <= 0 ||
      !Number.isFinite(lowHz) || !Number.isFinite(highHz) ||
      lowHz < 0 || highHz <= lowHz || !Number.isFinite(spectrum.length)) return 0;

  const hzPerBin = sampleRate / fftSize;
  const nyquist = sampleRate / 2;
  let total = 0;
  let count = 0;
  for (let i = 0; i < spectrum.length; i += 1) {
    const frequency = i * hzPerBin;
    if (frequency < lowHz || frequency >= highHz || frequency >= nyquist) continue;
    const value = spectrum[i];
    if (!Number.isFinite(value)) continue;
    total += Math.max(0, Math.min(255, value));
    count += 1;
  }
  return count === 0 ? 0 : Math.round((total / count / 255) * 100);
}

/** Limita toda métrica de apresentação para evitar valores inválidos na UI. */
export function sanitizeFeatures(features: Features): Features {
  const boundedPercentage = (value: number) => Number.isFinite(value)
    ? Math.max(0, Math.min(100, Math.round(value))) : 0;
  return {
    intensity: boundedPercentage(features.intensity),
    bass: boundedPercentage(features.bass),
    mid: boundedPercentage(features.mid),
    high: boundedPercentage(features.high),
    peak: typeof features.peak === "boolean" ? features.peak : false,
  };
}
