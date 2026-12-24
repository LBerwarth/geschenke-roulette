import { t } from '../i18n'
import type { Dispatch } from 'react'
import { cardFor } from '../content/karten'
import type { Action } from '../game/reducer'
import type { Game } from '../game/types'
import { Button } from '../ui/Button'
import { useHotkeys } from '../ui/useHotkeys'

export function Karten({ game, dispatch }: { game: Game; dispatch: Dispatch<Action> }) {
  const card = cardFor(game.seed, game.cardIndex)
  const player = game.players[game.cardIndex % game.players.length]
  const next = () => dispatch({ type: 'nextCard' })
  const turn = game.cardIndex + 1
  const count = game.players.length
  const last = turn >= count
  useHotkeys({ ' ': next, enter: next })

  return (
    <main className="flex min-h-dvh flex-col gap-7 px-5 py-6 md:px-14 md:py-10">
      <span className="text-base font-semibold tracking-[0.12em] text-muted uppercase">
        {t(`Phase 1 · Verteilen · Person ${turn} von ${count}`, `Phase 1 · Hand out · Person ${turn} of ${count}`, `Phase 1 · Distribution · Personne ${turn} sur ${count}`, `Fase 1 · Reparto · Persona ${turn} de ${count}`)}
      </span>
      <div className="flex grow flex-wrap items-center gap-6 md:gap-12">
        <div className="flex min-w-80 flex-1 flex-col gap-5">
          <span className="text-[22px] text-muted">{t('Am Zug', 'Your turn', 'À toi de jouer', 'Te toca')}</span>
          <div className="flex items-center gap-5">
            <span className="flex size-24 shrink-0 items-center justify-center rounded-full bg-gold font-display text-[44px] font-extrabold text-ink">
              {player.name[0].toUpperCase()}
            </span>
            <span className="font-display text-5xl leading-none md:text-7xl font-extrabold">{player.name}</span>
          </div>
          <p className="max-w-130 text-xl leading-snug text-muted">
            {t('Jede Person ist genau einmal dran und hat danach ein Geschenk.', 'Everyone gets exactly one turn and then has a gift.', 'Chaque personne joue exactement une fois et a ensuite un cadeau.', 'Cada persona juega exactamente una vez y ya tiene un regalo.')}
          </p>
          <p className="max-w-130 text-xl leading-snug text-muted">
            {t('Lies die Karte vor und mach, was darauf steht. Liegt nur noch ein Geschenk auf dem Tisch, gibt es dort keine Auswahl mehr.', 'Read the card aloud and do what it says. If only one gift is left on the table, there’s no choice there any more.', 'Lis la carte à voix haute et fais ce qui est écrit. S’il ne reste qu’un cadeau sur la table, il n’y a plus de choix.', 'Lee la carta en voz alta y haz lo que pone. Si solo queda un regalo en la mesa, ya no hay elección.')}
          </p>
        </div>
        <div className="flex min-h-[min(600px,70vh)] w-full flex-col gap-5 rounded-[28px] bg-red p-6 md:w-130 md:shrink-0 md:p-10 text-white shadow-[0_24px_60px_rgba(0,0,0,0.35)]">
          <div className="flex items-center justify-between">
            <span className="text-base font-semibold tracking-[0.12em] uppercase">{t('Ereignis', 'Event', 'Événement', 'Evento')}</span>
            <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
              <rect x="4" y="10" width="16" height="10" rx="1.5" />
              <path d="M3 7h18v3H3zM12 7v13M12 7c-1.500-3-5-2.500-3.500 0M12 7c1.500-3 5-2.500 3.500 0" />
            </svg>
          </div>
          <div className="flex grow flex-col justify-center gap-4">
            <h2 className="font-display text-[clamp(2.5rem,10vw,4rem)] leading-none font-extrabold">{t(...card.title)}</h2>
            <p className="text-xl leading-snug md:text-[26px]">{t(...card.text)}</p>
          </div>
          <Button variant="white" onClick={next} className="font-display text-[22px] font-extrabold">
            {last
              ? t('Weiter zu den Duellen', 'On to the duels', 'Place aux duels', 'Pasar a los duelos')
              : t('Erledigt – nächste Person', 'Done – next person', 'C’est fait – personne suivante', 'Hecho: siguiente persona')}
          </Button>
        </div>
      </div>
    </main>
  )
}
