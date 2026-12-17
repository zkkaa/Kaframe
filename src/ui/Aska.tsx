export type Pose = 'idle' | 'wave' | 'blink' | 'surprised' | 'waveBlink'

const POSE_CLASS: Record<Pose, string> = {
  idle: 'p-idle',
  wave: 'p-wave',
  blink: 'p-blink',
  surprised: 'p-surp',
  waveBlink: 'p-blink p-wave',
}

// viewBox terhadap grup #aska: badan penuh, atau setengah badan untuk foto strip.
const VIEWBOX = { full: '375 70 245 365', bust: '340 70 244 183' }

type Props = { pose?: Pose; view?: 'full' | 'bust'; className?: string }

/**
 * Maskot Aska. Saat ini ilustrasi vektor placeholder (#aska di svgDefs).
 * Saat PNG dari user tiba (docs/ASSETS.md A1-A8), ganti isi komponen ini dengan <img> per pose;
 * props dan pemakai komponen tidak perlu berubah.
 */
export function Aska({ pose = 'idle', view = 'full', className = '' }: Props) {
  return (
    <svg
      className={`ask ${POSE_CLASS[pose]} ${className}`.trim()}
      viewBox={VIEWBOX[view]}
      role="img"
      aria-label="Aska"
    >
      <use href="#aska" />
    </svg>
  )
}
