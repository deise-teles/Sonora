/** Exemplos matemáticos do guia; são gráficos esquemáticos e nunca emitem som. */
export const EDUCATIONAL_FREQUENCIES = [
  { label: "Exemplo de graves", hz: 120, band: "20–250 Hz" },
  { label: "Exemplo de médios", hz: 1_000, band: "250–2.000 Hz" },
  { label: "Exemplo de agudos", hz: 5_000, band: "2.000–8.000 Hz" },
] as const;

export const LEARNING_STEPS = [
  {
    title: "O que o SONORA mostra",
    text: "O aplicativo transforma medidas aproximadas do sinal de áudio em formas e indicadores. A escala de 0 a 100 serve para leitura nesta interface; não representa uma medição física calibrada.",
  },
  {
    title: "Frequência é ciclos por segundo",
    text: "A frequência é expressa em hertz (Hz). O SONORA resume partes do espectro em três faixas aproximadas: graves (20–250 Hz), médios (250–2.000 Hz) e agudos (2.000–8.000 Hz).",
  },
  {
    title: "Compare exemplos visuais",
    text: "As ondas abaixo são desenhos matemáticos de sinais senoidais controlados. Cada exemplo cobre a mesma janela de 4 ms; mais ciclos nessa janela correspondem a frequência maior. Nenhum tom é reproduzido.",
  },
  {
    title: "Intensidade é amplitude RMS",
    text: "O RMS resume as amplitudes das amostras PCM de uma janela. O valor mostrado é convertido para uma escala visual relativa; não mede volume percebido nem decibéis no ambiente.",
  },
  {
    title: "Leia as bandas junto com os rótulos",
    text: "Os indicadores de graves, médios e agudos resumem bytes da escala espectral do navegador em intervalos de frequência. A taxa de amostragem pode limitar a faixa disponível. A cor é uma escolha de apresentação, não um significado universal.",
  },
  {
    title: "Picos estimados não são batidas",
    text: "Um pico aparece quando a amplitude RMS cruza limiares exploratórios e fica visível por até um segundo. O algoritmo não reconhece batidas musicais, não calcula BPM e pode omitir ou sinalizar transientes.",
  },
] as const;

/** Converte frequência e janela em ciclos para explicitar a relação matemática. */
export function frequencyCycles(frequencyHz: number, durationSeconds: number): number {
  if (!Number.isFinite(frequencyHz) || !Number.isFinite(durationSeconds) ||
      frequencyHz <= 0 || durationSeconds <= 0) return 0;
  return frequencyHz * durationSeconds;
}

/** Gera uma linha SVG determinística, sem áudio, aleatoriedade ou animação. */
export function createSinePath(
  frequencyHz: number, durationSeconds: number, sampleCount = 96,
): string {
  if (frequencyCycles(frequencyHz, durationSeconds) <= 0) return "";
  const count = Number.isFinite(sampleCount) ? Math.max(2, Math.min(256, Math.floor(sampleCount))) : 96;
  return Array.from({ length: count }, (_, index) => {
    const position = index / (count - 1);
    const x = (position * 100).toFixed(2);
    const y = (18 - Math.sin(2 * Math.PI * frequencyCycles(frequencyHz, durationSeconds) * position) * 13)
      .toFixed(2);
    return `${index === 0 ? "M" : "L"} ${x} ${y}`;
  }).join(" ");
}
