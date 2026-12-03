import {
  createFileRoute,
  Link,
  type SearchSchemaInput,
} from '@tanstack/react-router'
import { validateGamesSearch, type GamesSearch } from '../../lib/searchSchemas'

export const Route = createFileRoute('/games/')({
  validateSearch: (
    search: Record<string, unknown> & SearchSchemaInput,
  ): GamesSearch => validateGamesSearch(search),
  component: GamesIndexPage,
})

const demoGames = [
  { team: 'TOR', date: '2026-03-20', label: 'Placeholder — TOR home' },
  { team: 'BOS', date: '2026-03-21', label: 'Placeholder — BOS away' },
]

function GamesIndexPage() {
  const { team, date } = Route.useSearch()
  const visible = demoGames.filter((game) => {
    const teamOk = team === '' || game.team === team
    const dateOk = date === '' || game.date === date
    return teamOk && dateOk
  })

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold text-slate-900">Games</h1>
      <p className="mt-2 text-slate-600">
        Games list for hockey operations staff. Use it to scan the schedule,
        then return to the player list. Schedule data loads in a later step.
      </p>
      <p className="mt-4 text-sm text-slate-700">
        Filters: team={team === '' ? '(none)' : team}, date={date === '' ? '(none)' : date}
      </p>
      <nav aria-label="Game filters" className="mt-3 flex flex-wrap gap-3 text-sm">
        <Link
          to="/games"
          search={{ team: 'TOR', date: '2026-03-20' }}
          className="text-sky-700 underline"
        >
          TOR on 2026-03-20
        </Link>
        <Link
          to="/games"
          search={{ team: 'BOS', date: '' }}
          className="text-sky-700 underline"
        >
          BOS, any date
        </Link>
        <Link
          to="/games"
          search={{ team: '', date: '' }}
          className="text-sky-700 underline"
        >
          Clear filters
        </Link>
      </nav>
      {visible.length === 0 ? (
        <p className="mt-4 rounded-md bg-slate-100 p-3 text-sm text-slate-700">
          No placeholder games match these filters.
        </p>
      ) : (
        <ul className="mt-4 list-disc space-y-1 pl-5 text-slate-700">
          {visible.map((game) => (
            <li key={`${game.team}-${game.date}`}>
              {game.label} — {game.date}
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
