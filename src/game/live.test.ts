import { expect, test } from 'vitest'
import { GET, POST } from '../../api/geheim'

const post = (body: unknown) => POST(new Request('http://x/api/geheim', { method: 'POST', body: JSON.stringify(body) }))
const get = async (seed: number) => (await GET(new Request(`http://x/api/geheim?seed=${seed}`))).json()

test('Der Fernseher bekommt Zeit und Treffer vom Handy', async () => {
  expect(await get(7)).toBeNull()
  expect((await post({ seed: 7, scores: [4, 2], round: 1, running: true, elapsed: 5000 })).status).toBe(204)
  await new Promise((r) => setTimeout(r, 60))
  const live = await get(7)
  expect(live).toMatchObject({ scores: [4, 2], round: 1, running: true })
  expect(live.elapsed).toBeGreaterThanOrEqual(5050)
  expect(await get(8)).toBeNull()
})

test('Unsinnige Daten werden abgelehnt', async () => {
  const ok = { seed: 9, scores: [1], round: 0, running: false, elapsed: 0 }
  for (const bad of [null, { ...ok, seed: -1 }, { ...ok, scores: ['x'] }, { ...ok, scores: Array(7).fill(1) }, { ...ok, elapsed: 1e9 }])
    expect((await post(bad)).status).toBe(400)
  expect(await get(9)).toBeNull()
})
