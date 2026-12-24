import { mulberry32, shuffle } from '../game/rng'
import { getLang, type Lang } from '../i18n'
import { SILBE, TABU } from './geheimwoerter'

export type SecretTerm = { term: string; forbidden?: string[] }

const lines = (list: string) => list.trim().split('\n')

const DECKS = {
  tabu: (lang: Lang) =>
    lines(TABU[lang]).map((line): SecretTerm => {
      const [term, forbidden] = line.split(': ')
      return { term, forbidden: forbidden.split(', ') }
    }),
  silbe: (lang: Lang) => lines(SILBE[lang]).map((term): SecretTerm => ({ term })),
}

export type SecretDeck = keyof typeof DECKS
export const isSecretDeck = (deck: string | null): deck is SecretDeck => deck !== null && Object.hasOwn(DECKS, deck)

// Treffer einer Runde auf demselben Gerät, damit der Organisator sie nicht abtippen muss
const hitsKey = (seed: number) => `geheim-${seed}`

export function saveLocalHits(seed: number, hits: number[]) {
  try {
    sessionStorage.setItem(hitsKey(seed), JSON.stringify(hits))
  } catch {
    // dann trägt der Organisator die Treffer von Hand ein
  }
}

export function readLocalHits(seed: number): number[] {
  try {
    return JSON.parse(sessionStorage.getItem(hitsKey(seed)) ?? '[]')
  } catch {
    return []
  }
}

export const secretSequence = (deck: SecretDeck, seed: number, lang = getLang()) => shuffle(mulberry32(seed), DECKS[deck](lang))
