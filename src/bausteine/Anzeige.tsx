import { getLang, t, type Text } from '../i18n'
import { useState } from 'react'
import {
  GEWICHT_GESCHENKE,
  PINGPONG_KATEGORIEN,
  RUECKWAERTS_WOERTER,
  SCHAETZFRAGEN,
  WORTKETTE_STARTWOERTER,
} from '../content/anzeige'
import { FAKTEN, NAEHER, ZUERST, type Quiz } from '../content/quiz'
import type { TaskId } from '../content/tasks'
import { Button } from '../ui/Button'
import { DuellShell, duelNames, type DuellProps } from '../ui/DuellShell'
import { useHotkeys } from '../ui/useHotkeys'

type Config = { eyebrow: Text; items: () => readonly string[]; note: (item: string, starter: string) => string; next?: Text; solution?: (index: number) => string }

const HIDDEN: Text = [
  'Die Lösung erscheint erst auf Knopfdruck.',
  'The solution only appears at the press of a button.',
  'La solution n’apparaît que sur demande.',
  'La solución solo aparece al pulsar el botón.',
]

const quiz = (eyebrow: Text, questions: Quiz[], next: Text): Config => ({
  eyebrow,
  items: () => questions.map((q) => t(...q.question)),
  note: () => t(...HIDDEN),
  solution: (i) => t(...questions[i].answer),
  next,
})

const NEXT_QUESTION: Text = ['Andere Frage', 'Another question', 'Autre question', 'Otra pregunta']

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
    note: () => t(...HIDDEN),
    solution: (i) => [...RUECKWAERTS_WOERTER[getLang()][i].toUpperCase()].reverse().join(' '),
  },
  zahlen: {
    eyebrow: ['Frage', 'Question', 'Question', 'Pregunta'],
    items: () => SCHAETZFRAGEN.map((q) => t(...q)),
    note: () => t('Die App speichert keine Tipps, die merkt sich der Raum.', 'The app doesn’t store guesses, so remember them.', 'L’appli n’enregistre pas les estimations : retenez-les.', 'La app no guarda los cálculos, recordadlos vosotros.'),
    next: NEXT_QUESTION,
  },
  fakten: quiz(['Stimmt das?', 'Is this true?', 'C’est vrai ?', '¿Es verdad?'], FAKTEN, ['Nächste Aussage', 'Next statement', 'Affirmation suivante', 'Siguiente frase']),
  zuerst: quiz(['Was ist älter?', 'Which is older?', 'Lequel est le plus ancien ?', '¿Qué es más antiguo?'], ZUERST, ['Nächstes Paar', 'Next pair', 'Paire suivante', 'Siguiente pareja']),
  naeher: quiz(['Frage', 'Question', 'Question', 'Pregunta'], NAEHER, NEXT_QUESTION),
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
  const index = duel.contentIndex % items.length
  const item = items[index].replace('{a}', a).replace('{b}', b)
  const toggle = () => setSolved(!solved)
  const renew = () => {
    setSolved(false)
    dispatch({ type: 'newContent' })
  }
  useHotkeys({ ' ': config.solution ? toggle : renew })

  return (
    <DuellShell
      game={game}
      dispatch={dispatch}
      tag={t('Nur Anzeige', 'Display only', 'Affichage seul', 'Solo pantalla')}
      action={
        <>
          {config.solution && (
            <Button variant="white" onClick={toggle}>
              {solved ? t('Lösung verbergen', 'Hide solution', 'Cacher la solution', 'Ocultar solución') : t('Lösung zeigen', 'Show solution', 'Voir la solution', 'Ver solución')}
            </Button>
          )}
          {config.next && <Button onClick={renew}>{t(...config.next)}</Button>}
        </>
      }
    >
      <div className="flex min-w-0 flex-1 flex-col justify-center gap-3 rounded-[28px] bg-cream px-6 py-6 md:px-10 md:py-8 text-ink">
        <span className="text-base font-semibold tracking-[0.12em] text-eyebrow uppercase">{t(...config.eyebrow)}</span>
        <span className="font-display text-[clamp(2.5rem,6vw,4.5rem)] leading-[1.05] font-extrabold">{item}</span>
        {solved && config.solution ? (
          <span className="font-display text-[clamp(1.75rem,4vw,3rem)] leading-tight font-extrabold text-eyebrow">
            {config.solution(index)}
          </span>
        ) : (
          <p className="text-xl leading-snug text-ink-soft">{config.note(item, a)}</p>
        )}
      </div>
    </DuellShell>
  )
}
