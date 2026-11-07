import { PALETTE_PRESETS } from "./preferences.ts";
import type { Palette } from "./preferences.ts";

type VisualLegendProps = {
  palette: Palette;
  intensity: number;
  bass: number;
  mid: number;
  high: number;
  peakCount: number;
};

/** Texto, valores e símbolos acompanham as cores para a legenda não depender delas. */
export default function VisualLegend({
  palette, intensity, bass, mid, high, peakCount,
}: VisualLegendProps) {
  const [bassColor, midColor, highColor] = PALETTE_PRESETS[palette].colors;
  return (
    <section className="visual-legend" aria-labelledby="legend-heading">
      <h3 id="legend-heading">Legenda da visualização</h3>
      <ul>
        <li><span className="legend-mark" style={{ backgroundColor: bassColor }} aria-hidden="true"><svg viewBox="0 0 18 18"><circle cx="9" cy="9" r="4" /></svg></span>
          <span>Graves <small>20–250 Hz</small></span><strong>{bass}%</strong></li>
        <li><span className="legend-mark" style={{ backgroundColor: midColor }} aria-hidden="true"><svg viewBox="0 0 18 18"><circle cx="9" cy="9" r="4" /></svg></span>
          <span>Médios <small>250–2.000 Hz</small></span><strong>{mid}%</strong></li>
        <li><span className="legend-mark" style={{ backgroundColor: highColor }} aria-hidden="true"><svg viewBox="0 0 18 18"><circle cx="9" cy="9" r="4" /></svg></span>
          <span>Agudos <small>2.000–8.000 Hz</small></span><strong>{high}%</strong></li>
        <li><span className="legend-mark legend-neutral" aria-hidden="true"><svg viewBox="0 0 18 18"><circle cx="9" cy="9" r="4" /></svg></span>
          <span>Amplitude RMS geral <small>escala relativa</small></span><strong>{intensity}%</strong></li>
        <li><span className="legend-mark legend-peak" aria-hidden="true"><svg viewBox="0 0 18 18"><path d="M9 3 15 14H3Z" /></svg></span>
          <span>Picos estimados <small>janela de 1 s</small></span><strong>{peakCount}</strong></li>
      </ul>
    </section>
  );
}
