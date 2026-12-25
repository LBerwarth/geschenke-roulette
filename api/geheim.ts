import { getCache } from '@vercel/functions'

type Stored = { scores: number[]; round: number; running: boolean; elapsed: number; at: number }

const cache = () => getCache({ namespace: 'geheim' })
const isCount = (n: unknown, max: number): n is number => Number.isInteger(n) && (n as number) >= 0 && (n as number) <= max
const isSeed = (n: unknown) => isCount(n, 2 ** 32 - 1)

export async function POST(req: Request) {
  const b = await req.json().catch(() => null)
  if (
    !isSeed(b?.seed) ||
    !Array.isArray(b.scores) ||
    b.scores.length > 6 ||
    !b.scores.every((s: unknown) => isCount(s, 999)) ||
    !isCount(b.round, 6) ||
    typeof b.running !== 'boolean' ||
    !isCount(b.elapsed, 3_600_000)
  )
    return new Response('bad request', { status: 400 })
  const state: Stored = { scores: b.scores, round: b.round, running: b.running, elapsed: b.elapsed, at: Date.now() }
  await cache().set(String(b.seed), state, { ttl: 1800 })
  return new Response(null, { status: 204 })
}

export async function GET(req: Request) {
  const seed = Number(new URL(req.url).searchParams.get('seed') ?? NaN)
  if (!isSeed(seed)) return new Response('bad request', { status: 400 })
  const state = (await cache().get(String(seed))) as Stored | null | undefined
  if (!state) return Response.json(null, { headers: { 'Cache-Control': 'no-store' } })
  const { at, ...live } = state
  if (live.running) live.elapsed += Date.now() - at
  return Response.json(live, { headers: { 'Cache-Control': 'no-store' } })
}
