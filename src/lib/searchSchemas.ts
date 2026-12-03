// Shared search (query) param rules for list pages.
// Path params identify ONE player; search params only FILTER lists.

export type PlayerPosition = 'F' | 'D' | 'G' | 'all'
export type RosterStatus = 'active' | 'ir' | 'all'

export type PlayersSearch = {
  position: PlayerPosition
  status: RosterStatus
}

export type GamesSearch = {
  team: string // empty string or club code, e.g. "TOR"
  date: string // '' or 'YYYY-MM-DD'
}

const PLAYER_POSITIONS = new Set<string>(['F', 'D', 'G', 'all'])
const ROSTER_STATUSES = new Set<string>(['active', 'ir', 'all'])

/** Defaults when the URL has no query string. */
export const defaultPlayersSearch = (): PlayersSearch => ({
  position: 'all',
  status: 'active',
})

export const defaultGamesSearch = (): GamesSearch => ({
  team: '',
  date: '',
})

/**
 * Coerce unknown URL search into a safe PlayersSearch.
 * Unknown keys are ignored. Bad values fall back to defaults. Never throws.
 */
export function validatePlayersSearch(raw: Record<string, unknown>): PlayersSearch {
  const defaults = defaultPlayersSearch()
  const source = raw && typeof raw === 'object' ? raw : {}
  const position =
    typeof source.position === 'string' && PLAYER_POSITIONS.has(source.position)
      ? (source.position as PlayerPosition)
      : defaults.position
  const status =
    typeof source.status === 'string' && ROSTER_STATUSES.has(source.status)
      ? (source.status as RosterStatus)
      : defaults.status
  return { position, status }
}

/**
 * Coerce unknown URL search into a safe GamesSearch.
 * Unknown keys are ignored. A bad date becomes ''. Never throws.
 */
export function validateGamesSearch(raw: Record<string, unknown>): GamesSearch {
  const defaults = defaultGamesSearch()
  const source = raw && typeof raw === 'object' ? raw : {}
  const team =
    typeof source.team === 'string' ? source.team.trim().toUpperCase() : defaults.team
  const dateRaw = typeof source.date === 'string' ? source.date.trim() : ''
  const date = /^\d{4}-\d{2}-\d{2}$/.test(dateRaw) ? dateRaw : defaults.date
  return { team, date }
}
