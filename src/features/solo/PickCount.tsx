import { useNavigate } from 'react-router-dom'
import type { CSSProperties } from 'react'
import { t } from '../../core/i18n'
import { COUNTS, gridCols } from '../../core/flow/flow'
import { useFlow } from '../../core/flow/store'
import { play } from '../../core/audio/sfx'
import { UploadPhotos } from './UploadPhotos'

// Petunjuk bentuk (angka saja, tidak perlu diterjemahkan). Layout lengkap dipilih di Customize (S2).
const HINT: Record<number, string> = { 8: '4×2 / 2×4', 9: '3×3' }

export function PickCount() {
  const nav = useNavigate()
  const start = useFlow((s) => s.start)
  const choose = (n: number) => {
    play('coin')
    start(n)
    nav('/solo/kamera')
  }
  return (
    <main className="page">
      <h1 className="pg-h">{t('How many photos?')}</h1>
      <p className="lead">{t('Pick how many shots your frame will have.')}</p>
      <ul className="cnts">
        {COUNTS.map((n, i) => (
          <li key={n} style={{ '--i': i } as CSSProperties}>
            <button className="cnt sk" onClick={() => choose(n)} aria-label={`${n} ${n === 1 ? t('photo') : t('photos')}`}>
              <span className="cnt-dots" aria-hidden="true" style={{ '--c': gridCols(n) } as CSSProperties}>
                {Array.from({ length: n }, (_, i) => <i key={i} />)}
              </span>
              <b aria-hidden="true">{n}</b>
              <small aria-hidden="true">{HINT[n] ?? (n === 1 ? t('photo') : t('photos'))}</small>
            </button>
          </li>
        ))}
      </ul>
      <UploadPhotos />
    </main>
  )
}
