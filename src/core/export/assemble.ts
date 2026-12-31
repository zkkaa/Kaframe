import { paintBase, paintOverlay, paintSlot } from '../template/paint'
import { tint } from '../template/scene'
import type { Scene } from '../template/types'
import { pickVideoType } from './media'

const load = (src: string) =>
  new Promise<HTMLImageElement>((ok, fail) => {
    const img = new Image()
    img.onload = () => ok(img)
    img.onerror = fail
    img.src = src
  })
const canvas = (w: number, h: number) => Object.assign(document.createElement('canvas'), { width: w, height: h })

/** Jadwal animasi (ms): latar, foto satu per satu, lalu teks + elemen, lalu jeda. */
export function assembleTimeline(n: number) {
  const base = 500
  const step = Math.min(450, Math.floor(3200 / Math.max(1, n)))
  const top = base + n * step + 100
  return { base, step, top, end: top + 600 + 1500 }
}
const easeOutBack = (t: number) => 1 + 2.70158 * (t - 1) ** 3 + 1.70158 * (t - 1) ** 2
const clamp01 = (v: number) => Math.max(0, Math.min(1, v))

/** Video (b): strip tersusun di layar 9:16 ala photobooth; foto muncul satu per satu. */
export async function makeAssemble(s: Scene, photos: string[]): Promise<Blob> {
  const type = window.MediaRecorder && pickVideoType((t) => MediaRecorder.isTypeSupported(t))
  if (!type) throw new Error('unsupported')
  const imgs = await Promise.all(photos.map(load))
  const W = 720
  const H = 1280
  const k = Math.min(640 / s.w, 1120 / s.h)
  const sw = Math.round(s.w * k)
  const sh = Math.round(s.h * k)
  const layer = () => {
    const c = canvas(sw, sh)
    const g = c.getContext('2d')!
    g.setTransform(k, 0, 0, k, 0, 0)
    return [c, g] as const
  }
  const [baseC, bg] = layer()
  paintBase(bg, s)
  const slotCs = s.slots.map((sl, i) => {
    const [c, g] = layer()
    paintSlot(g, s, sl, imgs[s.map[i]] ?? null, i)
    return c
  })
  const [topC, tg] = layer()
  paintOverlay(tg, s)
  const frame = canvas(sw, sh)
  const fg = frame.getContext('2d')!
  const out = canvas(W, H)
  const og = out.getContext('2d')!
  const bgColor = tint(s.color, 0.6)
  const T = assembleTimeline(s.slots.length)

  const draw = (ms: number) => {
    og.fillStyle = bgColor
    og.fillRect(0, 0, W, H)
    fg.setTransform(1, 0, 0, 1, 0, 0)
    fg.clearRect(0, 0, sw, sh)
    fg.globalAlpha = clamp01(ms / T.base)
    fg.drawImage(baseC, 0, 0)
    s.slots.forEach((sl, i) => {
      const p = clamp01((ms - (T.base + i * T.step)) / T.step)
      if (p <= 0) return
      const cx = (sl.x + sl.w / 2) * k
      const cy = (sl.y + sl.h / 2) * k
      const sc = 0.6 + 0.4 * easeOutBack(p)
      fg.save()
      fg.translate(cx, cy)
      fg.scale(sc, sc)
      fg.translate(-cx, -cy)
      fg.globalAlpha = clamp01(p * 2)
      fg.drawImage(slotCs[i], 0, 0)
      fg.restore()
    })
    fg.globalAlpha = clamp01((ms - T.top) / 600)
    fg.drawImage(topC, 0, 0)
    fg.globalAlpha = 1
    fg.save()
    fg.setTransform(k, 0, 0, k, 0, 0)
    s.tpl.cut?.(fg, s)
    fg.restore()
    og.shadowColor = 'rgba(60,40,30,.25)'
    og.shadowBlur = 24
    og.shadowOffsetY = 8
    og.drawImage(frame, (W - sw) / 2, (H - sh) / 2)
    og.shadowColor = 'transparent'
  }

  draw(0)
  const stream = out.captureStream(30)
  const rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 4_000_000 })
  const chunks: Blob[] = []
  rec.ondataavailable = (e) => chunks.push(e.data)
  const stopped = new Promise((ok, fail) => {
    rec.onstop = ok
    rec.onerror = fail
  })
  const start = performance.now()
  const timer = setInterval(() => {
    const ms = performance.now() - start
    if (ms >= T.end) {
      clearInterval(timer)
      rec.stop()
    } else draw(ms)
  }, 33)
  rec.start()
  try {
    await stopped
  } finally {
    clearInterval(timer)
    stream.getTracks().forEach((t) => t.stop())
  }
  return new Blob(chunks, { type: type.split(';')[0] })
}
