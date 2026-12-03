# Search params notes

Search params filter a list. They do not identify one player. `playerId` stays a path param. These helpers never throw. Bad values become the defaults, and the page still renders.

## Players `/players`

- Keys: `position` (`F`, `D`, `G`, or `all`; default `all`), `status` (`active`, `ir`, or `all`; default `active`)
- Missing keys use those defaults. Opening `/players` redirects to `/players?position=all&status=active`.
- Unknown keys are not used as filters. A bad `position` or `status` is replaced with the default, and the address bar is updated to the safe query.
- Example bookmark: `/players?position=F&status=active`
- The placeholder rows are A. Forward (`F`, `active`), B. Defense (`D`, `active`), and C. Goalie (`G`, `ir`). The default `status=active` hides the goalie until the filter changes.

## Games `/games`

- Keys: `team` (any string, trimmed and uppercased; default `''`), `date` (`YYYY-MM-DD` or `''`; default `''`)
- Opening `/games` redirects to `/games?team=&date=`. The page shows those empty filters as `(none)`.
- A date that is not `YYYY-MM-DD` (for example `yesterday`) becomes `''`. The check is the shape only, not a real calendar date, so `2026-13-40` is kept.
- A team code with no matching placeholder row shows an empty list, not an error page.
- Example bookmark: `/games?team=TOR&date=2026-03-20`
- `team=tor` is stored as `TOR`.

## Bad input

- Validators return defaults. They do not throw, so a garbage query does not blank the app.
- Unknown query keys are ignored by the typed filters. One may still remain in the address bar beside the corrected keys (for example `/players?bogus=1&position=all&status=active`).

## Assessment

- Refresh keeps the filters that are in the URL.
- Filter controls are router `Link`s that write `search`, so the address bar is the bookmark.
- Types come from `validateSearch` on each index route, using `src/lib/searchSchemas.ts`.
- No database or server roster load in this step. The lists are placeholders.
