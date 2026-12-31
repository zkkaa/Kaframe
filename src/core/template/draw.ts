import { mulberry32 } from '../layout/layouts'
import { roundedD } from '../layout/shapes'
import type { Scene } from './types'

export const rrPath = (x: number, y: number, w: number, h: number, r: number) => new Path2D(roundedD(x, y, w, h, r))

export function heart(g: CanvasRenderingContext2D, x: number, y: number, r: number) {
  g.beginPath()
  g.moveTo(x, y + r)
  g.bezierCurveTo(x - r * 1.6, y, x - r * 0.7, y - r * 1.3, x, y - r * 0.35)
  g.bezierCurveTo(x + r * 0.7, y - r * 1.3, x + r * 1.6, y, x, y + r)
  g.closePath()
}

export function star(g: CanvasRenderingContext2D, x: number, y: number, r: number) {
  g.beginPath()
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const d = i % 2 ? r * 0.48 : r
    g.lineTo(x + Math.cos(a) * d, y + Math.sin(a) * d)
  }
  g.closePath()
}

/** Stiker kecil bergaris tepi: 'hearts' atau 'stars'. */
export function sticker(g: CanvasRenderingContext2D, kind: 'hearts' | 'stars', x: number, y: number, r: number, ink = '#4A3B3B') {
  g.save()
  g.strokeStyle = ink
  g.lineWidth = 6
  g.lineJoin = 'round'
  if (kind === 'hearts') heart(g, x, y, r)
  else star(g, x, y, r)
  g.fillStyle = kind === 'hearts' ? '#F4A292' : '#FBE3A0'
  g.fill()
  g.stroke()
  g.restore()
}

export function tape(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, rot: number, color = 'rgba(247,168,188,.85)') {
  g.save()
  g.translate(x, y)
  g.rotate(rot)
  g.fillStyle = color
  g.fillRect(-w / 2, -h / 2, w, h)
  g.fillStyle = 'rgba(255,255,255,.35)'
  for (let i = -w / 2; i < w / 2; i += h * 0.5) g.fillRect(i, -h / 2, h * 0.25, h)
  g.restore()
}

/** Barcode karangan (bukan kode nyata) dari batang acak yang stabil per seed. */
export function barcode(g: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, seed: number, color: string) {
  const rnd = mulberry32(seed || 1)
  g.fillStyle = color
  let cx = x
  while (cx < x + w) {
    const bw = 3 + Math.floor(rnd() * 3) * 3
    if (rnd() > 0.38) g.fillRect(cx, y, Math.min(bw, x + w - cx), h)
    cx += bw + 3 + Math.floor(rnd() * 2) * 3
  }
}

export function wrapLines(g: CanvasRenderingContext2D, text: string, maxW: number): string[] {
  const out: string[] = []
  let line = ''
  for (const word of text.split(/\s+/)) {
    const test = line ? `${line} ${word}` : word
    if (line && g.measureText(test).width > maxW) {
      out.push(line)
      line = word
    } else line = test
  }
  if (line) out.push(line)
  return out
}

const EN = [
  'Friends gather for the best snapshots in town.',
  'Every frame tells a story worth keeping.',
  'Laughter was the main headline all afternoon.',
  'Locals say the light was simply perfect today.',
  'A little corner of the city full of smiles.',
  'Memories printed fresh, one strip at a time.',
  'Nobody could stop smiling in front of the camera.',
  'The photo booth line grew longer by the minute.',
  'Good company and good light make the best pictures.',
]
const ID = [
  'Sahabat berkumpul untuk jepretan terbaik di kota.',
  'Setiap bingkai menyimpan cerita yang layak disimpan.',
  'Tawa jadi berita utama sepanjang sore.',
  'Warga bilang cahayanya sempurna hari ini.',
  'Sudut kecil kota yang penuh senyum.',
  'Kenangan dicetak segar, satu strip demi satu strip.',
  'Tak ada yang berhenti tersenyum di depan kamera.',
  'Antrean photobooth makin panjang tiap menit.',
  'Teman baik dan cahaya bagus membuat foto terbaik.',
]

/** Teks pengisi ala koran: acak tapi stabil per seed. */
export function filler(seed: number, n: number, lang: string): string {
  const rnd = mulberry32((seed || 1) + 31)
  const bank = lang === 'id' ? ID : EN
  return Array.from({ length: n }, () => bank[Math.floor(rnd() * bank.length)]).join(' ')
}

export function paragraph(g: CanvasRenderingContext2D, s: Scene, text: string, x: number, y: number, w: number, lh: number, maxLines: number, size: number, color: string, family: string) {
  g.save()
  g.font = `400 ${size}px ${family}`
  g.fillStyle = color
  g.textAlign = 'left'
  wrapLines(g, text, w).slice(0, maxLines).forEach((ln, i) => g.fillText(ln, x, y + i * lh, w))
  g.restore()
}

/** Titik acak di kanvas yang tidak menimpa slot foto (untuk doodle). */
export function freeSpots(s: Scene, n: number, pad: number, seed: number): [number, number][] {
  const rnd = mulberry32(seed || 1)
  const out: [number, number][] = []
  for (let tries = 0; tries < n * 40 && out.length < n; tries++) {
    const x = 50 + rnd() * (s.w - 100)
    const y = 50 + rnd() * (s.h - 100)
    const hit = s.slots.some((sl) => x > sl.x - pad && x < sl.x + sl.w + pad && y > sl.y - pad && y < sl.y + sl.h + pad)
    const foot = y > s.h - s.foot + 20 && y < s.h - 20
    if (!hit && !foot) out.push([x, y])
  }
  return out
}
