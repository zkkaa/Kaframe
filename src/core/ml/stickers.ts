import { coverRect } from '../camera/camera'
import type { Point } from './gesture'

// Aksesori AR: ilustrasi dari user di public/art/ar.
// Kolom: id, nama, jangkar, lebar, geser y, geser x. Satuan = jarak sudut luar kedua mata.
type Anchor = 'eyes' | 'top' | 'nose' | 'lip' | 'cheeks'

// Item berpasangan punya "sep": kiri dan kanan digambar terpisah sejauh ±sep, dan lebar = lebar SATU bagian.
type Item = [string, string, Anchor, number, number, number?, number?]

export const AR_ITEMS: Item[] = [
  ['cat', 'Cat ears', 'top', 1.8, -0.45],
  ['dog', 'Dog ears', 'top', 2.1, -0.3],
  ['bunny', 'Bunny ears', 'top', 0.8, -0.7, 0, 0.6],
  ['bear', 'Bear ears', 'top', 2, -0.5],
  ['round', 'Round glasses', 'eyes', 1.5, 0.02],
  ['sun', 'Sunglasses', 'eyes', 1.5, 0.05],
  ['pink', 'Pink glasses', 'eyes', 1.5, 0.03],
  ['star', 'Star glasses', 'eyes', 1.65, 0.02],
  ['pixel', 'Pixel glasses', 'eyes', 1.55, 0],
  ['spiral', 'Spiral glasses', 'eyes', 1.5, 0.02],
  ['pixheart', 'Pixel hearts', 'eyes', 1.45, 0],
  ['crown', 'Crown', 'top', 1.45, -0.85],
  ['sakura', 'Sakura', 'top', 1.1, -0.2],
  ['hearts', 'Hearts', 'top', 1.45, -0.6],
  ['horns', 'Horns', 'top', 0.6, -0.5, 0, 0.55],
  ['muzzle', 'Puppy nose', 'nose', 0.85, 0.12],
  ['whisker', 'Cat nose', 'nose', 2.1, 0.08],
  ['whisker2', 'Whiskers', 'cheeks', 0.66, 0, 0, 0.76],
  ['mustache', 'Mustache', 'lip', 0.95, 0.05],
  ['blush', 'Blush', 'cheeks', 0.5, 0, 0, 0.5],
  ['lines', 'Blush lines', 'cheeks', 0.36, 0.05, 0, 0.5],
  ['peek', 'Peeking cat', 'top', 2.4, -0.6, 0.2],
  ['dino', 'Dino friends', 'cheeks', 0.5, 0.1, 0, 0.5],
  ['paws', 'Paws', 'cheeks', 0.44, 0.05, 0, 0.5],
  ['ghost', 'Ghost', 'top', 0.75, -0.1, 0.8],
  ['wings', 'Wings', 'top', 1.8, -0.5],
  ['sparkle', 'Sparkles', 'top', 0.9, -0.4, 0.7],
  ['anger', 'Anger marks', 'top', 0.4, 0, 0, 0.5],
  ['berry', 'Strawberries', 'cheeks', 0.38, 0.05, 0, 0.5],
]

export type Sticker = string // 'none' atau id di AR_ITEMS
export const stickerSrc = (id: string) => `/art/ar/${id}.webp`

const load = (file: string) =>
  new Promise<HTMLImageElement>((ok, fail) => {
    const i = new Image()
    i.onload = () => ok(i)
    i.onerror = () => fail(new Error(file))
    i.src = stickerSrc(file)
  })

/** Satu gambar, atau dua (kiri dan kanan) untuk item berpasangan. */
export const loadSticker = (id: string) => Promise.all((AR_ITEMS.find((x) => x[0] === id)?.[6] ? [`${id}-l`, `${id}-r`] : [id]).map(load))

/** Landmark ternormalisasi (video penuh) menjadi piksel pada tampilan 4:3. */
export function toView(p: Point, vw: number, vh: number, w = 960, h = 720): Point {
  const c = coverRect(vw, vh)
  return { x: ((p.x * vw - c.sx) / c.sw) * w, y: ((p.y * vh - c.sy) / c.sh) * h }
}

const USED = [33, 263, 10, 4, 164, 50, 280]

/** Peredam getaran: gerak kecil diperhalus, gerak besar langsung diikuti. */
export function createSmoother() {
  const prev: Record<number, Point>[] = []
  return (face: number, at: (i: number) => Point) => {
    const old = prev[face]
    const now: Record<number, Point> = {}
    const eye = Math.hypot(at(263).x - at(33).x, at(263).y - at(33).y) || 1
    for (const i of USED) {
      const p = at(i)
      const o = old?.[i] ?? p
      const k = Math.min(1, Math.max(0.3, (Math.hypot(p.x - o.x, p.y - o.y) / eye) * 8))
      now[i] = { x: o.x + (p.x - o.x) * k, y: o.y + (p.y - o.y) * k }
    }
    prev[face] = now
    return (i: number) => now[i]
  }
}

export function drawSticker(g: CanvasRenderingContext2D, id: Sticker, imgs: HTMLImageElement[], at: (i: number) => Point) {
  const item = AR_ITEMS.find((x) => x[0] === id)
  if (!item) return
  const [, , anchor, width, dy, dx = 0, sep = 0] = item
  const [a, b] = [at(33), at(263)]
  const d = Math.hypot(b.x - a.x, b.y - a.y)
  const mid = (p: Point, q: Point) => ({ x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 })
  const p = anchor === 'eyes' ? mid(a, b) : anchor === 'cheeks' ? mid(at(50), at(280)) : at(anchor === 'top' ? 10 : anchor === 'nose' ? 4 : 164)
  const w = width * d
  g.save()
  g.translate(p.x, p.y)
  g.rotate(Math.atan2(b.y - a.y, b.x - a.x))
  imgs.forEach((img, n) => {
    const h = (w * img.height) / img.width
    const side = imgs.length > 1 ? (n ? sep : -sep) : 0
    g.drawImage(img, (dx + side) * d - w / 2, dy * d - h / 2, w, h)
  })
  g.restore()
}
