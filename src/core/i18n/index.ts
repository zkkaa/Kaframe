import { useSyncExternalStore } from 'react'
import id from './id.json'

export type Lang = 'en' | 'id'
const read = (): Lang => {
  try { return localStorage.getItem('kaframe-lang') === 'id' ? 'id' : 'en' } catch { return 'en' }
}
export let lang: Lang = read()
if (typeof document !== 'undefined') document.documentElement.lang = lang
const subs = new Set<() => void>()

export const t = (en: string): string => (lang === 'id' ? ((id as Record<string, string>)[en] ?? en) : en)

export function toggleLang() {
  lang = lang === 'id' ? 'en' : 'id'
  try { localStorage.setItem('kaframe-lang', lang) } catch { /* mode privat */ }
  document.documentElement.lang = lang
  subs.forEach((f) => f())
}

/** Dipanggil di App saja: seluruh pohon ikut render ulang saat bahasa berganti. */
export const useLang = () =>
  useSyncExternalStore((f) => {
    subs.add(f)
    return () => subs.delete(f)
  }, () => lang)
