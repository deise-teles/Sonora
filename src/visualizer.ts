/**
 * Representações visuais ilustrativas dos dados medidos.
 * A escolha de cores não implica associação universal com emoções ou instrumentos.
 * Não há strobes/flash proposital; o movimento pode ser reduzido ou pausado.
 * Referência: https://developer.mozilla.org/en-US/docs/Web/API/Canvas_API
 */
import type { Features } from "./audio";

export type Palette = "ocean" | "sunset" | "mono";
export type Shape = "rings" | "bars" | "waves";
export type Preferences = {
  palette: Palette;
  shape: Shape;
  movement: number;
  reducedMotion: boolean;
};

export const PALETTES: Record<Palette, [string, string, string]> = {
  ocean: ["#43e6d4", "#78a9ff", "#f8cd90"],
  sunset: ["#ffb86c", "#ff83ba", "#aa94ff"],
  mono: ["#ffffff", "#c3d2e2", "#8598b0"],
};

function line(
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
  ctx.fillStyle = "#091827";
  ctx.fillRect(0, 0, width, height);

  const colors = PALETTES[options.palette];
  const cx = width / 2;
  const cy = height / 2;
  const size = Math.min(width, height);
  // Sem movimento reduzido, há variação lenta de posição. Nunca flashes.
  const amount = options.reducedMotion ? 0 : options.movement / 100;
  const phase = (timestamp / 1500) * amount;

  // Barras são a alternativa menos cinética: preferidas com movimento reduzido.
  if (options.shape === "bars" || options.reducedMotion) {
    [features.bass, features.mid, features.high].forEach((value, i) => {
      const barWidth = Math.min(66, width * 0.17);
      const spacing = Math.min(100, width * 0.27);
      const barHeight = 18 + (value / 100) * (height * 0.55);
      const x = cx + (i - 1) * spacing - barWidth / 2;
      const y = cy + height * 0.25 - barHeight;
      ctx.fillStyle = colors[i];
      ctx.fillRect(x, y, barWidth, barHeight);
    });
    return;
  }

  if (options.shape === "rings") {
    const bands = [features.bass, features.mid, features.high];
    bands.forEach((value, i) => {
      const base = size * (0.12 + i * 0.10);
      const radius = base + (value / 100) * size * 0.065 * amount;
      line(ctx, colors[i], 4 + value * 0.08);
      ctx.beginPath();
      ctx.arc(cx, cy, radius, 0, Math.PI * 2);
      ctx.stroke();
    });
    ctx.fillStyle = colors[0];
    ctx.beginPath();
    ctx.arc(cx, cy, 5 + features.intensity * 0.12 * amount, 0, Math.PI * 2);
    ctx.fill();
    return;
  }

  // Ondas senoidais usam bandas de energia para definir a amplitude visual.
  [features.bass, features.mid, features.high].forEach((value, i) => {
    const amplitude = (8 + value * 0.27) * amount;
    line(ctx, colors[i], 3.5);
    ctx.beginPath();
    for (let x = 0; x <= width; x += 4) {
      const y = cy + (i - 1) * 34 +
        Math.sin((x / width) * Math.PI * (4 + i * 2) + phase + i) * amplitude;
      if (x === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    }
    ctx.stroke();
  });
}
