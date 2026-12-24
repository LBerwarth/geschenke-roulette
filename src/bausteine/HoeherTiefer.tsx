import { t } from '../i18n'
import { useMemo, useState } from 'react'
import { HT_DECKS, HT_SOURCE } from '../content/hoeherTiefer'
import { mulberry32, shuffle, subSeed } from '../game/rng'
import { Button } from '../ui/Button'
import { DuellShell, duelNames, type DuellProps } from '../ui/DuellShell'
import { useHotkeys } from '../ui/useHotkeys'

type Guess = 'higher' | 'lower'

const QUESTIONS = 10

export function HoeherTiefer(props: DuellProps) {
  const { game, dispatch } = props
  const { duel, a, b } = duelNames(game)
  const deckIndex = duel.contentIndex % HT_DECKS.length
  const deck = HT_DECKS[deckIndex]
  const order = useMemo(
    () => shuffle(mulberry32(subSeed(game.seed, duel.contentIndex)), deck.items),
    [game.seed, duel.contentIndex, deck],
  )
  const [pos, setPos] = useState(0)
  const [score, setScore] = useState([0, 0])
  const [guess, setGuess] = useState<Guess | null>(null)

  const known = order[pos % order.length]
  const next = order[(pos + 1) % order.length]
  const names = [a, b]
  const turn = names[pos % 2]
  const other = names[(pos + 1) % 2]
  const right = guess !== null && (next.value === known.value || next.value > known.value === (guess === 'higher'))

  const correct = score.map((n, i) => n + (right && i === pos % 2 ? 1 : 0))
  const finished = guess !== null && pos + 1 >= QUESTIONS
  const best = Math.max(...correct)
  const winners = duel.players.filter((_, i) => correct[i] === best)
  const winner = names[correct.indexOf(best)]
  const tie = winners.length > 1

  const advance = () => {
    if (finished) return dispatch({ type: 'result', winners })
    setScore(correct)
    setPos(pos + 1)
    setGuess(null)
  }
  useHotkeys({
    [t('h', 'h', 'p', 'a')]: guess ? undefined : () => setGuess('higher'),
    [t('t', 'l', 'm', 'b')]: guess ? undefined : () => setGuess('lower'),
    ' ': guess ? advance : undefined,
  })

  const card = 'flex min-w-64 flex-1 flex-col justify-center gap-3 rounded-[28px] bg-cream px-6 py-6 text-ink md:px-10 md:py-8'
  const eyebrow = 'text-base font-semibold tracking-[0.12em] text-eyebrow uppercase'
  const label = 'font-display text-[clamp(1.75rem,3.4vw,2.75rem)] leading-[1.05] font-extrabold'
  const value = 'font-display text-[clamp(2.25rem,4.4vw,3.5rem)] leading-none font-extrabold tabular-nums'

  return (
    <DuellShell
      {...props}
      tag={t('Höher oder tiefer', 'Higher or lower', 'Plus ou moins', 'Más alto o más bajo')}
      action={<Button onClick={() => dispatch({ type: 'newContent' })}>{t('Anderes Fragenset', 'Another question set', 'Autre série', 'Otra serie')}</Button>}
      resultBar={
        <div className="flex min-h-15 flex-1 flex-wrap items-center justify-center gap-x-6 gap-y-1 rounded-2xl bg-surface px-6 py-2 text-[19px] font-semibold">
          <span className="text-muted">
            {t('Frage', 'Question', 'Question', 'Pregunta')} {pos + 1}/{QUESTIONS}
          </span>
          <span className="text-muted">{t('Richtige Antworten', 'Correct answers', 'Bonnes réponses', 'Aciertos')}</span>
          {names.map((name, i) => (
            <span key={i}>
              {name}: <span className="font-display text-2xl font-extrabold text-gold tabular-nums">{correct[i]}</span>
            </span>
          ))}
        </div>
      }
    >
      <div className="flex min-w-0 flex-1 flex-col gap-4">
        <div className="flex min-h-0 grow flex-wrap gap-5">
          <div className={card}>
            <span className={eyebrow}>{t('Bekannt', 'Known', 'Connu', 'Conocido')}</span>
            <span className={label}>{t(...known.label)}</span>
            <span className={`${value} text-eyebrow`}>{t(...known.display)}</span>
          </div>
          <div className={card}>
            <span className={eyebrow}>
              {t(`Höher oder tiefer? · ${turn} ist dran`, `Higher or lower? · ${turn}’s turn`, `Plus ou moins ? · Au tour de ${turn}`, `¿Más alto o más bajo? · Turno de ${turn}`)}
            </span>
            <span className={label}>{t(...next.label)}</span>
            {guess ? (
              <>
                <span className={`${value} text-eyebrow`}>{t(...next.display)}</span>
                <span role="status" className="text-xl font-semibold">
                  {right ? t('Richtig!', 'Correct!', 'Correct !', '¡Correcto!') : t('Falsch!', 'Wrong!', 'Faux !', '¡Fallo!')}{' '}
                  {finished &&
                    (tie
                      ? t('Unentschieden, beide gewinnen.', 'It’s a tie, both win.', 'Égalité, les deux gagnent.', 'Empate, ganan los dos.')
                      : t(`${winner} gewinnt das Duell.`, `${winner} wins the duel.`, `${winner} gagne le duel.`, `${winner} gana el duelo.`))}
                </span>
                <button type="button" onClick={advance} className="h-14 cursor-pointer rounded-2xl bg-ink px-6 text-[19px] font-semibold text-text">
                  {!finished
                    ? t(`Weiter – ${other} ist dran`, `Next – ${other}’s turn`, `Suite – au tour de ${other}`, `Seguir: turno de ${other}`)
                    : tie
                      ? t('Weiter – beide dürfen klauen', 'Next – both may steal', 'Suite – les deux peuvent voler', 'Seguir: los dos pueden robar')
                      : t(`Weiter – ${winner} darf klauen`, `Next – ${winner} may steal`, `Suite – ${winner} peut voler`, `Seguir: ${winner} puede robar`)}
                </button>
              </>
            ) : (
              <>
                <span className={`${value} text-ink-soft`}>?</span>
                <div className="flex gap-3">
                  {(['higher', 'lower'] as const).map((g) => (
                    <button
                      key={g}
                      type="button"
                      onClick={() => setGuess(g)}
                      className="h-14 flex-1 cursor-pointer rounded-2xl bg-ink px-6 text-[19px] font-semibold text-text"
                    >
                      {g === 'higher' ? t('Höher (H)', 'Higher (H)', 'Plus (P)', 'Más alto (A)') : t('Tiefer (T)', 'Lower (L)', 'Moins (M)', 'Más bajo (B)')}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-[15px] font-semibold text-muted">{t('Fragensets:', 'Question sets:', 'Séries :', 'Series:')}</span>
          {HT_DECKS.map((d, i) => (
            <span
              key={i}
              className={`flex h-9 items-center rounded-full px-3.5 text-[15px] font-semibold ${i === deckIndex ? 'bg-gold text-ink' : 'bg-surface text-muted'}`}
            >
              {t(...d.name)} · {d.items.length}
            </span>
          ))}
          <span className="ml-auto text-[13px] text-muted">{t(...HT_SOURCE)}</span>
        </div>
      </div>
    </DuellShell>
  )
}
