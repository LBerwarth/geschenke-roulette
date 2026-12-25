import { useEffect, useEffectEvent, useState } from 'react'

export type Live = { scores: number[]; round: number; running: boolean; elapsed: number }

const POLL_MS = 1000
const GIVE_UP_MS = 30 * 60 * 1000

let queue = Promise.resolve()

// nacheinander senden, damit kein alter Stand einen neueren überschreibt
export function sendLive(seed: number, live: Live) {
  const body = JSON.stringify({ seed, ...live, elapsed: Math.round(live.elapsed) })
  queue = queue.then(() =>
    fetch('/api/geheim', { method: 'POST', body, signal: AbortSignal.timeout(4000) }).then(
      () => undefined,
      () => undefined,
    ),
  )
}

export function useLive(seed: number, rounds: number, onScores: (scores: number[]) => void) {
  const [live, setLive] = useState<Live | null>(null)
  const [receivedAt, setReceivedAt] = useState(0)
  const [now, setNow] = useState(0)

  const report = useEffectEvent(onScores)

  useEffect(() => {
    const giveUp = performance.now() + GIVE_UP_MS
    let last = ''
    let stopped = false
    let timer = 0
    const poll = async () => {
      const next: Live | null = document.hidden
        ? null
        : await fetch(`/api/geheim?seed=${seed}`, { cache: 'no-store', signal: AbortSignal.timeout(4000) })
            .then((r) => r.json())
            .catch(() => null)
      if (stopped) return
      if (next) {
        setLive(next)
        setReceivedAt(performance.now())
        setNow(performance.now())
        const scores = JSON.stringify(next.scores)
        if (scores !== last) report(next.scores)
        last = scores
        if (next.round >= rounds) return
      }
      if (performance.now() < giveUp) timer = window.setTimeout(poll, POLL_MS)
    }
    poll()
    return () => {
      stopped = true
      clearTimeout(timer)
    }
  }, [seed, rounds])

  const running = live?.running ?? false
  useEffect(() => {
    if (!running) return
    const id = setInterval(() => setNow(performance.now()), 200)
    return () => clearInterval(id)
  }, [running])

  return live && { ...live, elapsed: live.elapsed + (running ? Math.max(0, now - receivedAt) : 0) }
}
