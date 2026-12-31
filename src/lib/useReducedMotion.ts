import { useEffect, useState } from 'react'

const QUERY = '(prefers-reduced-motion: reduce)'
const canMatch = () => typeof window !== 'undefined' && typeof window.matchMedia === 'function'

/** True bila pengguna meminta gerak dikurangi. Dipakai untuk mempercepat/mematikan animasi berbasis JS. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(() => (canMatch() ? window.matchMedia(QUERY).matches : false))
  useEffect(() => {
    if (!canMatch()) return
    const m = window.matchMedia(QUERY)
    const onChange = () => setReduced(m.matches)
    m.addEventListener('change', onChange)
    return () => m.removeEventListener('change', onChange)
  }, [])
  return reduced
}
