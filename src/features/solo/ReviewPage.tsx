import { Aska } from '../../ui/Aska'
import { useEffect, useState, type CSSProperties } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { t } from '../../core/i18n'
import { gridCols, isComplete } from '../../core/flow/flow'
import { useFlow } from '../../core/flow/store'
import { getDuo } from '../../core/duo/duo'
import { mergePairs } from '../../core/duo/merge'
import '../duo/duo.css'
import { PhotoViewer } from './PhotoViewer'

export function ReviewPage() {
  // Dicek sekali saat masuk: belum pilih -> /solo; foto belum lengkap -> kamera.
  const [to] = useState(() => {
    const s = useFlow.getState()
    return s.total === 0 ? '/solo' : isComplete(s.photos) ? null : s.duo ? '/berdua/kamera' : '/solo/kamera'
  })
  return to ? <Navigate to={to} replace /> : <Review />
}

function Review() {
  const nav = useNavigate()
  const photos = useFlow((s) => s.photos)
  const total = useFlow((s) => s.total)
  const retakeOne = useFlow((s) => s.retakeOne)
  const retakeAll = useFlow((s) => s.retakeAll)
  const clearRetake = useFlow((s) => s.clearRetake)

  const duo = getDuo(useFlow((s) => s.duo))
  const setMerged = useFlow((s) => s.setMerged)
  const [joining, setJoining] = useState(false)
  const [failed, setFailed] = useState(false)
  const camera = duo ? '/berdua/kamera' : '/solo/kamera'
  const retakeAt = (i: number) => {
    retakeOne(i)
    nav(camera)
  }
  const [open, setOpen] = useState<number | null>(null)
  const zoom = (i: number) => ({
    role: 'button',
    tabIndex: 0,
    'aria-label': `${t('View')} ${i + 1}`,
    onClick: () => setOpen(i),
    onKeyDown: (e: { key: string }) => {
      if (e.key === 'Enter') setOpen(i)
    },
  })
  const join = async () => {
    setJoining(true)
    setFailed(false)
    try {
      setMerged(await mergePairs(photos as string[]))
      nav('/customize')
    } catch {
      setFailed(true)
      setJoining(false)
    }
  }

  useEffect(() => {
    clearRetake()
  }, [clearRetake])

  return (
    <main className="page">
      <h1 className="pg-h">{t('Review your photos')}</h1>
      <p className="lead">{t('Happy with them? Retake any shot, or keep going.')}</p>
      {duo ? (
        <ul className="rv" style={{ '--c': duo.boxes === 4 ? 2 : 3 } as CSSProperties}>
          {Array.from({ length: duo.boxes }, (_, b) => (
            <li key={b} style={{ '--i': b } as CSSProperties}>
              <div className="rv-ph rv-pair sk" {...zoom(b)}>
                {[0, 1].map((k) => <img key={k} src={photos[b * 2 + k] ?? undefined} alt={`${t('Box')} ${b + 1} ${k ? t('Right') : t('Left')}`} />)}
              </div>
              <div className="rv-btns">
                {[0, 1].map((k) => (
                  <button key={k} className="chip" aria-label={`${k ? t('Retake right') : t('Retake left')} ${b + 1}`} onClick={() => retakeAt(b * 2 + k)}>
                    {k ? t('Retake right') : t('Retake left')}
                  </button>
                ))}
              </div>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="rv" style={{ '--c': Math.min(gridCols(total), 3) } as CSSProperties}>
          {photos.map((p, i) => (
            <li key={i} style={{ '--i': i } as CSSProperties}>
              <div className="rv-ph sk" {...zoom(i)}>{p && <img src={p} alt={`${t('Photo')} ${i + 1}`} />}</div>
              <button
                className="chip"
                aria-label={`${t('Retake this photo')} ${i + 1}`}
                onClick={() => retakeAt(i)}
              >
                {t('Retake this photo')}
              </button>
            </li>
          ))}
        </ul>
      )}
      {open !== null && (
        <PhotoViewer
          index={open}
          total={duo ? duo.boxes : total}
          srcs={(duo ? [photos[open * 2], photos[open * 2 + 1]] : [photos[open]]) as string[]}
          onGo={setOpen}
          onClose={() => setOpen(null)}
          actions={duo ? [[t('Retake left'), () => retakeAt(open * 2)], [t('Retake right'), () => retakeAt(open * 2 + 1)]] : [[t('Retake this photo'), () => retakeAt(open)]]}
        />
      )}
      <div className="rv-acts">
        <button
          className="btn cr sk"
          onClick={() => {
            retakeAll()
            nav(camera)
          }}
        >
          {t('Retake all')}
        </button>
        {duo ? (
          <button className="btn sk" disabled={joining} onClick={() => void join()}>{joining ? t('Developing…') : t('Continue →')}</button>
        ) : (
          <Link className="btn sk" to="/customize">{t('Continue →')}</Link>
        )}
      </div>
      {joining && <div className="aska-empty"><Aska /></div>}
      {failed && <p role="alert">{t('Could not join the halves. Try again.')}</p>}
    </main>
  )
}
