import type { CSSProperties } from 'react'

export function Header() {
  return (
    <>
<header>
<div className="brand"><svg aria-hidden="true"><use href="#cam"/></svg>Kaframe<span className="tl">Your little photo corner <span style={{color:'var(--coral)'} as CSSProperties}>♥</span></span></div>
<nav className="nav" aria-label="Main"><a className="on" href="#">Home</a><a href="#booth">Booth</a><a href="#meet">Meet Aska</a><a href="#how">How it works</a></nav>
<a className="btn sk sm" href="#booth">Start booth →</a>
</header>
    </>
  )
}
