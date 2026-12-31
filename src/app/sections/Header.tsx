import { useEffect, useRef, useState } from 'react'
import { Link, NavLink, useLocation } from 'react-router-dom'
import { t, lang, toggleLang } from '../../core/i18n'
import { isMuted, setMuted } from '../../core/audio/sfx'

const on = ({ isActive }: { isActive: boolean }) => (isActive ? 'on' : undefined)

export function Header() {
  const [mute, setMute] = useState(isMuted)
  const [open, setOpen] = useState(false)
  const burger = useRef<HTMLButtonElement>(null)
  const close = useRef<HTMLButtonElement>(null)
  const { pathname } = useLocation()

  // Sidebar HP menutup sendiri saat pindah halaman atau tekan Esc; halaman di belakangnya tidak bisa digulir.
  useEffect(() => {
    setOpen(false)
  }, [pathname])
  useEffect(() => {
    if (!open) return
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        burger.current?.focus()
      }
    }
    document.addEventListener('keydown', key)
    document.body.style.overflow = 'hidden'
    close.current?.focus()
    return () => {
      document.removeEventListener('keydown', key)
      document.body.style.overflow = ''
    }
  }, [open])

  return (
    <header>
      <Link className="brand" to="/">
        <svg aria-hidden="true"><use href="#cam" /></svg>Kaframe
        <span className="tl">{t('Your little photo corner')} <span style={{ color: 'var(--coral)' }}>♥</span></span>
      </Link>
      {open && <div className="scrim" onClick={() => setOpen(false)} aria-hidden="true" />}
      <div id="menu" className={open ? 'menu open' : 'menu'}>
        <div className="menu-top">
          <span className="menu-h">Menu</span>
          <button ref={close} className="menu-x" aria-label={t('Close menu')} onClick={() => { setOpen(false); burger.current?.focus() }}>✕</button>
        </div>
        <nav className="nav" aria-label="Main">
          <NavLink to="/" end className={on}>{t('Home')}</NavLink>
          <NavLink to="/berdua" className={on}>{t('Together')}</NavLink>
          <NavLink to="/galeri" className={on}>{t('Gallery')}</NavLink>
        </nav>
        <div className="hdr-chips">
          <button className="chip" aria-pressed={!mute} onClick={() => { setMuted(!mute); setMute(!mute) }}>
            {mute ? t('Sound off') : t('Sound on')}
          </button>
          <button className="chip" onClick={toggleLang} aria-label="Bahasa / Language">{lang === 'id' ? 'EN' : 'ID'}</button>
        </div>
      </div>
      <div className="hdr-cta">
        <Link className="btn sk sm" to="/solo">{t('Start booth →')}</Link>
        <button ref={burger} className="burger" aria-expanded={open} aria-controls="menu" aria-label={t('Open menu')} onClick={() => setOpen((v) => !v)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  )
}
