import { t } from '../../core/i18n'
import { voiceSupported } from '../booth/useVoice'

/** Pengantar berlatar buram di atas kamera. Kamera dan izin sudah berjalan di baliknya. */
export function CameraIntro({ onSkip }: { onSkip: () => void }) {
  return (
    <div className="intro" role="region" aria-label={t('Before you start')}>
      <p className="intro-h">{t('Before you start')}</p>
      <p>{voiceSupported() ? t('Pose ✌ and hold it, say “cheese”, or press the button.') : t('Pose ✌ and hold it, or press the button.')}</p>
      {voiceSupported() && <p className="intro-note">{t('Saying “cheese” uses your browser’s speech service, which may send audio to its provider.')}</p>}
      <button className="btn sk sm" onClick={onSkip} autoFocus>{t('Skip')}</button>
    </div>
  )
}
