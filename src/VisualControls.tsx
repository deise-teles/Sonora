import { useState } from "react";
import { PALETTE_PRESETS, SHAPE_OPTIONS } from "./preferences.ts";
import type { Palette, Preferences, Shape } from "./preferences.ts";

type VisualControlsProps = {
  preferences: Preferences;
  onPaletteChange: (palette: Palette) => void;
  onShapeChange: (shape: Shape) => void;
};

function ShapePreview({ shape }: { shape: Shape }) {
  const common = { fill: "none", stroke: "currentColor", strokeWidth: 2.5, strokeLinecap: "round" as const };
  switch (shape) {
    case "rings":
      return <svg viewBox="0 0 48 36" aria-hidden="true" focusable="false">
        <circle cx="24" cy="18" r="5" {...common} /><circle cx="24" cy="18" r="11" {...common} />
        <circle cx="24" cy="18" r="16" {...common} />
      </svg>;
    case "bars":
      return <svg viewBox="0 0 48 36" aria-hidden="true" focusable="false">
        <path d="M8 28V20h7v8M21 28V8h7v20M34 28V14h7v14" {...common} />
      </svg>;
    case "waves":
      return <svg viewBox="0 0 48 36" aria-hidden="true" focusable="false">
        <path d="M3 11c5 0 5 14 10 14s5-14 10-14 5 14 10 14 5-14 12-14" {...common} />
      </svg>;
    case "radial":
      return <svg viewBox="0 0 48 36" aria-hidden="true" focusable="false">
        <path d="M24 18 24 3M24 18 37 8M24 18 43 18M24 18 37 29M24 18 24 33M24 18 11 29M24 18 5 18M24 18 11 8" {...common} />
      </svg>;
    case "particles":
      return <svg viewBox="0 0 48 36" aria-hidden="true" focusable="false">
        <circle cx="24" cy="18" r="3" fill="currentColor" /><circle cx="11" cy="10" r="2" fill="currentColor" />
        <circle cx="37" cy="9" r="2" fill="currentColor" /><circle cx="39" cy="27" r="2" fill="currentColor" />
        <circle cx="10" cy="27" r="2" fill="currentColor" />
      </svg>;
    case "ribbon":
      return <svg viewBox="0 0 48 36" aria-hidden="true" focusable="false">
        <path d="M3 10c10 0 12 16 21 16S36 10 45 10M3 18c10 0 12 8 21 8s12-8 21-8" {...common} />
      </svg>;
  }
}

/** Mantém previews visuais e seletores nativos sincronizados com a mesma preferência. */
export default function VisualControls({
  preferences, onPaletteChange, onShapeChange,
}: VisualControlsProps) {
  const [status, setStatus] = useState("");
  const paletteLabel = PALETTE_PRESETS[preferences.palette].label;
  const shapeLabel = SHAPE_OPTIONS.find(({ value }) => value === preferences.shape)?.label ?? "visualização";

  function selectPalette(value: Palette) {
    onPaletteChange(value);
    setStatus(`Paleta ${PALETTE_PRESETS[value].label} selecionada.`);
  }

  function selectShape(value: Shape) {
    onShapeChange(value);
    const label = SHAPE_OPTIONS.find((option) => option.value === value)?.label ?? "Visualização";
    setStatus(`${label} selecionada.`);
  }

  return (
    <div className="visual-controls">
      <fieldset className="visual-choice-group">
        <legend>Paleta de cores</legend>
        <div className="palette-options">
          {Object.entries(PALETTE_PRESETS).map(([id, palette]) => (
            <button key={id} type="button" className="palette-option"
              aria-pressed={preferences.palette === id}
              onClick={() => selectPalette(id as Palette)}>
              <span>{palette.label}</span>
              <span className="palette-swatches" aria-hidden="true">
                {palette.colors.map((color) => <i key={color} style={{ backgroundColor: color }} />)}
              </span>
            </button>
          ))}
        </div>
        <details className="native-choice">
          <summary>Usar lista nativa</summary>
          <label htmlFor="palette-list">Paleta de cores</label>
          <select id="palette-list" value={preferences.palette}
            onChange={(event) => selectPalette(event.target.value as Palette)}>
            {Object.entries(PALETTE_PRESETS).map(([id, palette]) => (
              <option key={id} value={id}>{palette.label}</option>
            ))}
          </select>
        </details>
      </fieldset>

      <fieldset className="visual-choice-group">
        <legend>Formato da visualização</legend>
        <div className="shape-options">
          {SHAPE_OPTIONS.map(({ value, label }) => (
            <button key={value} type="button" className="shape-option"
              aria-pressed={preferences.shape === value}
              onClick={() => selectShape(value)}>
              <ShapePreview shape={value} />
              <span>{label}</span>
            </button>
          ))}
        </div>
        <details className="native-choice">
          <summary>Usar lista nativa</summary>
          <label htmlFor="shape-list">Formato da visualização</label>
          <select id="shape-list" value={preferences.shape}
            onChange={(event) => selectShape(event.target.value as Shape)}>
            {SHAPE_OPTIONS.map(({ value, label }) => (
              <option key={value} value={value}>{label}</option>
            ))}
          </select>
        </details>
      </fieldset>
      <p className="sr-only" role="status" aria-live="polite">
        {status || `Paleta ${paletteLabel}; ${shapeLabel}.`}
      </p>
    </div>
  );
}
