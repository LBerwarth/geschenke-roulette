import { regelGesperrt } from '../content/regeln'
import { stealOrder } from '../game/score'
import { Button } from '../ui/Button'
import type { DuellProps } from '../ui/DuellShell'
import { useHotkeys } from '../ui/useHotkeys'

export function Klau({ game, dispatch }: DuellProps) {
  const names = stealOrder(game).map((p) => p.name)
  const single = names.length === 1
  const done = () => dispatch({ type: 'stealDone' })
  const undo = () => dispatch({ type: 'undo' })
  useHotkeys({ ' ': done, enter: done, z: undo })

  return (
    <main className="flex min-h-dvh flex-col gap-6 px-5 py-6 md:px-14 md:py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="text-base font-semibold tracking-[0.12em] text-muted uppercase">Duell entschieden · Klau-Zeit</span>
        <Button onClick={undo} className="min-h-12 rounded-full px-5 text-base">
          Falsch eingetragen? Rückgängig
        </Button>
      </div>
      <section className="flex grow flex-col justify-center gap-6 rounded-[28px] bg-red p-6 text-white md:p-12">
        <h1 className="font-display text-[clamp(2.5rem,7vw,5rem)] leading-none font-extrabold">
          {single ? `${names[0]} darf klauen!` : `${names.join(' und ')} dürfen klauen!`}
        </h1>
        {!single && <p className="text-2xl font-semibold md:text-3xl">Unentschieden, also nacheinander: {names.join(', dann ')}</p>}
        <ol className="flex list-decimal flex-col gap-2 pl-8 text-xl leading-snug md:text-[28px]">
          <li>Nimm dir ein Geschenk von irgendwem, das noch nicht gesperrt ist.</li>
          <li>Gib der Person dafür deins.</li>
          <li>Mach mit dem dicken Stift einen Strich direkt aufs Papier des Geschenks, das du geklaut hast.</li>
        </ol>
        <p className="text-lg leading-snug md:text-xl">
          Du magst deins? Dann behalte es einfach, ohne Strich. {regelGesperrt(game.settings.stealLimit)}
        </p>
        <Button variant="white" onClick={done} className="self-start font-display text-[22px] font-extrabold">
          Erledigt – weiter
        </Button>
      </section>
    </main>
  )
}
