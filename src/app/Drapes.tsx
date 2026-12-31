import { useEffect, useRef, useState } from 'react'

const STRIPES = 9
const SHADES = ['#E5604C', '#B8463A', '#EF7563', '#C94F40']

/** Satu panel: p = 0 terbuka, 1 tertutup. Bagian tengah tertinggal sehingga tirai tampak "berpinggang". */
export function drapePath(p: number, f = 1) {
  const top = 100 * f * p ** 0.7
  const waist = 100 * f * p ** 1.4
  const bottom = 100 * f * p
  return `M0 0H${top}Q${waist + (top - waist) * 0.6} 30 ${waist} 60L${bottom} 100H0Z`
}

export function Drapes({ shut }: { shut: boolean }) {
  const [p, setP] = useState(0)
  const now = useRef(0)
  useEffect(() => {
    const from = now.current
    const to = shut ? 1 : 0
    if (from === to) return
    const ms = shut ? 600 : 800
    const t0 = performance.now()
    let id = requestAnimationFrame(function step(t) {
      const k = Math.min(1, Math.max(0, (t - t0) / ms))
      now.current = from + (to - from) * (k * k * (3 - 2 * k))
      setP(now.current)
      if (k < 1) id = requestAnimationFrame(step)
    })
    return () => cancelAnimationFrame(id)
  }, [shut])

  if (!shut && p === 0) return null
  return (
    <div className={shut ? 'drapes shut' : 'drapes'} aria-hidden="true">
      {['l', 'r'].map((side) => (
        <svg key={side} className={`drape ${side}`} viewBox="0 0 100 100" preserveAspectRatio="none">
          <g transform={side === 'r' ? 'translate(100 0) scale(-1 1)' : undefined}>
            {/* dari lipatan terlebar ke tersempit, saling menimpa */}
            {Array.from({ length: STRIPES }, (_, i) => (
              <path key={i} d={drapePath(p, (STRIPES - i) / STRIPES)} fill={SHADES[i % SHADES.length]} stroke={i ? 'none' : '#3B2F2F'} strokeWidth="3" vectorEffect="non-scaling-stroke" />
            ))}
          </g>
        </svg>
      ))}
    </div>
  )
}
