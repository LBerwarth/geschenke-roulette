import { mulberry32, shuffle, subSeed } from './rng'
import type { Duel, Game, Player } from './types'

export type Row = { player: Player; points: number; rank: number }

export function ranking(players: Player[], duels: Duel[]): Row[] {
  const points = new Map(players.map((p) => [p.id, 0]))
  for (const d of duels) for (const id of d.winners ?? []) points.set(id, (points.get(id) ?? 0) + 1)
  const sorted = players
    .map((player) => ({ player, points: points.get(player.id) ?? 0 }))
    .sort((x, y) => y.points - x.points)
  return sorted.map((row) => ({ ...row, rank: sorted.findIndex((r) => r.points === row.points) + 1 }))
}

// Platz n = alle, die sich den Platz teilen, auf dem Position n liegt
export function playersAtPlace(rows: Row[], place: number): Player[] {
  const at = rows[Math.min(place, rows.length) - 1]
  return at ? rows.filter((r) => r.rank === at.rank).map((r) => r.player) : []
}

// wer in der Bestenliste weiter hinten liegt, klaut zuerst; bei Gleichstand lost die App
export function stealOrder(game: Game): Player[] {
  const index = game.duels.findLastIndex((d) => d.winners)
  const winners = game.duels[index]?.winners ?? []
  const rows = ranking(game.players, game.duels).filter((r) => winners.includes(r.player.id))
  return shuffle(mulberry32(subSeed(game.seed, 1000 + index)), rows)
    .sort((x, y) => x.points - y.points)
    .map((r) => r.player)
}
