/**
 * Visualizador Canvas do SONORA.
 *
 * As seis formas usam os mesmos indicadores aproximados da Web Audio API.
 * Não identificam instrumentos nem emoções. O movimento decorativo é
 * independente da informação: mesmo com movimento zero os valores mudam.
 *
 * Referências: docs/REFERENCIAS.md; diretrizes de movimento WCAG 2.2.
 */
import type { Features } from "./audio";
import { PALETTE_PRESETS } from "./preferences.ts";
import type { Palette, Shape, Preferences } from "./preferences.ts";

// Compatibilidade com importações da primeira versão.
export type { Palette, Shape, Preferences } from "./preferences.ts";

export const PALETTES: Record<Palette, readonly [string, string, string]> =
  Object.fromEntries(
    Object.entries(PALETTE_PRESETS).map(([key, option]) => [key, option.colors]),
  ) as Record<Palette, readonly [string, string, string]>;

function stroke(
  ctx: CanvasRenderingContext2D, color: string, width: number,
): void {
  ctx.strokeStyle = color;
  ctx.lineWidth = width;
  ctx.lineCap = "round";
}

export function drawVisualizer(
  canvas: HTMLCanvasElement,
  features: Features,
  options: Preferences,
  timestamp: number,
): void {
  const ctx = canvas.getContext("2d");
  if (!ctx) return;

  const ratio = Math.min(window.devicePixelRatio || 1, 2);
  const width = Math.max(1, canvas.clientWidth);
  const height = Math.max(1, canvas.clientHeight);
  const pixelWidth = Math.round(width * ratio);
  const pixelHeight = Math.round(height * ratio);
  if (canvas.width !== pixelWidth || canvas.height !== pixelHeight) {
    canvas.width = pixelWidth;
    canvas.height = pixelHeight;
  }

  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.clearRect(0, 0, width, height);
  // O palco permanece escuro nos dois temas para assegurar contraste
  // consistente com as paletas brilhantes escolhidas pelo usuário.
  ctx.fillStyle = "#091827";
  ctx.fillRect(0, 0, width, height);

  const colors = PALETTES[options.palette];
  // Canvas recebe escala limitada mesmo quando é chamado fora do analisador.
  const clampFeature = (value: number) => Number.isFinite(value)
    ? Math.max(0, Math.min(100, value)) : 0;
  const bands = [clampFeature(features.bass), clampFeature(features.mid), clampFeature(features.high)];
  const intensity = clampFeature(features.intensity);
  const cx = width / 2;
  const cy = height / 2;
  const size = Math.min(width, height);
  const amount = options.reducedMotion ? 0 : options.movement / 100;
  const phase = (timestamp / 1800) * amount;

  switch (options.shape) {
    case "bars": {
      const barWidth = Math.min(70, width * 0.17);
      const spacing = Math.min(108, width * 0.27);
      bands.forEach((value, i) => {
        const barHeight = 12 + (value / 100) * (height * 0.68);
        ctx.fillStyle = colors[i];
        ctx.fillRect(cx + (i - 1) * spacing - barWidth / 2,
          height * 0.86 - barHeight, barWidth, barHeight);
      });
      break;
    }
    case "rings": {
      bands.forEach((value, i) => {
        const radius = size * (0.13 + i * 0.105) +
          (value / 100) * size * (0.035 + amount * 0.035);
        stroke(ctx, colors[i], 3 + value * 0.07);
        ctx.beginPath();
        ctx.arc(cx, cy, radius, 0, Math.PI * 2);
        ctx.stroke();
      });
      ctx.fillStyle = colors[0];
      ctx.beginPath();
      ctx.arc(cx, cy, 4 + intensity * 0.085, 0, Math.PI * 2);
      ctx.fill();
      break;
    }
    case "waves": {
      bands.forEach((value, i) => {
        const amplitude = 4 + value * 0.28;
        stroke(ctx, colors[i], 3.5);
        ctx.beginPath();
        for (let x = 0; x <= width; x += 4) {
          const y = cy + (i - 1) * Math.min(35, height * 0.13) +
            Math.sin((x / width) * Math.PI * (4 + i * 2) + phase + i) * amplitude;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      });
      break;
    }
    case "radial": {
      const rays = 60;
      for (let i = 0; i < rays; i += 1) {
        const bandIndex = Math.floor((i / rays) * bands.length);
        const value = bands[bandIndex];
        const angle = -Math.PI / 2 + (i / rays) * Math.PI * 2 + phase * 0.06;
        const inner = size * 0.14;
        const outer = inner + size * (0.06 + (value / 100) * 0.23);
        stroke(ctx, colors[bandIndex], 2.5 + value * 0.025);
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(angle) * inner, cy + Math.sin(angle) * inner);
        ctx.lineTo(cx + Math.cos(angle) * outer, cy + Math.sin(angle) * outer);
        ctx.stroke();
      }
      break;
    }
    case "particles": {
      // Coordenadas determinísticas para evitar piscadas aleatórias.
      const perBand = 18;
      bands.forEach((value, bandIndex) => {
        for (let i = 0; i < perBand; i += 1) {
          const angle = (i / perBand) * Math.PI * 2 + bandIndex * 0.37 +
            Math.sin(phase + i * 0.31) * amount * 0.2;
          const radius = size * (0.14 + bandIndex * 0.105) +
            (value / 100) * size * 0.095;
          ctx.fillStyle = colors[bandIndex];
          ctx.globalAlpha = 0.55 + value / 250;
          ctx.beginPath();
          ctx.arc(cx + Math.cos(angle) * radius,
            cy + Math.sin(angle) * radius, 2 + value * 0.035, 0, Math.PI * 2);
          ctx.fill();
        }
      });
      ctx.globalAlpha = 1;
      break;
    }
    case "ribbon": {
      bands.forEach((value, i) => {
        const amplitude = 5 + value * 0.24;
        const offset = (i - 1) * height * 0.12;
        ctx.beginPath();
        for (let x = 0; x <= width; x += 4) {
          const y = cy + offset +
            Math.sin(x / width * Math.PI * (3 + i) + phase + i) * amplitude;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        stroke(ctx, colors[i], 5 + value * 0.04);
        ctx.globalAlpha = 0.72;
        ctx.stroke();
      });
      ctx.globalAlpha = 1;
      break;
    }
  }
}
