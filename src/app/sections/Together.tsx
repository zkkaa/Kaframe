import { Link } from 'react-router-dom'
import { t } from '../../core/i18n'

/** Pengantar Foto Berdua di Beranda. */
export function Together() {
  return (
    <section id="together">
      <h2>{t('Together, in turns')}</h2>
      <article className="card sk tog">
        <p className="lead">{t('Two people, one device. Take turns, left then right, in the same frames.')}</p>
        <Link className="btn sk" to="/berdua">{t('Take photos together →')}</Link>
      </article>
    </section>
  )
}
