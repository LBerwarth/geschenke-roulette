import { getLang, t, type Text } from '../i18n'
import { useState } from 'react'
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

type Config = { eyebrow: Text; items: () => readonly string[]; note: (item: string, starter: string) => string; next?: Text; solution?: boolean }

const CONFIG: Partial<Record<TaskId, Config>> = {
  pingpong: {
    eyebrow: ['Kategorie', 'Category', 'Catégorie', 'Categoría'],
    items: () => PINGPONG_KATEGORIEN[getLang()],
    note: (_, starter) => t(`${starter} fängt an.`, `${starter} starts.`, `${starter} commence.`, `Empieza ${starter}.`),
    next: ['Neue Kategorie', 'New category', 'Nouvelle catégorie', 'Otra categoría'],
  },
  wortkette: {
    eyebrow: ['Startwort', 'Starting word', 'Mot de départ', 'Palabra inicial'],
    items: () => WORTKETTE_STARTWOERTER[getLang()],
    note: (word, starter) => {
      const letter = word.at(-1)!.toUpperCase()
      return t(
        `${starter} fängt an, mit einem Wort mit ${letter}.`,
        `${starter} starts, with a word beginning with ${letter}.`,
        `${starter} commence, avec un mot en ${letter}.`,
        `Empieza ${starter}, con una palabra que empiece por ${letter}.`,
      )
    },
    next: ['Neues Startwort', 'New starting word', 'Nouveau mot', 'Otra palabra'],
  },
  rueckwaerts: {
    eyebrow: ['Das Wort', 'The word', 'Le mot', 'La palabra'],
    items: () => RUECKWAERTS_WOERTER[getLang()],
    note: () => t('Die Lösung erscheint erst auf Knopfdruck.', 'The solution only appears at the press of a button.', 'La solution n’apparaît que sur demande.', 'La solución solo aparece al pulsar el botón.'),
    solution: true,
  },
  zahlen: {
    eyebrow: ['Frage', 'Question', 'Question', 'Pregunta'],
    items: () => SCHAETZFRAGEN.map((q) => t(...q)),
    note: () => t('Die App speichert keine Tipps, die merkt sich der Raum.', 'The app doesn’t store guesses, so remember them.', 'L’appli n’enregistre pas les estimations : retenez-les.', 'La app no guarda los cálculos, recordadlos vosotros.'),
    next: ['Andere Frage', 'Another question', 'Autre question', 'Otra pregunta'],
  },
  gewicht: {
    eyebrow: ['Gewogen wird', 'On the scales', 'À peser', 'Se pesa'],
    items: () => GEWICHT_GESCHENKE.map((g) => t(...g)),
    note: () => t('Die App wählt nur aus, welches. Gewogen wird echt.', 'The app only picks which one. You do the weighing.', 'L’appli choisit seulement lequel. C’est à vous de peser.', 'La app solo elige cuál. Pesarlo es cosa vuestra.'),
    next: ['Anderes Geschenk', 'Another gift', 'Autre cadeau', 'Otro regalo'],
  },
}

export function Anzeige({ game, dispatch }: DuellProps) {
  const { duel, a, b } = duelNames(game)
  const config = CONFIG[duel.taskId]!
  const [solved, setSolved] = useState(false)
  const items = config.items()
  const item = items[duel.contentIndex % items.length].replace('{a}', a).replace('{b}', b)
  const act = config.solution ? () => setSolved(!solved) : () => dispatch({ type: 'newContent' })
  useHotkeys({ ' ': act })

  return (
    <DuellShell
      game={game}
      dispatch={dispatch}
      tag={t('Nur Anzeige', 'Display only', 'Affichage seul', 'Solo pantalla')}
      action={<Button onClick={act}>{config.solution ? (solved ? t('Lösung verbergen', 'Hide solution', 'Cacher la solution', 'Ocultar solución') : t('Lösung zeigen', 'Show solution', 'Voir la solution', 'Ver solución')) : t(...config.next!)}</Button>}
    >
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 rounded-[28px] bg-cream px-6 py-6 md:px-10 md:py-8 text-ink">
        <span className="text-base font-semibold tracking-[0.12em] text-eyebrow uppercase">{t(...config.eyebrow)}</span>
        <span className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05] font-extrabold">{item}</span>
        {solved ? (
          <span className="font-display text-[clamp(1.75rem,4vw,3rem)] leading-tight font-extrabold tracking-[0.2em] text-eyebrow">
            {[...item.toUpperCase()].reverse().join(' ')}
          </span>
        ) : (
          <p className="text-xl leading-snug text-ink-soft">{config.note(item, a)}</p>
        )}
      </div>
    </DuellShell>
  )
}
