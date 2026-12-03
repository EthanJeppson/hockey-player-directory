# Hockey Ops Player Directory — Requirements Brief (Sprint 1)

## Overview

Arena hockey operations staff need a small **player directory** they can open in a browser on weak arena wifi and start using at once. The first HTML the browser receives — **first paint** — must already contain real directory content. A page that shows only a client-side loading spinner does not meet this goal.

Each player gets their own **bookmarkable** URL. A staff member can copy that link, send it to a coach or scout, and reopen the same player later without searching again.

This sprint’s build is a TanStack Start skeleton: four routes, validated path and search params, and **server-rendered** page shells filled from seed directory data. Login, a live stats feed, and a production database are later work. They are not required for the skeleton to be usable.

## Actors and goals

| Actor | Goal | Success looks like |
| --- | --- | --- |
| Hockey ops staff | Open the directory on weak arena wifi and read players and games immediately | The first HTML already lists directory content; the reader does not wait on a client-only fetch spinner |
| Hockey ops staff | Share or bookmark one player | A URL such as `/players/42` opens that player’s page when pasted into a new tab |
| Coach or scout (same app, no separate login) | Scan the games list and return to the player list | `/games` loads, and the same nav links appear on every page |
| Future developer | Build the skeleton without guessing extra product scope | This brief’s route map and browser checks are the whole checklist |

## Route map (minimum for this sprint)

| Route name | URL pattern | Kind | Purpose |
| --- | --- | --- | --- |
| Home | `/` | Static | Landing page with a short directory summary and ways into the lists |
| Players index | `/players` | Static | List of players; a search or filter query may be added later |
| Player detail | `/players/$playerId` | Dynamic (path param) | One player on a bookmarkable, shareable URL |
| Games index | `/games` | Static | List of games; a view or filter query may be added later |

Notes for implementers:

- `$playerId` is a **path param**. The id is part of the path, so each player URL can be bookmarked and shared.
- Filters (position, team, or a games view) belong in **search params** (`?key=value`). Bad values are validated so the page stays up.
- Every page shell includes navigation to Home (`/`), Players (`/players`), and Games (`/games`).

No other routes are in this sprint.

## Data shown on first paint (server-rendered)

Sprint 1 content may come from a **seed/demo data** module read on the server. Live Supabase is not required. Staff must see directory rows in the first HTML.

| Page | Must appear in first HTML (not only after a spinner) |
| --- | --- |
| Home (`/`) | The app title, a short intro that this is the hockey ops player directory, and links to Players and Games |
| Players index (`/players`) | A list region containing at least a few player names from seed data |
| Player detail (`/players/$playerId`) | The `playerId` from the URL and the player’s name when that id is in the seed data; a clear empty or not-found message when the id is missing |
| Games index (`/games`) | A list region containing at least a few games from seed data (opponent or label, and a date or matchup line) |

## Type-safe links and params

- In-app links use the router’s type-safe link helper so a path cannot be mistyped into a dead URL.
- `playerId` is the path param on `/players/$playerId`. It is validated as a non-empty id (string or numeric rule chosen when the route is built). An invalid or unknown id renders the empty/not-found state.
- Search params for list filters or views have defaults. Invalid values are rejected or coerced so the page does not crash. Search params are optional in this sprint; the four routes work with no query string.

## Out of scope (this sprint)

- Auth: real Supabase Auth, login screens, and roles
- Live stats feeds and any unpaid or external stats API
- Editing players, creating players, or deleting players in the UI
- Payments, messaging, and native mobile apps
- Visual-design work beyond a basic layout (a design system, custom branding, and pixel-perfect polish wait)

## Acceptance criteria (browser-checkable)

A person can run these checks with a browser only: open the URL, then look for the content named below. Answer yes or no.

1. Visit `/`. The first HTML shows the home shell: the directory title or intro, plus navigation or links toward Players and Games. The page is not blank.
2. Visit `/players`. The first HTML includes a players list region with player names from seed (or other server-loaded) data, visible without waiting for a client-only fetch spinner.
3. Visit `/players/<id>` for a known seed id (for example `/players/42` if `42` is in the seed set). The first HTML shows that player’s detail shell, including the id and name. Copy the URL, paste it into a new tab, and the same player page opens. The player URL is bookmarkable.
4. Visit `/games`. The first HTML includes a games list region with at least a few games from seed data.
5. From any of the four pages, use the primary nav to open Home (`/`), Players (`/players`), and Games (`/games`). Each link lands on the matching page and none 404.
6. Visit `/players/<id>` with an id that is not in the seed data. The page shows a safe not-found or empty state. It does not show an unhandled crash stack. A plainer message is acceptable in this sprint if the not-found behavior is still visible.
7. This file states **server-rendered first paint** and **bookmarkable player URLs** as non-negotiable goals. A reader can find both ideas without asking the author to restate the client story.

## Sprint boundary

Done for this sprint means a teammate can build from this brief: a TanStack Start app whose route tree is `/`, `/players`, `/players/$playerId`, and `/games`; validated `playerId` and optional search params; **server-rendered** shells whose first HTML contains seed directory content; and the browser checks above. Not done: a production data pipeline, auth, live stats feeds, editing players, payments, or visual-design work.
