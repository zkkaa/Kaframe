import { useEffect, useState, type ReactNode } from 'react'
import { useLocation, useNavigate, type Location } from 'react-router-dom'
import { t } from '../core/i18n'
import { useFlow } from '../core/flow/store'
import { Drapes } from './Drapes'
import { syncMusic } from '../core/audio/music'
import { useDialog } from '../lib/useDialog'

const FLOW = ['/solo/kamera', '/berdua/kamera', '/review', '/customize', '/hasil']
/** Tirai antar halaman (tutup, ganti halaman, buka) dan penjaga agar progres foto tidak hilang tak sengaja. */
export function Stage({ children }: { children: (l: Location) => ReactNode }) {
  const location = useLocation()
  const nav = useNavigate()
  const [shown, setShown] = useState(location)
  const progress = useFlow((s) => s.photos.some(Boolean))
  const reset = useFlow((s) => s.reset)
  const animate = !!window.matchMedia && !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const blocked = progress && FLOW.includes(shown.pathname) && !FLOW.includes(location.pathname)
  const shut = animate && !blocked && shown.pathname !== location.pathname
  const view = animate || blocked ? shown : location

  useEffect(() => {
    if (blocked) return
    const id = setTimeout(() => {
      setShown(location)
      syncMusic()
      window.scrollTo({ top: 0, left: 0, behavior: 'instant' as ScrollBehavior })
    }, shut ? 700 : 0)
    return () => clearTimeout(id)
  }, [location, blocked, shut])

  const stay = () => nav(shown.pathname, { replace: true })
  const dialog = useDialog<HTMLDivElement>(blocked, stay)

  // Muat ulang atau tutup tab juga ditanyakan dulu.
  useEffect(() => {
    if (!progress) return
    const warn = (e: BeforeUnloadEvent) => e.preventDefault()
    window.addEventListener('beforeunload', warn)
    return () => window.removeEventListener('beforeunload', warn)
  }, [progress])

  return (
    <>
      {children(view)}
      <Drapes shut={shut} />
      {blocked && (
        <div ref={dialog} className="modal" role="alertdialog" aria-modal="true" aria-label={t('Leave this session?')}>
          <div className="modal-box sk">
            <h2>{t('Leave this session?')}</h2>
            <p>{t('Your photos and edits will be lost.')}</p>
            <div className="rv-acts">
              <button className="btn sk sm" autoFocus onClick={stay}>{t('Stay here')}</button>
              <button className="btn cr sk sm" onClick={reset}>{t('Leave')}</button>
            </div>
          </div>
        </div>
      )}
    </>
  )
}
