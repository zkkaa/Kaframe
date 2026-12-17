import { useEffect, useState } from 'react'
import { Aska } from '../../ui/Aska'
import { useReducedMotion } from '../../lib/useReducedMotion'

/** Aska di hero: melambai terus, sesekali berkedip. */
export function HeroAska() {
  const reduced = useReducedMotion()
  const [blink, setBlink] = useState(false)
  useEffect(() => {
    if (reduced) return
    let t: number | undefined
    const id = window.setInterval(() => {
      setBlink(true)
      t = window.setTimeout(() => setBlink(false), 170)
    }, 3200)
    return () => {
      window.clearInterval(id)
      window.clearTimeout(t)
    }
  }, [reduced])
  return <Aska pose={blink ? 'waveBlink' : 'wave'} />
}
