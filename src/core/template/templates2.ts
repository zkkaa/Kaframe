// Batch S6: 8 template, semua digambar lewat kode. Hiasan hanya di bingkai dan pita atas.
import { barcode, heart, sticker } from './draw'
import { formatDate } from './scene'
import type { Scene, TemplateDef } from './types'

type G = CanvasRenderingContext2D
const HAND = 'Gaegu, "Comic Sans MS", cursive'
const SERIF = '"Playfair Display", Georgia, serif'
const MONO = '"Special Elite", "Courier New", monospace'

function make(id: string, name: string, color: string, top: number, en: string, idn: string, family: string, ink: string, paint: (g: G, s: Scene) => void): TemplateDef {
  return {
    id, name, color, top, foot: 330, padX: 0,
    fx: { stroke: ink, strokeW: 5 },
    fonts: [`700 90px ${family}`],
    fields: [
      { id: 'title', label: 'Title', def: en, defId: idn, pos: (g) => ({ x: g.w / 2, y: g.h - 180, w: g.w - 180, size: 96, family, weight: 700, align: 'center', color: ink }) },
      { id: 'date', kind: 'date', label: 'Date', def: '', pos: (g) => ({ x: g.w / 2, y: g.h - 90, w: g.w - 260, size: 46, family, weight: 400, align: 'center', color: ink }) },
    ],
    paint,
  }
}

const label = (g: G, text: string, x: number, y: number, size: number, color: string, family: string, maxW: number) => {
  g.fillStyle = color
  g.font = `700 ${size}px ${family}`
  g.textAlign = 'center'
  g.fillText(text, x, y, maxW)
}
const frame = (g: G, s: Scene, inset: number, color: string, width = 5) => {
  g.strokeStyle = color
  g.lineWidth = width
  g.strokeRect(inset, inset, s.w - inset * 2, s.h - inset * 2)
}
const circle = (g: G, x: number, y: number, r: number, color: string) => {
  g.fillStyle = color
  g.beginPath()
  g.arc(x, y, r, 0, Math.PI * 2)
  g.fill()
}

export const BATCH2: TemplateDef[] = [
  make('passport', 'Passport', '#2F4858', 190, 'World Traveller', 'Petualang Dunia', SERIF, '#F3D98B', (g, s) => {
    frame(g, s, 24, '#F3D98B')
    label(g, 'PASSPORT', s.w / 2, 130, 90, '#F3D98B', SERIF, s.w - 160)
    barcode(g, 80, s.h - 58, s.w - 160, 26, s.seed, '#F3D98B')
  }),
  make('calendar', 'Calendar', '#FFF9F1', 240, 'Best day ever', 'Hari terbaik', HAND, '#4A3B3B', (g, s) => {
    g.fillStyle = '#E5604C'
    g.fillRect(0, 0, s.w, 170)
    label(g, formatDate(s.date, s.lang), s.w / 2, 115, 70, '#FFF9F1', HAND, s.w - 260)
    for (const x of [70, s.w - 70]) circle(g, x, 40, 18, '#FFF9F1')
    for (let x = 80; x < s.w - 60; x += 70) circle(g, x, 205, 9, '#D9C9EE')
  }),
  make('postcard', 'Postcard', '#F6E7C8', 190, 'Wish you were here', 'Andai kamu di sini', HAND, '#5A4632', (g, s) => {
    for (let x = 0, i = 0; x < s.w; x += 60, i++) {
      g.fillStyle = i % 2 ? '#C4DAF0' : '#E5604C'
      g.fillRect(x, 0, 40, 22)
      g.fillRect(x, s.h - 22, 40, 22)
    }
    label(g, 'POSTCARD', s.w * 0.42, 130, 76, '#5A4632', SERIF, s.w * 0.6)
    frame(g, { ...s, w: s.w }, 34, 'rgba(90,70,50,.3)', 3)
    g.strokeStyle = '#5A4632'
    g.lineWidth = 4
    g.strokeRect(s.w - 180, 50, 110, 120)
    sticker(g, 'hearts', s.w - 125, 112, 34)
  }),
  make('cassette', 'Cassette', '#D9C9EE', 250, 'Side A: us', 'Sisi A: kita', MONO, '#3B2F2F', (g, s) => {
    g.fillStyle = '#FFF9F1'
    g.fillRect(70, 40, s.w - 140, 170)
    g.fillStyle = '#4A3B3B'
    g.fillRect(s.w / 2 - 210, 80, 420, 90)
    for (const x of [s.w / 2 - 150, s.w / 2 + 150]) {
      circle(g, x, 125, 34, '#FBE3A0')
      circle(g, x, 125, 12, '#4A3B3B')
    }
    frame(g, s, 18, '#4A3B3B')
  }),
  make('cafe', 'Cafe menu', '#3F4F45', 210, 'Today’s special', 'Menu hari ini', HAND, '#FFF3D6', (g, s) => {
    frame(g, s, 26, '#C49A6C', 24)
    label(g, 'CAFE KAFRAME', s.w / 2, 130, 72, '#FFF3D6', HAND, s.w - 180)
    label(g, '· · · ✦ · · ·', s.w / 2, 182, 40, '#F4A292', HAND, s.w - 200)
  }),
  make('birthday', 'Birthday', '#FFE3EC', 220, 'Happy birthday!', 'Selamat ulang tahun', HAND, '#8A3B5A', (g, s) => {
    const colors = ['#E5604C', '#FBE3A0', '#C4DAF0', '#C3D6B0', '#D9C9EE']
    const n = Math.floor(s.w / 130)
    for (let i = 0; i < n; i++) {
      const w = s.w / n
      g.fillStyle = colors[i % 5]
      g.beginPath()
      g.moveTo(i * w, 20)
      g.lineTo((i + 1) * w, 20)
      g.lineTo((i + 0.5) * w, 150)
      g.fill()
      circle(g, (i + 0.5) * w, 190, 10, colors[(i + 2) % 5])
    }
  }),
  make('wedding', 'Wedding', '#FBF8F3', 180, 'Forever begins', 'Awal selamanya', SERIF, '#8C7355', (g, s) => {
    frame(g, s, 22, '#C9B08C', 3)
    frame(g, s, 34, '#C9B08C', 2)
    g.strokeStyle = '#C9B08C'
    g.lineWidth = 6
    for (const dx of [-32, 32]) {
      g.beginPath()
      g.arc(s.w / 2 + dx, 110, 48, 0, Math.PI * 2)
      g.stroke()
    }
    g.fillStyle = '#F4A292'
    heart(g, s.w / 2, 110, 20)
    g.fill()
  }),
  make('graduation', 'Graduation', '#26324A', 230, 'We made it!', 'Akhirnya lulus!', SERIF, '#F6D77A', (g, s) => {
    const x = s.w / 2
    g.fillStyle = '#F6D77A'
    g.beginPath()
    g.moveTo(x, 40)
    g.lineTo(x + 140, 100)
    g.lineTo(x, 160)
    g.lineTo(x - 140, 100)
    g.fill()
    g.fillRect(x - 70, 135, 140, 55)
    g.fillRect(x + 118, 100, 8, 90)
    circle(g, x + 122, 195, 15, '#E5604C')
    for (const sx of [110, s.w - 110]) sticker(g, 'stars', sx, 110, 45)
    frame(g, s, 24, '#F6D77A')
  }),
]
