# Hockey Ops Player Directory — Route Map

Source of truth: `docs/requirements-brief.md`  
Scaffold context: `docs/scaffold-notes.md`  
Framework: TanStack Start + TanStack Router (file-based routes under `src/routes/`)

## Why this map exists

Hockey ops staff on arena wifi need addresses they can type, share, and bookmark, inside one shell that looks the same on every page. This file locks those four paths and the file that will own each one. Page content is not built here.

## Route table

| URL path | Kind | Purpose (hockey ops) | Route file (planned) | Bookmarkable? |
|----------|------|----------------------|----------------------|---------------|
| `/` | static | Home landing: short directory summary and ways into the lists | `src/routes/index.tsx` | yes |
| `/players` | static | Players list | `src/routes/players/index.tsx` | yes |
| `/players/$playerId` | dynamic | One player’s page | `src/routes/players/$playerId.tsx` | yes (each id is its own URL) |
| `/games` | static | Games list | `src/routes/games/index.tsx` | yes |

No other paths are in this sprint. Auth, live stats feeds, editing players, payments, and visual-design work stay out of scope, as in the requirements brief.

## Path segments (plain language)

- **Static segment**: a fixed word in the URL (`players`, `games`). It does not change from one staff member to another.
- **Dynamic segment**: a placeholder that changes per player. `$playerId` is that placeholder. The file name `$playerId.tsx` means “this piece of the path is a value.” Example: `/players/42` opens the player whose id is `42`. Copying that address and opening it later still lands on that player, so the URL is bookmarkable.
- **Index route**: the default page for a folder. `/players` will be `players/index.tsx`. `/games` will be `games/index.tsx`. `/` is already `src/routes/index.tsx`.

## Root layout

- File: `src/routes/__root.tsx`
- Role: shared shell for every page. It holds the HTML document Start needs, the “Hockey Ops Directory” header, a nav placeholder, and `<Outlet />` where the child route appears.
- Out of scope for root: player tables, game lists, filters, and data loading. Those belong on the child pages in later steps.

## Generated route tree

- File: `src/routeTree.gen.ts`
- Role: wiring TanStack Router generates from the files in `src/routes/`. The dev script (`npm run dev`, which runs `vite dev`) refreshes it. `npm run generate-routes` runs a Vite build, which refreshes it too.
- Rule: change files under `src/routes/`, then let the tool regenerate this file. Do not hand-edit it into a shape the generator will wipe.
- What the folder contains now: `__root.tsx` and `index.tsx` only. The generated tree therefore wires the root and `/`. The players and games files in the table above are planned. They are not created in this step, so they must not appear in the generated tree yet.

## Layout + child relationship (target)

```text
__root (shell: header + outlet)
├── index                    → /
├── players/index            → /players
├── players/$playerId        → /players/:playerId
└── games/index              → /games
```

Only the root shell and `/` exist in `src/routes/` today. The other three files are the target for the next route step.

## Acceptance hooks from the brief

- [ ] Every player has a shareable URL shaped like `/players/<id>` (not only a click that never changes the address bar).
- [ ] Home, players list, and games each have their own path staff can type or bookmark.
- [ ] Root layout is one place for shared chrome so pages stay consistent.
- [ ] No extra mystery routes required for sprint 1 beyond this table.

The first two hooks are the contract for later page steps. They are unchecked because those route files are not built yet. The player path is still defined here as dynamic and bookmarkable: the id lives in the path (`/players/42`), not only in a click that leaves the address bar on `/players`.

## Deferred to later steps

- Page UI for home, the players list, one player, and the games list
- Validating `$playerId` and search params
- Server-rendered directory data in the first HTML
- Primary nav links to Home, Players, and Games (the root has a placeholder only)
