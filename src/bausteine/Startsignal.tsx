import { t, type Text } from '../i18n'
import { useEffect, useState } from 'react'
import { Button } from '../ui/Button'
import { DuellShell, type DuellProps } from '../ui/DuellShell'
import { useHotkeys } from '../ui/useHotkeys'

type Signal = { state: 'idle' } | { state: 'waiting'; delayMs: number } | { state: 'go' }

const LOOK = {
  idle: { bg: 'bg-surface text-muted', text: ['Bereit?', 'Ready?', 'Prêts ?', '¿Listos?'] as Text },
  waiting: { bg: 'bg-red text-white', text: ['Warten …', 'Wait …', 'Attendez…', 'Esperad…'] as Text },
  go: { bg: 'bg-green text-white', text: ['Los!', 'Go!', 'Partez !', '¡Ya!'] as Text },
}

export function Startsignal({ rounds, ...props }: DuellProps & { rounds: number }) {
  const [signal, setSignal] = useState<Signal>({ state: 'idle' })
  const [round, setRound] = useState(0)

  useEffect(() => {
    if (signal.state !== 'waiting') return
    const id = setTimeout(() => setSignal({ state: 'go' }), signal.delayMs)
    return () => clearTimeout(id)
  }, [signal])

  const act = () => {
    if (signal.state === 'waiting') return setSignal({ state: 'idle' })
    setRound(signal.state === 'idle' && round > 0 ? round : round + 1)
    setSignal({ state: 'waiting', delayMs: 2000 + Math.random() * 4000 })
  }
  useHotkeys({ ' ': act })

  const label =
    signal.state === 'waiting' ? t('Abbrechen (Frühstart)', 'Cancel (false start)', 'Annuler (faux départ)', 'Cancelar (salida nula)') : round === 0 ? t('Start', 'Start', 'Démarrer', 'Empezar') : rounds > 1 ? t('Nächste Runde', 'Next round', 'Manche suivante', 'Siguiente ronda') : t('Nochmal', 'Again', 'Encore', 'Otra vez')

  return (
    <DuellShell {...props} tag={t('Startsignal', 'Start signal', 'Signal de départ', 'Señal de salida')} action={<Button onClick={act}>{label}</Button>}>
      <div className={`flex w-full flex-col items-center justify-center gap-2.5 rounded-[28px] p-7 text-center ${LOOK[signal.state].bg}`}>
        {rounds > 1 && round > 0 && (
          <span className="text-[17px] font-semibold">
            {t(`Runde ${round} · Best of ${rounds}`, `Round ${round} · Best of ${rounds}`, `Manche ${round} · sur ${rounds}`, `Ronda ${round} · al mejor de ${rounds}`)}
          </span>
        )}
        <span role="status" className="font-display text-[clamp(2.75rem,14vw,9.5rem)] leading-none font-extrabold">
          {t(...LOOK[signal.state].text)}
        </span>
      </div>
    </DuellShell>
  )
}
