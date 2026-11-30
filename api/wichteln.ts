import webpush from 'web-push'

const VAPID_PUBLIC = 'BPGPonUResQ3Ridrjoku6NuVa4v-iKnY0uY7X1fLpLCVSAnZ8gKhoPihBw_QgHzaikPOO32XEj7TxD6obAXpI_E'
const PUSH_HOSTS = ['fcm.googleapis.com', '.push.apple.com', '.push.services.mozilla.com', '.notify.windows.com']

// only known push services, so this can't be used to make requests to arbitrary URLs
function validPush(p: unknown): p is webpush.PushSubscription {
  const s = p as webpush.PushSubscription | null
  if (typeof s?.endpoint !== 'string' || typeof s.keys?.p256dh !== 'string' || typeof s.keys?.auth !== 'string') return false
  try {
    const url = new URL(s.endpoint)
    return url.protocol === 'https:' && PUSH_HOSTS.some((h) => url.hostname === h || (h.startsWith('.') && url.hostname.endsWith(h)))
  } catch {
    return false
  }
}

export async function POST(req: Request) {
  const body = await req.json().catch(() => null)
  const name = body?.name
  if (!validPush(body?.push) || typeof name !== 'string' || !name || name.length > 24)
    return new Response('bad request', { status: 400 })
  const key = process.env.VAPID_PRIVATE_KEY
  if (!key) return new Response('push not configured', { status: 503 })

  webpush.setVapidDetails(new URL(req.url).origin, VAPID_PUBLIC, key)
  try {
    await webpush.sendNotification(body.push, JSON.stringify({ title: 'Wichteln', body: `${name} hat gezogen 🎁` }), { TTL: 60 * 60 * 24 * 7 })
  } catch (e) {
    const status = (e as { statusCode?: number }).statusCode
    if (status !== 404 && status !== 410) throw e
  }
  return new Response(null, { status: 204 })
}
