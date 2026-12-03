import {
  createFileRoute,
  Link,
  type SearchSchemaInput,
} from '@tanstack/react-router'
import {
  validatePlayersSearch,
  type PlayerPosition,
  type PlayersSearch,
  type RosterStatus,
} from '../../lib/searchSchemas'

export const Route = createFileRoute('/players/')({
  validateSearch: (
    search: Record<string, unknown> & SearchSchemaInput,
  ): PlayersSearch => validatePlayersSearch(search),
  component: PlayersIndexPage,
})

const demoPlayers: Array<{
  id: string
  name: string
  position: Exclude<PlayerPosition, 'all'>
  status: Exclude<RosterStatus, 'all'>
}> = [
  { id: '42', name: 'A. Forward', position: 'F', status: 'active' },
  { id: '7', name: 'B. Defense', position: 'D', status: 'active' },
  { id: '1', name: 'C. Goalie', position: 'G', status: 'ir' },
]

function PlayersIndexPage() {
  const { position, status } = Route.useSearch()
  const visible = demoPlayers.filter((player) => {
    const positionOk = position === 'all' || player.position === position
    const statusOk = status === 'all' || player.status === status
    return positionOk && statusOk
  })

  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold text-slate-900">Players</h1>
      <p className="mt-2 text-slate-600">
        Roster list for hockey operations staff. Each name opens that player’s
        bookmarkable page. Full roster data loads in a later step.
      </p>
      <p className="mt-4 text-sm text-slate-700">
        Filters: position={position}, status={status}
      </p>
      <nav aria-label="Player filters" className="mt-3 flex flex-wrap gap-3 text-sm">
        <Link
          to="/players"
          search={{ position: 'F', status }}
          className="text-sky-700 underline"
        >
          Forwards
        </Link>
        <Link
          to="/players"
          search={{ position: 'D', status }}
          className="text-sky-700 underline"
        >
          Defense
        </Link>
        <Link
          to="/players"
          search={{ position: 'G', status }}
          className="text-sky-700 underline"
        >
          Goalies
        </Link>
        <Link
          to="/players"
          search={{ position: 'all', status }}
          className="text-sky-700 underline"
        >
          All positions
        </Link>
        <Link
          to="/players"
          search={{ position, status: 'active' }}
          className="text-sky-700 underline"
        >
          Active only
        </Link>
        <Link
          to="/players"
          search={{ position, status: 'ir' }}
          className="text-sky-700 underline"
        >
          Injured reserve
        </Link>
        <Link
          to="/players"
          search={{ position: 'all', status: 'active' }}
          className="text-sky-700 underline"
        >
          Reset
        </Link>
      </nav>
      {visible.length === 0 ? (
        <p className="mt-4 rounded-md bg-slate-100 p-3 text-sm text-slate-700">
          No placeholder players match these filters.
        </p>
      ) : (
        <ul className="mt-4 list-disc space-y-1 pl-5 text-slate-700">
          {visible.map((player) => (
            <li key={player.id}>
              <Link
                to="/players/$playerId"
                params={{ playerId: player.id }}
                className="text-sky-700 underline"
              >
                {player.name}
              </Link>
              <span className="text-slate-500">
                {' '}
                — {player.position}, {player.status}
              </span>
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
