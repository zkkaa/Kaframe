// Ilustrasi dari user (D69): dipotong dari sheet menjadi WebP transparan 320px di public/art/elements.
import list from './art.json'

export const ART: { id: string; cat: string }[] = list
export const ART_CATS = [...new Set(ART.map((a) => a.cat))]
export const artSrc = (id: string) => `/art/elements/${id.slice(4)}.webp`

const cache = new Map<string, HTMLImageElement>()

/** Gambar canvas bersifat sinkron, jadi elemen dimuat dulu sebelum ditaruh di strip. */
export function loadArt(id: string): Promise<void> {
  if (cache.has(id)) return Promise.resolve()
  return new Promise((ok, fail) => {
    const img = new Image()
    img.onload = () => {
      cache.set(id, img)
      ok()
    }
    img.onerror = () => fail(new Error(id))
    img.src = artSrc(id)
  })
}

export const getArt = (id: string) => cache.get(id)
