import { getLang, t } from '../i18n'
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
        {t('Dieser Link ist unvollständig. Lass ihn dir noch einmal schicken.', 'This link is incomplete. Ask for it to be sent again.', 'Ce lien est incomplet. Demande qu’on te le renvoie.', 'Este enlace está incompleto. Pide que te lo envíen otra vez.')}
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
    const url = `${location.origin}/wichteln?lang=${getLang()}&d=${encodeWichtel({ names: list, targets: derangement(list.length), budget: budget.trim(), push })}`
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
        <span className={eyebrow}>{t('Wichteln', 'Secret Santa', 'Père Noël secret', 'Amigo invisible')}</span>
        <h1 className={title}>{t('Link ist fertig', 'Link is ready', 'Le lien est prêt', 'El enlace está listo')}</h1>
        <p className="text-xl leading-snug">
          {t('Schick den Link an alle. Jede Person wählt ihren Namen und zieht, wen sie beschenkt. Du siehst die Zuteilung nicht – auch du ziehst einfach selbst über den Link.', 'Send the link to everyone. Each person picks their own name and draws who they give a gift to. You can’t see the results – just draw via the link yourself too.', 'Envoie le lien à tout le monde. Chaque personne choisit son nom et tire au sort à qui elle offre un cadeau. Tu ne vois pas le résultat : toi aussi, tu tires au sort avec le lien.', 'Envía el enlace a todo el mundo. Cada persona elige su nombre y saca a quién le hace el regalo. Tú no ves el resultado: también sacas tu nombre con el enlace.')}
        </p>
        <p className="text-lg leading-snug text-muted">
          {notified
            ? t('Du bekommst eine Benachrichtigung, sobald jemand gezogen hat.', 'You’ll get a notification as soon as someone has drawn.', 'Tu recevras une notification dès que quelqu’un aura tiré au sort.', 'Recibirás un aviso en cuanto alguien saque un nombre.')
            : t('Benachrichtigungen sind aus. Auf dem iPhone gehen sie nur, wenn das Roulette auf dem Home-Bildschirm liegt – öffne es dort und erstelle die Ziehung neu.', 'Notifications are off. On iPhone they only work if the app is on your home screen – open it there and create the draw again.', 'Les notifications sont désactivées. Sur iPhone, elles ne marchent que si l’appli est sur l’écran d’accueil : ouvre-la là et recrée le tirage.', 'Los avisos están desactivados. En el iPhone solo funcionan si la app está en la pantalla de inicio: ábrela ahí y crea el sorteo de nuevo.')}
        </p>
        <p className="rounded-[14px] bg-surface p-4 text-base break-all text-muted">{link}</p>
        <div className="flex flex-wrap gap-3">
          {'share' in navigator && (
            <Button variant="gold" onClick={() => navigator.share({ title: t('Wichteln', 'Secret Santa', 'Père Noël secret', 'Amigo invisible'), url: link }).catch(() => {})}>
              {t('Teilen', 'Share', 'Partager', 'Compartir')}
            </Button>
          )}
          <Button variant={'share' in navigator ? 'outline' : 'gold'} onClick={copy}>
            {copied ? t('Kopiert', 'Copied', 'Copié', 'Copiado') : t('Link kopieren', 'Copy link', 'Copier le lien', 'Copiar enlace')}
          </Button>
        </div>
        <button type="button" className="mt-6 min-h-11 cursor-pointer self-start text-left text-base text-muted underline" onClick={() => setLink(null)}>
          {t('Neue Ziehung erstellen (alter Link gilt dann nicht mehr)', 'Create a new draw (don’t use the old link after that)', 'Créer un nouveau tirage (n’utilisez plus l’ancien lien)', 'Crear otro sorteo (no uséis más el enlace anterior)')}
        </button>
        <Link to="/" className="text-base text-muted underline">
          {t('Zurück zum Geschenke-Roulette', 'Back to Gift Roulette', 'Retour à la Roulette des cadeaux', 'Volver a la Ruleta de regalos')}
        </Link>
      </main>
    )
  }

  return (
    <main className={shell}>
      <span className={eyebrow}>{t('Wichteln', 'Secret Santa', 'Père Noël secret', 'Amigo invisible')}</span>
      <h1 className={title}>{t('Wer macht mit?', 'Who’s joining in?', 'Qui participe ?', '¿Quién participa?')}</h1>
      <div className="flex flex-col gap-3">
        {names.map((name, i) => (
          <div key={i} className="flex gap-2">
            <input
              value={name}
              onChange={(e) => setNames(names.map((n, j) => (j === i ? e.target.value : n)))}
              aria-label={t(`Name ${i + 1}`, `Name ${i + 1}`, `Nom ${i + 1}`, `Nombre ${i + 1}`)}
              placeholder={t(`Name ${i + 1}`, `Name ${i + 1}`, `Nom ${i + 1}`, `Nombre ${i + 1}`)}
              maxLength={24}
              className={`${field} min-w-0 grow`}
            />
            <button
              type="button"
              onClick={() => setNames(names.filter((_, j) => j !== i))}
              aria-label={t(`Name ${i + 1} entfernen`, `Remove name ${i + 1}`, `Retirer le nom ${i + 1}`, `Quitar el nombre ${i + 1}`)}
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
          {t('Person hinzufügen', 'Add person', 'Ajouter une personne', 'Añadir persona')}
        </button>
      </div>
      <label className="flex flex-col gap-2">
        <span className="text-lg font-medium">{t('Budget (optional)', 'Budget (optional)', 'Budget (facultatif)', 'Presupuesto (opcional)')}</span>
        <input value={budget} onChange={(e) => setBudget(e.target.value)} placeholder={t('z. B. 20 €', 'e.g. €20', 'p. ex. 20 €', 'p. ej. 20 €')} maxLength={30} className={field} />
      </label>
      {list.length < MIN && <p className="text-base text-muted">{t(`Trag mindestens ${MIN} Namen ein.`, `Enter at least ${MIN} names.`, `Entre au moins ${MIN} noms.`, `Escribe al menos ${MIN} nombres.`)}</p>}
      {duplicate && <p className="text-base text-muted">{t('Jeder Name darf nur einmal vorkommen.', 'Each name can only appear once.', 'Chaque nom ne peut apparaître qu’une fois.', 'Cada nombre solo puede aparecer una vez.')}</p>}
      <Button variant="gold" disabled={!ready} onClick={create} className="h-16 font-display text-2xl font-extrabold">
        {t('Link erstellen', 'Create link', 'Créer le lien', 'Crear enlace')}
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
        <span className={eyebrow}>{t('Wichteln', 'Secret Santa', 'Père Noël secret', 'Amigo invisible')}</span>
        <h1 className={title}>{t('Wer bist du?', 'Who are you?', 'Qui es-tu ?', '¿Quién eres?')}</h1>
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
      fetch('/api/wichteln', { method: 'POST', body: JSON.stringify({ push: wichtel.push, name: wichtel.names[me], lang: getLang() }) }).catch(() => {})
  }

  return (
    <main className={shell}>
      <span className={eyebrow}>{t('Wichteln', 'Secret Santa', 'Père Noël secret', 'Amigo invisible')} · {wichtel.names[me]}</span>
      {drawn ? (
        <div className="flex flex-col gap-4 rounded-3xl bg-cream px-6 py-8 text-ink">
          <span className="text-sm font-semibold tracking-widest text-eyebrow uppercase">{t('Du beschenkst', 'You’re giving a gift to', 'Tu offres un cadeau à', 'Le regalas a')}</span>
          <span className="font-display text-[clamp(2.5rem,12vw,4.5rem)] leading-none font-extrabold break-words">
            {wichtel.names[wichtel.targets[me]]}
          </span>
          {wichtel.budget && <span className="text-xl text-ink-soft">{t('Budget', 'Budget', 'Budget', 'Presupuesto')}: {wichtel.budget}</span>}
          <span className="text-base text-ink-soft">{t('Psst – nicht verraten. Der Link merkt sich deine Ziehung.', 'Shh – don’t tell. The link remembers your draw.', 'Chut, ne dis rien. Le lien se souvient de ton tirage.', 'Chis, no lo cuentes. El enlace recuerda tu sorteo.')}</span>
        </div>
      ) : (
        <>
          <h1 className={title}>{t(`Hallo ${wichtel.names[me]}!`, `Hello ${wichtel.names[me]}!`, `Bonjour ${wichtel.names[me]} !`, `¡Hola, ${wichtel.names[me]}!`)}</h1>
          {wichtel.budget && <p className="text-xl">{t('Budget', 'Budget', 'Budget', 'Presupuesto')}: {wichtel.budget}</p>}
          <Button variant="gold" onClick={draw} className="h-18 font-display text-2xl font-extrabold">
            {t('Namen ziehen', 'Draw a name', 'Tirer un nom', 'Sacar un nombre')}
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
        {t(`Nicht ${wichtel.names[me]}? Andere Person wählen`, `Not ${wichtel.names[me]}? Choose someone else`, `Ce n’est pas toi, ${wichtel.names[me]} ? Choisir une autre personne`, `¿No eres ${wichtel.names[me]}? Elige otra persona`)}
      </button>
    </main>
  )
}
