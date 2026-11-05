/**
 * Extrator simples de características sonoras do SONORA.
 *
 * IMPORTANTE: intensidade e bandas são medidas aproximadas de sinal, NÃO emoções,
 * instrumentos, qualidade musical ou decibéis físicos. Picos de energia detectados
 * não devem ser confundidos com BPM ou batidas reconhecidas com precisão.
 *
 * Fundamento: Web Audio API / AnalyserNode
 * https://developer.mozilla.org/en-US/docs/Web/API/AnalyserNode
 */

export type Features = {
  intensity: number; // 0 a 100: amplitude RMS normalizada para a interface
  bass: number;      // 0 a 100: energia espectral aproximada de 20–250 Hz
  mid: number;       // 0 a 100: energia aproximada de 250–2.000 Hz
  high: number;      // 0 a 100: energia aproximada de 2.000–8.000 Hz
  peak: boolean;     // pico relativo de energia estimado neste instante
};

export const EMPTY_FEATURES: Features = {
  intensity: 0, bass: 0, mid: 0, high: 0, peak: false,
};

export type AudioEngine = {
  context: AudioContext;
  analyser: AnalyserNode;
  waveform: Uint8Array<ArrayBuffer>;
  spectrum: Uint8Array<ArrayBuffer>;
  baseline: number;
  lastPeakAt: number;
};

/** Conecta apenas uma vez o elemento de áudio à Web Audio API. */
export function createAudioEngine(element: HTMLAudioElement): AudioEngine {
  const context = new AudioContext();
  const source = context.createMediaElementSource(element);
  const analyser = context.createAnalyser();
  analyser.fftSize = 2048;
  analyser.smoothingTimeConstant = 0.72;
  source.connect(analyser);
  analyser.connect(context.destination);
  return {
    context,
    analyser,
    waveform: new Uint8Array(analyser.fftSize),
    spectrum: new Uint8Array(analyser.frequencyBinCount),
    baseline: 0,
    lastPeakAt: 0,
  };
}

/** Estima a energia média dos bins FFT dentro de uma banda. */
function spectralBand(
  data: Uint8Array<ArrayBuffer>,
  sampleRate: number,
  fftSize: number,
  lowHz: number,
  highHz: number,
): number {
  const hzPerBin = sampleRate / fftSize;
  const from = Math.max(0, Math.floor(lowHz / hzPerBin));
  const to = Math.min(data.length, Math.ceil(highHz / hzPerBin));
  if (to <= from) return 0;
  let total = 0;
  for (let i = from; i < to; i += 1) total += data[i];
  return Math.round((total / (to - from) / 255) * 100);
}

/**
 * Lê uma janela de amostras. RMS mede amplitude; a heurística de pico compara
 * a energia atual à linha de base e usa intervalo mínimo para reduzir repetições.
 */
export function sampleAudio(engine: AudioEngine, now: number): Features {
  engine.analyser.getByteTimeDomainData(engine.waveform);
  engine.analyser.getByteFrequencyData(engine.spectrum);

  let energy = 0;
  for (const sample of engine.waveform) {
    const centered = (sample - 128) / 128;
    energy += centered * centered;
  }
  const rms = Math.sqrt(energy / engine.waveform.length);
  const previousBaseline = engine.baseline;
  engine.baseline = previousBaseline * 0.92 + rms * 0.08;
  const peak = rms > 0.10 &&
    rms > Math.max(0.12, previousBaseline * 1.5) &&
    now - engine.lastPeakAt > 320;
  if (peak) engine.lastPeakAt = now;

  return {
    intensity: Math.min(100, Math.round(rms * 145)),
    bass: spectralBand(engine.spectrum, engine.context.sampleRate, engine.analyser.fftSize, 20, 250),
    mid: spectralBand(engine.spectrum, engine.context.sampleRate, engine.analyser.fftSize, 250, 2000),
    high: spectralBand(engine.spectrum, engine.context.sampleRate, engine.analyser.fftSize, 2000, 8000),
    peak,
  };
}
