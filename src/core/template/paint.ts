import { shapeD, roundedD } from '../layout/shapes'
import type { Field, Scene, SceneSlot } from './types'
import { drawElement } from '../elements/elements'

const INK = '#4A3B3B'
const PLACEHOLDER = ['#EBCFC3', '#CFDDEB', '#D2E7D8', '#F0E1B5', '#DCD2EE']

/** Potongan sumber (cover) agar gambar mengisi slot beraspek ar tanpa gepeng. */
export function coverSrc(iw: number, ih: number, ar: number) {
  if (iw / ih > ar) {
    const sw = ih * ar
    return { sx: (iw - sw) / 2, sy: 0, sw, sh: ih }
  }
  const sh = iw / ar
  return { sx: 0, sy: (ih - sh) / 2, sw: iw, sh }
}

type Img = CanvasImageSource & { width: number; height: number }

function drawCover(g: CanvasRenderingContext2D, img: Img | null, x: number, y: number, w: number, h: number, k: number) {
  if (!img) {
    g.fillStyle = PLACEHOLDER[k % PLACEHOLDER.length]
    g.fillRect(x, y, w, h)
    return
  }
  const { sx, sy, sw, sh } = coverSrc(img.width, img.height, w / h)
  g.drawImage(img, sx, sy, sw, sh, x, y, w, h)
}

export function paintSlot(g: CanvasRenderingContext2D, s: Scene, sl: SceneSlot, img: Img | null, k: number) {
  const fx = s.tpl.fx
  g.save()
  const cx = sl.x + sl.w / 2
  const cy = sl.y + sl.h / 2
  g.translate(cx, cy)
  g.rotate(sl.rot)
  g.translate(-cx, -cy)
  g.lineJoin = 'round'
  if (fx.card) {
    const r = fx.radius ?? 0
    const sc = Math.max(0.45, Math.min(1, Math.min(sl.w, sl.h) / 700))
    const [pt, pr, pb, pl] = (fx.pad ?? [20, 20, 20, 20]).map((v) => v * sc)
    const card = new Path2D(roundedD(sl.x, sl.y, sl.w, sl.h, r))
    if (fx.shadow) {
      g.shadowColor = 'rgba(60,40,30,.3)'
      g.shadowBlur = 30
      g.shadowOffsetY = 12
    }
    g.fillStyle = fx.card === 'frame' ? s.color : fx.card
    g.fill(card)
    g.shadowColor = 'transparent'
    g.shadowBlur = 0
    g.shadowOffsetY = 0
    if (fx.stroke !== false && fx.stroke !== undefined) {
      g.strokeStyle = fx.stroke
      g.lineWidth = fx.strokeW ?? 5
      g.stroke(card)
    }
    const ix = sl.x + pl
    const iy = sl.y + pt
    const iw = sl.w - pl - pr
    const ih = sl.h - pt - pb
    g.save()
    g.clip(new Path2D(roundedD(ix, iy, iw, ih, Math.max(0, r - Math.min(pt, pl)))))
    drawCover(g, img, ix, iy, iw, ih, k)
    g.restore()
  } else {
    const path = new Path2D(shapeD(fx.shape ?? sl.shape, sl.x, sl.y, sl.w, sl.h))
    g.save()
    g.clip(path)
    drawCover(g, img, sl.x, sl.y, sl.w, sl.h, k)
    g.restore()
    if (fx.stroke !== false) {
      g.strokeStyle = fx.stroke ?? (s.dark ? '#F7F1EA' : INK)
      g.lineWidth = fx.strokeW ?? 7
      if (fx.glow) {
        g.shadowColor = fx.glow
        g.shadowBlur = 36
      }
      g.stroke(path)
      g.shadowColor = 'transparent'
      g.shadowBlur = 0
    }
  }
  g.restore()
}

export function drawField(g: CanvasRenderingContext2D, f: Field, s: Scene) {
  if (!f.value) return
  g.save()
  g.translate(f.x, f.y)
  if (f.rot) g.rotate(f.rot)
  g.fillStyle = f.color ?? s.text
  g.textAlign = f.align
  g.textBaseline = 'alphabetic'
  g.font = `${f.italic ? 'italic ' : ''}${f.weight ?? 700} ${f.size}px ${f.family}`
  if (f.glow) {
    g.shadowColor = f.glow
    g.shadowBlur = 28
  }
  if (f.spacing && 'letterSpacing' in g) (g as unknown as { letterSpacing: string }).letterSpacing = `${f.spacing}px`
  g.fillText(f.upper ? f.value.toUpperCase() : f.value, 0, 0, f.w)
  g.restore()
}

export function drawElements(g: CanvasRenderingContext2D, s: Scene) {
  for (const el of s.elements) drawElement(g, el.kind, el.x * s.w, el.y * s.h, s.elementSize)
}

/** Teks "Kaframe" selalu tercetak di setiap template dan tidak bisa diubah (D46). */
export function drawBrand(g: CanvasRenderingContext2D, s: Scene) {
  const b = s.brand
  g.save()
  g.fillStyle = b.color ?? s.text
  g.globalAlpha = b.color ? 1 : 0.6
  g.textAlign = b.align
  g.font = `700 ${b.size}px Gaegu, "Comic Sans MS", cursive`
  g.fillText('Kaframe', b.x, b.y)
  g.restore()
}

/** Latar dan dekor di bawah foto. */
export function paintBase(g: CanvasRenderingContext2D, s: Scene) {
  g.fillStyle = s.color
  g.fillRect(0, 0, s.w, s.h)
  s.tpl.paint?.(g, s)
}

/** Semua yang di atas foto: dekor, teks, elemen, lalu merek (selalu paling atas). */
export function paintOverlay(g: CanvasRenderingContext2D, s: Scene) {
  s.tpl.paintTop?.(g, s)
  s.fields.forEach((f) => drawField(g, f, s))
  drawElements(g, s)
  drawBrand(g, s)
}

/** Menggambar seluruh scene. imgs bernilai null untuk placeholder (thumbnail). */
export function paintScene(g: CanvasRenderingContext2D, s: Scene, imgs: (Img | null)[]) {
  g.clearRect(0, 0, s.w, s.h)
  paintBase(g, s)
  s.slots.forEach((sl, i) => paintSlot(g, s, sl, imgs[s.map[i]] ?? null, i))
  paintOverlay(g, s)
  s.tpl.cut?.(g, s)
}
