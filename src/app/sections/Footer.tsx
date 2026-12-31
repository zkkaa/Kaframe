import { t } from '../../core/i18n'
import type { CSSProperties } from 'react'

export function Footer() {
  return (
    <>
<footer>
<nav aria-label="Social"><a href="https://www.instagram.com/azkafrz._?dmpr=MTV4NHR4ZnNxZ3NtZA==" target="_blank" rel="noopener noreferrer" aria-label="Instagram" style={{color:'inherit'}}><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg></a><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M14 3v11a3.500 3.500 0 11-3.500-3.500M14 3c.5 2.500 2.200 4 5 4.200"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" aria-hidden="true"><rect x="2.500" y="6" width="19" height="12" rx="4"/><path d="M10 9.500v5l4.500-2.500z" fill="currentColor"/></svg><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden="true"><path d="M5 4l14 16M19 4L5 20"/></svg></nav>
<div>{t('Made for little moments.')} <span style={{color:'var(--coral)'} as CSSProperties}>♥</span> · © 2026 Azka</div>
</footer>
    </>
  )
}
