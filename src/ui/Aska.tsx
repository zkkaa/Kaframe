import type { CSSProperties } from 'react'

export type Pose = 'idle' | 'wave' | 'blink' | 'surprised' | 'waveBlink'

type Props = { pose?: Pose; view?: 'full' | 'bust'; className?: string }

/** Maskot Aska: satu ilustrasi berkamera (public/art/aska.webp); gerak dan kilat lensa dari CSS. */
export function Aska({ view = 'full', className = '' }: Props) {
  const half = view === 'bust'
  return (
    <span className={`aska ${className}`.trim()} style={{ '--aska': half ? '371 / 504' : '606 / 1470' } as CSSProperties}>
      <img src={half ? '/art/aska-half.webp' : '/art/aska.webp'} alt="Aska" />
      <i aria-hidden="true" style={{ left: '39.4%', top: half ? '44.5%' : '24.9%' }} />
    </span>
  )
}
