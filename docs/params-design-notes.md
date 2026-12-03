# Path params design notes — player detail

## Decision

- Route file: `src/routes/players/$playerId.tsx`
- URL pattern: `/players/$playerId`
- Param name: `playerId` (same name in the route map, the file, the helper, and every `Link`)
- Helper: `src/lib/playerParams.ts`

## Validation (sprint 1)

- `parsePlayerIdParam` accepts only a non-empty string after trim.
- A non-string value throws `playerId must be a string`.
- An empty or whitespace-only value throws `playerId must not be empty`.
- The detail route passes path params through that helper in `params.parse`. A failed parse does not render the success sheet.
- A path that is only a space (`/players/%20`) redirects to `/players`.
- A whitespace id that still reaches the route (for example a tab, `/players/%09`) shows “Player not available” and `playerId must not be empty`, with a link back to `/players`.
- Stricter roster ids (UUIDs or jersey numbers) can replace this rule later. This sprint only needs a non-empty string.
- `/players` and `/players/` are the list, not a detail page. A blank segment is not a player id.

## Linking

- The players index uses `<Link to="/players/$playerId" params={{ playerId }}>` with ids `42`, `7`, and `1`.
- `playerDetailPath` builds `/players/<id>` for the same shape. Detail pages are not `?playerId=` filters on the list.
- The detail shell reads `playerId` with `Route.useParams()` and shows that value in the page. A back link returns to `/players`.

## Why

Hockey ops staff need a shareable, bookmarkable page per player on arena wifi. The id has to live in the path so copying `/players/42` and opening it later still shows player `42`, without depending on the list page still being open.
