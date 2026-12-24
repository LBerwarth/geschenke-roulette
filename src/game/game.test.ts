import { expect, test } from 'vitest'
import { GEWICHT_GESCHENKE, PINGPONG_KATEGORIEN, RUECKWAERTS_WOERTER, SCHAETZFRAGEN, WORTKETTE_STARTWOERTER } from '../content/anzeige'
import { BONUS } from '../content/bonus'
import { CHAOS } from '../content/chaos'
import { secretSequence } from '../content/geheim'
import { HT_DECKS } from '../content/hoeherTiefer'
import { TASKS, type TaskId } from '../content/tasks'
import { duelCount, groupSize } from './draw'
import { FAKTEN, NAEHER, ZUERST } from '../content/quiz'
import { cardFor, KARTEN } from '../content/karten'
import { LANGS, type Lang, type Text } from '../i18n'
import { bonusDue, initialGame, reducer, restore, stealDue } from './reducer'
import { mulberry32, shuffle } from './rng'
import { playersAtPlace, ranking, stealOrder } from './score'
import type { Duel, Game, Player } from './types'

const makePlayers = (n: number): Player[] => Array.from({ length: n }, (_, i) => ({ id: `p${i}`, name: `S${i}` }))

function start(n: number, seed: number, durationMin = 60): Game {
  let game = reducer(initialGame, {
    type: 'start',
    players: makePlayers(n),
    settings: { ...initialGame.settings, durationMin },
    seed,
  })
  while (game.phase === 'cards') game = reducer(game, { type: 'nextCard' })
  return game
}

const win = (game: Game, ...indexes: number[]) =>
  reducer(game, { type: 'result', winners: indexes.map((i) => game.duels.at(-1)!.players[i]) })

function play(n: number, seed: number, durationMin = 90): Game {
  let game = start(n, seed, durationMin)
  while (game.phase === 'duels' || game.phase === 'finale')
    game = game.phase === 'finale' ? reducer(game, { type: 'chaosDone' }) : win(game, 0)
  return game
}

test('mulberry32 liefert für denselben Startwert dieselbe Folge', () => {
  const a = mulberry32(42)
  const b = mulberry32(42)
  expect(Array.from({ length: 50 }, a)).toEqual(Array.from({ length: 50 }, b))
  expect(mulberry32(42)()).not.toBe(mulberry32(43)())
  const items = Array.from({ length: 100 }, (_, i) => i)
  expect(shuffle(mulberry32(7), items)).toEqual(shuffle(mulberry32(7), items))
  expect(shuffle(mulberry32(7), items).sort((x, y) => x - y)).toEqual(items)
})

const CODES = Object.keys(LANGS) as Lang[]

test.each(CODES)('Handy und Organisator erzeugen aus dem Startwert dieselbe Begriffsfolge (%s)', (lang) => {
  expect(secretSequence('tabu', 1, lang).every((t) => t.forbidden?.length === 3 && t.forbidden.every(Boolean))).toBe(true)
  for (const [deck, size] of [['tabu', 136], ['silbe', 48]] as const) {
    const terms = secretSequence(deck, 2024, lang)
    expect(terms).toEqual(secretSequence(deck, 2024, lang))
    expect(terms).not.toEqual(secretSequence(deck, 2025, lang))
    expect(new Set(terms.map((t) => t.term)).size).toBe(size)
  }
})

test.each(CODES)('Wortlisten sind vollständig und spielbar (%s)', (lang) => {
  const lists = [PINGPONG_KATEGORIEN, WORTKETTE_STARTWOERTER, RUECKWAERTS_WOERTER]
  expect(lists.map((list) => new Set(list[lang]).size)).toEqual([42, 40, 40])
  for (const word of RUECKWAERTS_WOERTER[lang]) expect(word).toMatch(/^[A-Za-z]+$/)
  for (const word of WORTKETTE_STARTWOERTER[lang]) expect(word).toMatch(/[a-z]$/)
})

test('Übersetzungen sind gefüllt und haben dieselben Platzhalter', () => {
  const texts: Text[] = [
    ...KARTEN.flatMap((c) => [c.title, c.text]),
    ...BONUS.flatMap((b) => [b.title, b.text]),
    ...CHAOS,
    ...SCHAETZFRAGEN,
    ...GEWICHT_GESCHENKE,
    ...[...FAKTEN, ...ZUERST, ...NAEHER].flatMap((q) => [q.question, q.answer]),
    ...HT_DECKS.flatMap((d) => [d.name, ...d.items.flatMap((i) => [i.label, i.display])]),
    ...Object.values(TASKS).flatMap((t): Text[] => [t.title, t.rules]),
  ]
  for (const quiz of [FAKTEN, ZUERST, NAEHER]) expect(new Set(quiz.map((q) => q.question[0])).size).toBe(quiz.length)
  const slots = (s: string) => [...new Set(s.match(/\{\w+\}/g))].sort()
  for (const text of texts) {
    expect(text.every((s) => s.trim())).toBe(true)
    for (const s of text) expect(slots(s)).toEqual(slots(text[0]))
  }
})

test('mulberry32 Referenzwerte bleiben stabil', () => {
  const rng = mulberry32(1)
  expect([rng(), rng(), rng()].map((x) => Math.floor(x * 1e6))).toMatchInlineSnapshot(`
    [
      627073,
      2735,
      527447,
    ]
  `)
})

test.each([3, 4, 5, 8, 15])('Auslosung mit %i Spielern ist fair', (n) => {
  let worst = 0
  for (const seed of [1, 2, 3, 99]) {
    const { duels, players } = play(n, seed)
    expect(duels).toHaveLength(duelCount(90))
    duels.forEach((d, i) => {
      expect(new Set(d.players).size).toBe(groupSize(d.taskId))
      const plays = players.map((p) => duels.slice(0, i + 1).filter((x) => x.players.includes(p.id)).length)
      worst = Math.max(worst, Math.max(...plays) - Math.min(...plays))
      const prev = duels[i - 1]
      if (prev && n - prev.players.length >= d.players.length) {
        expect(d.players.filter((id) => prev.players.includes(id))).toEqual([])
      }
    })
  }
  expect(worst).toBeLessThanOrEqual(n >= 6 ? 1 : 2)
})

test('Aufgaben wiederholen sich erst, wenn alle dran waren, und Kategorien wechseln', () => {
  const { duels } = play(8, 5)
  const total = Object.keys(TASKS).length
  expect(new Set(duels.slice(0, total).map((d) => d.taskId)).size).toBe(total)
  const repeats = duels.slice(1, total).filter((d, i) => TASKS[d.taskId].category === TASKS[duels[i].taskId].category)
  expect(repeats.length).toBeLessThanOrEqual(3)
})

test('neue Paarungen werden bevorzugt, solange alle gleich oft spielen', () => {
  for (const seed of [1, 2, 3, 11, 99]) {
    const { duels } = play(8, seed, 45)
    const pairs = duels.filter((d) => d.players.length === 2).map((d) => [...d.players].sort().join('-'))
    expect(pairs.length - new Set(pairs).size).toBeLessThanOrEqual(1)
  }
})

test('Punkte inkl. Unentschieden und Rückgängig', () => {
  let game = start(6, 3)
  const first = game.duels[0]
  game = win(game, 0, 1)
  const second = game.duels[1]
  game = win(game, 1)
  const points = (g: Game, id: string) => ranking(g.players, g.duels).find((r) => r.player.id === id)!.points
  expect(points(game, first.players[0])).toBe(1)
  expect(points(game, first.players[1])).toBe(1)
  expect(points(game, second.players[1])).toBe(1)
  expect(points(game, second.players[0])).toBe(0)

  const pending = game.duels[2]
  game = reducer(game, { type: 'undo' })
  expect(game.duels).toHaveLength(2)
  expect(game.duels[1]).toEqual({ ...second, winners: null })
  expect(points(game, second.players[1])).toBe(0)
  game = win(game, 0)
  expect(game.duels[2]).toEqual(pending)
  expect(points(game, second.players[0])).toBe(1)
})

test('Chaos-Runde zur Halbzeit, Wunschrunde am Ende, Rückgängig holt zurück', () => {
  const finale = play(6, 1, 30)
  expect(finale.phase).toBe('wish')
  expect(finale.chaosDone).toBe(true)
  let half = start(6, 1, 30)
  for (let i = 0; i < 3; i++) half = win(half, 0)
  expect(half.phase).toBe('finale')
  expect(half.duels).toHaveLength(4)
  const back = reducer(finale, { type: 'undo' })
  expect(back.phase).toBe('duels')
  expect(back.duels.at(-1)!.winners).toBeNull()
  expect(back.duels).toHaveLength(finale.duels.length)
})

test('Gleichstand teilt den Platz', () => {
  const duel = (players: string[], winners: string[]): Duel => ({
    id: players.join(),
    taskId: 'pingpong',
    players,
    winners,
    contentIndex: 0,
  })
  const rows = ranking(makePlayers(5), [duel(['p0', 'p1'], ['p0']), duel(['p0', 'p2'], ['p0']), duel(['p3', 'p4'], ['p3', 'p4'])])
  expect(rows.map((r) => r.rank)).toEqual([1, 2, 2, 4, 4])
  expect(playersAtPlace(rows, 3).map((p) => p.id)).toEqual(['p3', 'p4'])
  expect(playersAtPlace(rows, 99).map((p) => p.id)).toEqual(['p1', 'p2'])
})

test('Handy-Aufgaben losen drei Spieler aus', () => {
  const { duels } = play(8, 5)
  const tabu = duels.find((d) => d.taskId === 'tabu')!
  expect(tabu.players).toHaveLength(3)
  expect(duels.find((d) => d.taskId === 'pingpong')!.players).toHaveLength(2)
})

test('Bonus-Ereignis nach jedem 4. Duell, andere Aufgabe wechselt die Aufgabe', () => {
  let game = start(6, 8)
  const before = game.duels[0].taskId
  game = reducer(game, { type: 'reroll' })
  expect(game.duels[0].taskId).not.toBe(before)
  expect(game.duels[0].players).toHaveLength(groupSize(game.duels[0].taskId))
  for (let i = 0; i < 3; i++) game = win(game, 0)
  expect(bonusDue(game)).toBe(false)
  game = win(game, 0)
  expect(bonusDue(game)).toBe(true)
  game = reducer(game, { type: 'bonusDone' })
  expect(bonusDue(game)).toBe(false)
})

test('Jede Person zieht genau eine Karte, und jede Karte ist spielbar', () => {
  expect(start(6, 1).cardIndex).toBe(5)
  for (const seed of [1, 2, 3, 99]) {
    const cards = Array.from({ length: 40 }, (_, turn) => cardFor(seed, turn))
    cards.forEach((card, turn) => expect(card.others).toBeLessThanOrEqual(turn))
    expect(new Set(cards.slice(0, 16)).size).toBe(16)
  }
})

test('Nach jedem Duell wird geklaut, Rückgängig nimmt den Klau zurück', () => {
  let game = start(6, 3)
  expect(stealDue(game)).toBe(false)
  const [a, b] = game.duels[0].players
  game = win(game, 0, 1)
  expect(stealDue(game)).toBe(true)
  expect(stealOrder(game).map((p) => p.id).sort()).toEqual([a, b].sort())
  game = reducer(game, { type: 'stealDone' })
  expect(stealDue(game)).toBe(false)
  game = reducer(game, { type: 'undo' })
  expect(stealDue(game)).toBe(false)
  game = win(game, 1)
  expect(stealDue(game)).toBe(true)
  expect(stealOrder(game).map((p) => p.id)).toEqual([b])
})

test('Einpacken kommt höchstens einmal pro Spiel vor, auch bei wenigen Aufgaben', () => {
  for (const enabledTasks of [initialGame.settings.enabledTasks, ['einpacken', 'pingpong'] as const]) {
    for (let seed = 0; seed < 50; seed++) {
      const settings = { ...initialGame.settings, durationMin: 90, enabledTasks: [...enabledTasks] }
      let game = reducer(initialGame, { type: 'start', players: makePlayers(5), settings, seed })
      while (game.phase !== 'wish') {
        if (game.phase === 'cards') game = reducer(game, { type: 'nextCard' })
        else if (game.phase === 'finale') game = reducer(game, { type: 'chaosDone' })
        else game = win(reducer(game, { type: 'reroll' }), 0)
      }
      expect(game.duels).toHaveLength(duelCount(90))
      expect(game.duels.filter((d) => d.taskId === 'einpacken').length).toBeLessThanOrEqual(1)
    }
  }
})

test('Ohne Chaos-Runde laufen die Duelle bis zur Wunschrunde durch', () => {
  let game = start(6, 1, 30)
  game = { ...game, settings: { ...game.settings, finaleMin: 0 } }
  while (game.phase === 'duels') game = win(game, 0)
  expect(game.phase).toBe('wish')
  expect(game.duels).toHaveLength(duelCount(30))
})

test('Neue Aufgaben sind auch bei alten Spielständen an, abgewählte bleiben aus', () => {
  const old = { settings: { ...initialGame.settings, enabledTasks: ['pingpong', 'wortkette'] as TaskId[] } }
  const game = restore(old)
  expect(game.settings.enabledTasks).toEqual(['pingpong', 'wortkette', 'fakten', 'zuerst', 'naeher'])
  const off = { ...game, settings: { ...game.settings, enabledTasks: ['pingpong', 'wortkette'] as TaskId[] } }
  expect(restore(off).settings.enabledTasks).toEqual(['pingpong', 'wortkette'])
})
