import { useEffect, useRef, useState } from "react";
import type { ChangeEvent } from "react";
import {
  createAudioEngine, EMPTY_FEATURES, sampleAudio, setOutputVolume,
} from "./audio";
import type { AudioEngine, Features } from "./audio";
import { peakSnapshot, recordPeak, resetPeakHistory } from "./peak-history.ts";
import { drawVisualizer } from "./visualizer";
import { parsePreferences, resolveTheme } from "./preferences";
import type { Preferences, ThemeMode } from "./preferences";
import VisualControls from "./VisualControls";
import VisualLegend from "./VisualLegend";
import LearningGuide from "./LearningGuide";

const STORAGE_KEY = "sonora:preferencias:v1";
const MAX_FILE_BYTES = 200 * 1024 * 1024;
const PEAK_RETENTION_MS = 1_000;

/**
 * As preferências não são informações musicais nem pessoais.
 * Se o armazenamento local estiver bloqueado, o SONORA continua funcionando.
 */
function initialPreferences(): Preferences {
  const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
  try {
    return parsePreferences(JSON.parse(localStorage.getItem(STORAGE_KEY) || "null"), reduced);
  } catch {
    return parsePreferences(null, reduced);
  }
}

/**
 * O modo "Sistema" acompanha mudanças de preferência do dispositivo.
 * data-theme aciona os tokens de cor do CSS sem afetar o sinal de áudio.
 */

function formatTime(value: number): string {
  if (!Number.isFinite(value)) return "0:00";
  const seconds = Math.floor(Math.max(0, value));
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function Meter({ label, value, description }: {
  label: string; value: number; description: string;
}) {
  return (
    <div className="meter">
      <div className="meter-heading">
        <span>{label}</span><strong>{value}%</strong>
      </div>
      <progress max="100" value={value} aria-label={label} />
      <small>{description}</small>
    </div>
  );
}

export default function App() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const fileNameRef = useRef("");
  const engineRef = useRef<AudioEngine | null>(null);
  const fileUrlRef = useRef<string | null>(null);
  const latestFeaturesRef = useRef<Features>(EMPTY_FEATURES);
  const peakHistoryRef = useRef<number[]>([]);
  const preferencesRef = useRef<Preferences>(initialPreferences());
  const visualsPausedRef = useRef(false);

  const [preferences, setPreferences] = useState<Preferences>(initialPreferences);
  const [visualsPaused, setVisualsPaused] = useState(false);
  const [features, setFeatures] = useState<Features>(EMPTY_FEATURES);
  const [fileName, setFileName] = useState("");
  const [playing, setPlaying] = useState(false);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [volume, setVolume] = useState(100);
  const [muted, setMuted] = useState(false);
  const [peakCount, setPeakCount] = useState(0);
  const [immersive, setImmersive] = useState(false);
  const [fullscreenActive, setFullscreenActive] = useState(false);
  const [legendVisible, setLegendVisible] = useState(true);
  const [error, setError] = useState("");

  function presentPeakSnapshot(now: number) {
    const snapshot = peakSnapshot(
      latestFeaturesRef.current, peakHistoryRef.current, now, PEAK_RETENTION_MS,
    );
    setFeatures(snapshot.features);
    setPeakCount(snapshot.count);
  }

  preferencesRef.current = preferences;
  visualsPausedRef.current = visualsPaused;
  fileNameRef.current = fileName;

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(preferences));
    } catch {
      // Safari/modos privados podem rejeitar escrita sem impedir uso do app.
    }
  }, [preferences]);

  useEffect(() => {
    const media = window.matchMedia("(prefers-color-scheme: dark)");
    const apply = () => {
      document.documentElement.dataset.theme = resolveTheme(preferences.theme, media.matches);
    };
    apply();
    media.addEventListener?.("change", apply);
    return () => media.removeEventListener?.("change", apply);
  }, [preferences.theme]);

  useEffect(() => {
    const syncFullscreen = () => {
      const active = document.fullscreenElement === stageRef.current;
      setFullscreenActive(active);
      if (!active) setImmersive(false);
    };
    document.addEventListener("fullscreenchange", syncFullscreen);
    return () => document.removeEventListener("fullscreenchange", syncFullscreen);
  }, []);

  useEffect(() => {
    if (!immersive) return;
    const leaveImmersiveView = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Solicitar saída explícita do Fullscreen API e fechar o fallback CSS.
      if (document.fullscreenElement === stageRef.current && document.exitFullscreen) {
        void document.exitFullscreen();
      }
      setImmersive(false);
    };
    window.addEventListener("keydown", leaveImmersiveView);
    return () => window.removeEventListener("keydown", leaveImmersiveView);
  }, [immersive]);

  useEffect(() => {
    if (engineRef.current) setOutputVolume(engineRef.current, volume, muted);
  }, [volume, muted]);

  useEffect(() => {
    let id = 0;
    let lastTextUpdate = 0;
    let lastReducedPaint = 0;

    // O desenho independe da renderização do React: evita render a cada frame.
    function tick(time: number) {
      const audio = audioRef.current;
      const active = Boolean(audio && !audio.paused && engineRef.current);
      if (active) {
        const values = sampleAudio(engineRef.current!, time);
        latestFeaturesRef.current = values;
        if (values.peak) {
          peakHistoryRef.current = recordPeak(
            peakHistoryRef.current, time, PEAK_RETENTION_MS,
          );
        }
      }

      // Pausar o visual congela a apresentação, mas o analisador continua
      // acompanhando a faixa para manter a linha de base e não perder eventos.
      if (!visualsPausedRef.current) {
        const values = fileNameRef.current ? latestFeaturesRef.current : EMPTY_FEATURES;
        const reduced = preferencesRef.current.reducedMotion;
        if (canvasRef.current && (!reduced || time - lastReducedPaint >= 1000)) {
          drawVisualizer(canvasRef.current, values, preferencesRef.current, time);
          lastReducedPaint = time;
        }
        if (active && time - lastTextUpdate >= 250) {
          presentPeakSnapshot(time);
          lastTextUpdate = time;
        }
      }
      id = requestAnimationFrame(tick);
    }

    id = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(id);
      if (fileUrlRef.current) URL.revokeObjectURL(fileUrlRef.current);
      if (engineRef.current) void engineRef.current.context.close();
    };
  }, []);

  function changePreference<K extends keyof Preferences>(key: K, value: Preferences[K]) {
    setPreferences((previous) => ({ ...previous, [key]: value }));
  }

  function selectFile(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = ""; // selecionar o mesmo arquivo novamente continua funcionando
    if (!file) return;
    setError("");
    if (!file.type.startsWith("audio/") &&
        !/\.(mp3|wav|ogg|m4a|aac|flac|opus|webm)$/i.test(file.name)) {
      setError("Selecione um arquivo de áudio compatível com o navegador.");
      return;
    }
    if (file.size > MAX_FILE_BYTES) {
      setError("Para preservar o desempenho, escolha um arquivo de até 200 MB.");
      return;
    }
    const audio = audioRef.current;
    if (!audio) return;
    audio.pause();
    if (fileUrlRef.current) URL.revokeObjectURL(fileUrlRef.current);
    // A Blob URL aponta para o arquivo local: não há upload nem gravação no cache.
    const url = URL.createObjectURL(file);
    fileUrlRef.current = url;
    audio.src = url;
    audio.load();
    setFeatures(EMPTY_FEATURES);
    latestFeaturesRef.current = EMPTY_FEATURES;
    peakHistoryRef.current = resetPeakHistory();
    setPeakCount(0);
    if (engineRef.current) {
      engineRef.current.baseline = 0;
      engineRef.current.lastPeakAt = 0;
    }
    setPlaying(false);
    setCurrentTime(0);
    setDuration(0);
    setFileName(file.name);
  }

  async function togglePlayback() {
    const audio = audioRef.current;
    if (!audio || !fileName) return;
    if (!audio.paused) {
      audio.pause();
      return;
    }
    setError("");
    try {
      if (!engineRef.current) engineRef.current = createAudioEngine(audio);
      setOutputVolume(engineRef.current, volume, muted);
      // Resume deve ocorrer após gesto explícito do usuário (política do navegador).
      await engineRef.current.context.resume();
      await audio.play();
    } catch {
      setError("Não foi possível reproduzir o arquivo neste navegador. Tente MP3 ou WAV.");
    }
  }

  function resetPreferences() {
    setPreferences(parsePreferences(
      null, window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false,
    ));
  }

  async function toggleImmersive() {
    const stage = stageRef.current;
    if (immersive) {
      setImmersive(false);
      if (document.fullscreenElement === stage && document.exitFullscreen) {
        try { await document.exitFullscreen(); } catch { /* O estado expandido continua com saída manual. */ }
      }
      return;
    }
    setLegendVisible(true);
    setImmersive(true);
    // Fullscreen API é uma melhoria progressiva; CSS fornece o palco expandido se faltar.
    if (stage?.requestFullscreen && document.fullscreenEnabled) {
      try { await stage.requestFullscreen(); } catch { setFullscreenActive(false); }
    }
  }

  return (
    <main className="shell">
      <header className="site-header">
        <div className="brand">
          <svg className="brand-mark" viewBox="0 0 44 44" aria-hidden="true" focusable="false">
            <circle cx="22" cy="22" r="5" fill="currentColor" />
            <circle cx="22" cy="22" r="12" fill="none" stroke="currentColor" strokeWidth="3" />
            <path d="M22 2a20 20 0 0 1 0 40 M22 2a20 20 0 0 0 0 40"
              fill="none" stroke="currentColor" strokeWidth="2.5" opacity=".65" />
          </svg>
          <span>SONORA <small>visualização musical acessível</small></span>
        </div>
        <div className="header-actions">
          <label htmlFor="theme">Tema</label>
          <select
            id="theme"
            value={preferences.theme}
            onChange={(event) => changePreference("theme", event.target.value as ThemeMode)}
          >
            <option value="system">Do dispositivo</option>
            <option value="light">Claro</option>
            <option value="dark">Escuro</option>
          </select>
          <span className="research-badge">Protótipo acadêmico</span>
        </div>
      </header>

      <section className="intro" aria-labelledby="intro-title">
        <h1 id="intro-title">Explore a música <span>de outra forma.</span></h1>
        <p>Transforme características do áudio em formas, cores e movimentos.
          Você escolhe como visualizar. Esta é uma experiência experimental,
          criada com foco em acessibilidade.</p>
      </section>

      <section className="workspace" aria-label="Experiência musical interativa">
        <div ref={stageRef}
          className={`stage-card${immersive && !fullscreenActive ? " immersive-expanded" : ""}`}>
          <div className="stage-heading">
            <div>
              <h2>{fileName ? "Sua experiência" : "Uma nova perspectiva"}</h2>
            </div>
            <div className="stage-actions">
              <span className="privacy-label">● Processamento local</span>
              <button type="button" className="secondary-button immersive-button"
                aria-pressed={immersive} onClick={() => { void toggleImmersive(); }}>
                {immersive ? "Sair do modo imersivo" : "Modo imersivo"}
              </button>
              {immersive && <button type="button" className="secondary-button immersive-button"
                aria-pressed={visualsPaused}
                onClick={() => setVisualsPaused((paused) => !paused)}>
                {visualsPaused ? "Retomar visualização" : "Pausar visualização"}
              </button>}
              {immersive && <button type="button" className="secondary-button immersive-button"
                aria-pressed={legendVisible} onClick={() => setLegendVisible((visible) => !visible)}>
                {legendVisible ? "Ocultar legenda" : "Mostrar legenda"}
              </button>}
            </div>
          </div>

          <canvas
            className="stage"
            ref={canvasRef}
            role="img"
            aria-label="Visualização artística das características do áudio. Os valores equivalentes de intensidade e frequências estão apresentados em texto logo abaixo."
          />
          {!fileName && <p className="stage-empty-help">
            Escolha um arquivo para visualizar suas características. Você também pode explorar em silêncio: volume a 0% mantém a análise visual. O guia “Entenda a música” explica os indicadores.
          </p>}
          <div className="stage-caption">
            <span>{visualsPaused ? "Visual pausado" :
              playing ? "Reproduzindo e analisando" : "Selecione um áudio para começar"}</span>
          </div>

          {(!immersive || legendVisible) && <VisualLegend palette={preferences.palette}
            intensity={features.intensity} bass={features.bass} mid={features.mid}
            high={features.high} peakCount={peakCount} />}
          <LearningGuide />

          <div className="player">
            <label className="upload">
              Escolher música
              <input
                id="audio-file" type="file" accept="audio/*"
                onChange={selectFile} aria-describedby="privacy-note"
              />
            </label>
            <button type="button" className="play-button"
              onClick={() => { void togglePlayback(); }}
              disabled={!fileName}>
              {playing ? "Pausar áudio" : "Reproduzir"}
            </button>
          </div>
          <div className="audio-output-controls">
            <label htmlFor="volume">Volume de saída: {volume}%</label>
            <input id="volume" type="range" min="0" max="100" step="1" value={volume}
              onChange={(event) => setVolume(Number(event.target.value))}
              disabled={!fileName} />
            <button type="button" className="secondary-button" disabled={!fileName}
              aria-pressed={muted} onClick={() => setMuted((previous) => !previous)}>
              {muted ? "Reativar áudio" : "Silenciar áudio"}
            </button>
          </div>
          <div className="track-info">
            <span className="file-name" title={fileName}>{fileName || "Nenhuma música selecionada"}</span>
            <span>{formatTime(currentTime)} / {formatTime(duration)}</span>
          </div>
          <label className="sr-only" htmlFor="seek">Posição de reprodução</label>
          <input
            id="seek" className="seek" type="range" min="0"
            max={duration || 1} step="0.1" value={Math.min(currentTime, duration || 1)}
            onChange={(event) => {
              const audio = audioRef.current;
              if (audio && Number.isFinite(duration)) audio.currentTime = Number(event.target.value);
            }}
            disabled={!fileName || duration <= 0}
          />
          <p id="privacy-note" className="helper">O arquivo fica no seu dispositivo. Ele não é enviado
            a servidores e não é guardado para a próxima sessão.</p>
          {error && <p className="error" role="alert">{error}</p>}
          <audio
            ref={audioRef}
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => {
              setPlaying(false);
              presentPeakSnapshot(performance.now());
            }}
            onEnded={() => {
              setPlaying(false);
              presentPeakSnapshot(performance.now());
            }}
            onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
            onSeeking={() => {
              // Uma busca pula trechos da linha do tempo; eventos anteriores não
              // devem aparecer como picos da nova posição da música.
              peakHistoryRef.current = resetPeakHistory();
              latestFeaturesRef.current = EMPTY_FEATURES;
              setFeatures(EMPTY_FEATURES);
              setPeakCount(0);
              if (engineRef.current) {
                engineRef.current.baseline = 0;
                engineRef.current.lastPeakAt = 0;
              }
            }}
            onLoadedMetadata={(event) => {
              const value = event.currentTarget.duration;
              setDuration(Number.isFinite(value) ? value : 0);
            }}
            onError={() => {
              if (fileUrlRef.current) setError("O navegador não conseguiu abrir este áudio. Tente outro formato.");
            }}
          />
        </div>

        <aside className="control-card" aria-label="Personalização da experiência">
          <details className="personalize-disclosure">
            <summary>
              <h2 id="control-heading">Personalize a experiência</h2>
              <span>Paletas, formas e movimento</span>
            </summary>
            <div className="personalize-content">
              <p>As associações entre cores e música são escolhas de visualização, não significados universais.</p>

              <VisualControls preferences={preferences}
                onPaletteChange={(palette) => changePreference("palette", palette)}
                onShapeChange={(shape) => changePreference("shape", shape)} />

              <label htmlFor="movement">Intensidade do movimento: {preferences.movement}%</label>
              <input id="movement" type="range" min="0" max="100" step="5"
                value={preferences.movement}
                onChange={(event) => changePreference("movement", Number(event.target.value))} />

              <label className="check-row" htmlFor="reduce">
                <input id="reduce" type="checkbox" checked={preferences.reducedMotion}
                  onChange={(event) => changePreference("reducedMotion", event.target.checked)} />
                <span>Reduzir movimentos</span>
              </label>
              <button className="secondary-button" type="button"
                aria-pressed={visualsPaused}
                onClick={() => setVisualsPaused((previous) => !previous)}>
                {visualsPaused ? "Retomar visualização" : "Pausar visualização"}
              </button>
              <button className="text-button" type="button" onClick={resetPreferences}>
                Restaurar configurações
              </button>
            </div>
          </details>
        </aside>
      </section>

      <section className="metrics-section" aria-labelledby="metrics-title">
        <div>
          <h2 id="metrics-title">Características do áudio</h2>
          <p>Escala visual relativa de 0 a 100: amplitude RMS e magnitudes espectrais do sinal, não medições calibradas de energia ou decibéis. A faixa disponível depende da taxa de amostragem. Sem identificação de instrumentos ou emoções.</p>
        </div>
        <div className="metrics-grid">
          <Meter label="Intensidade" value={features.intensity} description="Amplitude RMS relativa" />
          <Meter label="Graves" value={features.bass} description="Magnitude espectral relativa, 20–250 Hz" />
          <Meter label="Médios" value={features.mid} description="Magnitude espectral relativa, 250–2.000 Hz" />
          <Meter label="Agudos" value={features.high} description="Magnitude espectral relativa, 2.000–8.000 Hz" />
        </div>
      </section>

      <footer className="footer">
        <p><strong>SONORA</strong> · Projeto acadêmico experimental em tecnologia e acessibilidade.</p>
        <p>Não substitui a experiência auditiva. Sua utilidade será avaliada com o público-alvo.</p>
      </footer>
    </main>
  );
}
