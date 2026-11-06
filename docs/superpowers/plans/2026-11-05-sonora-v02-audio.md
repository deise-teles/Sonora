# SONORA v0.2 Audio Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Make local audio indicators and estimated peaks testable, retained, and independent of output volume.

**Architecture:** Keep Web Audio API and React. Extract pure calculations and a peak history, then route the analyzer through a gain node to output.

**Tech Stack:** React, TypeScript, Web Audio API, Node built-in test runner.

**Spec:** `docs/superpowers/specs/2026-11-05-sonora-v02-design.md`

## Global Constraints

- Preserve local-only processing and all existing preferences.
- Do not present peaks as beats or BPM.
- Do not label relative percentages as calibrated physical measurements.
- Do not add dependencies unless documented with version, license, official reference, and reason.
- Add nontrivial algorithm comments in Brazilian Portuguese.

## Review Focus

- Zero output gain must leave analyser measurements unchanged: test graph ordering and independent state.
- Silence must yield finite zeros and no peak: test pure samples.
- Low sample rates must not map bins above Nyquist into a band: test band bounds.
- A short peak between 250 ms UI refreshes must remain visible: test a deterministic event queue/history.
- Seek, pause, resume, and file replacement must not leak old events or baseline state: test controller reset/transitions.

---

### Task 1: Pure signal calculations and regression tests

**Files:**
- Create: `src/audio-math.ts`
- Modify: `src/audio.ts`
- Create: `tests/audio-math.test.mjs`

**Interfaces:**
- `calculateRms(samples: ArrayLike<number>): number` returns finite normalized amplitude RMS in `[0,1]`.
- `calculateBandLevel(spectrum: ArrayLike<number>, sampleRate: number, fftSize: number, lowHz: number, highHz: number): number` returns normalized relative analyser magnitude in `[0,100]` over bins inside Nyquist.
- `sanitizeFeatures(features: Features): Features` clamps finite indicator fields and clears invalid peak data.

- [ ] Write tests for silence, a known-amplitude sine period, mixed sine amplitudes, clipped/invalid samples, and expected single-bin band placement at 44.1 kHz and 8 kHz.
- [ ] Run `npm test`; verify new expectations fail before implementation.
- [ ] Implement pure calculations in `src/audio-math.ts`, documenting RMS amplitude and byte-frequency magnitudes as relative—not physical energy.
- [ ] Use the pure functions from `sampleAudio` and retain the existing bands 20–250, 250–2,000, and 2,000–8,000 Hz with Nyquist clipping.
- [ ] Run `npm test` and `npm run build`; expected all tests and TypeScript/build pass.

### Task 2: Peak history and playback lifecycle

**Files:**
- Create: `src/peak-history.ts`
- Modify: `src/audio.ts`
- Modify: `src/App.tsx`
- Create: `tests/peak-history.test.mjs`

**Interfaces:**
- `recordPeak(history, detectedAt, retentionMs)` stores the detection timestamp.
- `visiblePeaks(history, presentedAt, retentionMs)` returns retained timestamps without changing detection time.
- `resetPeakHistory()` creates an empty event history; callers clear peak baseline/cooldown on a new file or seek.

- [ ] Write sequence tests with a short event at `t=110`, presentation at `t=250`, expiry after the retention window, and a second event in the same UI interval.
- [ ] Run the focused test and verify it fails because the history API is absent.
- [ ] Replace transient-only UI state with retained peak presentation; choose and document a 1,000 ms visibility window.
- [ ] Reset peak state on file replacement and seek; ensure pause/resume leaves timeline state consistent and does not fabricate peaks.
- [ ] Run `npm test` and `npm run build`; expected all lifecycle regression tests and build pass.

### Task 3: Independent volume control

**Files:**
- Modify: `src/audio.ts`
- Modify: `src/App.tsx`
- Modify: `src/styles.css`
- Modify: `tests/audio-engine.test.mjs`

**Interfaces:**
- `AudioEngine` exposes `analyser`, `gain`, `context`, and analysis buffers.
- Source connects to analyser, analyser connects to gain, gain connects to destination.
- Volume is UI state from 0 to 100; initial value 100; it is not persisted.

- [ ] Add a regression assertion for analyser-before-gain graph wiring and volume range plus independent mute/unmute.
- [ ] Run focused tests to demonstrate the graph/control behavior is missing.
- [ ] Add a labeled `type=range` volume input and explicit mute toggle; gain changes must not change `sampleAudio` inputs.
- [ ] Run `npm test` and `npm run build`; expected graph and UI state tests pass.

### Task 4: Document signal interpretation

**Files:**
- Modify: `docs/ARQUITETURA.md`
- Modify: `docs/REFERENCIAS.md`
- Modify: `docs/DECISOES.md`

- [ ] Document RMS amplitude, analyser dB-to-byte mapping, bands, sample-rate/Nyquist behavior, thresholds, peak retention/cooldown, and limits.
- [ ] Verify every cited API source exists and no scientific claim or citation is invented.

