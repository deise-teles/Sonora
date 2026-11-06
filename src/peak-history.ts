import type { Features } from "./audio.ts";

/**
 * Histórico temporário de instantes em que a heurística observou um pico.
 * O relógio recebido é o de detecção; a UI escolhe depois o instante em que
 * apresenta e filtra os eventos, evitando perder picos entre renders do React.
 */
export function recordPeak(
  history: readonly number[], detectedAt: number, retentionMs: number,
): number[] {
  if (!Number.isFinite(detectedAt) || !Number.isFinite(retentionMs) || retentionMs <= 0) {
    return [...history];
  }
  return [...history.filter((time) => Number.isFinite(time) && time >= detectedAt - retentionMs), detectedAt]
    .sort((left, right) => left - right);
}

/** Retorna os eventos ainda visíveis no relógio da apresentação. */
export function visiblePeaks(
  history: readonly number[], presentedAt: number, retentionMs: number,
): number[] {
  if (!Number.isFinite(presentedAt) || !Number.isFinite(retentionMs) || retentionMs <= 0) return [];
  return history.filter((time) => Number.isFinite(time) &&
    time <= presentedAt && time >= presentedAt - retentionMs);
}

/** Combina medidas e eventos no instante em que a interface os apresenta. */
export function peakSnapshot(
  features: Features, history: readonly number[], presentedAt: number, retentionMs: number,
): { features: Features; count: number } {
  const peaks = visiblePeaks(history, presentedAt, retentionMs);
  return { features: { ...features, peak: peaks.length > 0 }, count: peaks.length };
}

/** Cria histórico vazio ao trocar faixa ou ao buscar para outra posição. */
export function resetPeakHistory(): number[] {
  return [];
}
