/**
 * Preferências de apresentação do SONORA.
 *
 * Não alteram o sinal de áudio: controlam apenas a representação visual.
 * As paletas são escolhas estéticas, sem associação universal a emoções.
 * Os valores salvos são tratados como desconhecidos para proteger o aplicativo
 * contra armazenamento antigo ou manualmente modificado.
 */
export const PALETTE_PRESETS = {
  ocean: { label: "Oceano", colors: ["#43e6d4", "#78a9ff", "#f8cd90"] },
  sunset: { label: "Pôr do sol", colors: ["#ffb86c", "#ff83ba", "#aa94ff"] },
  mono: { label: "Monocromático", colors: ["#ffffff", "#c3d2e2", "#8598b0"] },
  aurora: { label: "Aurora", colors: ["#83f8d6", "#b9a0ff", "#ffb5d6"] },
  ember: { label: "Brasa", colors: ["#ffd17a", "#ff8166", "#ed5d8c"] },
  tropical: { label: "Tropical", colors: ["#fdea75", "#72ebad", "#5ac9ff"] },
  electric: { label: "Elétrica", colors: ["#87f5ff", "#eb7bff", "#f8fc8d"] },
} as const;

export const SHAPE_OPTIONS = [
  { value: "rings", label: "Círculos concêntricos" },
  { value: "bars", label: "Barras de frequência" },
  { value: "waves", label: "Ondas" },
  { value: "radial", label: "Espectro radial" },
  { value: "particles", label: "Constelação de pontos" },
  { value: "ribbon", label: "Faixas fluidas" },
] as const;

export type Palette = keyof typeof PALETTE_PRESETS;
export type Shape = (typeof SHAPE_OPTIONS)[number]["value"];
export type ThemeMode = "system" | "light" | "dark";
export type ResolvedTheme = "light" | "dark";

export type Preferences = {
  theme: ThemeMode;
  palette: Palette;
  shape: Shape;
  movement: number;
  reducedMotion: boolean;
};

export const DEFAULT_PREFERENCES: Preferences = {
  theme: "system",
  palette: "ocean",
  shape: "rings",
  movement: 45,
  reducedMotion: false,
};

/** O modo sistema acompanha a preferência do navegador em tempo real. */
export function resolveTheme(mode: ThemeMode, systemDark: boolean): ResolvedTheme {
  return mode === "system" ? (systemDark ? "dark" : "light") : mode;
}

/** Garante compatibilidade com preferências antigas e dados inválidos. */
export function parsePreferences(saved: unknown, systemReducedMotion: boolean): Preferences {
  const base: Preferences = { ...DEFAULT_PREFERENCES, reducedMotion: systemReducedMotion };
  if (!saved || typeof saved !== "object" || Array.isArray(saved)) return base;
  const data = saved as Record<string, unknown>;

  const theme: ThemeMode =
    data.theme === "light" || data.theme === "dark" ? data.theme : "system";
  const palette: Palette =
    typeof data.palette === "string" && Object.prototype.hasOwnProperty.call(PALETTE_PRESETS, data.palette)
      ? data.palette as Palette : base.palette;
  const shape: Shape =
    SHAPE_OPTIONS.some((option) => option.value === data.shape)
      ? data.shape as Shape : base.shape;
  const movement = typeof data.movement === "number" && Number.isFinite(data.movement)
    ? Math.max(0, Math.min(100, data.movement)) : base.movement;

  return {
    theme, palette, shape, movement,
    reducedMotion: typeof data.reducedMotion === "boolean" ? data.reducedMotion : base.reducedMotion,
  };
}
