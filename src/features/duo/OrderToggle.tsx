import { t } from '../../core/i18n'
import type { ShotOrder } from '../../core/duo/duo'
import { useFlow } from '../../core/flow/store'

const OPTIONS: [ShotOrder, string][] = [['sides', 'All left, then all right'], ['box', 'Take turns each frame']]

export function OrderToggle({ disabled }: { disabled?: boolean }) {
  const order = useFlow((s) => s.order)
  const setOrder = useFlow((s) => s.setOrder)
  return (
    <div className="cam-order" role="group" aria-label={t('Shooting order')}>
      {OPTIONS.map(([k, label]) => (
        <button key={k} className="chip" aria-pressed={order === k} disabled={disabled} onClick={() => setOrder(k)}>{t(label)}</button>
      ))}
    </div>
  )
}
