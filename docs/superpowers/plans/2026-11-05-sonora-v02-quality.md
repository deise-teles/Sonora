# SONORA v0.2 Quality Implementation Plan

> **Status:** implementation complete; local checks and GitHub Actions run #44 passed on PR #8. The Playwright report is attached to that run; manual/device validation and merge review remain pending.

**Goal:** Make the static PWA installable and maintainable, improve CI evidence, and document the real limits of validation.

**Architecture:** Keep native manifest/service-worker APIs, hash-named Vite assets, and built-in test runner. Use lockfile and pinned CI runtime.

**Tech Stack:** Node.js 22.12+, npm, Vite, GitHub Actions, Impeccable CLI 4.8.0.

**Spec:** `docs/superpowers/specs/2026-11-05-sonora-v02-design.md`

## Global Constraints

- Never cache user-selected audio or `blob:` URLs.
- Use `npm ci` and version the lockfile.
- Keep critical tests and build failures blocking.
- Do not add a PWA library unless native APIs are proven insufficient.
- No merge/deploy and no claim of manual or participatory validation without evidence.

## Review Focus

- Upgrade activation must delete only SONORA's old caches: test namespaced cache cleanup.
- Audio URLs must remain outside SW interception/cache: test request filtering.
- Failed SW update must retain an operational cached shell: test offline fallback.
- CI must scan rendered page only when the headless browser can start: distinguish tool startup from app defects and report both.
- Generated icon outputs must have exact dimensions: inspect PNG metadata and distribution contents.

---

### Task 1: PWA assets and cache lifecycle

**Files:**
- Create: `public/icon-192.png`
- Create: `public/icon-512.png`
- Modify: `public/manifest.webmanifest`
- Modify: `public/sw.js`
- Modify: `.github/workflows/ci.yml`
- Create: `tests/service-worker.test.mjs`

- [x] Add tests for versioned cache names, old SONORA cache removal, offline navigation fallback, and excluding audio/blob URLs.
- [x] Run focused tests to establish which existing paths fail.
- [x] Add original SONORA PNG icons at 192×192 and 512×512, update manifest with maskable/purpose metadata, and verify exact raster dimensions.
- [x] Make cache version explicit; precache app shell, update on navigation, remove only old `sonora-app-shell-*` caches, and keep audio uncached.
- [x] Build and inspect `dist/manifest.webmanifest`, both icons, and `dist/sw.js`.

### Task 2: Reproducible dependency and CI pipeline

**Files:**
- Create: `package-lock.json`
- Modify: `package.json`
- Modify: `.github/workflows/ci.yml`
- Modify: `vite.config.ts`

- [x] Generate lockfile using Node.js 22.12+ and verify `npm ci` succeeds from a clean dependency state.
- [x] Configure tests, TypeScript check, production build, and PWA artifact assertions for PRs and `main` pushes using `npm ci`.
- [x] Pin Node version to the README-supported range and retain test/build failures as blocking.
- [x] Run Impeccable 4.8.0 detector on source and rendered page; inspect its exact CLI help and document command/output. Keep browser scan blocking only if stable in the runner; otherwise make startup limitation explicit while source detector remains blocking.
- [x] Remove the permanent tunnel hostname from Vite and use normal host behavior or a documented environment override.

### Task 3: Documentation and evidence

**Files:**
- Modify: `README.md`
- Modify: `PRODUCT.md`
- Modify: `DESIGN.md`
- Modify: `docs/ARQUITETURA.md`
- Modify: `docs/REQUISITOS.md`
- Modify: `docs/DECISOES.md`
- Modify: `docs/ACESSIBILIDADE-E-TESTES.md`
- Modify: `docs/REFERENCIAS.md`
- Modify: `docs/ROADMAP.md`

- [x] Document v0.2 use, accessibility, privacy, install/tests, constraints, AI assistance, and manual acceptance steps.
- [x] Verify primary technical references and scientific references before including; leave unsupported claims out.
- [x] Record Impeccable detector version, exact commands and actual outcomes, separate automation from manual and participatory checks, and identify remaining risks.
- [x] Run complete `npm ci && npm test && npm run build` plus distributable artifact checks; report all outputs faithfully.

