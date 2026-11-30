import { useState } from 'react'
import { Link, useSearchParams } from 'react-router'
import { decodeWichtel, derangement, encodeWichtel, type Push, type Wichtel } from '../game/wichteln'
import { Button } from '../ui/Button'

const LAST_LINK = 'wichteln-link'
const VAPID_PUBLIC = 'BPGPonUResQ3Ridrjoku6NuVa4v-iKnY0uY7X1fLpLCVSAnZ8gKhoPihBw_QgHzaikPOO32XEj7TxD6obAXpI_E'
const MIN = 3

function load(key: string) {
  try {
    return localStorage.getItem(key)
  } catch {
    return null
  }
}

function save(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    // ohne Speicher muss man beim nächsten Öffnen neu auswählen
  }
}

async function subscribe(): Promise<Push | undefined> {
  try {
    const reg = await navigator.serviceWorker?.getRegistration()
    if (!reg?.pushManager || (await Notification.requestPermission()) !== 'granted') return undefined
    const { endpoint, keys } = (await reg.pushManager.subscribe({ userVisibleOnly: true, applicationServerKey: VAPID_PUBLIC })).toJSON()
    return endpoint && keys?.p256dh && keys.auth ? { endpoint, keys: { p256dh: keys.p256dh, auth: keys.auth } } : undefined
  } catch {
    return undefined
  }
}

const shell = 'mx-auto flex min-h-dvh max-w-xl flex-col gap-6 px-5 py-8'
const eyebrow = 'text-base font-semibold tracking-[0.12em] text-muted uppercase'
const title = 'font-display text-[clamp(2.25rem,8vw,3.5rem)] leading-none font-extrabold'
const field = 'h-14 rounded-[14px] bg-surface px-4 text-xl font-medium placeholder:text-muted/60'

export function Wichteln() {
  const [params] = useSearchParams()
  const code = params.get('d')
  if (code === null) return <Erstellen />
  const wichtel = decodeWichtel(code)
  if (!wichtel)
    return (
      <main className="flex min-h-dvh items-center justify-center p-6 text-center text-xl">
        Dieser Link ist unvollständig. Lass ihn dir noch einmal schicken.
      </main>
    )
  return <Ziehen code={code} wichtel={wichtel} />
}

function Erstellen() {
  const [names, setNames] = useState(['', '', '', ''])
  const [budget, setBudget] = useState('')
  const [link, setLink] = useState(() => load(LAST_LINK))
  const [copied, setCopied] = useState(false)

  const list = names.map((n) => n.trim()).filter(Boolean)
  const duplicate = new Set(list.map((n) => n.toLowerCase())).size !== list.length
  const ready = list.length >= MIN && !duplicate

  const create = async () => {
    const push = await subscribe()
    const url = `${location.origin}/wichteln?d=${encodeWichtel({ names: list, targets: derangement(list.length), budget: budget.trim(), push })}`
    save(LAST_LINK, url)
    setLink(url)
    setCopied(false)
  }

  if (link) {
    const notified = !!decodeWichtel(new URL(link).searchParams.get('d') ?? '')?.push
    const copy = async () => {
      await navigator.clipboard.writeText(link)
      setCopied(true)
    }
    return (
      <main className={shell}>
        <span className={eyebrow}>Wichteln</span>
        <h1 className={title}>Link ist fertig</h1>
        <p className="text-xl leading-snug">
          Schick den Link an alle. Jede Person wählt ihren Namen und zieht, wen sie beschenkt. Du siehst die Zuteilung
          nicht – auch du ziehst einfach selbst über den Link.
        </p>
        <p className="text-lg leading-snug text-muted">
          {notified
            ? 'Du bekommst eine Benachrichtigung, sobald jemand gezogen hat.'
            : 'Benachrichtigungen sind aus. Auf dem iPhone gehen sie nur, wenn das Roulette auf dem Home-Bildschirm liegt – öffne es dort und erstelle die Ziehung neu.'}
        </p>
        <p className="rounded-[14px] bg-surface p-4 text-base break-all text-muted">{link}</p>
        <div className="flex flex-wrap gap-3">
          {'share' in navigator && (
            <Button variant="gold" onClick={() => navigator.share({ title: 'Wichteln', url: link }).catch(() => {})}>
              Teilen
            </Button>
          )}
          <Button variant={'share' in navigator ? 'outline' : 'gold'} onClick={copy}>
            {copied ? 'Kopiert' : 'Link kopieren'}
          </Button>
        </div>
        <button type="button" className="mt-6 min-h-11 cursor-pointer self-start text-left text-base text-muted underline" onClick={() => setLink(null)}>
          Neue Ziehung erstellen (alter Link gilt dann nicht mehr)
        </button>
        <Link to="/" className="text-base text-muted underline">
          Zurück zum Geschenke-Roulette
        </Link>
      </main>
    )
  }

  return (
    <main className={shell}>
      <span className={eyebrow}>Wichteln</span>
      <h1 className={title}>Wer macht mit?</h1>
      <div className="flex flex-col gap-3">
        {names.map((name, i) => (
          <div key={i} className="flex gap-2">
            <input
              value={name}
              onChange={(e) => setNames(names.map((n, j) => (j === i ? e.target.value : n)))}
              aria-label={`Name ${i + 1}`}
              placeholder={`Name ${i + 1}`}
              maxLength={24}
              className={`${field} min-w-0 grow`}
            />
            <button
              type="button"
              onClick={() => setNames(names.filter((_, j) => j !== i))}
              aria-label={`Name ${i + 1} entfernen`}
              className="flex size-14 shrink-0 cursor-pointer items-center justify-center rounded-full text-muted"
            >
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M6 6l12 12M18 6L6 18" />
              </svg>
            </button>
          </div>
        ))}
        <button
          type="button"
          onClick={() => setNames([...names, ''])}
          className="flex h-12 cursor-pointer items-center gap-2.5 self-start rounded-xl border-2 border-dashed border-[#4A7A5E] px-5 text-[17px] font-medium"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
            <path d="M12 5v14M5 12h14" />
          </svg>
          Person hinzufügen
        </button>
      </div>
      <label className="flex flex-col gap-2">
        <span className="text-lg font-medium">Budget (optional)</span>
        <input value={budget} onChange={(e) => setBudget(e.target.value)} placeholder="z. B. 20 €" maxLength={30} className={field} />
      </label>
      {list.length < MIN && <p className="text-base text-muted">Trag mindestens {MIN} Namen ein.</p>}
      {duplicate && <p className="text-base text-muted">Jeder Name darf nur einmal vorkommen.</p>}
      <Button variant="gold" disabled={!ready} onClick={create} className="h-16 font-display text-2xl font-extrabold">
        Link erstellen
      </Button>
    </main>
  )
}

function Ziehen({ code, wichtel }: { code: string; wichtel: Wichtel }) {
  const key = `wichteln-ich-${code}`
  const [me, setMe] = useState<number | null>(() => {
    const stored = Number(load(key) ?? NaN)
    return Number.isInteger(stored) && stored < wichtel.names.length ? stored : null
  })
  const [drawn, setDrawn] = useState(me !== null)

  if (me === null)
    return (
      <main className={shell}>
        <span className={eyebrow}>Wichteln</span>
        <h1 className={title}>Wer bist du?</h1>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          {wichtel.names.map((name, i) => (
            <Button key={name} onClick={() => setMe(i)} className="text-left text-xl">
              {name}
            </Button>
          ))}
        </div>
      </main>
    )

  const draw = () => {
    save(key, String(me))
    setDrawn(true)
    if (wichtel.push)
      fetch('/api/wichteln', { method: 'POST', body: JSON.stringify({ push: wichtel.push, name: wichtel.names[me] }) }).catch(() => {})
  }

  return (
    <main className={shell}>
      <span className={eyebrow}>Wichteln · {wichtel.names[me]}</span>
      {drawn ? (
        <div className="flex flex-col gap-4 rounded-3xl bg-cream px-6 py-8 text-ink">
          <span className="text-sm font-semibold tracking-widest text-eyebrow uppercase">Du beschenkst</span>
          <span className="font-display text-[clamp(2.5rem,12vw,4.5rem)] leading-none font-extrabold break-words">
            {wichtel.names[wichtel.targets[me]]}
          </span>
          {wichtel.budget && <span className="text-xl text-ink-soft">Budget: {wichtel.budget}</span>}
          <span className="text-base text-ink-soft">Psst – nicht verraten. Der Link merkt sich deine Ziehung.</span>
        </div>
      ) : (
        <>
          <h1 className={title}>Hallo {wichtel.names[me]}!</h1>
          {wichtel.budget && <p className="text-xl">Budget: {wichtel.budget}</p>}
          <Button variant="gold" onClick={draw} className="h-18 font-display text-2xl font-extrabold">
            Namen ziehen
          </Button>
        </>
      )}
      <button
        type="button"
        className="min-h-11 cursor-pointer self-start text-left text-base text-muted underline"
        onClick={() => {
          setMe(null)
          setDrawn(false)
        }}
      >
        Nicht {wichtel.names[me]}? Andere Person wählen
      </button>
    </main>
  )
}
