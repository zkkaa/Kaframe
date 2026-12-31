import { t } from '../../core/i18n'
import type { CSSProperties } from 'react'

const POSES: [number, string, string][] = [
  [1, t('Winking'), '#FFE0CC'],
  [2, t('Daydreaming'), '#CFEFE0'],
  [3, t('Confident'), '#D3E6FA'],
  [4, t('Cheering'), '#E4D9FA'],
]

export function Meet() {
  return (
    <section id="meet">
      <h2>{t('Meet Aska')}</h2>
      <p className="lead" style={{ marginTop: '.4rem', marginBottom: 0 }}>
        {t('Your booth keeper, always ready with his camera.')}
      </p>
      <div className="poses">
        {POSES.map(([pose, label, bg]) => (
          <figure key={pose}>
            <div className="pan sk" style={{ '--p': bg } as CSSProperties}>
              <img className="meet-img" src={`/art/aska-${pose}.webp`} alt="Aska" loading="lazy" />
            </div>
            <figcaption>{t(label)}</figcaption>
          </figure>
        ))}
      </div>
    </section>
  )
}
