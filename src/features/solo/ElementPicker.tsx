import { useEffect, useRef, type CSSProperties, useState } from 'react'
import { t } from '../../core/i18n'
import { ELEMENTS, drawElement } from '../../core/elements/elements'
import { ART, ART_CATS, artSrc, loadArt } from '../../core/elements/art'

function Thumb({ kind }: { kind: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const g = ref.current?.getContext('2d')
    if (g) drawElement(g, kind, 60, 60, 104)
  }, [kind])
  return <canvas ref={ref} width={120} height={120} className="el-cv" aria-hidden="true" />
}

/** Satu ketukan = satu stiker baru di strip. */
export function ElementPicker({ onAdd }: { onAdd: (kind: string) => void }) {
  // Ref: setelah gambar termuat, pakai onAdd terbaru agar tambahan sebelumnya tidak tertimpa.
  const add = useRef(onAdd)
  add.current = onAdd
  const [cat, setCat] = useState(ART_CATS[0])
  return (
    <>
    <div className="el-cats" role="group" aria-label={t('Categories')}>
      {[...ART_CATS, 'Doodles'].map((c) => (
        <button key={c} className="chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{t(c)}</button>
      ))}
    </div>
    <div className="els">
      {cat !== 'Doodles' && ART.filter((a) => a.cat === cat).map((a, i) => (
        <button key={a.id} className="el-btn" aria-label={`${t('Add')} ${t(cat)} ${i + 1}`} onClick={() => void loadArt(a.id).then(() => add.current(a.id), () => {})}>
          <img className="el-cv" src={artSrc(a.id)} alt="" loading="lazy" />
        </button>
      ))}
      {cat === 'Doodles' && ELEMENTS.map((e, i) => (
        <button key={e.id} className="el-btn" aria-label={`${t('Add')} ${t(e.name)}`} style={{ '--i': i } as CSSProperties} onClick={() => onAdd(e.id)}>
          <Thumb kind={e.id} />
        </button>
      ))}
    </div>
    </>
  )
}
