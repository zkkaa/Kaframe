import { quality } from '../../core/ml/quality'
import { useEffect, useState, type RefObject } from 'react'
import { alphaFrom, paintBackdrop, type Backdrop } from '../../core/ml/backdrop'
import { coverRect } from '../../core/camera/camera'

const W = 960
const H = 720
const canvas = (w: number, h: number) => Object.assign(document.createElement('canvas'), { width: w, height: h })

export function useBackdrop(video: RefObject<HTMLVideoElement>, out: RefObject<HTMLCanvasElement>, kind: Backdrop, live: boolean) {
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    setStatus('loading')
    if (kind === 'none' || !live) return
    let dead = false
    let timer = 0
    import('../../core/ml/segmenter')
      .then((m) => m.loadSegmenter())
      .then((seg) => {
        if (dead) return
        const g = out.current!.getContext('2d')!
        const mask = canvas(1, 1)
        const small = canvas(48, 36)
        const art = canvas(W, H)
        if (kind !== 'blur') paintBackdrop(art.getContext('2d')!, kind, W, H)
        let shown = false
        const tick = () => {
          const v = video.current
          const start = performance.now()
          if (v && v.readyState >= 2) {
            const result = seg.segmentForVideo(v, start)
            const m = result.confidenceMasks?.at(-1)
            if (m) {
              const data = m.getAsFloat32Array()
              mask.width = m.width
              mask.height = m.height
              const img = new ImageData(m.width, m.height)
              for (let i = 0; i < data.length; i++) img.data[i * 4 + 3] = alphaFrom(data[i])
              mask.getContext('2d')!.putImageData(img, 0, 0)
              // Potong mask dan video dengan area yang sama agar tetap sejajar.
              const c = coverRect(v.videoWidth, v.videoHeight)
              const kx = m.width / v.videoWidth
              const ky = m.height / v.videoHeight
              g.globalCompositeOperation = 'copy'
              g.drawImage(mask, c.sx * kx, c.sy * ky, c.sw * kx, c.sh * ky, 0, 0, W, H)
              g.globalCompositeOperation = 'source-in'
              g.drawImage(v, c.sx, c.sy, c.sw, c.sh, 0, 0, W, H)
              g.globalCompositeOperation = 'destination-over'
              if (kind === 'blur') {
                small.getContext('2d')!.drawImage(v, c.sx, c.sy, c.sw, c.sh, 0, 0, 48, 36)
                g.drawImage(small, 0, 0, W, H)
              } else g.drawImage(art, 0, 0)
              if (!shown) setStatus('ready')
              shown = true
            }
            result.close()
          }
          const cost = performance.now() - start
          quality.report(cost)
          timer = window.setTimeout(tick, quality.delay(Math.max(33, cost / 2)))
        }
        tick()
      })
      .catch(() => !dead && setStatus('error'))
    return () => {
      dead = true
      clearTimeout(timer)
    }
  }, [video, out, kind, live])

  return status
}
