import { useEffect, useState } from 'react'
import {
  GEWICHT_GESCHENKE,
  PINGPONG_KATEGORIEN,
  RUECKWAERTS_WOERTER,
  SCHAETZFRAGEN,
  WORTKETTE_STARTWOERTER,
} from '../content/anzeige'
import type { TaskId } from '../content/tasks'
import { Button } from '../ui/Button'
import { DuellShell, duelNames, type DuellProps } from '../ui/DuellShell'
import { useHotkeys } from '../ui/useHotkeys'
import { beep, useStopwatch } from '../ui/useStopwatch'

const TURN_MS = 5000

type Config = { eyebrow: string; items: string[]; note: (item: string, starter: string) => string; next?: string; solution?: boolean; countdown?: boolean }

const CONFIG: Partial<Record<TaskId, Config>> = {
  pingpong: {
    eyebrow: 'Kategorie',
    items: PINGPONG_KATEGORIEN,
    note: (_, starter) => `${starter} fängt an.`,
    next: 'Neue Kategorie',
    countdown: true,
  },
  wortkette: {
    eyebrow: 'Startwort',
    items: WORTKETTE_STARTWOERTER,
    note: (word, starter) => `${starter} fängt an, mit einem Wort mit ${word.at(-1)!.toUpperCase()}.`,
    next: 'Neues Startwort',
    countdown: true,
  },
  rueckwaerts: {
    eyebrow: 'Das Wort',
    items: RUECKWAERTS_WOERTER,
    note: () => 'Die Lösung erscheint erst auf Knopfdruck.',
    solution: true,
  },
  zahlen: {
    eyebrow: 'Frage',
    items: SCHAETZFRAGEN,
    note: () => 'Die App speichert keine Tipps, die merkt sich der Raum.',
    next: 'Andere Frage',
  },
  gewicht: {
    eyebrow: 'Gewogen wird',
    items: GEWICHT_GESCHENKE,
    note: () => 'Die App wählt nur aus, welches. Gewogen wird echt.',
    next: 'Anderes Geschenk',
  },
}

export function Anzeige({ game, dispatch }: DuellProps) {
  const { duel, a, b } = duelNames(game)
  const config = CONFIG[duel.taskId]!
  const [solved, setSolved] = useState(false)
  const item = config.items[duel.contentIndex % config.items.length].replace('{a}', a).replace('{b}', b)
  const watch = useStopwatch()
  const { running } = watch
  const started = running || watch.elapsedMs > 0
  const turn = Math.floor(watch.elapsedMs / TURN_MS)
  const act = config.solution
    ? () => setSolved(!solved)
    : () => {
        watch.reset()
        dispatch({ type: 'newContent' })
      }
  const toggle = () => {
    if (running) return watch.stop()
    watch.reset()
    watch.start()
  }
  useHotkeys({ ' ': config.countdown ? toggle : act })

  useEffect(() => {
    if (running && turn > 0) beep()
  }, [running, turn])

  return (
    <DuellShell
      game={game}
      dispatch={dispatch}
      tag="Nur Anzeige"
      action={
        <>
          {config.countdown && (
            <Button variant="white" onClick={toggle}>
              {running ? 'Stopp' : started ? 'Neu starten' : 'Start'}
            </Button>
          )}
          <Button onClick={act}>{config.solution ? (solved ? 'Lösung verbergen' : 'Lösung zeigen') : config.next}</Button>
        </>
      }
    >
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 rounded-[28px] bg-cream px-6 py-6 md:px-10 md:py-8 text-ink">
        <span className="text-base font-semibold tracking-[0.12em] text-eyebrow uppercase">{config.eyebrow}</span>
        <span className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05] font-extrabold">{item}</span>
        {solved ? (
          <span className="font-display text-[clamp(1.75rem,4vw,3rem)] leading-tight font-extrabold tracking-[0.2em] text-eyebrow">
            {[...item.toUpperCase()].reverse().join(' ')}
          </span>
        ) : (
          <p className="text-xl leading-snug text-ink-soft">{config.note(item, a)}</p>
        )}
      </div>
      {config.countdown && (
        <div
          className={`flex w-full flex-col items-center justify-center gap-2 rounded-[28px] p-6 text-center md:w-80 md:shrink-0 ${turn % 2 ? 'bg-blue text-white' : 'bg-gold text-ink'}`}
        >
          <span className="text-2xl font-semibold">
            {[a, b][turn % 2]} {running ? 'ist dran' : started ? 'war dran' : 'fängt an'}
          </span>
          <span aria-live="off" className="font-display text-[clamp(5rem,14vw,10rem)] leading-none font-extrabold tabular-nums">
            {Math.ceil((TURN_MS - (watch.elapsedMs % TURN_MS)) / 1000)}
          </span>
          <span className="text-lg">
            {started && !running ? 'Gestoppt. Wer hat gewonnen? Unten eintragen.' : 'Bei 0 ist die andere Person dran'}
          </span>
        </div>
      )}
    </DuellShell>
  )
}
