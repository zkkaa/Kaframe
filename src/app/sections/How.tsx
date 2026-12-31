import { t } from '../../core/i18n'
import type { CSSProperties } from 'react'

export function How() {
  return (
    <>
<section id="how">
<h2>{t('How it works')}</h2>
<div className="steps">
<article className="card sk"><div><h3><span className="n">1</span>{t('Choose your shots')}</h3><p>{t('Pick how many photos you want in your frame.')}</p></div>
<svg viewBox="0 0 90 80" aria-hidden="true"><g stroke="#3B2F2F" strokeWidth="2" strokeLinejoin="round"><rect x="12" y="16" width="46" height="54" fill="#fff" transform="rotate(-8 35 43)"/><rect x="28" y="10" width="46" height="54" fill="#fff" transform="rotate(6 51 37)"/></g><use href="#star" x="38" y="22" width="28" height="28" style={{'--fill':'#FBE3A0',color:'#3B2F2F'} as CSSProperties}/></svg></article>
<article className="card sk"><div><h3><span className="n">2</span>{t('Strike a pose')}</h3><p>{t('Take a photo with fun filters & effects.')}</p></div>
<svg viewBox="0 0 90 80" aria-hidden="true"><g stroke="#3B2F2F" strokeWidth="2" strokeLinejoin="round"><rect x="8" y="28" width="74" height="44" rx="8" fill="#C4DAF0"/><rect x="26" y="18" width="22" height="12" rx="3" fill="#C4DAF0"/><circle cx="45" cy="50" r="15" fill="#fff"/><circle cx="45" cy="50" r="7" fill="#3B2F2F"/></g><path d="M70 16l6-8M78 24l10-3" stroke="#F2C44D" strokeWidth="3" strokeLinecap="round"/></svg></article>
<article className="card sk"><div><h3><span className="n">3</span>{t('Keep the memories')}</h3><p>{t('Download, share, or save your strip!')}</p></div>
<svg viewBox="0 0 90 80" aria-hidden="true"><rect x="26" y="4" width="34" height="72" rx="3" fill="#fff" stroke="#3B2F2F" strokeWidth="2" transform="rotate(5 43 40)"/><use href="#mini" x="33" y="12" width="22" height="26"/><use href="#mini" x="35" y="42" width="22" height="26"/><use href="#heart" x="62" y="14" width="24" height="24" style={{'--fill':'#F4A292',color:'#3B2F2F'} as CSSProperties}/></svg></article>
</div>
</section>
    </>
  )
}
