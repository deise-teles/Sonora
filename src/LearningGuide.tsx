import { useEffect, useRef, useState } from "react";
import { createSinePath, EDUCATIONAL_FREQUENCIES, LEARNING_STEPS } from "./learning.ts";

/** Guia opcional sem áudio, com foco restaurado ao controle que o abriu. */
export default function LearningGuide() {
  const [open, setOpen] = useState(false);
  const [stepIndex, setStepIndex] = useState(0);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const step = LEARNING_STEPS[stepIndex];

  function closeGuide() {
    setOpen(false);
    requestAnimationFrame(() => triggerRef.current?.focus());
  }

  useEffect(() => {
    if (!open) return;
    panelRef.current?.focus();
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") closeGuide();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <div className="learning-guide">
      <button ref={triggerRef} type="button" className="secondary-button learning-trigger"
        aria-expanded={open} aria-controls="learning-panel" onClick={() => {
          setStepIndex(0);
          setOpen((previous) => !previous);
        }}>
        {open ? "Fechar Entenda a música" : "Entenda a música"}
      </button>
      <section id="learning-panel" ref={panelRef} className="learning-panel" hidden={!open}
        aria-labelledby="learning-title" tabIndex={-1}>
        <div className="learning-heading">
          <div>
            <p className="learning-step-count">Etapa {stepIndex + 1} de {LEARNING_STEPS.length}</p>
            <h3 id="learning-title" aria-live="polite">{step.title}</h3>
          </div>
          <button type="button" className="learning-exit"
            onClick={closeGuide}>Sair do guia</button>
        </div>
        <p>{step.text}</p>
        {stepIndex === 2 && <div className="frequency-examples">
          {EDUCATIONAL_FREQUENCIES.map(({ label, hz, band }) => (
            <figure key={hz}>
              <svg viewBox="0 0 100 36" role="img" aria-label={`${label}: ${hz} Hz`}>
                <path d={createSinePath(hz, 0.004)} />
              </svg>
              <figcaption><strong>{label}</strong><span>{hz} Hz · {band}</span></figcaption>
            </figure>
          ))}
          <p className="helper">Exemplo esquemático em janela de 4 ms; não reproduz som nem atribui emoção.</p>
        </div>}
        <nav className="learning-navigation" aria-label="Etapas do guia">
          <button type="button" className="secondary-button" disabled={stepIndex === 0}
            onClick={() => setStepIndex((index) => Math.max(0, index - 1))}>Anterior</button>
          {stepIndex < LEARNING_STEPS.length - 1 ? (
            <button type="button" className="play-button"
              onClick={() => setStepIndex((index) => Math.min(LEARNING_STEPS.length - 1, index + 1))}>
              Próxima etapa
            </button>
          ) : <button type="button" className="play-button" onClick={closeGuide}>Concluir</button>}
        </nav>
      </section>
    </div>
  );
}
