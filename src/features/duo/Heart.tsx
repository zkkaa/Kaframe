import { HEART_D } from '../../core/duo/duo'

/** Garis hati: hanya pemandu (pemilihan dan kamera), tidak pernah ikut tercetak. */
export function Heart({ view = '0 0 1200 900', className }: { view?: string; className?: string }) {
  return (
    <svg className={className} viewBox={view} preserveAspectRatio="none" aria-hidden="true" focusable="false">
      <path d={HEART_D} fill="none" stroke="#E5604C" strokeWidth="5" strokeLinejoin="round" strokeLinecap="round" vectorEffect="non-scaling-stroke" />
    </svg>
  )
}
