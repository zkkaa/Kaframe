import { useEffect, useState } from 'react'

/** Berkedip saat menunggu; kaget lalu melambai saat strip selesai. */
export function useAskaPose(done: boolean) {
  const [pose, setPose] = useState<'idle' | 'blink' | 'wave' | 'surprised'>('idle')
  useEffect(() => {
    let timer = 0
    if (done) {
      setPose('surprised')
      timer = window.setTimeout(() => setPose('wave'), 1500)
      return () => clearTimeout(timer)
    }
    setPose('idle')
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const loop = (blink: boolean) => {
      setPose(blink ? 'blink' : 'idle')
      timer = window.setTimeout(() => loop(!blink), blink ? 170 : 3200)
    }
    loop(false)
    return () => clearTimeout(timer)
  }, [done])
  return pose
}
