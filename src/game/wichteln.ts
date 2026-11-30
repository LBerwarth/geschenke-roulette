import { shuffle, type Rng } from './rng'

export type Wichtel = { names: string[]; targets: number[]; budget: string }

export function derangement(n: number, rng: Rng = Math.random): number[] {
  const ids = Array.from({ length: n }, (_, i) => i)
  for (;;) {
    const out = shuffle(rng, ids)
    if (out.every((t, i) => t !== i)) return out
  }
}

// ponytail: base64 only hides names from a glance; no backend, so not tamper-proof
export function encodeWichtel(w: Wichtel): string {
  const bytes = new TextEncoder().encode(JSON.stringify([w.names, w.targets, w.budget]))
  return btoa(String.fromCharCode(...bytes)).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '')
}

export function decodeWichtel(code: string): Wichtel | null {
  try {
    const bin = atob(code.replace(/-/g, '+').replace(/_/g, '/'))
    const [names, targets, budget] = JSON.parse(new TextDecoder().decode(Uint8Array.from(bin, (c) => c.charCodeAt(0))))
    const valid =
      Array.isArray(names) &&
      names.every((n) => typeof n === 'string') &&
      Array.isArray(targets) &&
      targets.length === names.length &&
      new Set(targets).size === names.length &&
      targets.every((t, i) => Number.isInteger(t) && t >= 0 && t < names.length && t !== i) &&
      typeof budget === 'string'
    return valid ? { names, targets, budget } : null
  } catch {
    return null
  }
}
