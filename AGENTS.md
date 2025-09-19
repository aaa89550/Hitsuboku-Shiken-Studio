# Repository Guidelines

## Project Structure & Module Organization
- App lives in `hitsuboku-shiken-landing/` (Vite + React 18).
- Source in `hitsuboku-shiken-landing/src/`:
  - `index.jsx` (entry), `App.jsx` (router, basename `/Hitsuboku-Shiken-Studio`).
  - `components/`, `pages/`, `styles/` (global CSS in `styles/theme.css`).
- Built assets output to `hitsuboku-shiken-landing/dist/` (committed for static hosting).
- Docs in `docs/`. Root `package.json` only holds shared dev deps.

## Build, Test, and Development Commands
- Setup: `cd hitsuboku-shiken-landing && npm install` (Node 18+ recommended).
- Dev server: `npm run dev` (Vite on `http://localhost:5173`).
- Production build: `npm run build` → writes to `dist/`.
- Preview build locally: `npm run preview`.
- Tests: no formal suite yet (see Testing Guidelines). Add an `npm test` script when introduced.

## Coding Style & Naming Conventions
- Language: modern ES modules, React function components.
- Indentation: 2 spaces; keep semicolons; prefer double quotes to match existing files.
- Components: PascalCase (`Header.jsx`), hooks camelCase (`useThing.js`).
- Pages live in `src/pages/`, components in `src/components/`.
- Styles: keep global rules in `src/styles/theme.css`; colocate page/component-specific styles when they grow.
- Routing: `react-router-dom@6`; keep routes shallow and align with deploy base. If deploy path changes, update `Router` basename or prefer `import.meta.env.BASE_URL`.

## Testing Guidelines
- Recommended: Vitest + React Testing Library.
- Location/naming: colocate as `*.test.jsx` next to source or under `__tests__/`.
- Coverage: target key rendering paths, routing, and header/nav interactions. Add an `npm test` script in `package.json` when introduced.

## Commit & Pull Request Guidelines
- Commits: concise, imperative subjects (e.g., "Add enterprise page routing"). Conventional Commits (feat/fix/docs/refactor) encouraged.
- PRs: include purpose, linked issues, screenshots for UI changes, and manual test steps (dev server URL and routes touched). Ensure `npm run build` succeeds and no console warnings in dev.

## Security & Configuration Tips
- Do not commit secrets. No secrets are needed for local dev; avoid `.env` unless required.
- `dist/` is committed for static hosting; regenerate with `npm run build` when releasing.
- Keep the router basename in sync with the deployment base path (e.g., GitHub Pages).
