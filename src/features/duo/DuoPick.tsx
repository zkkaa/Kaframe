import type { CSSProperties } from 'react'
import { useNavigate } from 'react-router-dom'
import { t } from '../../core/i18n'
import { DUO_LAYOUTS } from '../../core/duo/duo'
import { useFlow } from '../../core/flow/store'
import { getLayout } from '../../core/layout/layouts'
import { LayoutThumb } from '../solo/LayoutPicker'
import { OrderToggle } from './OrderToggle'
import { Heart } from './Heart'
import '../solo/customize.css'
import './duo.css'

/** /berdua: pilih urutan jepret dan layout. Jumlah foto mengikuti layout. */
export function DuoPick() {
  const nav = useNavigate()
  const startDuo = useFlow((s) => s.startDuo)
  return (
    <main className="page">
      <h1 className="pg-h">{t('Photos together')}</h1>
      <p className="lead">{t('Two people, one device. Each frame has a left half and a right half.')}</p>
      <OrderToggle />
      <div className="duo-grid">
        {DUO_LAYOUTS.map((d, i) => {
          const label = `${t(d.name)}${d.love ? '' : `, ${t(d.style)}`}`
          return (
            <button
              key={d.id}
              className="lt-btn"
              aria-label={label}
              style={{ '--i': i } as CSSProperties}
              onClick={() => {
                startDuo(d.id)
                nav('/berdua/kamera')
              }}
            >
              {d.love ? (
                <span className="love-thumb">
                  {Array.from({ length: 9 }, (_, k) => <i key={k} />)}
                  <Heart />
                </span>
              ) : (
                <LayoutThumb def={getLayout(d.boxes, d.layoutId)} seed={7} />
              )}
              <span aria-hidden="true">{label}</span>
              <small aria-hidden="true">{`${d.boxes * 2} ${t('shots')}`}</small>
            </button>
          )
        })}
      </div>
    </main>
  )
}
