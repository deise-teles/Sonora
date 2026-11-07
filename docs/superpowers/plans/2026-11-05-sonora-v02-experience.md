# SONORA v0.2 Experience Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make musical representations understandable and accessible through native controls, stable captions, immersive mode, and optional education.

**Architecture:** Preserve React/Canvas and preference schema. Add focused UI state and keep all essential descriptions in regular DOM text.

**Tech Stack:** React, TypeScript, Canvas 2D, native browser Fullscreen API.

**Spec:** `docs/superpowers/specs/2026-11-05-sonora-v02-design.md`

## Global Constraints

- Preserve all seven palettes, six visualizations, all three themes, and legacy preferences.
- Color never carries meaning alone; motion is optional and independently pausable.
- The educational experience must work silently and must not represent all Deaf users' experience.
- Do not add dependencies without reference and license documentation.
- Add nontrivial comments in Brazilian Portuguese.

## Review Focus

- Fullscreen unsupported or rejected must leave an exit route: test fallback and error paths.
- Escape must leave immersive presentation without changing playback: test state separation.
- Reduced motion must keep indicator information visible: test each Canvas mode with zero motion.
- Keyboard-only palette/shape selection must identify the selected option textually: test accessible DOM roles/state.
- Closing the learning guide must restore focus to its opener: test focus management.

---

### Task 1: Accessible captions and selector previews

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/styles.css`
- Modify: `src/preferences.ts`

- [ ] Add regression coverage for textual palette names, three swatches, current selection, all six shape labels, and permanent legend terms.
- [ ] Keep native selects; add visible swatches and preview examples without color-only selection state.
- [ ] Add permanent legend text for bass, mids, highs, overall amplitude, and estimated peaks, using the selected palette only as a redundant cue.
- [ ] Verify focus, keyboard operation, touch target sizing, and reduced-motion state manually where the browser environment permits; record exact viewport/results.

### Task 2: Immersive presentation

**Files:**
- Modify: `src/App.tsx`
- Modify: `src/styles.css`

- [ ] Add tests for immersive toggle, legend visibility, playback control presence, and separation from playback state.
- [ ] Implement Fullscreen API and CSS expanded fallback; handle rejection and Escape.
- [ ] Run focused tests and build; manually check desktop and narrow mobile when a browser is available.

### Task 3: “Entenda a música” educational guide

**Files:**
- Create: `src/learning.ts`
- Modify: `src/App.tsx`
- Modify: `src/styles.css`
- Create: `tests/learning.test.mjs`

- [ ] Add tests for the six guide steps and deterministic sine-wave examples across low, middle, and high frequency bands.
- [ ] Implement an optional step-by-step dialog with exit control and focus restoration; keep examples silent and deterministic.
- [ ] Explain approximate bands, RMS amplitude, analyzer-relative magnitude, and Canvas mapping in clear Portuguese.
- [ ] Run tests/build and document the underlying official technical references.

### Task 4: Accessibility evidence

**Files:**
- Modify: `docs/ACESSIBILIDADE-E-TESTES.md`
- Modify: `DESIGN.md`

- [ ] Record only checks actually run, environment and pending manual/participatory checks; do not claim WCAG conformance.

