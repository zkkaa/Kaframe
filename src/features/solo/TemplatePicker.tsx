import { useEffect, useRef, type CSSProperties } from 'react'
import { t, lang } from '../../core/i18n'
import type { LayoutDef } from '../../core/layout/layouts'
import { TEMPLATES } from '../../core/template/templates'
import { buildScene } from '../../core/template/scene'
import { paintScene } from '../../core/template/paint'
import type { TemplateDef } from '../../core/template/types'

/** Gambar mini template memakai layout dan warna yang sedang dipakai, dengan foto pengganti. */
function TemplateThumb({ tpl, layout, color, seed }: { tpl: TemplateDef; layout: LayoutDef; color: string | null; seed: number }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const c = ref.current
    const g = c?.getContext('2d')
    if (!c || !g) return
    const s = buildScene({ layout, tpl, color, showDate: true, lang, seed, date: new Date(seed) })
    const k = 340 / Math.max(s.w, s.h)
    c.width = Math.round(s.w * k)
    c.height = Math.round(s.h * k)
    const draw = () => {
      g.setTransform(k, 0, 0, k, 0, 0)
      paintScene(g, s, [])
    }
    draw()
    void document.fonts?.ready.then(draw)
  }, [tpl, layout, color, seed])
  return <canvas ref={ref} className="tp-cv" aria-hidden="true" />
}

export function TemplatePicker({ value, layout, color, seed, onChange }: { value: string; layout: LayoutDef; color: string | null; seed: number; onChange: (id: string) => void }) {
  return (
    <div className="lts tps" role="radiogroup" aria-label={t('Choose a template')}>
      {TEMPLATES.map((tp, i) => (
        <button key={tp.id} role="radio" aria-checked={value === tp.id} aria-label={t(tp.name)} className="lt-btn" style={{ '--i': i } as CSSProperties} onClick={() => onChange(tp.id)}>
          <TemplateThumb tpl={tp} layout={layout} color={color} seed={seed} />
          <span aria-hidden="true">{t(tp.name)}</span>
        </button>
      ))}
    </div>
  )
}
