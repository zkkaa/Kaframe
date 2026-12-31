import { barcode, filler, freeSpots, paragraph, sticker, tape } from './draw'
import { drawElement } from '../elements/elements'
import { tint } from './scene'
import { mulberry32 } from '../layout/layouts'
import { rrPath } from './draw'
import { formatDate } from './scene'
import { BATCH2 } from './templates2'
import type { FieldDef, Geo, Pos, TemplateDef } from './types'

const GAEGU = 'Gaegu, "Comic Sans MS", cursive'
const PLAY = '"Playfair Display", Georgia, serif'
const FRAK = '"UnifrakturCook", "Old English Text MT", serif'
const TYPE = '"Special Elite", "Courier New", monospace'
const FRAUNCES = 'Fraunces, Georgia, serif'

const text = (id: string, label: string, def: string, defId: string | undefined, pos: (g: Geo) => Pos): FieldDef => ({ id, label, def, defId, pos })
const date = (pos: (g: Geo) => Pos): FieldDef => ({ id: 'date', kind: 'date', label: 'Date', def: '', pos })

const footTop = (g: Geo) => g.h - g.foot

/** Caption + tanggal di area bawah (gaya dasar). */
const plainFields = (def: string, defId: string): FieldDef[] => [
  text('title', 'Caption', def, defId, (g) => ({ x: g.w / 2, y: g.h - 148, w: g.w - 120, size: 96, family: GAEGU, align: 'center' })),
  date((g) => ({ x: g.w / 2, y: g.h - 58, w: g.w - 240, size: 56, family: GAEGU, weight: 400, align: 'center' })),
]

const dots = (g: CanvasRenderingContext2D, w: number, h: number, step: number, r: number, color: string) => {
  g.fillStyle = color
  for (let y = step / 2; y < h; y += step) for (let x = ((Math.round(y / step) % 2) * step) / 2 + step / 2; x < w; x += step) {
    g.beginPath()
    g.arc(x, y, r, 0, Math.PI * 2)
    g.fill()
  }
}

export const TEMPLATES: TemplateDef[] = [
  {
    id: 'plain', name: 'Plain', color: '#FFFFFF', top: 0, foot: 300, padX: 0, fx: {},
    fonts: ['700 90px Gaegu'], fields: plainFields('Say cheese ♥', 'Bilang cheese ♥'),
  },
  {
    id: 'tape', name: 'Washi tape', color: '#FFFFFF', top: 0, foot: 300, padX: 0, fx: {},
    fonts: ['700 90px Gaegu'], fields: plainFields('Say cheese ♥', 'Bilang cheese ♥'),
    paintTop: (g, s) => {
      g.save()
      g.translate(s.w / 2, 60)
      g.rotate(-0.05)
      for (let x = -180; x < 180; x += 40) {
        g.fillStyle = (x / 40) % 2 ? 'rgba(255,255,255,.85)' : 'rgba(247,168,188,.85)'
        g.fillRect(x, -40, 40, 80)
      }
      g.restore()
    },
  },
  ...(['hearts', 'stars'] as const).map<TemplateDef>((kind) => ({
    id: kind, name: kind === 'hearts' ? 'Hearts' : 'Stars', color: '#FFFFFF', top: 0, foot: 300, padX: 0, fx: {},
    fonts: ['700 90px Gaegu'], fields: plainFields('Say cheese ♥', 'Bilang cheese ♥'),
    paintTop: (g, s) =>
      s.slots.forEach((sl, i) => {
        const r = Math.min(55, sl.w * 0.07)
        sticker(g, kind, i % 2 ? sl.x + r * 0.5 : sl.x + sl.w - r * 0.5, sl.y + r * 0.4, r)
        sticker(g, kind, i % 2 ? sl.x + sl.w - r * 0.8 : sl.x + r * 0.8, sl.y + sl.h - r * 0.45, r * 0.62)
      }),
  })),
  {
    id: 'news', name: 'Newspaper', color: '#F3EDE1', top: 400, foot: 380, padX: 0,
    fx: { stroke: '#2B2523', strokeW: 5, shape: 'rect' },
    fonts: ['700 100px "UnifrakturCook"', '800 80px "Playfair Display"', '400 24px "Playfair Display"'],
    fields: [
      text('title', 'Newspaper name', 'The Daily Kaframe', 'Kaframe Harian', (g) => ({ x: g.w / 2, y: 150, w: g.w - 160, size: 118, family: FRAK, weight: 700, align: 'center', color: '#2B2523' })),
      date((g) => ({ x: g.w / 2, y: 242, w: g.w / 3, size: 30, family: PLAY, weight: 400, align: 'center', color: '#2B2523' })),
      text('headline', 'Headline', 'GOOD TIMES TODAY!', 'HARI YANG INDAH', (g) => ({ x: g.w / 2, y: 355, w: g.w - 120, size: 92, family: PLAY, weight: 800, align: 'center', upper: true, color: '#2B2523' })),
      text('subhead', 'Second headline', 'Another headline', 'Berita berikutnya', (g) => ({ x: 60, y: footTop(g) + 84, w: g.w - 120, size: 50, family: PLAY, weight: 800, align: 'left', color: '#2B2523' })),
    ],
    paint: (g, s) => {
      const ink = '#2B2523'
      g.fillStyle = ink
      g.fillRect(60, 188, s.w - 120, 5)
      g.fillRect(60, 198, s.w - 120, 2)
      g.font = `400 28px ${PLAY}`
      g.textAlign = 'left'
      g.fillText('VOL. I · NO. 1', 60, 242)
      g.textAlign = 'right'
      g.fillText(s.lang === 'id' ? 'EDISI SPESIAL' : 'SPECIAL ISSUE', s.w - 60, 242)
      g.fillRect(60, 262, s.w - 120, 3)
      const ft = s.h - s.foot
      g.fillRect(60, ft + 18, s.w - 120, 4)
      const colW = (s.w - 120 - 60) / 3
      for (let c = 0; c < 3; c++) {
        const x = 60 + c * (colW + 30)
        paragraph(g, s, filler(s.seed + c, 6, s.lang), x, ft + 140, colW, 32, 6, 24, '#4A413C', PLAY)
        if (c < 2) g.fillRect(x + colW + 14, ft + 110, 2, 200)
      }
    },
  },
  {
    id: 'ticket', name: 'Ticket', color: '#6E1F2D', top: 240, foot: 330, padX: 0,
    fx: { stroke: '#FFFFFF', strokeW: 6, shape: 'rect' },
    fonts: ['400 100px "Special Elite"'],
    fields: [
      text('title', 'Title', 'Special Day', 'Hari Spesial', (g) => ({ x: g.w / 2, y: footTop(g) + 125, w: g.w - 160, size: 112, family: TYPE, weight: 400, align: 'center', color: '#FFFFFF' })),
      date((g) => ({ x: g.w / 2, y: footTop(g) + 190, w: g.w - 240, size: 46, family: TYPE, weight: 400, align: 'center', color: '#F1D9D2' })),
    ],
    paint: (g, s) => {
      barcode(g, 120, 66, s.w - 240, 96, s.seed, '#FFFFFF')
      g.fillStyle = '#F1D9D2'
      g.font = `400 34px ${TYPE}`
      g.textAlign = 'center'
      g.fillText(`ADMIT ONE  ·  No. ${String(100000 + (s.seed % 899999))}`, s.w / 2, 218)
      const ft = s.h - s.foot
      g.strokeStyle = 'rgba(255,255,255,.55)'
      g.lineWidth = 3
      g.setLineDash([16, 14])
      for (const y of [s.top - 22, ft + 26]) {
        g.beginPath()
        g.moveTo(70, y)
        g.lineTo(s.w - 70, y)
        g.stroke()
      }
      g.setLineDash([])
      barcode(g, 120, ft + 222, s.w - 240, 40, s.seed + 5, '#FFFFFF')
    },
    cut: (g, s) => {
      g.save()
      g.globalCompositeOperation = 'destination-out'
      for (const y of [s.top - 22, s.h - s.foot + 26]) for (const x of [0, s.w]) {
        g.beginPath()
        g.arc(x, y, 38, 0, Math.PI * 2)
        g.fill()
      }
      g.restore()
    },
    brand: (g) => ({ x: g.w / 2, y: g.h - 30, align: 'center', size: 38, color: '#F1D9D2' }),
  },
  {
    id: 'film', name: 'Film strip', color: '#1F1B1A', top: 0, foot: 300, padX: 120,
    fx: { stroke: false, shape: 'round' },
    fonts: ['italic 800 100px Fraunces'],
    fields: [
      text('title', 'Word', 'memories', 'kenangan', (g) => ({ x: g.w / 2, y: g.h - 150, w: g.w - 300, size: 124, family: FRAUNCES, weight: 800, italic: true, align: 'center', color: '#F7F1EA' })),
      date((g) => ({ x: g.w / 2, y: g.h - 62, w: g.w - 300, size: 50, family: GAEGU, weight: 400, align: 'center', color: '#CBBFB3' })),
    ],
    paint: (g, s) => {
      g.fillStyle = '#F1E7DA'
      for (const cx of [s.tpl.padX / 2, s.w - s.tpl.padX / 2]) for (let y = 46; y < s.h - 70; y += 104) {
        g.fill(rrPath(cx - 24, y, 48, 62, 12))
      }
      g.strokeStyle = '#3A3433'
      g.lineWidth = 4
      g.strokeRect(s.tpl.padX - 18, 18, s.w - 2 * s.tpl.padX + 36, s.h - 36)
    },
  },
  {
    id: 'polaroid', name: 'Polaroid', color: '#E8E2D9', top: 0, foot: 300, padX: 0, tilt: 3,
    fx: { card: '#FFFFFF', pad: [26, 26, 110, 26], radius: 10, shadow: true, stroke: false },
    fonts: ['700 90px Gaegu'], fields: plainFields('Good times ♥', 'Waktu indah ♥'),
  },
  {
    id: 'stamp', name: 'Stamp', color: '#FFFFFF', top: 200, foot: 330, padX: 0,
    fx: {},
    fonts: ['italic 800 90px Fraunces', '700 60px Gaegu'],
    fields: [
      text('title', 'Title', 'Best Moments', 'Momen Terbaik', (g) => ({ x: g.w / 2, y: 135, w: g.w - 200, size: 104, family: FRAUNCES, weight: 800, italic: true, align: 'center', color: '#4A3B3B' })),
      text('note', 'Note', 'Save the best moment', 'Simpan momen terbaik', (g) => ({ x: g.w / 2, y: footTop(g) + 130, w: g.w - 200, size: 62, family: GAEGU, align: 'center' })),
      date((g) => ({ x: g.w / 2, y: footTop(g) + 210, w: g.w - 240, size: 50, family: GAEGU, weight: 400, align: 'center' })),
    ],
    paint: (g, s) => {
      g.strokeStyle = s.dark ? '#F7F1EA' : '#4A3B3B'
      g.lineWidth = 4
      g.stroke(rrPath(36, 36, s.w - 72, s.h - 72, 8))
      g.fillStyle = s.dark ? '#F7F1EA' : '#4A3B3B'
      g.fillRect(100, 172, s.w - 200, 3)
    },
    cut: (g, s) => {
      g.save()
      g.globalCompositeOperation = 'destination-out'
      const r = 20
      const step = 64
      for (let x = step / 2; x < s.w; x += step) for (const y of [0, s.h]) {
        g.beginPath()
        g.arc(x, y, r, 0, Math.PI * 2)
        g.fill()
      }
      for (let y = step / 2; y < s.h; y += step) for (const x of [0, s.w]) {
        g.beginPath()
        g.arc(x, y, r, 0, Math.PI * 2)
        g.fill()
      }
      g.restore()
    },
  },
  {
    id: 'scrapbook', name: 'Scrapbook', color: '#F5EEDF', top: 80, foot: 340, padX: 0, tilt: 3,
    fx: { card: '#FFFFFF', pad: [16, 16, 16, 16], radius: 6, shadow: true, stroke: false },
    fonts: ['700 100px Gaegu'],
    fields: [
      text('title', 'Title', 'my favorite day', 'hari favoritku', (g) => ({ x: g.w / 2, y: footTop(g) + 165, w: g.w - 160, size: 124, family: GAEGU, align: 'center', color: '#E5604C', rot: -0.04 })),
      date((g) => ({ x: g.w / 2, y: footTop(g) + 250, w: g.w - 240, size: 54, family: GAEGU, weight: 400, align: 'center' })),
    ],
    paint: (g, s) => {
      g.strokeStyle = s.dark ? 'rgba(255,255,255,.12)' : 'rgba(120,100,80,.16)'
      g.lineWidth = 2
      for (let x = 0; x < s.w; x += 60) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, s.h); g.stroke() }
      for (let y = 0; y < s.h; y += 60) { g.beginPath(); g.moveTo(0, y); g.lineTo(s.w, y); g.stroke() }
      freeSpots(s, 7, 30, s.seed).forEach(([x, y], i) => sticker(g, i % 2 ? 'hearts' : 'stars', x, y, 26 + (i % 3) * 8))
    },
    paintTop: (g, s) => {
      const rnd = mulberry32(s.seed + 3)
      const colors = ['rgba(247,168,188,.85)', 'rgba(251,227,160,.9)', 'rgba(196,218,240,.9)', 'rgba(205,235,221,.9)']
      s.slots.forEach((sl, i) => tape(g, sl.x + sl.w / 2, sl.y + 6, Math.min(220, sl.w * 0.4), 54, (rnd() - 0.5) * 0.3 + sl.rot, colors[i % 4]))
    },
  },
  {
    id: 'cinema', name: 'Retro ticket', color: '#F2E6CB', top: 260, foot: 400, padX: 0,
    fx: { card: '#1E1B1A', pad: [18, 18, 18, 18], radius: 40, stroke: false },
    fonts: ['800 100px "Playfair Display"', '400 30px "Playfair Display"', '400 36px "Special Elite"'],
    fields: [
      text('title', 'Title', 'Kaframe Art', 'Seni Kaframe', (g) => ({ x: g.w / 2, y: 150, w: g.w - 160, size: 112, family: PLAY, weight: 800, align: 'center', upper: true, spacing: 6, color: '#1E1B1A' })),
      text('strap', 'Subtitle', 'Photo Booth Memories', 'Kenangan Photobooth', (g) => ({ x: g.w / 2, y: 215, w: g.w - 200, size: 34, family: PLAY, weight: 400, italic: true, align: 'center', color: '#1E1B1A' })),
      text('year', 'Year', '', undefined, (g) => ({ x: g.w - 70, y: footTop(g) + 150, w: 520, size: 150, family: PLAY, weight: 800, align: 'right', color: '#1E1B1A' })),
      date((g) => ({ x: g.w - 70, y: footTop(g) + 215, w: 520, size: 40, family: PLAY, weight: 400, align: 'right', color: '#1E1B1A' })),
    ],
    paint: (g, s) => {
      g.fillStyle = '#1E1B1A'
      g.fillRect(60, 165, s.w - 120, 4)
      g.fillRect(60, 232, s.w - 120, 2)
      const ft = s.h - s.foot
      paragraph(g, s, s.lang === 'id' ? 'Di sudut kota, persahabatan ini terekam dalam satu bingkai.' : 'In a corner of the city, this friendship is neatly captured in a single frame.', 70, ft + 80, 560, 38, 4, 30, '#1E1B1A', PLAY)
      g.fillRect(60, s.h - 130, s.w - 120, 90)
      g.fillStyle = '#F2E6CB'
      g.font = `400 36px ${TYPE}`
      g.textAlign = 'left'
      g.fillText('TICKET · KAFRAME ART', 90, s.h - 70)
    },
    brand: (g) => ({ x: g.w - 90, y: g.h - 70, align: 'right', size: 40, color: '#F2E6CB' }),
  },
  {
    id: 'names', name: 'Names', color: '#FFFFFF', top: 0, foot: 470, padX: 0,
    fx: { stroke: '#CFC8C0', strokeW: 3, shape: 'rect' },
    fonts: ['700 80px "Playfair Display"', 'italic 400 44px "Playfair Display"'],
    fields: [
      text('name1', 'First name', 'Natalia', undefined, (g) => ({ x: g.w / 2, y: footTop(g) + 140, w: g.w - 160, size: 88, family: PLAY, weight: 700, align: 'center', upper: true, spacing: 14 })),
      text('name2', 'Second name', 'Robert', undefined, (g) => ({ x: g.w / 2, y: footTop(g) + 300, w: g.w - 160, size: 88, family: PLAY, weight: 700, align: 'center', upper: true, spacing: 14 })),
      date((g) => ({ x: g.w / 2, y: footTop(g) + 390, w: g.w - 240, size: 40, family: PLAY, weight: 400, align: 'center', spacing: 5 })),
    ],
    paint: (g, s) => {
      const ft = s.h - s.foot
      g.fillStyle = s.text
      g.font = `italic 400 46px ${PLAY}`
      g.textAlign = 'center'
      g.fillText(s.lang === 'id' ? 'dan' : 'and', s.w / 2, ft + 222)
    },
  },
  {
    id: 'candy', name: 'Candy', color: '#FAD7E3', top: 180, foot: 340, padX: 0,
    fx: { card: '#FFFFFF', pad: [14, 14, 14, 14], radius: 44, stroke: '#4A3B3B', strokeW: 5 },
    fonts: ['700 100px Gaegu'],
    fields: [
      text('title', 'Title', 'Photo Day', 'Hari Foto', (g) => ({ x: g.w / 2, y: 145, w: g.w - 160, size: 112, family: GAEGU, align: 'center', color: '#E5604C' })),
      text('note', 'Caption', 'Sweet memories ♥', 'Kenangan manis ♥', (g) => ({ x: g.w / 2, y: footTop(g) + 150, w: g.w - 160, size: 84, family: GAEGU, align: 'center' })),
      date((g) => ({ x: g.w / 2, y: footTop(g) + 240, w: g.w - 240, size: 54, family: GAEGU, weight: 400, align: 'center' })),
    ],
    paint: (g, s) => {
      dots(g, s.w, s.h, 70, 10, 'rgba(255,255,255,.65)')
      g.fillStyle = '#FFFFFF'
      for (let x = 0; x < s.w + 40; x += 80) { g.beginPath(); g.arc(x, 0, 40, 0, Math.PI); g.fill() }
      for (let x = 40; x < s.w + 40; x += 80) { g.beginPath(); g.arc(x, s.h, 40, Math.PI, 0); g.fill() }
      freeSpots(s, 6, 26, s.seed + 9).forEach(([x, y], i) => sticker(g, i % 2 ? 'hearts' : 'stars', x, y, 22 + (i % 3) * 6))
    },
  },
  {
    id: 'checker', name: 'Checker', color: '#F7B8CB', top: 40, foot: 390, padX: 0,
    fx: { card: '#FFFFFF', pad: [16, 16, 16, 16], radius: 60, stroke: '#4A3B3B', strokeW: 5 },
    fonts: ['italic 800 120px Fraunces'],
    fields: [
      text('title', 'Title', 'Cheese!', 'Cheese!', (g) => ({ x: g.w / 2, y: footTop(g) + 200, w: g.w - 160, size: 136, family: FRAUNCES, weight: 800, italic: true, align: 'center', color: '#7B4BC4' })),
      date((g) => ({ x: g.w / 2, y: footTop(g) + 290, w: g.w - 240, size: 54, family: GAEGU, weight: 400, align: 'center' })),
    ],
    paint: (g, s) => {
      const q = 90
      g.fillStyle = 'rgba(255,255,255,.7)'
      for (let y = 0; y < s.h; y += q) for (let x = 0; x < s.w; x += q) if (((x + y) / q) % 2 === 0) g.fillRect(x, y, q, q)
    },
  },

  {
    id: 'boarding', name: 'Boarding pass', color: '#EAF3FB', top: 280, foot: 300, padX: 0,
    fx: { stroke: '#2E5E8C', strokeW: 6, shape: 'rect' },
    fonts: ['400 60px "Special Elite"'],
    fields: [
      text('from', 'From', 'Home', 'Rumah', (g) => ({ x: 70, y: 215, w: g.w / 2 - 140, size: 74, family: TYPE, weight: 400, align: 'left', upper: true, color: '#1F3F5F' })),
      text('to', 'To', 'Fun Land', 'Negeri Seru', (g) => ({ x: g.w - 70, y: 215, w: g.w / 2 - 140, size: 74, family: TYPE, weight: 400, align: 'right', upper: true, color: '#1F3F5F' })),
      date((g) => ({ x: g.w / 2, y: g.h - 150, w: g.w - 240, size: 48, family: TYPE, weight: 400, align: 'center', color: '#1F3F5F' })),
    ],
    paint: (g, s) => {
      g.fillStyle = '#2E5E8C'
      g.fillRect(0, 0, s.w, 96)
      g.fillStyle = '#FFFFFF'
      g.font = `400 48px ${TYPE}`
      g.textAlign = 'left'
      g.fillText('BOARDING PASS', 70, 66)
      g.textAlign = 'right'
      g.fillText('✈', s.w - 70, 66)
      g.fillStyle = '#5E86AD'
      g.font = `400 28px ${TYPE}`
      g.textAlign = 'left'
      g.fillText('FROM', 70, 150)
      g.textAlign = 'right'
      g.fillText('TO', s.w - 70, 150)
      g.textAlign = 'center'
      g.font = `400 70px ${TYPE}`
      g.fillText('✈', s.w / 2, 205)
      g.strokeStyle = '#2E5E8C'
      g.lineWidth = 3
      g.setLineDash([14, 12])
      g.beginPath(); g.moveTo(60, s.top - 20); g.lineTo(s.w - 60, s.top - 20); g.stroke()
      g.setLineDash([])
      barcode(g, 120, s.h - 110, s.w - 240, 46, s.seed, '#1F3F5F')
    },
    brand: (g) => ({ x: g.w / 2, y: g.h - 28, align: 'center', size: 36, color: '#5E86AD' }),
  },
  {
    id: 'receipt', name: 'Receipt', color: '#FBFAF6', top: 330, foot: 600, padX: 0,
    fx: { stroke: '#3B3B3B', strokeW: 4, shape: 'rect' },
    fonts: ['400 60px "Special Elite"'],
    fields: [
      text('title', 'Shop name', 'Kaframe Mart', 'Toko Kaframe', (g) => ({ x: g.w / 2, y: 130, w: g.w - 160, size: 86, family: TYPE, weight: 400, align: 'center', upper: true, color: '#2B2B2B' })),
      date((g) => ({ x: g.w / 2, y: 215, w: g.w - 240, size: 38, family: TYPE, weight: 400, align: 'center', color: '#2B2B2B' })),
      text('thanks', 'Thanks', 'Thank you!', 'Terima kasih!', (g) => ({ x: g.w / 2, y: footTop(g) + 490, w: g.w - 160, size: 64, family: TYPE, weight: 400, align: 'center', upper: true, color: '#2B2B2B' })),
    ],
    paint: (g, s) => {
      g.fillStyle = '#2B2B2B'
      g.font = `400 36px ${TYPE}`
      const row = (y: number, a: string, b: string) => {
        g.textAlign = 'left'; g.fillText(a, 70, y)
        g.textAlign = 'right'; g.fillText(b, s.w - 70, y)
      }
      g.strokeStyle = '#2B2B2B'; g.lineWidth = 3; g.setLineDash([12, 10])
      for (const y of [262, s.h - s.foot + 20, s.h - s.foot + 255]) { g.beginPath(); g.moveTo(60, y); g.lineTo(s.w - 60, y); g.stroke() }
      g.setLineDash([])
      const ft = s.h - s.foot
      const free = '♥'
      row(ft + 90, s.lang === 'id' ? '1x SENYUM' : '1x BIG SMILE', free)
      row(ft + 145, s.lang === 'id' ? '1x TAWA' : '1x LAUGH', free)
      row(ft + 200, s.lang === 'id' ? '1x KENANGAN' : '1x MEMORY', free)
      row(ft + 315, 'TOTAL', s.lang === 'id' ? 'TAK TERNILAI' : 'PRICELESS')
      barcode(g, 140, ft + 340, s.w - 280, 50, s.seed, '#2B2B2B')
    },
    cut: (g, s) => {
      g.save()
      g.globalCompositeOperation = 'destination-out'
      g.beginPath(); g.moveTo(0, s.h)
      for (let x = 0; x <= s.w + 30; x += 30) { g.lineTo(x, s.h - 28); g.lineTo(x + 15, s.h) }
      g.closePath(); g.fill()
      g.restore()
    },
    brand: (g) => ({ x: g.w - 60, y: g.h - 50, align: 'right', size: 36, color: '#8A8A8A' }),
  },
  {
    id: 'magazine', name: 'Magazine', color: '#FFFFFF', top: 340, foot: 380, padX: 0,
    fx: { stroke: false, shape: 'rect' },
    fonts: ['800 150px "Playfair Display"', 'italic 800 80px "Playfair Display"'],
    fields: [
      text('title', 'Magazine name', 'KAFRAME', undefined, (g) => ({ x: g.w / 2, y: 215, w: g.w - 140, size: 190, family: PLAY, weight: 800, align: 'center', spacing: 8, color: '#E5604C' })),
      text('headline', 'Headline', 'The Smile Issue', 'Edisi Senyum', (g) => ({ x: 60, y: footTop(g) + 130, w: g.w - 120, size: 104, family: PLAY, weight: 800, italic: true, align: 'left', color: '#1E1B1A' })),
      text('strap', 'Subtitle', 'Our best day ever', 'Hari terbaik kita', (g) => ({ x: 60, y: footTop(g) + 220, w: g.w - 120, size: 54, family: PLAY, weight: 400, align: 'left', color: '#4A3B3B' })),
      date((g) => ({ x: g.w / 2, y: 290, w: g.w - 240, size: 34, family: PLAY, weight: 400, align: 'center', spacing: 4, color: '#1E1B1A' })),
    ],
    paint: (g, s) => {
      g.fillStyle = '#1E1B1A'
      g.fillRect(60, 252, s.w - 120, 3)
      g.fillStyle = '#F2C14E'
      g.beginPath(); g.arc(s.w - 130, s.h - 150, 80, 0, Math.PI * 2); g.fill()
      g.fillStyle = '#1E1B1A'; g.textAlign = 'center'; g.font = `800 40px ${PLAY}`
      g.fillText(s.lang === 'id' ? 'SPESIAL' : 'SPECIAL', s.w - 130, s.h - 140)
    },
  },
  {
    id: 'y2k', name: 'Y2K', color: '#C9D7FF', top: 100, foot: 330, padX: 0,
    fx: { card: '#FFFFFF', pad: [18, 18, 18, 18], radius: 26, stroke: '#7B6CF0', strokeW: 7 },
    fonts: ['700 100px Gaegu'],
    fields: [
      text('title', 'Title', 'y2k vibes', 'gaya y2k', (g) => ({ x: g.w / 2, y: footTop(g) + 165, w: g.w - 160, size: 130, family: GAEGU, align: 'center', color: '#5B4BD6' })),
      date((g) => ({ x: g.w / 2, y: footTop(g) + 250, w: g.w - 240, size: 52, family: GAEGU, weight: 400, align: 'center', color: '#5B4BD6' })),
    ],
    paint: (g, s) => {
      const gr = g.createLinearGradient(0, 0, s.w, s.h)
      gr.addColorStop(0, tint(s.color, 0.25)); gr.addColorStop(0.5, s.color); gr.addColorStop(1, '#E4C9FF')
      g.fillStyle = gr; g.fillRect(0, 0, s.w, s.h)
      freeSpots(s, 9, 40, s.seed + 4).forEach(([x, y], i) => drawElement(g, i % 3 ? 'sparkle' : 'star', x, y, 70 + (i % 3) * 20))
    },
  },
  {
    id: 'garden', name: 'Garden', color: '#DDF0DA', top: 120, foot: 340, padX: 0, tilt: 2,
    fx: { card: '#FFFFFF', pad: [16, 16, 16, 16], radius: 30, stroke: '#4A3B3B', strokeW: 5 },
    fonts: ['700 100px Gaegu'],
    fields: [
      text('title', 'Title', 'Spring day', 'Hari musim semi', (g) => ({ x: g.w / 2, y: footTop(g) + 170, w: g.w - 160, size: 124, family: GAEGU, align: 'center', color: '#3F7D4E' })),
      date((g) => ({ x: g.w / 2, y: footTop(g) + 255, w: g.w - 240, size: 52, family: GAEGU, weight: 400, align: 'center', color: '#3F7D4E' })),
    ],
    paintTop: (g, s) => {
      const kinds = ['flower', 'daisy', 'butterfly', 'flower', 'daisy']
      freeSpots(s, 12, 24, s.seed + 11).forEach(([x, y], i) => drawElement(g, kinds[i % kinds.length], x, y, 90 + (i % 3) * 20))
    },
  },
  {
    id: 'notebook', name: 'Notebook', color: '#FFFDF5', top: 110, foot: 340, padX: 70, tilt: 2,
    fx: { card: '#FFFFFF', pad: [16, 16, 16, 16], radius: 6, shadow: true, stroke: false },
    fonts: ['700 100px Gaegu'],
    fields: [
      text('title', 'Title', 'my diary', 'buku harianku', (g) => ({ x: g.w / 2 + 30, y: footTop(g) + 170, w: g.w - 280, size: 124, family: GAEGU, align: 'center', color: '#3F6FB0' })),
      date((g) => ({ x: g.w / 2 + 30, y: footTop(g) + 255, w: g.w - 300, size: 52, family: GAEGU, weight: 400, align: 'center', color: '#3F6FB0' })),
    ],
    paint: (g, s) => {
      g.strokeStyle = '#BFD7EA'; g.lineWidth = 3
      for (let y = 160; y < s.h; y += 70) { g.beginPath(); g.moveTo(0, y); g.lineTo(s.w, y); g.stroke() }
      g.strokeStyle = '#F4A292'; g.lineWidth = 4
      g.beginPath(); g.moveTo(112, 0); g.lineTo(112, s.h); g.stroke()
      for (let y = 90; y < s.h - 40; y += 130) {
        g.fillStyle = '#E7E3DE'; g.strokeStyle = '#4A3B3B'; g.lineWidth = 4
        g.beginPath(); g.arc(46, y, 20, 0, Math.PI * 2); g.fill(); g.stroke()
      }
    },
  },
  {
    id: 'sky', name: 'Cloud sky', color: '#CFE6FA', top: 140, foot: 340, padX: 0,
    fx: { card: '#FFFFFF', pad: [16, 16, 16, 16], radius: 44, stroke: '#4A3B3B', strokeW: 5 },
    fonts: ['700 100px Gaegu'],
    fields: [
      text('title', 'Title', 'Cloud nine', 'Awan sembilan', (g) => ({ x: g.w / 2, y: footTop(g) + 170, w: g.w - 160, size: 124, family: GAEGU, align: 'center', color: '#3F6FB0' })),
      date((g) => ({ x: g.w / 2, y: footTop(g) + 255, w: g.w - 240, size: 52, family: GAEGU, weight: 400, align: 'center', color: '#3F6FB0' })),
    ],
    paint: (g, s) => {
      const gr = g.createLinearGradient(0, 0, 0, s.h)
      gr.addColorStop(0, s.color); gr.addColorStop(1, tint(s.color, 0.7))
      g.fillStyle = gr; g.fillRect(0, 0, s.w, s.h)
      freeSpots(s, 9, 40, s.seed + 2).forEach(([x, y], i) => drawElement(g, i % 3 === 0 ? 'star' : 'cloud', x, y, i % 3 === 0 ? 70 : 150 + (i % 2) * 40))
    },
  },
  {
    id: 'neon', name: 'Neon night', color: '#1B1630', top: 100, foot: 330, padX: 0,
    fx: { stroke: '#FF5CA8', strokeW: 9, shape: 'rect', glow: '#FF5CA8' },
    fonts: ['700 100px Gaegu'],
    fields: [
      text('title', 'Title', 'Neon night', 'Malam neon', (g) => ({ x: g.w / 2, y: footTop(g) + 165, w: g.w - 160, size: 128, family: GAEGU, align: 'center', color: '#7DF9FF', glow: '#7DF9FF' })),
      date((g) => ({ x: g.w / 2, y: footTop(g) + 250, w: g.w - 240, size: 52, family: GAEGU, weight: 400, align: 'center', color: '#FF9AD0', glow: '#FF5CA8' })),
    ],
    paint: (g, s) => {
      g.save()
      g.strokeStyle = '#7DF9FF'; g.lineWidth = 6; g.shadowColor = '#7DF9FF'; g.shadowBlur = 30
      g.stroke(rrPath(34, 34, s.w - 68, s.h - 68, 40))
      g.restore()
    },
  },
  {
    id: 'comic', name: 'Comic', color: '#FFE45C', top: 260, foot: 300, padX: 0,
    fx: { stroke: '#1E1B1A', strokeW: 11, shape: 'rect' },
    fonts: ['italic 800 130px Fraunces'],
    fields: [
      text('title', 'Title', 'WOW!', 'WOW!', (g) => ({ x: g.w / 2, y: 190, w: 420, size: 140, family: FRAUNCES, weight: 800, italic: true, align: 'center', color: '#FFFFFF' })),
      date((g) => ({ x: g.w / 2, y: g.h - 110, w: g.w - 240, size: 52, family: GAEGU, align: 'center', color: '#1E1B1A' })),
    ],
    paint: (g, s) => {
      dots(g, s.w, s.h, 44, 8, 'rgba(244,180,0,.65)')
      const cx = s.w / 2, cy = 150
      g.beginPath()
      for (let i = 0; i < 28; i++) {
        const a = (i * Math.PI) / 14
        const r = i % 2 ? 150 : 215
        g.lineTo(cx + Math.cos(a) * r * 1.6, cy + Math.sin(a) * r * 0.62)
      }
      g.closePath(); g.fillStyle = '#E5604C'; g.fill(); g.strokeStyle = '#1E1B1A'; g.lineWidth = 9; g.lineJoin = 'round'; g.stroke()
    },
  },
  {
    id: 'sunset', name: 'Sunset', color: '#F7A072', top: 120, foot: 340, padX: 0,
    fx: { stroke: '#FFFFFF', strokeW: 9, shape: 'rect' },
    fonts: ['italic 700 100px "Playfair Display"'],
    fields: [
      text('title', 'Title', 'Golden hour', 'Jam keemasan', (g) => ({ x: g.w / 2, y: footTop(g) + 165, w: g.w - 160, size: 116, family: PLAY, weight: 700, italic: true, align: 'center', color: '#FFFFFF' })),
      date((g) => ({ x: g.w / 2, y: footTop(g) + 250, w: g.w - 240, size: 46, family: PLAY, weight: 400, align: 'center', color: '#FFF1E6', spacing: 4 })),
    ],
    paint: (g, s) => {
      const gr = g.createLinearGradient(0, 0, 0, s.h)
      gr.addColorStop(0, tint(s.color, 0.55)); gr.addColorStop(0.55, s.color); gr.addColorStop(1, '#E56B9A')
      g.fillStyle = gr; g.fillRect(0, 0, s.w, s.h)
      g.fillStyle = 'rgba(255,241,200,.55)'
      g.beginPath(); g.arc(s.w / 2, s.h - s.foot + 10, 200, Math.PI, 0); g.fill()
    },
  },
  {
    id: 'retroos', name: 'Retro window', color: '#C8C8C8', top: 130, foot: 320, padX: 0,
    fx: { stroke: '#000000', strokeW: 5, shape: 'rect' },
    fonts: ['400 60px "Special Elite"'],
    fields: [
      text('title', 'Message', 'Loading smile...', 'Memuat senyum...', (g) => ({ x: g.w / 2, y: footTop(g) + 150, w: g.w - 160, size: 78, family: TYPE, weight: 400, align: 'center', color: '#000000' })),
      date((g) => ({ x: g.w / 2, y: footTop(g) + 235, w: g.w - 240, size: 44, family: TYPE, weight: 400, align: 'center', color: '#000000' })),
    ],
    paint: (g, s) => {
      const gr = g.createLinearGradient(0, 0, s.w, 0)
      gr.addColorStop(0, '#000080'); gr.addColorStop(1, '#1084D0')
      g.fillStyle = gr; g.fillRect(14, 14, s.w - 28, 80)
      g.fillStyle = '#FFFFFF'; g.font = `400 44px ${TYPE}`; g.textAlign = 'left'; g.fillText('kaframe.exe', 40, 68)
      for (let i = 0; i < 3; i++) {
        const x = s.w - 40 - 62 * (i + 1)
        g.fillStyle = '#C8C8C8'; g.fillRect(x, 26, 52, 52)
        g.strokeStyle = '#FFFFFF'; g.lineWidth = 4; g.strokeRect(x, 26, 52, 52)
        g.fillStyle = '#000'; g.font = `700 36px ${TYPE}`; g.textAlign = 'center'; g.fillText(['×', '▢', '–'][i], x + 26, 62)
      }
      g.strokeStyle = '#FFFFFF'; g.lineWidth = 6
      g.strokeRect(6, 6, s.w - 12, s.h - 12)
      g.strokeStyle = '#7A7A7A'; g.lineWidth = 4
      g.strokeRect(10, 10, s.w - 20, s.h - 20)
    },
  },
  {
    id: 'clothesline', name: 'Clothesline', color: '#F6F0E6', top: 160, foot: 330, padX: 0, tilt: 3,
    fx: { card: '#FFFFFF', pad: [16, 16, 70, 16], radius: 8, shadow: true, stroke: false },
    fonts: ['700 100px Gaegu'],
    fields: [
      text('title', 'Title', 'hung to dry', 'dijemur dulu', (g) => ({ x: g.w / 2, y: footTop(g) + 165, w: g.w - 160, size: 118, family: GAEGU, align: 'center', color: '#8A5A3C' })),
      date((g) => ({ x: g.w / 2, y: footTop(g) + 250, w: g.w - 240, size: 52, family: GAEGU, weight: 400, align: 'center' })),
    ],
    paint: (g, s) => {
      const rows = [...new Set(s.slots.map((sl) => Math.round(sl.y / 40)))]
      g.strokeStyle = '#6B5642'; g.lineWidth = 4
      for (const r of rows) {
        const y = r * 40 - 30
        g.beginPath(); g.moveTo(0, y - 20); g.quadraticCurveTo(s.w / 2, y + 28, s.w, y - 20); g.stroke()
      }
    },
    paintTop: (g, s) => {
      s.slots.forEach((sl) => {
        g.save(); g.translate(sl.x + sl.w / 2, sl.y + 4); g.rotate(sl.rot)
        g.fillStyle = '#D9A66B'; g.strokeStyle = '#4A3B3B'; g.lineWidth = 4
        g.fillRect(-14, -34, 28, 74); g.strokeRect(-14, -34, 28, 74)
        g.fillStyle = '#4A3B3B'; g.fillRect(-14, 0, 28, 5)
        g.restore()
      })
    },
  },
]

TEMPLATES.push(...BATCH2)

export const getTemplate = (id: string) => TEMPLATES.find((t) => t.id === id) ?? TEMPLATES[0]
