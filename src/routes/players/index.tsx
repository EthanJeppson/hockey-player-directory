import { createFileRoute, Link } from '@tanstack/react-router'

export const Route = createFileRoute('/players/')({
  component: PlayersIndexPage,
})

const demoPlayers = [
  { id: '42', name: 'A. Forward' },
  { id: '7', name: 'B. Defense' },
  { id: '1', name: 'C. Goalie' },
]

function PlayersIndexPage() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold text-slate-900">Players</h1>
      <p className="mt-2 text-slate-600">
        Roster list for hockey operations staff. Each name opens that player’s
        bookmarkable page. Full roster data loads in a later step.
      </p>
      <ul className="mt-4 list-disc space-y-1 pl-5 text-slate-700">
        {demoPlayers.map((player) => (
          <li key={player.id}>
            <Link
              to="/players/$playerId"
              params={{ playerId: player.id }}
              className="text-sky-700 underline"
            >
              {player.name}
            </Link>
          </li>
        ))}
      </ul>
    </main>
  )
}
