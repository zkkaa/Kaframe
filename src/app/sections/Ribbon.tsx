import { t } from '../../core/i18n'
const TEXT = t('say cheese ✦ 1 to 9 poses ✦ photos stay on your device until you share ✦ ')

export function Ribbon() {
  return (
    <div className="rib" aria-hidden="true">
      <span>{t(TEXT).repeat(8)}</span>
    </div>
  )
}
