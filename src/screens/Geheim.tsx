import { getLang, t } from '../i18n'
import { useEffect, useEffectEvent, useMemo, useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { isSecretDeck, saveLocalHits, secretSequence, type SecretDeck } from '../content/geheim'
import { TASKS } from '../content/tasks'
import { sendLive } from '../game/live'
import { beep, formatClock, useStopwatch } from '../ui/useStopwatch'

export function Geheim() {
  const [params] = useSearchParams()
  const deck = params.get('deck')
  const seed = Number(params.get('seed'))
  const rounds = Math.min(6, Math.max(1, Number(params.get('n')) || 1))
  if (!isSecretDeck(deck) || !Number.isInteger(seed)) {
    return (
      <main className="flex min-h-dvh items-center justify-center p-6 text-center text-xl">
        {t('Dieser Link ist unvollständig. Scanne den QR-Code am Fernseher noch einmal.', 'This link is incomplete. Scan the QR code on the TV again.', 'Ce lien est incomplet. Scanne à nouveau le code QR sur la télé.', 'Este enlace está incompleto. Vuelve a escanear el código QR de la tele.')}
      </main>
    )
  }
  return <Runden key={`${deck}-${seed}`} deck={deck} seed={seed} rounds={rounds} local={params.has('local')} />
}

const eyebrow = 'text-sm font-semibold tracking-widest text-eyebrow uppercase'
const card = 'flex grow flex-col justify-center gap-4 rounded-3xl bg-cream px-5.5 py-7 text-ink'
const bigButton = 'min-h-18 cursor-pointer rounded-[18px] px-4 font-display text-[24px] font-extrabold'

type Props = { deck: SecretDeck; seed: number; rounds: number; local: boolean }

function Runden({ deck, seed, rounds, local }: Props) {
  const terms = useMemo(() => secretSequence(deck, seed), [deck, seed])
  const seconds = TASKS[deck].baustein.seconds
  const minutes = seconds / 60
  const watch = useStopwatch()
  const [index, setIndex] = useState(0)
  const [hits, setHits] = useState(0)
  const [results, setResults] = useState<number[]>([])
  const round = results.length
  const finished = round >= rounds
  const remaining = seconds * 1000 - watch.elapsedMs
  const [ended, setEnded] = useState(false)
  const done = ended || remaining <= 0
  const started = watch.running || watch.elapsedMs > 0
  const { running, stop } = watch

  useEffect(() => {
    if (!done || !running) return
    stop()
    beep()
    navigator.vibrate?.(400)
  }, [done, running, stop])

  const share = useEffectEvent(() =>
    sendLive(seed, { scores: finished ? results : [...results, hits], round, running, elapsed: watch.elapsedMs }),
  )
  const sharing = !local && (started || round > 0)
  useEffect(() => {
    if (!sharing) return
    share()
    if (!running) return
    const id = setInterval(() => share(), 5000)
    return () => clearInterval(id)
  }, [sharing, running, round, hits])

  const term = terms[index % terms.length]
  const nextTerm = (hit: boolean) => {
    if (hit) setHits(hits + 1)
    setIndex(index + 1)
  }
  const endEarly = () => {
    watch.stop()
    setEnded(true)
  }
  const resume = () => {
    setEnded(false)
    watch.start()
  }
  const closeRound = () => {
    if (local) saveLocalHits(seed, [...results, hits])
    setResults([...results, hits])
    setHits(0)
    setIndex(index + 1)
    setEnded(false)
    watch.reset()
  }

  return (
    <main className="mx-auto flex min-h-dvh max-w-md flex-col gap-4.5 px-6 py-7">
      <div className="flex items-center justify-between">
        <span className="text-[13px] font-semibold tracking-widest text-muted uppercase">
          {finished ? t('Ergebnis', 'Result', 'Résultat', 'Resultado') : t(`Nur für Erklärer ${round + 1} von ${rounds}`, `For explainer ${round + 1} of ${rounds} only`, `Réservé à la personne ${round + 1} sur ${rounds}`, `Solo para la persona ${round + 1} de ${rounds}`)}
        </span>
        {!finished && (
          <span className="flex items-baseline gap-3">
            {started && !done && <span className="text-[15px] font-semibold">{hits} {t('Treffer', 'correct', 'trouvés', 'aciertos')}</span>}
            <span className="font-display text-5xl leading-none font-extrabold text-gold tabular-nums">
              {formatClock(Math.ceil(Math.max(0, remaining) / 1000) * 1000)}
            </span>
          </span>
        )}
      </div>

      {finished && (
        <div className={`${card} text-center`}>
          <span className={eyebrow}>{t('Alle Treffer', 'All scores', 'Tous les scores', 'Todos los aciertos')}</span>
          <ol className="flex flex-col gap-3">
            {results.map((result, i) => (
              <li key={i} className="flex items-baseline justify-between gap-4 text-left">
                <span className="text-2xl font-semibold">{t('Erklärer', 'Explainer', 'Personne', 'Persona')} {i + 1}</span>
                <span className="font-display text-6xl leading-none font-extrabold">{result}</span>
              </li>
            ))}
          </ol>
          {local ? (
            <Link to="/" className={`${bigButton} flex items-center justify-center bg-ink text-text no-underline`}>
              {t('Zurück zum Spiel', 'Back to the game', 'Retour au jeu', 'Volver al juego')}
            </Link>
          ) : (
            <span className="text-[17px] leading-snug text-ink-soft">{t('Die Treffer stehen auch am Fernseher. Falls nicht, tragt sie dort ein.', 'The scores also show on the TV. If not, enter them there.', 'Les scores s’affichent aussi sur la télé. Sinon, entrez-les là-bas.', 'Los aciertos salen también en la tele. Si no, anotadlos allí.')}</span>
          )}
        </div>
      )}

      {!finished && !started && (
        <>
          <div className={card}>
            <span className={eyebrow}>{t(...TASKS[deck].title)}</span>
            <span className="font-display text-4xl leading-none font-extrabold">{t(`Erklärer ${round + 1}, bereit?`, `Explainer ${round + 1}, ready?`, `Personne ${round + 1}, c’est à toi ?`, `Persona ${round + 1}, ¿vamos?`)}</span>
            <p className="text-[17px] leading-snug text-ink-soft">
              {t(`Halte das Handy so, dass niemand mitliest. Du hast ${minutes} Minuten, die Uhr startet mit „Los“.`, `Hold the phone so nobody can peek. You have ${minutes} minutes, the clock starts when you tap “Go”.`, `Tiens le téléphone pour que personne ne lise. Tu as ${minutes} minutes, le chrono démarre avec « C’est parti ».`, `Sujeta el móvil de modo que nadie lo lea. Tienes ${minutes} minutos, el tiempo empieza con «¡Ya!».`)}
            </p>
          </div>
          <button type="button" onClick={watch.start} className={`${bigButton} bg-gold text-ink`}>
            {t('Los', 'Go', 'C’est parti', '¡Ya!')}
          </button>
        </>
      )}

      {!finished && started && !done && (
        <>
          <div className={card}>
            <span className={eyebrow}>{t('Erkläre', 'Explain', 'Fais deviner', 'Explica')}</span>
            <span className="font-display text-5xl leading-none font-extrabold break-words hyphens-auto" lang={getLang()}>
              {term.term}
            </span>
            {term.forbidden && (
              <>
                <span className={`${eyebrow} mt-2`}>{t('Nicht sagen', 'Don’t say', 'Mots interdits', 'No digas')}</span>
                <div className="flex flex-col gap-2">
                  {term.forbidden.map((word) => (
                    <span key={word} className="flex h-11 items-center rounded-xl bg-red px-4 text-lg font-semibold text-white">
                      {word}
                    </span>
                  ))}
                </div>
              </>
            )}
          </div>
          <button type="button" onClick={() => nextTerm(true)} className={`${bigButton} bg-green text-white`}>
            {t('Erraten – nächster', 'Got it – next', 'Trouvé – suivant', 'Acertada: siguiente')}
          </button>
          <button
            type="button"
            onClick={() => nextTerm(false)}
            className="h-13 cursor-pointer rounded-[14px] border-2 border-line text-[17px] font-semibold"
          >
            {t('Überspringen', 'Skip', 'Passer', 'Saltar')}
          </button>
          <button type="button" onClick={endEarly} className="min-h-11 cursor-pointer text-[15px] font-semibold text-muted underline">
            {round + 1 < rounds ? t('Vorzeitig beenden – neuer Spieler', 'End early – new player', 'Terminer – personne suivante', 'Terminar ya: siguiente persona') : t('Vorzeitig beenden', 'End early', 'Terminer', 'Terminar ya')}
          </button>
        </>
      )}

      {!finished && done && (
        <>
          <div className={`${card} items-center text-center`}>
            <span className={eyebrow}>{ended ? t('Runde beendet', 'Round over', 'Tour terminé', 'Ronda terminada') : t('Zeit um!', 'Time’s up!', 'Temps écoulé !', '¡Tiempo!')}</span>
            <span className="font-display text-[160px] leading-none font-extrabold">{hits}</span>
            <span className="font-display text-3xl font-extrabold">{t('Treffer', 'correct', 'trouvés', 'aciertos')}</span>
            <span className="mt-3 text-[17px] leading-snug text-ink-soft">{t('Halte das Handy hoch, damit alle es sehen.', 'Hold up the phone so everyone can see.', 'Montre le téléphone à tout le monde.', 'Levanta el móvil para que lo vean todos.')}</span>
          </div>
          <button type="button" onClick={closeRound} className={`${bigButton} bg-gold text-ink`}>
            {round + 1 < rounds ? t(`Neuer Spieler: Handy an Nr. ${round + 2}`, `New player: phone to no. ${round + 2}`, `Personne suivante : n° ${round + 2}`, `Siguiente persona: n.º ${round + 2}`) : t('Alle Treffer zeigen', 'Show all scores', 'Voir tous les scores', 'Ver todos los aciertos')}
          </button>
          {ended && (
            <button type="button" onClick={resume} className="h-13 cursor-pointer rounded-[14px] border-2 border-line text-[17px] font-semibold">
              {t('Doch weiterspielen', 'Keep playing after all', 'Continuer ce tour', 'Seguir con esta ronda')}
            </button>
          )}
        </>
      )}

      <span className="text-center text-[13px] leading-snug text-muted">
        {local ? t('Niemand außer dem Erklärer schaut aufs Handy', 'Only the explainer looks at the phone', 'Seule la personne qui fait deviner regarde le téléphone', 'Solo mira el móvil quien explica') : t('Zeit und Treffer erscheinen live am Fernseher', 'Time and score show live on the TV', 'Temps et score en direct sur la télé', 'Tiempo y aciertos en directo en la tele')}
      </span>
    </main>
  )
}
