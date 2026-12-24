import { t } from '../i18n'
import { regelGesperrt } from '../content/regeln'
import { stealOrder } from '../game/score'
import { Button } from '../ui/Button'
import type { DuellProps } from '../ui/DuellShell'
import { useHotkeys } from '../ui/useHotkeys'

export function Klau({ game, dispatch }: DuellProps) {
  const names = stealOrder(game).map((p) => p.name)
  const single = names.length === 1
  const all = names.join(t(' und ', ' and ', ' et ', ' y '))
  const done = () => dispatch({ type: 'stealDone' })
  const undo = () => dispatch({ type: 'undo' })
  useHotkeys({ ' ': done, enter: done, z: undo })

  return (
    <main className="flex min-h-dvh flex-col gap-6 px-5 py-6 md:px-14 md:py-10">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <span className="text-base font-semibold tracking-[0.12em] text-muted uppercase">{t('Duell entschieden · Klau-Zeit', 'Duel decided · Time to steal', 'Duel terminé · Au vol', 'Duelo decidido · A robar')}</span>
        <Button onClick={undo} className="min-h-12 rounded-full px-5 text-base">
          {t('Falsch eingetragen? Rückgängig', 'Wrong entry? Undo', 'Erreur de saisie ? Annuler', '¿Te has equivocado? Deshacer')}
        </Button>
      </div>
      <section className="flex grow flex-col justify-center gap-6 rounded-[28px] bg-red p-6 text-white md:p-12">
        <h1 className="font-display text-[clamp(2.5rem,7vw,5rem)] leading-none font-extrabold">
          {single ? t(`${all} darf klauen!`, `${all} may steal!`, `${all} peut voler !`, `¡${all} puede robar!`)
            : t(`${all} dürfen klauen!`, `${all} may steal!`, `${all} peuvent voler !`, `¡${all} pueden robar!`)}
        </h1>
        {!single && <p className="text-2xl font-semibold md:text-3xl">{t('Unentschieden, also nacheinander: ', 'A tie, so one after the other: ', 'Égalité, donc l’un après l’autre : ', 'Empate, así que por turnos: ')}{names.join(t(', dann ', ', then ', ', puis ', ', luego '))}</p>}
        <ol className="flex list-decimal flex-col gap-2 pl-8 text-xl leading-snug md:text-[28px]">
          <li>{t('Nimm dir ein Geschenk von irgendwem, das noch nicht gesperrt ist.', 'Take anyone’s gift that isn’t locked yet.', 'Prends à quelqu’un un cadeau qui n’est pas encore bloqué.', 'Coge de cualquier persona un regalo que aún no esté bloqueado.')}</li>
          <li>{t('Gib der Person dafür deins.', 'Give that person yours in return.', 'Donne-lui le tien en échange.', 'Dale el tuyo a cambio.')}</li>
          <li>{t('Mach mit dem dicken Stift einen Strich direkt aufs Papier des Geschenks, das du geklaut hast.', 'Use the thick pen to draw a line right on the paper of the gift you stole.', 'Avec le gros feutre, fais un trait directement sur le papier du cadeau que tu as volé.', 'Con el rotulador grueso, haz una raya directamente en el papel del regalo que has robado.')}</li>
        </ol>
        <p className="text-lg leading-snug md:text-xl">
          {t('Du magst deins? Dann behalte es einfach, ohne Strich.', 'Like yours? Then just keep it, no line.', 'Le tien te plaît ? Alors garde-le, sans trait.', '¿Te gusta el tuyo? Pues quédatelo, sin raya.')} {regelGesperrt(game.settings.stealLimit)}
        </p>
        <Button variant="white" onClick={done} className="self-start font-display text-[22px] font-extrabold">
          {t('Erledigt – weiter', 'Done – continue', 'C’est fait – continuer', 'Hecho: continuar')}
        </Button>
      </section>
    </main>
  )
}
