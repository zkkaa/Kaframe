import { buildScene, type SceneInput } from '../template/scene'
import { paintScene, coverSrc } from '../template/paint'
import type { Scene } from '../template/types'

export { coverSrc, buildScene }
export type { SceneInput }

export const fileName = (d: Date) =>
  `kaframe-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, '0')}${String(d.getDate()).padStart(2, '0')}.png`

const load = (src: string) =>
  new Promise<HTMLImageElement>((ok, fail) => {
    const img = new Image()
    img.onload = () => ok(img)
    img.onerror = fail
    img.src = src
  })

/** Menggambar scene (layout + template + foto) menjadi PNG. */
export async function composeStrip(photos: string[], s: Scene): Promise<Blob> {
  await Promise.all([...s.tpl.fonts, '700 40px Gaegu'].map((f) => document.fonts?.load(f).catch(() => {})))
  const images = await Promise.all(photos.map(load))
  const c = document.createElement('canvas')
  c.width = s.w
  c.height = s.h
  paintScene(c.getContext('2d')!, s, images)
  return new Promise((ok, fail) => c.toBlob((b) => (b ? ok(b) : fail(new Error('toBlob'))), 'image/png'))
}
