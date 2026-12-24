import { getLang, t } from '../i18n'
import { useState } from 'react'
import { readLocalHits } from '../content/geheim'
import { subSeed } from '../game/rng'
import { Button } from '../ui/Button'
import { DuellShell, duelNames, type DuellProps } from '../ui/DuellShell'
import { QrCode } from '../ui/QrCode'

const isLocal = ['localhost', '127.0.0.1'].includes(location.hostname)

export function HandyRunde({ seconds, ...props }: DuellProps & { seconds: number }) {
  const { game, dispatch } = props
  const { duel, names } = duelNames(game)
  const seed = subSeed(game.seed, game.duels.length * 1000 + duel.contentIndex)
  const [hits, setHits] = useState(() => {
    const saved = readLocalHits(seed)
    return names.map((_, i) => saved[i] ?? 0)
  })

  const url = `${location.origin}/geheim?deck=${duel.taskId}&seed=${seed}&n=${names.length}&lang=${getLang()}`
  const best = Math.max(...hits)
  const winners = duel.players.filter((_, i) => hits[i] === best)
  const winnerNames = winners.map((id) => names[duel.players.indexOf(id)]).join(t(' und ', ' and ', ' et ', ' y '))
  const order = names.slice(1).join(t(' und dann an ', ' and then to ', ' puis à ', ' y luego a '))
  const minutes = seconds / 60
  const setHit = (i: number, value: number) =>
    setHits(hits.map((h, j) => (j === i ? Math.min(99, Math.max(0, value)) : h)))
  const stepper = 'flex size-12 cursor-pointer items-center justify-center rounded-full border-2 border-line text-2xl font-semibold'

  return (
    <DuellShell
      {...props}
      tag={t('Begriff nur am Handy', 'Word on the phone only', 'Mot sur le téléphone', 'Palabra solo en el móvil')}
      resultBar={
        <Button variant="gold" className="flex-1" disabled={best === 0} onClick={() => dispatch({ type: 'result', winners })}>
          {best === 0
            ? t('Erst die Treffer vom Handy eintragen', 'First enter the scores from the phone', 'Entre d’abord les scores du téléphone', 'Primero anota los aciertos del móvil')
            : winners.length > 1
              ? t(`Eintragen: ${winnerNames} gewinnen`, `Enter: ${winnerNames} win`, `Valider : ${winnerNames} gagnent`, `Anotar: ganan ${winnerNames}`)
              : t(`Eintragen: ${winnerNames} gewinnt`, `Enter: ${winnerNames} wins`, `Valider : ${winnerNames} gagne`, `Anotar: gana ${winnerNames}`)}
        </Button>
      }
    >
      <div className="flex min-w-80 flex-1 flex-col justify-center gap-3 rounded-[28px] bg-surface px-4 py-5 md:px-8 md:py-6">
        <span className="text-base font-semibold tracking-[0.12em] text-gold uppercase">
          {t(`Ratet mit! · ${minutes} Minuten pro Person`, `Guess along! · ${minutes} minutes per person`, `À vous de deviner ! · ${minutes} minutes par personne`, `¡Adivinad! · ${minutes} minutos por persona`)}
        </span>
        <p className="text-lg leading-snug text-muted">
          {t('Das Handy zählt Zeit und Treffer selbst und wird reihum weitergegeben. Am Ende zeigt es alle Treffer – hier eintragen.', 'The phone keeps time and score itself and gets passed around. At the end it shows all scores – enter them here.', 'Le téléphone compte le temps et les points tout seul et passe de main en main. À la fin, il affiche tous les scores : entre-les ici.', 'El móvil cuenta el tiempo y los aciertos y va pasando de mano en mano. Al final muestra todos los aciertos: anótalos aquí.')}
        </p>
        <ol className="flex flex-col gap-2">
          {names.map((name, i) => (
            <li key={i} className="flex items-center gap-2 rounded-2xl bg-bg px-3 py-1.5 md:gap-4 md:px-5">
              <span className="w-8 font-display text-2xl font-extrabold text-gold">{i + 1}.</span>
              <span className="grow text-2xl font-semibold">{name}</span>
              <button type="button" aria-label={t(`Treffer ${name} verringern`, `Decrease score for ${name}`, `Diminuer le score de ${name}`, `Restar un acierto a ${name}`)} onClick={() => setHit(i, hits[i] - 1)} className={stepper}>
                −
              </button>
              <input
                inputMode="numeric"
                aria-label={t(`Treffer ${name}`, `Score for ${name}`, `Score de ${name}`, `Aciertos de ${name}`)}
                placeholder="0"
                value={hits[i] || ''}
                onFocus={(e) => e.target.select()}
                onChange={(e) => setHit(i, Number(e.target.value.replace(/\D/g, '').slice(0, 2)))}
                className="h-12 w-16 rounded-xl border-2 border-line bg-surface text-center font-display text-3xl font-extrabold tabular-nums placeholder:text-muted"
              />
              <button type="button" aria-label={t(`Treffer ${name} erhöhen`, `Increase score for ${name}`, `Augmenter le score de ${name}`, `Sumar un acierto a ${name}`)} onClick={() => setHit(i, hits[i] + 1)} className={stepper}>
                +
              </button>
            </li>
          ))}
        </ol>
      </div>
      <div className="flex w-full flex-col md:w-72 md:shrink-0 items-center justify-center gap-2.5 rounded-[28px] bg-cream p-5 text-center text-ink">
        <span className="text-base font-semibold tracking-[0.12em] text-eyebrow uppercase">{t('Ein Handy für alle', 'One phone for everyone', 'Un téléphone pour tous', 'Un móvil para todos')}</span>
        <QrCode value={url} className="w-full max-w-52 rounded-xl" />
        <span className="text-[15px] leading-snug text-ink-soft">
          {t(`Einmal scannen, ${names[0]} beginnt. Danach geht das Handy an ${order}.`, `Scan once, ${names[0]} starts. Then the phone goes to ${order}.`, `Scannez une fois, ${names[0]} commence. Ensuite, le téléphone passe à ${order}.`, `Escanead una vez, empieza ${names[0]}. Después el móvil pasa a ${order}.`)}
        </span>
        <a
          href={`${url}&local=1`}
          className="flex min-h-12 items-center rounded-full bg-ink px-5 text-base font-semibold text-text no-underline"
        >
          {t('Kein zweites Handy? Hier öffnen', 'No second phone? Open here', 'Pas d’autre téléphone ? Ouvrir ici', '¿No hay otro móvil? Ábrelo aquí')}
        </a>
        {isLocal && (
          <span className="text-[13px] leading-snug text-eyebrow">
            {t('Lokale Adresse: Der Code funktioniert am Handy erst auf der veröffentlichten Seite.', 'Local address: the code only works on a phone once the site is published.', 'Adresse locale : le code ne fonctionne sur le téléphone que sur le site publié.', 'Dirección local: el código solo funciona en el móvil desde la web publicada.')}
          </span>
        )}
      </div>
    </DuellShell>
  )
}
