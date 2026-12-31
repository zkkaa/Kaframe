import { useEffect, useMemo, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { t } from '../../core/i18n'
import { useFlow } from '../../core/flow/store'
import { isComplete } from '../../core/flow/flow'
import { saveStrip } from '../../core/storage/gallery'
import { play } from '../../core/audio/sfx'
import { QrShare } from '../booth/QrShare'
import { Extras } from '../booth/Extras'
import '../booth/strip.css'
import './result.css'

/** Halaman Hasil: unduh PNG, bagikan, QR, dan format tambahan. Tanpa desain, kembali ke tahap yang sesuai. */
export function ResultPage() {
  const [to] = useState(() => {
    const s = useFlow.getState()
    if (s.design) return null
    if (s.total === 0) return '/solo'
    if (!isComplete(s.photos)) return s.duo ? '/berdua/kamera' : '/solo/kamera'
    return s.duo && !s.merged ? '/review' : '/customize'
  })
  return to ? <Navigate to={to} replace /> : <Result />
}

function Result() {
  const nav = useNavigate()
  const current = useFlow((s) => s.design)
  const [kept] = useState(current!)
  const design = current ?? kept
  const duo = useFlow((s) => s.duo)
  const [saveFailed, setSaveFailed] = useState(false)
  const url = useMemo(() => URL.createObjectURL(design.file), [design.file])
  useEffect(() => () => URL.revokeObjectURL(url), [url])
  useEffect(() => {
    play('print')
    // Disimpan ke galeri sekali per sesi saat hasil dibuka (D49).
    saveStrip(design.scene.date.getTime(), design.file).catch(() => setSaveFailed(true))
  }, [design])
  const canShare = !!navigator.canShare?.({ files: [design.file] })
  const { w, h } = design.scene

  return (
    <main className="page">
      <h1 className="pg-h">{t('Your strip is ready!')}</h1>
      <div className="confetti" aria-hidden="true">
        {Array.from({ length: 24 }, (_, i) => (
          <i key={i} style={{ left: `${(i * 41) % 100}%`, background: ['#E5604C', '#FBE3A0', '#D9C9EE', '#C4DAF0'][i % 4], animationDelay: `${0.3 + (i % 7) * 0.12}s` }} />
        ))}
      </div>
      <div className="rs">
        <div className="rs-pic" style={{ aspectRatio: `${w} / ${h}` }}>
          <img src={url} alt={t('Your photo strip')} />
        </div>
        <div className="rs-act">
          <div className="res-row">
            <a className="btn sk" href={url} download={design.file.name}>{t('Download PNG')}</a>
            {canShare && <button className="btn cr sk" onClick={() => navigator.share({ files: [design.file] }).catch(() => {})}>{t('Share')}</button>}
          </div>
          <QrShare file={design.file} />
          <p className="sub">{t('More formats')}</p>
          <Extras design={design} />
          {saveFailed && <p role="alert">{t('Not saved to your strips. Download it to keep it.')}</p>}
        </div>
      </div>
      <div className="rv-acts">
        <Link className="chip" to="/customize">{t('Back to edit')}</Link>
        <Link className="chip" to="/galeri">{t('Gallery')}</Link>
        <button className="chip" onClick={() => { nav(duo ? '/berdua' : '/solo') }}>{t('Take new photos')}</button>
      </div>
    </main>
  )
}
