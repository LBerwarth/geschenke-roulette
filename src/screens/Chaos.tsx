import { t } from '../i18n'
import { useEffect, useMemo } from 'react'
import { CHAOS, CHAOS_HINWEIS } from '../content/chaos'
import { mulberry32, shuffle, subSeed } from '../game/rng'
import { Button } from '../ui/Button'
import type { DuellProps } from '../ui/DuellShell'
import { useHotkeys } from '../ui/useHotkeys'
import { beep, formatClock, useStopwatch } from '../ui/useStopwatch'

const EVERY_MS = 20_000

export function Chaos({ game, dispatch }: DuellProps) {
  const events = useMemo(() => shuffle(mulberry32(subSeed(game.seed, 9000)), CHAOS), [game.seed])
  const watch = useStopwatch()
  const totalMs = game.settings.finaleMin * 60_000
  const remaining = totalMs - watch.elapsedMs
  const done = remaining <= 0
  const started = watch.running || watch.elapsedMs > 0
  const index = Math.floor(Math.min(watch.elapsedMs, totalMs - 1) / EVERY_MS)
  const nextIn = formatClock(Math.ceil((EVERY_MS - (watch.elapsedMs % EVERY_MS)) / 1000) * 1000)
  const { running, stop } = watch

  useEffect(() => {
    if (done && running) stop()
  }, [done, running, stop])
  useEffect(() => {
    if (started) beep()
  }, [index, started, done])

  const toEnd = () => dispatch({ type: 'chaosDone' })
  const act = done ? toEnd : running ? watch.stop : watch.start
  useHotkeys({ ' ': act, z: started ? undefined : () => dispatch({ type: 'undo' }) })
  const past = [1, 2, 3].map((back) => index - back).filter((i) => i >= 0)

  return (
    <main className="flex min-h-dvh flex-col gap-6 bg-deep px-5 py-6 md:px-14 md:py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="text-base font-semibold tracking-[0.12em] text-muted uppercase">
          {t('Halbzeit · Chaos-Runde · alle gleichzeitig', 'Half-time · Chaos round · everyone at once', 'Mi-temps · Tour de chaos · tous en même temps', 'Media parte · Ronda de caos · todos a la vez')}
        </span>
        <div className="flex gap-3">
          {!started && (
            <Button onClick={() => dispatch({ type: 'undo' })} className="min-h-12 rounded-full px-5 text-base">
              {t('Letztes Duell rückgängig', 'Undo last duel', 'Annuler le dernier duel', 'Deshacer el último duelo')}
            </Button>
          )}
          <Button variant={done || !started ? 'gold' : 'outline'} onClick={act} className="min-h-12 rounded-full px-5 text-base">
            {done ? t('Weiter mit den Duellen', 'Back to the duels', 'Reprendre les duels', 'Seguir con los duelos') : running ? t('Pause', 'Pause', 'Pause', 'Pausa') : started ? t('Weiter', 'Resume', 'Reprendre', 'Seguir') : t('Chaos-Runde starten', 'Start chaos round', 'Lancer le tour de chaos', 'Empezar la ronda de caos')}
          </Button>
        </div>
      </div>
      <div className="flex flex-col items-center gap-1">
        <span className="font-display text-[clamp(4.5rem,18vw,7.5rem)] leading-none font-extrabold text-gold tabular-nums">
          {formatClock(Math.ceil(Math.max(0, remaining) / 1000) * 1000)}
        </span>
        <div className="h-2.5 w-full max-w-160 overflow-hidden rounded-full bg-surface">
          <div className="h-full bg-gold" style={{ width: `${Math.min(100, (watch.elapsedMs / totalMs) * 100)}%` }} />
        </div>
        <span className="mt-1.5 text-base text-muted">
          {done
            ? t('Zeit um! Alle behalten, was sie gerade halten. Weiter geht es mit den Duellen.', 'Time’s up! Everyone keeps what they’re holding. On with the duels.', 'Temps écoulé ! Chacun garde ce qu’il tient. Les duels reprennent.', '¡Tiempo! Cada persona se queda con lo que tiene. Seguimos con los duelos.')
            : t(`Nächstes Ereignis in ${nextIn}`, `Next event in ${nextIn}`, `Prochain événement dans ${nextIn}`, `Próximo evento en ${nextIn}`)}
        </span>
      </div>
      <div className="flex grow items-center gap-10 rounded-[28px] bg-cream px-6 py-6 md:px-12 md:py-10 text-ink">
        <div className="hidden size-35 shrink-0 items-center md:flex justify-center rounded-full bg-ink text-gold">
          <svg width="72" height="72" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M4 12h14" />
            <path d="M13 7l5 5-5 5" />
            <path d="M4 6h6M4 18h6" />
          </svg>
        </div>
        <div className="flex flex-col gap-3" aria-live="polite">
          <span className="text-lg font-semibold tracking-[0.12em] text-eyebrow uppercase">
            {started ? `${t('Ereignis', 'Event', 'Événement', 'Evento')} ${index + 1}` : t('Gleich geht es los', 'About to start', 'C’est bientôt parti', 'Empezamos enseguida')}
          </span>
          <h2 className="font-display text-[clamp(2.25rem,5vw,3.75rem)] leading-[1.05] font-extrabold">
            {started ? t(...events[index % events.length]) : t('Alle halten ihr Geschenk fest!', 'Everyone hold on to your gift!', 'Tenez bien vos cadeaux !', '¡Sujetad bien vuestro regalo!')}
          </h2>
          <p className="text-lg text-ink-soft md:text-2xl">
            {started ? t(...CHAOS_HINWEIS) : t('Jetzt wandern die Geschenke: Alle 20 Sekunden sagt die App, wer tauscht, klaut oder weitergibt. Niemand gibt sein Geschenk her, ohne ein anderes zu bekommen.', 'Now the gifts move around: every 20 seconds the app says who swaps, steals or passes on. Nobody gives up a gift without getting another one.', 'Les cadeaux circulent : toutes les 20 secondes, l’appli dit qui échange, vole ou fait passer. Personne ne donne son cadeau sans en recevoir un autre.', 'Ahora los regalos se mueven: cada 20 segundos la app dice quién cambia, roba o pasa el suyo. Nadie entrega su regalo sin recibir otro.')}
          </p>
        </div>
      </div>
      <div className="flex min-h-9 flex-wrap items-center gap-2.5">
        {past.length > 0 && <span className="text-[15px] font-semibold text-muted">{t('Vorher:', 'Before:', 'Avant :', 'Antes:')}</span>}
        {past.map((i) => (
          <span key={i} className="flex min-h-9 items-center rounded-full bg-surface px-3.5 text-[15px]">
            {t(...events[i % events.length])}
          </span>
        ))}
      </div>
    </main>
  )
}
