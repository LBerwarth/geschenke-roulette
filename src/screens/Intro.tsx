import { t } from '../i18n'
import { regelEins, regelGesperrt, regelKlauen, regelTauschen } from '../content/regeln'
import { Button } from '../ui/Button'
import { Sprache } from '../ui/Sprache'
import { useHotkeys } from '../ui/useHotkeys'

const steps = () => [
  { title: t('Verteilen', 'Hand out', 'Distribution', 'Reparto'), text: t('Alle Geschenke liegen auf dem Tisch. Jede Person zieht genau eine Karte und hat danach ein Geschenk.', 'All gifts are on the table. Each person draws exactly one card and then has a gift.', 'Tous les cadeaux sont sur la table. Chaque personne tire exactement une carte et a ensuite un cadeau.', 'Todos los regalos están en la mesa. Cada persona saca exactamente una carta y ya tiene un regalo.') },
  {
    title: t('Duelle', 'Duels', 'Duels', 'Duelos'),
    text: t('Die App lost Spieler und kleine Aufgaben aus. Wer gewinnt, darf klauen. Zwischendurch gibt es Bonus-Ereignisse und zur Halbzeit eine kurze Chaos-Runde.', 'The app draws players and small challenges at random. The winner may steal. Along the way there are bonus events and a short chaos round at half-time.', 'L’appli tire au sort les joueurs et de petits défis. Qui gagne peut voler. En cours de route : des événements bonus et, à la mi-temps, un court tour de chaos.', 'La app sortea quién juega y pequeños retos. Quien gana puede robar. Por el camino hay eventos extra y, a mitad de partida, una breve ronda de caos.'),
  },
  { title: t('Wunschrunde', 'Wish round', 'Tour des vœux', 'Ronda de deseos'), text: t('Die Besten wählen zum Schluss ihr Wunschgeschenk. Erst danach wird ausgepackt.', 'At the end, the best players choose the gift they want. Only then do you unwrap.', 'À la fin, les meilleurs choisissent le cadeau de leurs rêves. On ne déballe qu’après.', 'Al final, los mejores eligen el regalo que quieren. Solo después se abren.') },
]

type Props = { stealLimit: number; onLang: () => void; onDone: () => void }

export function Intro({ stealLimit, onLang, onDone }: Props) {
  useHotkeys({ ' ': onDone, enter: onDone })
  return (
    <main className="flex min-h-dvh flex-col justify-center gap-8 px-5 py-6 md:px-14 md:py-12">
      <header className="flex flex-col gap-3">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <span className="text-base font-semibold tracking-[0.12em] text-muted uppercase">{t('Willkommen', 'Welcome', 'Bienvenue', 'Bienvenida')}</span>
          <Sprache onChange={onLang} />
        </div>
        <h1 className="font-display text-[clamp(3rem,7vw,5rem)] leading-none font-extrabold">{t('Geschenke-Roulette', 'Gift Roulette', 'Roulette des cadeaux', 'Ruleta de regalos')}</h1>
        <p className="max-w-225 text-2xl leading-snug">
          {t('Ein Geschenke-Spiel für Weihnachten mit Familie oder Freunden. Alle bringen ein verpacktes Geschenk mit – und statt sie einfach zu verteilen, wird darum gespielt: gezogen, geklaut, getauscht und gehandelt.', 'A gift game for Christmas with family or friends. Everyone brings a wrapped gift – and instead of just handing them out, you play for them: drawing, stealing, swapping and trading.', 'Un jeu de cadeaux pour Noël en famille ou entre amis. Tout le monde apporte un cadeau emballé – et au lieu de simplement les distribuer, on joue pour les gagner : on tire, on vole, on échange et on négocie.', 'Un juego de regalos para Navidad con la familia o los amigos. Cada persona trae un regalo envuelto y, en lugar de repartirlos sin más, os los jugáis: se sacan cartas, se roba, se cambia y se negocia.')}
        </p>
        <p className="max-w-225 text-xl leading-snug text-muted">
          {t('Wer am Ende welches Geschenk hat, ist halb so wichtig. Es geht um einen schönen gemeinsamen Abend, an dem alle mitmachen und viel gelacht wird.', 'Who ends up with which gift hardly matters. It’s about a lovely evening together where everyone joins in and has a good laugh.', 'Peu importe qui repart avec quel cadeau. Le but, c’est de passer une belle soirée ensemble, où tout le monde participe et rit beaucoup.', 'Qué regalo se lleva cada cual es lo de menos. Se trata de pasar una buena noche juntos, en la que todo el mundo participe y se ría mucho.')}
        </p>
      </header>
      <ol className="grid gap-4 md:grid-cols-3">
        {steps().map((step, i) => (
          <li key={step.title} className="flex flex-col gap-2 rounded-3xl bg-surface p-7">
            <span className="font-display text-4xl font-extrabold text-gold">{i + 1}</span>
            <h2 className="font-display text-3xl font-extrabold">{step.title}</h2>
            <p className="text-lg leading-snug text-muted">{step.text}</p>
          </li>
        ))}
      </ol>
      <section className="flex max-w-225 flex-col gap-2">
        <h2 className="font-display text-3xl font-extrabold">{t('Die Regeln', 'The rules', 'Les règles', 'Las reglas')}</h2>
        <ul className="flex list-disc flex-col gap-1.5 pl-6 text-xl leading-snug">
          {[regelEins(), regelKlauen(), regelTauschen(), regelGesperrt(stealLimit)].map((rule) => (
            <li key={rule}>{rule}</li>
          ))}
        </ul>
      </section>
      <p className="max-w-225 text-lg leading-snug text-muted">
        {t('Die App läuft auf dem Fernseher und zeigt nur an, gespielt wird im Raum. Eine Person bedient sie, alle anderen brauchen nichts. Namen und Spielstand bleiben auf diesem Gerät.', 'The app runs on the TV and only displays things, the game happens in the room. One person operates it, nobody else needs anything. Names and progress stay on this device.', 'L’appli tourne sur la télé et sert d’affichage, le jeu se passe dans la pièce. Une personne la contrôle, les autres n’ont besoin de rien. Les noms et la partie restent sur cet appareil.', 'La app se ve en la tele y solo muestra cosas; se juega en la habitación. Una persona la maneja, el resto no necesita nada. Los nombres y la partida se quedan en este dispositivo.')}
      </p>
      <Button variant="gold" onClick={onDone} className="h-16 self-start font-display text-2xl font-extrabold">
        {t('Verstanden – Spiel einrichten', 'Got it – set up the game', 'Compris – préparer la partie', 'Entendido: preparar la partida')}
      </Button>
    </main>
  )
}
