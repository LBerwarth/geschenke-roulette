import { expect, test } from 'vitest'
import { mulberry32 } from './rng'
import { decodeWichtel, derangement, encodeWichtel } from './wichteln'

test('derangement: everyone drawn once, nobody draws themselves', () => {
  for (let seed = 0; seed < 200; seed++) {
    const n = 3 + (seed % 8)
    const t = derangement(n, mulberry32(seed))
    expect([...t].sort((a, b) => a - b)).toEqual([...Array(n).keys()])
    t.forEach((target, i) => expect(target).not.toBe(i))
  }
})

test('link round-trips umlauts and rejects garbage', () => {
  const w = { names: ['Jürgen', 'Zoë', 'Ana'], targets: [2, 0, 1], budget: '20 €' }
  expect(decodeWichtel(encodeWichtel(w))).toEqual(w)
  expect(decodeWichtel('kaputt')).toBeNull()
  expect(decodeWichtel(encodeWichtel({ ...w, targets: [0, 1, 2] }))).toBeNull()
  const push = { endpoint: 'https://fcm.googleapis.com/x', keys: { p256dh: 'p', auth: 'a' } }
  expect(decodeWichtel(encodeWichtel({ ...w, push }))).toEqual({ ...w, push })
})
