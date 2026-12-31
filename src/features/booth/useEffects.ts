import { quality } from '../../core/ml/quality'
import { useEffect, useState, type RefObject } from 'react'
import { coverRect } from '../../core/camera/camera'
import { nextDelay } from '../../core/ml/gesture'
import { createSmoother, drawSticker, loadSticker, toView, type Sticker } from '../../core/ml/stickers'
import { createFilter, type Filter } from '../../core/render/filter'

type Status = 'loading' | 'ready' | 'error'
type Ref<T> = RefObject<T>

export function useFilter(video: Ref<HTMLVideoElement>, layer: Ref<HTMLCanvasElement>, out: Ref<HTMLCanvasElement>, filter: Filter, fromLayer: boolean, live: boolean) {
  const [status, setStatus] = useState<Status>('loading')
  useEffect(() => {
    if (filter === 'none' || !live) return
    let frame = 0
    try {
      const render = createFilter(out.current!)
      const tick = () => {
        const v = video.current!
        if (v.readyState >= 2) {
          const c = coverRect(v.videoWidth, v.videoHeight)
          if (fromLayer) render(layer.current!, [0, 0, 1, 1], filter)
          else render(v, [c.sx / v.videoWidth, c.sy / v.videoHeight, c.sw / v.videoWidth, c.sh / v.videoHeight], filter)
          setStatus('ready')
        }
        frame = requestAnimationFrame(tick)
      }
      tick()
    } catch {
      setStatus('error')
    }
    return () => cancelAnimationFrame(frame)
  }, [video, layer, out, filter, fromLayer, live])
  return status
}

export function useStickers(video: Ref<HTMLVideoElement>, out: Ref<HTMLCanvasElement>, sticker: Sticker, live: boolean) {
  const [status, setStatus] = useState<Status>('loading')
  useEffect(() => {
    setStatus('loading')
    const g = sticker !== 'none' && live ? out.current!.getContext('2d') : null
    if (!g) return
    let dead = false
    let timer = 0
    import('../../core/ml/face')
      .then((m) => Promise.all([m.loadFace(), loadSticker(sticker)]))
      .then(([face, img]) => {
        if (dead) return
        setStatus('ready')
        const smooth = createSmoother()
        const tick = () => {
          const v = video.current
          const start = performance.now()
          if (v && v.readyState >= 2) {
            const faces = face.detectForVideo(v, start).faceLandmarks
            g.clearRect(0, 0, 960, 720)
            faces.forEach((f, n) => drawSticker(g, sticker, img, smooth(n, (i) => toView(f[i], v.videoWidth, v.videoHeight))))
          }
          const cost = performance.now() - start
          quality.report(cost)
          timer = window.setTimeout(tick, quality.delay(nextDelay(cost) / 2))
        }
        tick()
      })
      .catch(() => !dead && setStatus('error'))
    return () => {
      dead = true
      clearTimeout(timer)
      g.clearRect(0, 0, 960, 720)
    }
  }, [video, out, sticker, live])
  return status
}
