import { useCallback, useEffect, useRef, useState } from 'react'
import type { Pose } from '../../ui/Aska'
import { useReducedMotion } from '../../lib/useReducedMotion'

export type Phase = 'idle' | 'running' | 'done'
const SHOT_POSES: Pose[] = ['wave', 'idle', 'surprised', 'waveBlink']

/**
 * Urutan demo booth (tanpa kamera): tirai terbuka, 4x (hitung mundur 3-2-1, blitz, foto), strip tercetak.
 * Nanti T3 mengganti "foto" dengan tangkapan kamera, urutannya tetap.
 */
export function useBoothDemo() {
  const reduced = useReducedMotion()
  const alive = useRef(true)
  const runId = useRef(0)
  const [phase, setPhase] = useState<Phase>('idle')
  const [open, setOpen] = useState(false)
  const [tag, setTag] = useState('demo camera')
  const [pose, setPose] = useState<Pose>('idle')
  const [count, setCount] = useState<number | null>(null)
  const [countKey, setCountKey] = useState(0)
  const [flashKey, setFlashKey] = useState(0)
  const [shots, setShots] = useState<(Pose | null)[]>([null, null, null, null])
  const [printed, setPrinted] = useState(false)

  useEffect(() => {
    alive.current = true
    return () => {
      alive.current = false
    }
  }, [])

  const sleep = useCallback(
    (ms: number) => new Promise<void>((r) => setTimeout(r, reduced ? ms * 0.25 : ms)),
    [reduced],
  )

  const run = useCallback(async () => {
    if (phase === 'running') return
    const id = ++runId.current
    const ok = () => alive.current && runId.current === id
    setPhase('running')
    setPrinted(false)
    setShots([null, null, null, null])
    if (open) {
      setOpen(false)
      await sleep(700)
      if (!ok()) return
    }
    setOpen(true)
    setPose('wave')
    await sleep(1300)
    if (!ok()) return
    for (let i = 0; i < 4; i++) {
      setTag(`photo ${i + 1} of 4`)
      setPose('idle')
      for (let n = 3; n > 0; n--) {
        setCount(n)
        setCountKey((k) => k + 1)
        await sleep(650)
        if (!ok()) return
      }
      setCount(null)
      setFlashKey((k) => k + 1)
      setPose(SHOT_POSES[i])
      setShots((s) => s.map((v, j) => (j === i ? SHOT_POSES[i] : v)))
      await sleep(500)
      if (!ok()) return
    }
    setTag('printing...')
    setPose('idle')
    await sleep(500)
    if (!ok()) return
    setPrinted(true)
    await sleep(2100)
    if (!ok()) return
    setTag('all done')
    setPhase('done')
  }, [phase, open, sleep])

  return { phase, open, tag, pose, count, countKey, flashKey, shots, printed, run }
}
