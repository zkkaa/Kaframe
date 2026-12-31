import { Aska } from '../../ui/Aska'
import { t } from '../../core/i18n'
import { liveQuery } from 'dexie'
import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { listStrips, removeStrip, type SavedStrip } from '../../core/storage/gallery'
import { fileName } from '../../core/strip/compose'
import './gallery.css'

function Item({ strip }: { strip: SavedStrip }) {
  const [url, setUrl] = useState('')
  const [asking, setAsking] = useState(false)
  useEffect(() => {
    const u = URL.createObjectURL(strip.blob)
    setUrl(u)
    return () => URL.revokeObjectURL(u)
  }, [strip.blob])
  const date = new Date(strip.id)
  return (
    <li className="gal-item">
      {url && <img src={url} alt={`Strip from ${date.toLocaleString('en-GB')}`} loading="lazy" />}
      <div className="gal-row">
        <a className="chip" href={url} download={fileName(date)}>{t('Download')}</a>
        <button className="chip" onClick={() => (asking ? removeStrip(strip.id) : setAsking(true))} onBlur={() => setAsking(false)}>
          {asking ? t('Tap again to delete') : t('Delete')}
        </button>
      </div>
    </li>
  )
}

export function GallerySection() {
  const [strips, setStrips] = useState<SavedStrip[] | null>(null)
  const [error, setError] = useState(false)
  useEffect(() => {
    const sub = liveQuery(listStrips).subscribe({ next: setStrips, error: () => setError(true) })
    return () => sub.unsubscribe()
  }, [])
  return (
    <section id="gallery">
      <h2>{t('Your strips')}</h2>
      <p className="lead">{t('Saved only in this browser. Clearing site data removes them.')}</p>
      {error && <p role="alert">{t('This browser is not allowing storage, so strips cannot be saved. Download them instead.')}</p>}
      {strips?.length === 0 && <div className="aska-empty"><Aska /></div>}
      {strips?.length === 0 && <p>{t('No strips yet.')} <Link to="/solo">{t('Take your first photos.')}</Link></p>}
      <ul className="gal">{strips?.map((s) => <Item key={s.id} strip={s} />)}</ul>
    </section>
  )
}
