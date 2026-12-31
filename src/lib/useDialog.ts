import { useEffect, useRef } from 'react'

/** Dialog: fokus tetap di dalam (Tab), Esc menutup, fokus dikembalikan saat ditutup. */
export function useDialog<T extends HTMLElement>(open: boolean, onClose: () => void) {
  const ref = useRef<T>(null)
  const close = useRef(onClose)
  close.current = onClose
  useEffect(() => {
    if (!open) return
    const before = document.activeElement as HTMLElement | null
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') close.current()
      if (e.key !== 'Tab') return
      const items = ref.current?.querySelectorAll<HTMLElement>('button:not(:disabled)')
      if (!items?.length) return
      const first = items[0]
      const last = items[items.length - 1]
      const inside = ref.current!.contains(document.activeElement)
      if (!inside || (e.shiftKey ? document.activeElement === first : document.activeElement === last)) {
        e.preventDefault()
        ;(e.shiftKey ? last : first).focus()
      }
    }
    document.addEventListener('keydown', key)
    return () => {
      document.removeEventListener('keydown', key)
      before?.focus()
    }
  }, [open])
  return ref
}
