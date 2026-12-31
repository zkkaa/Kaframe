import { useState } from 'react'
import { t } from '../../core/i18n'
import { Aska } from '../../ui/Aska'

/** Aska di hero: diketuk, ia melompat kecil. */
export function HeroAska() {
  const [hop, setHop] = useState(false)
  return (
    <button className={hop ? 'aska-btn hop' : 'aska-btn'} aria-label={t('Say hi to Aska')} onClick={() => setHop(true)} onAnimationEnd={(e) => e.target === e.currentTarget && setHop(false)}>
      <Aska view="bust" />
    </button>
  )
}
