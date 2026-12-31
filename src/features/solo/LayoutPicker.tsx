import type { CSSProperties } from 'react'
import { t } from '../../core/i18n'
import { layoutsFor, slotRotations, type LayoutDef } from '../../core/layout/layouts'
import { shapeD } from '../../core/layout/shapes'

/** Gambar mini sebuah layout (tanpa foto), digambar dari data yang sama dengan renderer. */
export function LayoutThumb({ def, seed }: { def: LayoutDef; seed: number }) {
  const rots = slotRotations(def, seed)
  return (
    <svg className="lt-svg" viewBox={`0 0 ${def.w} ${def.h}`} aria-hidden="true" focusable="false">
      <rect width={def.w} height={def.h} fill="#fff" stroke="#4A3B3B" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 1.5 }} />
      {def.slots.map((s, i) => (
        <path key={i} d={shapeD(s.shape, s.x, s.y, s.w, s.h)} fill="#FFD9C7" stroke="#4A3B3B" vectorEffect="non-scaling-stroke" style={{ strokeWidth: 1.5 }} transform={`rotate(${(rots[i] * 180) / Math.PI} ${s.x + s.w / 2} ${s.y + s.h / 2})`} />
      ))}
      <rect x={def.w * 0.3} y={def.h - 190} width={def.w * 0.4} height={34} rx={17} fill="#4A3B3B" opacity=".35" />
    </svg>
  )
}

export function LayoutPicker({ count, value, seed, onChange }: { count: number; value: string; seed: number; onChange: (id: string) => void }) {
  return (
    <div className="lts" role="radiogroup" aria-label={t('Choose a layout')}>
      {layoutsFor(count).map((l, i) => (
        <button key={l.id} role="radio" aria-checked={value === l.id} aria-label={t(l.name)} className="lt-btn" style={{ '--i': i } as CSSProperties} onClick={() => onChange(l.id)}>
          <LayoutThumb def={l} seed={seed} />
          <span aria-hidden="true">{t(l.name)}</span>
        </button>
      ))}
    </div>
  )
}
