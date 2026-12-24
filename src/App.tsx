import { getLang, t } from './i18n'
import { useState } from 'react'
import { Analytics } from '@vercel/analytics/react'
import { BrowserRouter, Route, Routes } from 'react-router'
import { bonusDue, stealDue } from './game/reducer'
import { useGame } from './game/useGame'
import { Bestenliste } from './screens/Bestenliste'
import { Chaos } from './screens/Chaos'
import { Duell } from './screens/Duell'
import { Ende } from './screens/Ende'
import { Geheim } from './screens/Geheim'
import { Intro } from './screens/Intro'
import { Karten } from './screens/Karten'
import { Klau } from './screens/Klau'
import { Setup } from './screens/Setup'
import { Wichteln } from './screens/Wichteln'
import { Wunsch } from './screens/Wunsch'
import { Button } from './ui/Button'

const INTRO_SEEN = 'geschenke-roulette-intro'

function readFlag(key: string) {
  try {
    return localStorage.getItem(key) !== null
  } catch {
    return false
  }
}

function writeFlag(key: string) {
  try {
    localStorage.setItem(key, '1')
  } catch {
    // ohne Speicher erscheint die Einführung beim nächsten Besuch erneut
  }
}

function Organizer() {
  const [game, dispatch] = useGame()
  const [, setLang] = useState(getLang)
  const [intro, setIntro] = useState(() => game.phase === 'setup' && !readFlag(INTRO_SEEN))
  const props = { game, dispatch }
  const onLang = () => setLang(getLang())
  const closeIntro = () => {
    writeFlag(INTRO_SEEN)
    setIntro(false)
  }
  if (intro) return <Intro stealLimit={game.settings.stealLimit} onLang={onLang} onDone={closeIntro} />
  if (game.phase === 'setup') return <Setup {...props} onLang={onLang} onAbout={() => setIntro(true)} />
  if (game.phase === 'end') return <Ende {...props} />
  return (
    <div className="flex min-h-dvh flex-col [&>main]:min-h-0 [&>main]:grow">
      {game.phase === 'cards' ? (
        <Karten {...props} />
      ) : stealDue(game) ? (
        <Klau {...props} />
      ) : bonusDue(game) ? (
        <Bestenliste {...props} />
      ) : game.phase === 'duels' ? (
        <Duell {...props} />
      ) : game.phase === 'wish' ? (
        <Wunsch {...props} />
      ) : (
        <Chaos {...props} />
      )}
      <Abbruch onAbort={() => dispatch({ type: 'reset' })} />
    </div>
  )
}

function Abbruch({ onAbort }: { onAbort: () => void }) {
  const [asking, setAsking] = useState(false)
  const small = 'min-h-11 rounded-full px-4.5 text-[15px]'
  return (
    <footer className="flex flex-wrap items-center justify-end gap-3 px-5 pb-5 md:px-14">
      {asking ? (
        <>
          <span role="alert" className="text-[15px] text-muted">
            {t('Spiel wirklich abbrechen? Punkte und Spielstand gehen verloren, Namen und Regeln bleiben.', 'Really quit the game? Points and progress will be lost, names and rules stay.', 'Vraiment arrêter la partie ? Les points et la progression seront perdus, les noms et les règles restent.', '¿Seguro que quieres terminar la partida? Se perderán los puntos y el progreso; los nombres y las reglas se conservan.')}
          </span>
          <Button variant="white" className={small} onClick={onAbort}>
            {t('Ja, abbrechen', 'Yes, quit', 'Oui, arrêter', 'Sí, terminar')}
          </Button>
          <Button className={small} onClick={() => setAsking(false)}>
            {t('Weiterspielen', 'Keep playing', 'Continuer à jouer', 'Seguir jugando')}
          </Button>
        </>
      ) : (
        <Button className={`${small} border-transparent text-muted`} onClick={() => setAsking(true)}>
          {t('Spiel abbrechen', 'Quit game', 'Arrêter la partie', 'Terminar partida')}
        </Button>
      )}
    </footer>
  )
}

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Organizer />} />
        <Route path="/geheim" element={<Geheim />} />
        <Route path="/wichteln" element={<Wichteln />} />
      </Routes>
      <Analytics />
    </BrowserRouter>
  )
}
