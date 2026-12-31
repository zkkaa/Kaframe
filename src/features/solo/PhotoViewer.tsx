import { useEffect } from 'react'
import { t } from '../../core/i18n'
import { useDialog } from '../../lib/useDialog'

type Props = { srcs: string[]; index: number; total: number; onGo: (i: number) => void; onClose: () => void; actions: [string, () => void][] }

/** Foto besar di Review. Berdua: kiri dan kanan tampil berdampingan. */
export function PhotoViewer({ srcs, index, total, onGo, onClose, actions }: Props) {
  const go = (d: number) => onGo((index + d + total) % total)
  const dialog = useDialog<HTMLDivElement>(true, onClose)
  useEffect(() => {
    const key = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') go(-1)
      if (e.key === 'ArrowRight') go(1)
    }
    document.addEventListener('keydown', key)
    return () => document.removeEventListener('keydown', key)
  })
  return (
    <div ref={dialog} className="modal" role="dialog" aria-modal="true" aria-label={t('Photo viewer')} onClick={onClose}>
      <div className="modal-box big sk" onClick={(e) => e.stopPropagation()}>
        <div className="pv-top">
          <b>{`${index + 1} / ${total}`}</b>
          <button className="chip" autoFocus onClick={onClose}>✕ {t('Close')}</button>
        </div>
        <div className="pv-img" key={index}>
          {srcs.map((s, i) => <img key={i} src={s} alt="" />)}
        </div>
        <div className="rv-acts">
          {total > 1 && <button className="chip" aria-label={t('Previous')} onClick={() => go(-1)}>←</button>}
          {actions.map(([label, run]) => <button key={label} className="chip" onClick={run}>{label}</button>)}
          {total > 1 && <button className="chip" aria-label={t('Next')} onClick={() => go(1)}>→</button>}
        </div>
      </div>
    </div>
  )
}
