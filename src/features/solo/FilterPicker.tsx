import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { t } from '../../core/i18n'
import { FILTERS, FILTER_ORDER, type Filter } from '../../core/render/filter'
import { filterStill } from '../../core/render/stills'

function Thumb({ img, filter }: { img: HTMLImageElement | null; filter: Filter }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const g = ref.current?.getContext('2d')
    if (!img || !g) return
    g.drawImage(filterStill(img, filter, 160, 120), 0, 0)
  }, [img, filter])
  return <canvas ref={ref} width={160} height={120} className="fl-cv" aria-hidden="true" />
}

/** Pilihan filter dengan contoh dari foto pertamamu. */
export function FilterPicker({ sample, value, onChange }: { sample: string; value: Filter; onChange: (f: Filter) => void }) {
  const [img, setImg] = useState<HTMLImageElement | null>(null)
  useEffect(() => {
    const im = new Image()
    im.onload = () => setImg(im)
    im.src = sample
  }, [sample])
  return (
    <div className="lts fls" role="radiogroup" aria-label={t('Choose a filter')}>
      {FILTER_ORDER.map((f, i) => (
        <button key={f} role="radio" aria-checked={value === f} aria-label={t(FILTERS[f])} className="lt-btn" style={{ '--i': i } as CSSProperties} onClick={() => onChange(f)}>
          <Thumb img={img} filter={f} />
          <span aria-hidden="true">{t(FILTERS[f])}</span>
        </button>
      ))}
    </div>
  )
}
