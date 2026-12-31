import { t } from '../../core/i18n'
import type { CSSProperties } from 'react'
import { Link } from 'react-router-dom'

export function Banner() {
  return (
    <>
<div className="ban sk">
<svg className="cat" viewBox="0 0 110 70" aria-hidden="true"><g stroke="#3B2F2F" strokeWidth="2.5" strokeLinejoin="round" strokeLinecap="round"><path d="M18 36L20 6l24 14zM92 36L90 6 66 20z" fill="#F2B88A"/><ellipse cx="55" cy="44" rx="40" ry="26" fill="#FBE9D8"/><ellipse cx="30" cy="68" rx="11" ry="6" fill="#FBE9D8"/><ellipse cx="80" cy="68" rx="11" ry="6" fill="#FBE9D8"/><circle cx="40" cy="42" r="3" fill="#3B2F2F"/><circle cx="70" cy="42" r="3" fill="#3B2F2F"/><path d="M50 50q5 4 10 0M8 46l14 2M8 54l14-3M102 46L88 48M102 54L88 51" fill="none"/></g><path d="M52 47h6l-3 3z" fill="#F08A9A"/></svg>
<svg className="d" style={{left:'1.5rem',top:'calc(50% - 14px)',width:'28px',height:'28px',color:'#FFF8EE'} as CSSProperties} aria-hidden="true"><use href="#star"/></svg>
<svg className="d" style={{left:'-6px',top:'-8px',width:'26px',height:'26px'} as CSSProperties} aria-hidden="true"><use href="#heart" style={{'--fill':'#D9C9EE'} as CSSProperties}/></svg>
<svg className="d" style={{left:'132px',top:'-34px',width:'24px',height:'24px'} as CSSProperties} aria-hidden="true"><use href="#heart" style={{'--fill':'#F4A292'} as CSSProperties}/></svg>
<p>{t('Your next')} <u>{t('favorite photo')}</u> {t('starts here.')}</p>
<Link className="btn cr sk sm" to="/solo">{t('Let’s go →')}</Link>
</div>
    </>
  )
}
