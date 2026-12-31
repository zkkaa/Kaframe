import { t } from '../../core/i18n'
import { useEffect, useRef, useState, type CSSProperties } from 'react'
import { composeStrip, fileName } from '../../core/strip/compose'
import type { Scene } from '../../core/template/types'
import { PreviewOverlay, type OverlayProps } from '../solo/PreviewOverlay'
import './strip.css'

type Props = { photos: string[]; scene: Scene; overlay: Omit<OverlayProps, 'scene'>; onStatus: (file: File | null) => void }

/** Pratinjau interaktif di Customize. file hasil render dilaporkan lewat onStatus (null = sedang diproses). */
export function StripPanel({ photos, scene, overlay, onStatus }: Props) {
  const [url, setUrl] = useState<string | null>(null)
  const [stale, setStale] = useState(true)
  const [error, setError] = useState('')
  const box = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let dead = false
    setStale(true)
    onStatus(null)
    const timer = setTimeout(async () => {
      try {
        const blob = await composeStrip(photos, scene)
        if (dead) return
        const u = URL.createObjectURL(blob)
        setUrl((old) => {
          if (old) URL.revokeObjectURL(old)
          return u
        })
        setStale(false)
        setError('')
        onStatus(new File([blob], fileName(scene.date), { type: 'image/png' }))
      } catch {
        if (!dead) setError('The strip could not be made. Change an option to try again.')
      }
    }, 250)
    return () => {
      dead = true
      clearTimeout(timer)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [photos, scene])

  useEffect(() => () => void (url && URL.revokeObjectURL(url)), [url])

  return (
    <div className="res" ref={box}>
      <div className="res-out" style={{ '--ar': scene.w / scene.h, aspectRatio: `${scene.w} / ${scene.h}` } as CSSProperties}>
        {url && <img className="res-img" src={url} alt={t('Your photo strip')} style={{ opacity: stale ? 0.55 : 1 }} />}
        <PreviewOverlay scene={scene} {...overlay} />
      </div>
      {error && <p role="alert">{t(error)}</p>}
    </div>
  )
}
