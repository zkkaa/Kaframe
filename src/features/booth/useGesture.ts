import { quality } from '../../core/ml/quality'
import { useEffect, useRef, useState, type RefObject } from 'react'
import { createHold, isPeace, nextDelay } from '../../core/ml/gesture'

export function useGesture(video: RefObject<HTMLVideoElement>, on: boolean, active: boolean, onFire: () => void) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')
  const [progress, setProgress] = useState(0)
  const hold = useRef(createHold())
  const fire = useRef(onFire)
  fire.current = onFire

  useEffect(() => {
    setProgress(0)
    if (!on || !active) return
    let dead = false
    let timer = 0
    import('../../core/ml/hands')
      .then((m) => m.loadHands())
      .then((hands) => {
        if (dead) return
        setStatus('ready')
        const tick = () => {
          const v = video.current
          const start = performance.now()
          if (v && v.readyState >= 2) {
            const found = hands.detectForVideo(v, start).landmarks
            const r = hold.current(found.some(isPeace), start)
            setProgress(r.progress)
            if (r.fire) return fire.current()
          }
          const cost = performance.now() - start
          quality.report(cost)
          timer = window.setTimeout(tick, quality.delay(nextDelay(cost)))
        }
        tick()
      })
      .catch(() => !dead && setStatus('error'))
    return () => {
      dead = true
      clearTimeout(timer)
    }
  }, [video, on, active])

  return { status, progress }
}
