import { createFilter, type Filter } from './filter'

type Run = ReturnType<typeof createFilter>
let shared: { canvas: HTMLCanvasElement; run: Run } | null = null
let broken = false

/** Terapkan filter ke satu foto diam (memakai satu konteks WebGL bersama). Bila WebGL gagal, foto dikembalikan apa adanya. */
export function filterStill(src: HTMLImageElement | HTMLCanvasElement, filter: Filter, w = src.width, h = src.height): HTMLCanvasElement {
  const out = Object.assign(document.createElement('canvas'), { width: w, height: h })
  const g = out.getContext('2d')
  if (!g) return out
  if (filter === 'none' || broken) {
    g.drawImage(src, 0, 0, w, h)
    return out
  }
  try {
    if (!shared) {
      const canvas = document.createElement('canvas')
      shared = { canvas, run: createFilter(canvas) }
    }
    shared.canvas.width = w
    shared.canvas.height = h
    shared.run(src, [0, 0, 1, 1], filter)
    g.drawImage(shared.canvas, 0, 0)
  } catch {
    broken = true
    g.drawImage(src, 0, 0, w, h)
  }
  return out
}

const load = (src: string) =>
  new Promise<HTMLImageElement>((ok, fail) => {
    const img = new Image()
    img.onload = () => ok(img)
    img.onerror = fail
    img.src = src
  })

/** Terapkan filter ke semua foto; hasilnya data URL JPEG. 'none' mengembalikan foto asli. */
export async function filterPhotos(photos: string[], filter: Filter): Promise<string[]> {
  if (filter === 'none') return photos
  const imgs = await Promise.all(photos.map(load))
  return imgs.map((im) => filterStill(im, filter).toDataURL('image/jpeg', 0.92))
}
