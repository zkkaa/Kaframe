import { FOOT, slotPhotos, slotRotations, type LayoutDef } from '../layout/layouts'
import type { Brand, Field, FieldDef, Geo, PlacedElement, Scene, TemplateDef } from './types'

/** Warna bingkai yang bisa dipilih (D46). */
export const PALETTE = ['#FFFFFF', '#FFF4E3', '#E7E3DE', '#CFE3F5', '#F8D3DC', '#FFD9C7', '#CDEBDD', '#DDD3F5', '#FBE3A0', '#2E2A2A']

const lum = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    v /= 255
    return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4
  })
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2]
}
export const isDark = (hex: string) => lum(hex) < 0.18

/** Campur warna dengan putih (t = 0..1). Dipakai untuk latar story. */
export function tint(hex: string, t: number) {
  const n = parseInt(hex.slice(1), 16)
  const mix = (v: number) => Math.round(v + (255 - v) * t)
  return `#${[(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => mix(v).toString(16).padStart(2, '0')).join('')}`
}

export const formatDate = (d: Date, lang: string) =>
  d.toLocaleDateString(lang === 'id' ? 'id-ID' : 'en-GB', { day: 'numeric', month: 'long', year: 'numeric' })

export const MAX_TEXT = 20

export type SceneInput = {
  layout: LayoutDef
  tpl: TemplateDef
  color?: string | null
  texts?: Record<string, string>
  showDate: boolean
  lang: string
  seed: number
  date: Date
  map?: number[] | null
  elements?: PlacedElement[]
  shifts?: Record<string, { x: number; y: number }> // pergeseran teks per textKey
}

export const textKey = (tpl: TemplateDef, id: string) => `${tpl.id}.${id}`

export function defaultText(fd: FieldDef, date: Date, lang: string) {
  if (fd.id === 'year') return String(date.getFullYear())
  return lang === 'id' && fd.defId ? fd.defId : fd.def
}

/** Satu-satunya sumber geometri: dipakai renderer, pratinjau interaktif, dan thumbnail. */
export function buildScene(i: SceneInput): Scene {
  const { layout, tpl } = i
  const w = layout.w + 2 * tpl.padX
  const h = tpl.top + (layout.h - FOOT) + tpl.foot
  const color = i.color ?? tpl.color
  const dark = isDark(color)
  const geo: Geo = { w, h, top: tpl.top, foot: tpl.foot, dark, text: dark ? '#F7F1EA' : '#3B2F2F' }
  const rots = slotRotations(layout, i.seed, tpl.tilt ?? 0)
  const slots = layout.slots.map((s, k) => ({ x: s.x + tpl.padX, y: s.y + tpl.top, w: s.w, h: s.h, shape: s.shape, rot: rots[k] }))
  const fields: Field[] = tpl.fields.map((fd) => {
    const p = fd.pos(geo)
    const kind = fd.kind ?? 'text'
    const raw = i.texts?.[textKey(tpl, fd.id)]
    const value = kind === 'date' ? (i.showDate ? formatDate(i.date, i.lang) : '') : (raw ?? defaultText(fd, i.date, i.lang))
    const sh = i.shifts?.[textKey(tpl, fd.id)]
    const dx = sh?.x ?? 0
    const dy = sh?.y ?? 0
    const q = { ...p, x: p.x + dx * w, y: p.y + dy * h }
    const bw = q.w
    const bx = q.align === 'center' ? q.x - bw / 2 : q.align === 'right' ? q.x - bw : q.x
    return { ...q, id: fd.id, kind, label: fd.label, value, dx, dy, box: { x: bx, y: q.y - q.size * 0.95, w: bw, h: q.size * 1.3 } }
  })
  const brand: Brand = tpl.brand?.(geo) ?? { x: w - 60, y: h - 34, align: 'right', size: 44 }
  return {
    w, h, top: tpl.top, foot: tpl.foot, color, dark, text: geo.text, slots,
    map: i.map && i.map.length === slots.length ? i.map : slotPhotos(layout, i.seed),
    fields, showDate: i.showDate, lang: i.lang, seed: i.seed, date: i.date, tpl, layout, brand,
    elements: i.elements ?? [], elementSize: Math.round(Math.max(150, Math.min(220, w * 0.14))),
  }
}
