export const LANGS = { de: 'Deutsch', en: 'English', fr: 'Français', es: 'Español' }
export type Lang = keyof typeof LANGS
export type Text = readonly [de: string, en: string, fr: string, es: string]

const KEY = 'geschenke-roulette-sprache'
const CODES = Object.keys(LANGS) as Lang[]
const toLang = (code?: string | null) => CODES.find((l) => l === code?.slice(0, 2).toLowerCase())

function detect(): Lang {
  if (typeof window === 'undefined') return 'de'
  const fromUrl = toLang(new URLSearchParams(location.search).get('lang'))
  if (fromUrl) return fromUrl
  try {
    const stored = toLang(localStorage.getItem(KEY))
    if (stored) return stored
    // Bestandsnutzer behalten Deutsch, auch mitten im Spiel
    if (localStorage.getItem('geschenke-roulette-intro')) return 'de'
  } catch {
    // ohne Speicher zählt die Browsersprache
  }
  return toLang(navigator.language) ?? 'en'
}

let lang = detect()
export const getLang = () => lang

export function t(...text: Text): string {
  const s = text[CODES.indexOf(lang)]
  return lang === 'fr' ? s.replace(/ ([!?:;»])/g, '\u00a0$1') : s
}

export function applyLang() {
  document.documentElement.lang = lang
  document.title = t('Geschenke-Roulette', 'Gift Roulette', 'Roulette des cadeaux', 'Ruleta de regalos')
}

export function setLang(next: Lang) {
  lang = next
  applyLang()
  try {
    localStorage.setItem(KEY, next)
  } catch {
    // ohne Speicher gilt die Wahl nur bis zum Neuladen
  }
}
