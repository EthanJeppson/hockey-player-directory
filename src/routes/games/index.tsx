import { createFileRoute } from '@tanstack/react-router'

export const Route = createFileRoute('/games/')({
  component: GamesIndexPage,
})

function GamesIndexPage() {
  return (
    <main className="mx-auto max-w-3xl p-6">
      <h1 className="text-2xl font-bold text-slate-900">Games</h1>
      <p className="mt-2 text-slate-600">
        Games list for hockey operations staff. Use it to scan the schedule,
        then return to the player list.
      </p>
      <p className="mt-4 rounded-md bg-slate-100 p-3 text-sm text-slate-700">
        Placeholder: no game rows yet. Schedule data loads in a later step.
      </p>
    </main>
  )
}
