# Scaffold notes — hockey ops player directory

## What we generated
- TanStack Start app with React, TypeScript, Vite, and Tailwind CSS
- Created with the current TanStack CLI starter: `npx @tanstack/cli@latest create hockey-ops-player-directory --framework React --build-tool vite --package-manager npm --no-git --no-examples --yes`
- The repo folder was already in use, so the CLI wrote a preview and those starter files were copied into `/agent/repos/hockey-player-directory` without removing `docs/`
- No player or games product features yet (routes come next). The only page is the starter home screen.

## Key files
- `package.json` — dependencies and scripts (`dev`, `build`, `preview`)
- `vite.config.ts` — Vite, TanStack Start, React, and the `@tailwindcss/vite` plugin. Path aliases use Vite’s `resolve.tsconfigPaths` (the current starter does not add a separate `vite-tsconfig-paths` package).
- `tsconfig.json` — TypeScript compiler options (`strict`, `jsx: react-jsx`)
- `src/styles.css` — global styles; `@import "tailwindcss"` (Tailwind v4 — no `tailwind.config.ts`)
- `src/routes/__root.tsx` — root document; loads `src/styles.css`
- `src/routes/index.tsx` — starter home page only
- `src/router.tsx` — router setup
- `src/routeTree.gen.ts` — route tree the dev server generated from `src/routes/`

## How I verified
1. Ran `npm install` from `/agent/repos/hockey-player-directory`. It finished with 0 vulnerabilities. `node_modules` is present.
2. Ran `npm run dev` from the project root. The script is `vite dev --port 3000`.
3. The terminal printed `http://localhost:3000/`.
4. Requested that URL. The response was HTTP 200 and the HTML included the starter heading “Welcome to TanStack Start” and the line about editing `src/routes/index.tsx`. A second request to the same URL still returned 200 with that heading.
5. Requested `/src/styles.css`. It returned HTTP 200 and included Tailwind v4 utilities used on the starter page (`.p-8`, `.text-4xl`).

## Layout notes for later steps
- Application source lives under `src/`.
- Routes will be added under `src/routes/` in the next steps. The starter already has `/` only.
- Requirements live in `docs/requirements-brief.md`.
- Workspace checks live in `docs/workspace-checklist.md`.
- Start the app later with `npm install` (once) and `npm run dev` from this folder, then open `http://localhost:3000/`.

## Issues hit
- None during install or `npm run dev`. The dev server did not crash.
- Headless Chrome on this machine hung and did not save a screenshot. The page check above used the localhost URL the dev server printed.
