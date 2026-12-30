# AGENTS.md

## Project Overview

**MathAdapt** is an intelligent mathematics learning platform for Algerian first-year university students (L1, Semester 1), initially focused on **Analyse 1**. The reference documents live in `docs/details.md` and `docs/details.docx` (a French "Guide du projet" for the Arrêté Ministériel 1275 diploma/startup framework). Motivation from the docs: >60% failure rate in Analyse 1, teachers following 80–150 students individually, and generic resources that ignore the Algerian curriculum. The project is carried by Université Badji Mokhtar Annaba (Faculté des Sciences); long-term ambition is validation at Annaba, then national and African deployment.

**Core learning loop:** the student solves an exercise → a deterministic math engine analyzes the answer and classifies the error → an LLM generates a personalized pedagogical explanation and progressive hints → the student's dashboard is updated with progress, recurring errors, and chapters to revisit. Full-product targets in the docs: 6 Analyse 1 chapters, 150 exercises, progressive hints, spaced repetition, personalized dashboard, 24/7 tutor, and explanations in French and English. Planned business model: student subscriptions, university licences, and premium courses.

> Note: the docs also contain copy-paste leftovers from an unrelated "Chem-Predict" project (business model canvas and physical-chemistry references) and inconsistent financial figures; those are not part of the product scope.

**Current scope — functioning prototype (web, Next.js 16 + React 19 + Tailwind 4):**
- A visually polished **Landing page** presenting MathAdapt, plus an interactive **portal** with the essential learning flow.
- Curated set of **~20–30 exercises** across 6 standard L1 S1 Analyse 1 chapters: (1) Nombres réels & ensembles, (2) Fonctions numériques — limites & continuité, (3) Dérivation, (4) Étude de fonctions, (5) Suites numériques, (6) Intégration. The full 150-exercise catalogue comes later.
- **In-app TypeScript CAS** (mathjs-based) behind a swappable math-engine interface for deterministic answer verification and error classification. The LLM is never the grader; it only produces pedagogical feedback. The docs' Python SymPy / FastAPI service is a possible future upgrade (requires separate hosting).
- **AI agent** powered by **OpenRouter free models**, configured through a server-side `OPENROUTER_API_KEY` environment variable; when unset, the app falls back to deterministic local feedback/hints so the prototype still works.
- **Bilingual FR/EN with French first** for both UI and explanations.
- **Browser `localStorage`** for progress, hint usage, and error history (no auth or database in the prototype).

## Commands

- `npm run dev` — start dev server
- `npm run build` — production build
- `npm run lint` — ESLint
- `npm test` — Vitest test suite

Run `npm run lint` and `npm test` after changes to verify code correctness.

## Project Structure (feature-based)

- `src/app/` — routes, layouts, `globals.css`. Top composition layer only.
- `src/features/<feature>/` — one folder per business domain (e.g. `landing/`, `auth/`, `portal/`). Inside a feature, organize files by kind exactly like the shared modules below (`components/`, `hooks/`, `utils/`, `types/`, `constants/`, `lib/`) instead of leaving them flat — but create **only the folders that feature actually needs** (e.g. no `constants/` if it has none). Never import from another feature.
- `src/components/`, `src/hooks/`, `src/utils/`, `src/types/`, `src/constants/`, `src/lib/`, `src/db/` — shared modules used by both `app` and features. Never import from `app` or `features`.

Dependency flow is strictly unidirectional: shared → features → app. Component files are named `PascalCase.tsx`. Tests are colocated with their code as `*.test.ts(x)`.

## Project Rules

- Always read and strictly adhere to the styling constraints defined in @DESIGN.md when building frontend components.
- Every new feature, component, utility, or route must ship with extensive tests alongside it (`*.test.ts(x)` colocated in the same folder). Cover rendering, user interactions, error states, and edge cases — not just the happy path. Run `npm test` and keep the suite green.
- **New Tailwind classes need the dev CSS rebuilt.** Turbopack caches the CSS
  module by the content of `src/app/globals.css`, and the Tailwind scan is frozen
  inside that cache entry — so a class that only appears in a brand new file is
  missing from the stylesheet until the CSS is rebuilt. Changing the *content* of
  `globals.css` (a `touch` is not enough) or deleting `.next/dev/cache/turbopack`
  and restarting `npm run dev` does it. Check the served CSS before assuming a
  layout bug is in your markup.


<!-- BEGIN:nextjs-agent-rules -->

## This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->

<!-- BEGIN:nextjs-agent-upgrade -->

## Next.js upgrade reminders

Upgrade reminders emitted by this project's installed Next.js CLI during `next dev` or `next build` are part of the `experimental.agentUpgrade` workflow. Follow these reminders' instructions while respecting user instructions declining upgrades.

<!-- END:nextjs-agent-upgrade -->
