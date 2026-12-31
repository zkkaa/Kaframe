import { tint } from '../../core/template/scene'
import { t } from '../../core/i18n'
import { useEffect, useRef, useState } from 'react'
import { QrShare } from './QrShare'
import { makeGif, makeStory, makeVideo } from '../../core/export/media'
import { makeAssemble } from '../../core/export/assemble'
import type { Design } from '../../core/flow/store'

type Kind = 'GIF' | 'Slideshow' | 'Animated' | 'Story'
const LABEL: Record<Kind, string> = { GIF: 'Make GIF', Slideshow: 'Make slideshow video', Animated: 'Make animated video', Story: 'Make story' }
const isVideo = (k: Kind) => k === 'Slideshow' || k === 'Animated'

/** Format tambahan dari desain akhir: GIF, video slideshow (a), video animasi penyusunan (b), story 9:16. */
export function Extras({ design }: { design: Design }) {
  const [busy, setBusy] = useState<Kind | null>(null)
  const [out, setOut] = useState<{ url: string; file: File; kind: Kind } | null>(null)
  const [error, setError] = useState('')
  const job = useRef(0)

  useEffect(() => () => void (out && URL.revokeObjectURL(out.url)), [out])

  const build = async (kind: Kind) => {
    const id = ++job.current
    setBusy(kind)
    setError('')
    try {
      const blob =
        kind === 'GIF' ? await makeGif(design.photos)
        : kind === 'Slideshow' ? await makeVideo(design.photos)
        : kind === 'Animated' ? await makeAssemble(design.scene, design.photos)
        : await makeStory(design.file, tint(design.scene.color, 0.6))
      if (job.current !== id) return
      const ext = blob.type.split('/')[1]
      setOut({ url: URL.createObjectURL(blob), file: new File([blob], `kaframe-${kind.toLowerCase()}.${ext}`, { type: blob.type }), kind })
    } catch {
      if (job.current === id) setError('This browser could not make that file.')
    }
    if (job.current === id) setBusy(null)
  }

  return (
    <>
      <div className="res-row" role="group" aria-label={t('More formats')}>
        {(Object.keys(LABEL) as Kind[]).map((k) => (
          <button key={k} className="chip" disabled={!!busy} onClick={() => build(k)}>
            {busy === k ? t('Making…') : t(LABEL[k])}
          </button>
        ))}
      </div>
      {error && <p role="alert">{t(error)}</p>}
      {out && (
        <>
          {isVideo(out.kind) ? (
            <video className="res-media" src={out.url} autoPlay loop muted playsInline />
          ) : (
            <img className="res-media" src={out.url} alt={`${out.kind} preview`} />
          )}
          <div className="res-row">
            <a className="btn sk sm" href={out.url} download={out.file.name}>{t('Download')} {t(out.kind)}</a>
            {navigator.canShare?.({ files: [out.file] }) && (
              <button className="btn cr sk sm" onClick={() => navigator.share({ files: [out.file] }).catch(() => {})}>{t('Share')}</button>
            )}
          </div>
          <QrShare key={out.url} file={out.file} />
        </>
      )}
    </>
  )
}
