import type { CSSProperties } from 'react'
import { HeroAska } from './HeroAska'

export function Hero() {
  return (
    <>
<section className="hero">
<div style={{position:'relative'} as CSSProperties}>
<svg className="d" style={{left:'-12px',top:'70px',width:'38px',height:'38px'} as CSSProperties} viewBox="0 0 38 38" aria-hidden="true"><path d="M8 28l8-18M18 30l10-16" stroke="#F2C44D" strokeWidth="5" strokeLinecap="round"/></svg>
<div className="pill sk"><svg aria-hidden="true"><use href="#star" style={{'--fill':'#fff'} as CSSProperties}/></svg>YOUR ONLINE PHOTOBOOTH</div>
<h1>Little moments, <em>lovely frames.<svg viewBox="0 0 300 14" preserveAspectRatio="none" aria-hidden="true"><path d="M2 8c30-8 60 6 90 0s60-6 90 0 60 6 116-2" stroke="#E5604C" strokeWidth="4" fill="none" strokeLinecap="round"/></svg></em></h1>
<p className="lead">Step in, strike a pose, and turn your favorite moments into keepsakes.</p>
<div className="acts"><a className="btn sk" href="#booth">Enter the booth →</a><a className="lnk" href="#how">How it works</a></div>
</div>
<div className="sw0">
<div className="badge sk">free · no sign-up</div>
<div className="stage sk">
<svg className="d" style={{left:'-4%',top:'14%',width:'48%'} as CSSProperties} viewBox="0 0 200 80" aria-hidden="true"><path d="M10 70c-14-26 12-50 40-40 10-26 60-30 76-6 28-4 50 16 46 46z" fill="#fff" opacity=".85"/></svg>
<svg className="d" style={{right:'-6%',top:'34%',width:'40%'} as CSSProperties} viewBox="0 0 200 80" aria-hidden="true"><path d="M10 70c-14-26 12-50 40-40 10-26 60-30 76-6 28-4 50 16 46 46z" fill="#fff" opacity=".8"/></svg>
<svg className="d tw" style={{right:'12%',top:'22%',width:'30px',height:'30px'} as CSSProperties} aria-hidden="true"><use href="#star" style={{'--fill':'#FBE3A0'} as CSSProperties}/></svg>
<svg className="d tw" style={{left:'8%',top:'48%',width:'26px',height:'26px'} as CSSProperties} aria-hidden="true"><use href="#star" style={{'--fill':'#C4DAF0'} as CSSProperties}/></svg>
<div className="bubble sk">Hi! I’m Aska <span style={{color:'var(--coral)'} as CSSProperties}>♥</span></div>
<div className="gr"></div><div id="hero"><HeroAska /></div>
</div>
</div>
</section>
    </>
  )
}
