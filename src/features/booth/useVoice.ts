import { useEffect, useRef, useState } from 'react'

type Recognition = {
  lang: string; continuous: boolean; interimResults: boolean
  onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void
  onerror: (e: { error: string }) => void
  onend: () => void
  start(): void; abort(): void
}
const Engine = () => {
  const w = window as unknown as Record<string, (new () => Recognition) | undefined>
  return w.SpeechRecognition ?? w.webkitSpeechRecognition
}
export const voiceSupported = () => !!Engine()

/** Memicu onFire saat kata "cheese" terdengar. */
export function useVoice(active: boolean, onFire: () => void) {
  const [failed, setFailed] = useState(false)
  const fire = useRef(onFire)
  fire.current = onFire
  useEffect(() => {
    const E = Engine()
    if (!active || !E) return
    let dead = false
    const rec = new E()
    rec.lang = 'en-US'
    rec.continuous = true
    rec.interimResults = true
    rec.onresult = (e) => {
      const text = e.results[e.results.length - 1][0].transcript
      if (!dead && /cheese/i.test(text)) {
        dead = true
        rec.abort()
        fire.current()
      }
    }
    rec.onerror = (e) => {
      if (e.error !== 'no-speech' && e.error !== 'aborted') {
        dead = true
        setFailed(true)
      }
    }
    rec.onend = () => { if (!dead) rec.start() }
    setFailed(false)
    rec.start()
    return () => {
      dead = true
      rec.abort()
    }
  }, [active])
  return failed
}
