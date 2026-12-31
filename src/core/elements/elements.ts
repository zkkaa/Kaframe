/**
 * Elemen (stiker doodle) digambar lewat kode di kotak size x size berpusat di (cx, cy).
 * Set awal 30 doodle (D45). Ilustrasi tambahan dari user menyusul sebagai gambar.
 */
import { getArt } from './art'

const INK = '#4A3B3B'
type Draw = (g: CanvasRenderingContext2D, u: number) => void // u = setengah ukuran; asal di tengah

const fillStroke = (g: CanvasRenderingContext2D, fill?: string) => {
  if (fill) {
    g.fillStyle = fill
    g.fill()
  }
  g.stroke()
}
const circle = (g: CanvasRenderingContext2D, x: number, y: number, r: number, fill?: string) => {
  g.beginPath()
  g.arc(x, y, r, 0, Math.PI * 2)
  fillStroke(g, fill)
}
const poly = (g: CanvasRenderingContext2D, pts: [number, number][], u: number, fill?: string) => {
  g.beginPath()
  pts.forEach(([x, y], i) => (i ? g.lineTo(x * u, y * u) : g.moveTo(x * u, y * u)))
  g.closePath()
  fillStroke(g, fill)
}
const heartP = (g: CanvasRenderingContext2D, x: number, y: number, r: number) => {
  g.beginPath()
  g.moveTo(x, y + r)
  g.bezierCurveTo(x - r * 1.6, y, x - r * 0.7, y - r * 1.3, x, y - r * 0.35)
  g.bezierCurveTo(x + r * 0.7, y - r * 1.3, x + r * 1.6, y, x, y + r)
  g.closePath()
}
const starP = (g: CanvasRenderingContext2D, r: number, y = 0) => {
  g.beginPath()
  for (let i = 0; i < 10; i++) {
    const a = -Math.PI / 2 + (i * Math.PI) / 5
    const d = i % 2 ? r * 0.48 : r
    g.lineTo(Math.cos(a) * d, y + Math.sin(a) * d)
  }
  g.closePath()
}
/** Gabungan lingkaran dengan satu garis tepi luar (awan, dll.). */
const blob = (g: CanvasRenderingContext2D, cs: [number, number, number][], fill: string) => {
  g.fillStyle = INK
  for (const [x, y, r] of cs) { g.beginPath(); g.arc(x, y, r + g.lineWidth / 2, 0, Math.PI * 2); g.fill() }
  g.fillStyle = fill
  for (const [x, y, r] of cs) { g.beginPath(); g.arc(x, y, r - g.lineWidth / 2, 0, Math.PI * 2); g.fill() }
}

const D: Record<string, { name: string; draw: Draw }> = {
  heart: { name: 'Heart', draw: (g, u) => { heartP(g, 0, 0.05 * u, 0.55 * u); fillStroke(g, '#F4A292') } },
  heartPink: { name: 'Pink heart', draw: (g, u) => { heartP(g, 0, 0.05 * u, 0.55 * u); fillStroke(g, '#F9B7CB'); g.fillStyle = 'rgba(255,255,255,.7)'; g.beginPath(); g.arc(-0.35 * u, -0.2 * u, 0.1 * u, 0, 7); g.fill() } },
  heartLine: { name: 'Heart outline', draw: (g, u) => { heartP(g, 0, 0.05 * u, 0.55 * u); g.stroke(); heartP(g, 0, 0.1 * u, 0.36 * u); g.stroke() } },
  star: { name: 'Star', draw: (g, u) => { starP(g, 0.95 * u); fillStroke(g, '#FBE3A0') } },
  starPink: { name: 'Pink star', draw: (g, u) => { starP(g, 0.95 * u); fillStroke(g, '#F9B7CB') } },
  sparkle: { name: 'Sparkle', draw: (g, u) => { g.beginPath(); g.moveTo(0, -0.95 * u); g.quadraticCurveTo(0.12 * u, -0.12 * u, 0.95 * u, 0); g.quadraticCurveTo(0.12 * u, 0.12 * u, 0, 0.95 * u); g.quadraticCurveTo(-0.12 * u, 0.12 * u, -0.95 * u, 0); g.quadraticCurveTo(-0.12 * u, -0.12 * u, 0, -0.95 * u); fillStroke(g, '#FFF3B0') } },
  flower: { name: 'Flower', draw: (g, u) => { for (let i = 0; i < 5; i++) { const a = (i * Math.PI * 2) / 5 - Math.PI / 2; circle(g, Math.cos(a) * 0.45 * u, Math.sin(a) * 0.45 * u, 0.32 * u, '#F9B7CB') } circle(g, 0, 0, 0.26 * u, '#FBE3A0') } },
  daisy: { name: 'Daisy', draw: (g, u) => { for (let i = 0; i < 8; i++) { g.save(); g.rotate((i * Math.PI) / 4); g.beginPath(); g.ellipse(0, -0.62 * u, 0.17 * u, 0.34 * u, 0, 0, 7); fillStroke(g, '#FFFFFF'); g.restore() } circle(g, 0, 0, 0.26 * u, '#FBC95C') } },
  sun: { name: 'Sun', draw: (g, u) => { for (let i = 0; i < 8; i++) { const a = (i * Math.PI) / 4; g.beginPath(); g.moveTo(Math.cos(a) * 0.62 * u, Math.sin(a) * 0.62 * u); g.lineTo(Math.cos(a) * 0.95 * u, Math.sin(a) * 0.95 * u); g.stroke() } circle(g, 0, 0, 0.5 * u, '#FBD36B') } },
  moon: { name: 'Moon', draw: (g, u) => { const R = 0.8 * u, r = 0.66 * u, c = 0.36 * u; g.beginPath(); g.arc(0, 0, R, 0.9475, Math.PI * 2 - 0.9475, false); g.arc(c, 0, r, Math.PI * 2 - 1.4126, 1.4126, true); g.closePath(); fillStroke(g, '#FBE3A0') } },
  cloud: { name: 'Cloud', draw: (g, u) => { blob(g, [[-0.4 * u, 0.15 * u, 0.3 * u], [-0.05 * u, -0.1 * u, 0.4 * u], [0.4 * u, 0.1 * u, 0.32 * u], [0, 0.25 * u, 0.3 * u]], '#FFFFFF') } },
  rainbow: { name: 'Rainbow', draw: (g, u) => { g.lineCap = 'butt'; [['#F4A292', 0.78], ['#FBE3A0', 0.6], ['#C4DAF0', 0.42]].forEach(([c, r]) => { g.beginPath(); g.arc(0, 0.4 * u, (r as number) * u, Math.PI, 0); g.strokeStyle = c as string; g.lineWidth = 0.18 * u; g.stroke() }); g.lineCap = 'round' } },
  bolt: { name: 'Lightning', draw: (g, u) => poly(g, [[0.2, -0.95], [-0.55, 0.1], [-0.05, 0.1], [-0.25, 0.95], [0.55, -0.15], [0.05, -0.15]], u, '#FBE3A0') },
  note: { name: 'Music note', draw: (g, u) => { g.beginPath(); g.ellipse(-0.35 * u, 0.55 * u, 0.3 * u, 0.22 * u, -0.3, 0, 7); g.fillStyle = INK; g.fill(); g.beginPath(); g.moveTo(-0.1 * u, 0.5 * u); g.lineTo(-0.1 * u, -0.7 * u); g.quadraticCurveTo(0.3 * u, -0.5 * u, 0.5 * u, -0.1 * u); g.stroke() } },
  smile: { name: 'Smile', draw: (g, u) => { circle(g, 0, 0, 0.85 * u, '#FBE3A0'); circle(g, -0.3 * u, -0.2 * u, 0.07 * u, INK); circle(g, 0.3 * u, -0.2 * u, 0.07 * u, INK); g.beginPath(); g.arc(0, 0.05 * u, 0.45 * u, 0.2, Math.PI - 0.2); g.stroke() } },
  crown: { name: 'Crown', draw: (g, u) => { poly(g, [[-0.8, 0.5], [-0.8, -0.45], [-0.4, -0.05], [0, -0.6], [0.4, -0.05], [0.8, -0.45], [0.8, 0.5]], u, '#FBD36B'); circle(g, 0, 0.18 * u, 0.1 * u, '#F4A292') } },
  bow: { name: 'Bow', draw: (g, u) => { poly(g, [[0, 0], [-0.9, -0.45], [-0.9, 0.45]], u, '#F9B7CB'); poly(g, [[0, 0], [0.9, -0.45], [0.9, 0.45]], u, '#F9B7CB'); circle(g, 0, 0, 0.2 * u, '#F4A292') } },
  balloon: { name: 'Balloon', draw: (g, u) => { g.beginPath(); g.ellipse(0, -0.2 * u, 0.55 * u, 0.68 * u, 0, 0, 7); fillStroke(g, '#F4A292'); poly(g, [[0, 0.5], [-0.1, 0.65], [0.1, 0.65]], u, '#F4A292'); g.beginPath(); g.moveTo(0, 0.65 * u); g.quadraticCurveTo(0.2 * u, 0.8 * u, -0.1 * u, 0.95 * u); g.stroke() } },
  cherry: { name: 'Cherries', draw: (g, u) => { g.beginPath(); g.moveTo(-0.35 * u, 0.2 * u); g.quadraticCurveTo(-0.1 * u, -0.6 * u, 0.2 * u, -0.85 * u); g.moveTo(0.35 * u, 0.3 * u); g.quadraticCurveTo(0.3 * u, -0.5 * u, 0.2 * u, -0.85 * u); g.stroke(); circle(g, -0.35 * u, 0.4 * u, 0.32 * u, '#E5604C'); circle(g, 0.35 * u, 0.5 * u, 0.32 * u, '#E5604C'); g.beginPath(); g.ellipse(0.5 * u, -0.7 * u, 0.3 * u, 0.14 * u, -0.4, 0, 7); fillStroke(g, '#8FCB9B') } },
  strawberry: { name: 'Strawberry', draw: (g, u) => { g.beginPath(); g.moveTo(-0.65 * u, -0.35 * u); g.quadraticCurveTo(0, -0.7 * u, 0.65 * u, -0.35 * u); g.quadraticCurveTo(0.5 * u, 0.5 * u, 0, 0.9 * u); g.quadraticCurveTo(-0.5 * u, 0.5 * u, -0.65 * u, -0.35 * u); fillStroke(g, '#E5604C'); g.fillStyle = '#FBE3A0'; for (const [x, y] of [[-0.3, -0.1], [0.2, -0.15], [0, 0.2], [-0.25, 0.3], [0.3, 0.25]]) g.fillRect(x * u, y * u, 0.07 * u, 0.12 * u); poly(g, [[-0.45, -0.5], [-0.2, -0.75], [0, -0.55], [0.2, -0.75], [0.45, -0.5], [0, -0.4]], u, '#8FCB9B') } },
  cat: { name: 'Cat', draw: (g, u) => { poly(g, [[-0.75, -0.15], [-0.65, -0.85], [-0.2, -0.5]], u, '#F2D9C4'); poly(g, [[0.75, -0.15], [0.65, -0.85], [0.2, -0.5]], u, '#F2D9C4'); circle(g, 0, 0.1 * u, 0.75 * u, '#F2D9C4'); circle(g, -0.28 * u, 0, 0.07 * u, INK); circle(g, 0.28 * u, 0, 0.07 * u, INK); poly(g, [[-0.08, 0.2], [0.08, 0.2], [0, 0.3]], u, '#F4A292'); g.beginPath(); g.moveTo(-0.55 * u, 0.25 * u); g.lineTo(-0.95 * u, 0.2 * u); g.moveTo(-0.55 * u, 0.4 * u); g.lineTo(-0.95 * u, 0.5 * u); g.moveTo(0.55 * u, 0.25 * u); g.lineTo(0.95 * u, 0.2 * u); g.moveTo(0.55 * u, 0.4 * u); g.lineTo(0.95 * u, 0.5 * u); g.stroke() } },
  bunny: { name: 'Bunny', draw: (g, u) => { for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 0.32 * u, -0.6 * u, 0.2 * u, 0.5 * u, s * 0.15, 0, 7); fillStroke(g, '#FFFFFF'); g.beginPath(); g.ellipse(s * 0.32 * u, -0.55 * u, 0.09 * u, 0.33 * u, s * 0.15, 0, 7); g.fillStyle = '#F9B7CB'; g.fill() } circle(g, 0, 0.35 * u, 0.6 * u, '#FFFFFF'); circle(g, -0.22 * u, 0.3 * u, 0.06 * u, INK); circle(g, 0.22 * u, 0.3 * u, 0.06 * u, INK); circle(g, 0, 0.48 * u, 0.06 * u, '#F4A292') } },
  paw: { name: 'Paw', draw: (g, u) => { g.beginPath(); g.ellipse(0, 0.35 * u, 0.5 * u, 0.4 * u, 0, 0, 7); fillStroke(g, '#F4C7B8'); for (const [x, y] of [[-0.6, -0.15], [-0.22, -0.55], [0.22, -0.55], [0.6, -0.15]]) { g.beginPath(); g.ellipse(x * u, y * u, 0.16 * u, 0.2 * u, 0, 0, 7); fillStroke(g, '#F4C7B8') } } },
  speech: { name: 'Speech bubble', draw: (g, u) => { g.beginPath(); g.roundRect(-0.9 * u, -0.6 * u, 1.8 * u, 1.1 * u, 0.4 * u); fillStroke(g, '#FFFFFF'); poly(g, [[-0.35, 0.48], [-0.5, 0.9], [0.05, 0.48]], u, '#FFFFFF'); g.fillStyle = INK; for (const x of [-0.4, 0, 0.4]) { g.beginPath(); g.arc(x * u, -0.05 * u, 0.07 * u, 0, 7); g.fill() } } },
  arrow: { name: 'Arrow', draw: (g, u) => { g.strokeStyle = '#E5604C'; g.beginPath(); g.moveTo(-0.85 * u, 0.5 * u); g.bezierCurveTo(-0.5 * u, -0.7 * u, 0.3 * u, -0.7 * u, 0.8 * u, 0.1 * u); g.stroke(); g.beginPath(); g.moveTo(0.4 * u, 0.0); g.lineTo(0.8 * u, 0.1 * u); g.lineTo(0.62 * u, -0.3 * u); g.stroke() } },
  squiggle: { name: 'Squiggle', draw: (g, u) => { g.strokeStyle = '#7FA9D6'; g.beginPath(); g.moveTo(-0.9 * u, 0); for (let i = 0; i < 4; i++) { g.quadraticCurveTo((-0.9 + i * 0.45 + 0.11) * u, (i % 2 ? 0.45 : -0.45) * u, (-0.9 + i * 0.45 + 0.45) * u, 0) } g.stroke() } },
  tape: { name: 'Tape', draw: (g, u) => { g.save(); g.rotate(-0.3); g.fillStyle = 'rgba(247,168,188,.9)'; g.fillRect(-0.85 * u, -0.28 * u, 1.7 * u, 0.56 * u); g.fillStyle = 'rgba(255,255,255,.55)'; for (let x = -0.85; x < 0.85; x += 0.34) g.fillRect(x * u, -0.28 * u, 0.15 * u, 0.56 * u); g.strokeRect(-0.85 * u, -0.28 * u, 1.7 * u, 0.56 * u); g.restore() } },
  diamond: { name: 'Diamond', draw: (g, u) => { poly(g, [[0, -0.85], [0.7, -0.2], [0, 0.9], [-0.7, -0.2]], u, '#C4DAF0'); g.beginPath(); g.moveTo(-0.7 * u, -0.2 * u); g.lineTo(0.7 * u, -0.2 * u); g.moveTo(-0.25 * u, -0.2 * u); g.lineTo(0, -0.85 * u); g.lineTo(0.25 * u, -0.2 * u); g.stroke() } },
  butterfly: { name: 'Butterfly', draw: (g, u) => { for (const s of [-1, 1]) { g.beginPath(); g.ellipse(s * 0.45 * u, -0.25 * u, 0.42 * u, 0.5 * u, s * 0.5, 0, 7); fillStroke(g, '#D9C9EE'); g.beginPath(); g.ellipse(s * 0.32 * u, 0.4 * u, 0.28 * u, 0.34 * u, -s * 0.4, 0, 7); fillStroke(g, '#F9B7CB') } g.beginPath(); g.ellipse(0, 0.05 * u, 0.09 * u, 0.5 * u, 0, 0, 7); g.fillStyle = INK; g.fill() } },
  ghost: { name: 'Ghost', draw: (g, u) => { g.beginPath(); g.moveTo(-0.6 * u, 0.8 * u); g.lineTo(-0.6 * u, -0.1 * u); g.arc(0, -0.1 * u, 0.6 * u, Math.PI, 0); g.lineTo(0.6 * u, 0.8 * u); g.quadraticCurveTo(0.4 * u, 0.55 * u, 0.2 * u, 0.8 * u); g.quadraticCurveTo(0, 0.55 * u, -0.2 * u, 0.8 * u); g.quadraticCurveTo(-0.4 * u, 0.55 * u, -0.6 * u, 0.8 * u); fillStroke(g, '#FFFFFF'); circle(g, -0.2 * u, -0.1 * u, 0.07 * u, INK); circle(g, 0.2 * u, -0.1 * u, 0.07 * u, INK); circle(g, 0, 0.15 * u, 0.08 * u, '#F9B7CB') } },
}

export const ELEMENTS = Object.entries(D).map(([id, v]) => ({ id, name: v.name }))

export function drawElement(g: CanvasRenderingContext2D, kind: string, cx: number, cy: number, size: number) {
  const art = getArt(kind)
  if (art) {
    g.drawImage(art, cx - size / 2, cy - size / 2, size, size)
    return
  }
  const d = D[kind]
  if (!d) return
  const u = size / 2
  g.save()
  g.translate(cx, cy)
  g.strokeStyle = INK
  g.lineWidth = Math.max(3, u * 0.07)
  g.lineJoin = 'round'
  g.lineCap = 'round'
  d.draw(g, u)
  g.restore()
}
