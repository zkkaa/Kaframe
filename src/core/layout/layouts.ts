import { COUNTS } from '../flow/flow'
import type { Shape } from './shapes'

/**
 * Mesin layout berbasis data (TECH §11). Satu layout = daftar slot (x, y, w, h, bentuk) di kanvas w x h.
 * Layout terikat pada jumlah foto yang diambil. Menambah layout = menambah satu baris di KATALOG.
 * Area bawah setinggi FOOT disediakan untuk teks (nama, tanggal).
 */
export type Slot = { x: number; y: number; w: number; h: number; shape: Shape }
export type LayoutDef = {
  id: string
  name: string // kunci terjemahan (Inggris)
  photos: number // jumlah foto yang dibutuhkan
  w: number
  h: number
  slots: Slot[]
  /** Indeks slot yang diisi foto acak (untuk "8 slot" dari 4 foto). */
  shuffled?: number[]
  /** Warna kertas tetap (mis. polaroid); bila ada, menimpa warna bingkai. */
  paper?: string
  /** Kemiringan acak maksimum tiap slot (derajat); acaknya stabil per sesi. */
  rotate?: number
}

export const M = 60 // margin
export const G = 36 // jarak antar slot
export const FOOT = 300

type Box = [x: number, y: number, w: number, h: number]

const mk = (id: string, name: string, photos: number, boxes: Box[], shape: Shape = 'rect', extra: Partial<LayoutDef> = {}): LayoutDef => ({
  id,
  name,
  photos,
  w: Math.max(...boxes.map(([x, , w]) => x + w)) + M,
  h: Math.max(...boxes.map(([, y, , h]) => y + h)) + FOOT,
  slots: boxes.map(([x, y, w, h]) => ({ x, y, w, h, shape })),
  ...extra,
})

const grid = (cols: number, rows: number, cw: number, ch: number): Box[] =>
  Array.from({ length: cols * rows }, (_, i) => [M + (i % cols) * (cw + G), M + Math.floor(i / cols) * (ch + G), cw, ch] as Box)

/** Satu kotak besar penuh lebar + baris kecil (atas = true: besar di atas). */
const bigRow = (smallCols: number, cw: number, ch: number, bigOnTop: boolean): Box[] => {
  const inner = smallCols * cw + (smallCols - 1) * G
  const bh = Math.round((inner * 3) / 4)
  const small = (y: number) => Array.from({ length: smallCols }, (_, i) => [M + i * (cw + G), y, cw, ch] as Box)
  return bigOnTop ? [[M, M, inner, bh], ...small(M + bh + G)] : [...small(M), [M, M + ch + G, inner, bh]]
}

/** Satu kotak besar di satu sisi + 3 kotak kecil bertumpuk di sisi lain. */
const sideBig = (bigLeft: boolean): Box[] => {
  const cw = 360
  const ch = 270
  const col = 3 * ch + 2 * G
  const bw = Math.round((col * 4) / 3)
  const small = (x: number) => [0, 1, 2].map((i) => [x, M + i * (ch + G), cw, ch] as Box)
  return bigLeft ? [[M, M, bw, col], ...small(M + bw + G)] : [...small(M), [M + cw + G, M, bw, col]]
}

const sq = (cols: number, rows: number, s: number) => grid(cols, rows, s, s)

/** Kolom ganjil turun sejauh dy (tata letak berselang-seling). */
const stagger = (cols: number, rows: number, cw: number, ch: number, dy: number): Box[] =>
  grid(cols, rows, cw, ch).map(([x, y, w, h], i) => [x, y + (i % cols % 2 ? dy : 0), w, h] as Box)

/** Baris "bata": lebar kotak bergantian lebar/sempit sehingga sambungan tidak sejajar. */
const bricks = (rows: number, ch: number, wide: number, narrow: number): Box[] =>
  Array.from({ length: rows * 2 }, (_, i) => {
    const r = Math.floor(i / 2)
    const first = i % 2 === 0
    const swap = r % 2 === 1
    const w1 = swap ? narrow : wide
    const w = first ? w1 : swap ? wide : narrow
    return [first ? M : M + w1 + G, M + r * (ch + G), w, ch] as Box
  })

const tilt = (base: LayoutDef, deg: number, id: string, name: string): LayoutDef => ({ ...base, id, name, rotate: deg })

const KATALOG: LayoutDef[] = [
  // 1 foto
  mk('single', 'Single', 1, grid(1, 1, 1080, 810)),
  mk('polaroid', 'Polaroid', 1, [[M, M, 1080, 1080]], 'rect', { paper: '#FFF9F1' }),
  mk('circle', 'Circle', 1, sq(1, 1, 900), 'circle'),
  mk('heart', 'Heart', 1, sq(1, 1, 960), 'heart'),
  mk('arch', 'Arch', 1, [[M, M, 900, 1100]], 'arch'),
  // 2 foto
  mk('stack', 'Stack', 2, grid(1, 2, 1080, 810)),
  mk('side', 'Side by side', 2, grid(2, 1, 720, 540)),
  mk('circles', 'Circles', 2, sq(1, 2, 800), 'circle'),
  // 3 foto
  mk('stack', 'Stack', 3, grid(1, 3, 1080, 810)),
  mk('across', 'Across', 3, grid(3, 1, 480, 360)),
  mk('topbig', 'Top big', 3, bigRow(2, 540, 405, true)),
  mk('bottombig', 'Bottom big', 3, bigRow(2, 540, 405, false)),
  mk('circles', 'Circles', 3, sq(3, 1, 500), 'circle'),
  // 4 foto
  mk('strip', 'Strip', 4, grid(1, 4, 1080, 810)),
  mk('across', 'Strip across', 4, grid(4, 1, 420, 315)),
  mk('2x2', '2×2', 4, grid(2, 2, 540, 405)),
  mk('1p3', '1 + 3', 4, bigRow(3, 400, 300, true)),
  mk('3p1', '3 + 1', 4, bigRow(3, 400, 300, false)),
  mk('1l3r', '1 left, 3 right', 4, sideBig(true)),
  mk('3l1r', '3 left, 1 right', 4, sideBig(false)),
  mk('8slots', '8 slots', 4, grid(4, 2, 360, 270), 'rect', { shuffled: [4, 5, 6, 7] }),
  mk('circles', 'Circles', 4, sq(2, 2, 600), 'circle'),
  mk('hearts', 'Hearts', 4, sq(2, 2, 600), 'heart'),
  // 6 foto
  mk('strip', 'Strip', 6, grid(1, 6, 720, 540)),
  mk('2x3', '2×3', 6, grid(2, 3, 540, 405)),
  mk('3x2', '3×2', 6, grid(3, 2, 480, 360)),
  mk('circles', 'Circles', 6, sq(3, 2, 420), 'circle'),
  // 8 foto (D57)
  mk('4x2', '4×2', 8, grid(4, 2, 360, 270)),
  mk('2x4', '2×4', 8, grid(2, 4, 540, 405)),
  // 9 foto (D57)
  mk('3x3', '3×3', 9, grid(3, 3, 400, 300)),
  mk('circles', 'Circles', 9, sq(3, 3, 380), 'circle'),
  mk('hearts', 'Hearts', 9, sq(3, 3, 380), 'heart'),
]

// Variasi bebas: miring acak, berselang-seling, bata, kolase (D64).
const L = (n: number, id: string) => KATALOG.find((l) => l.photos === n && l.id === id)!
KATALOG.push(
  tilt(L(1, 'polaroid'), 4, 'polaroid-tilt', 'Tilted polaroid'),
  tilt(L(2, 'stack'), 4, 'stack-tilt', 'Tilted'),
  tilt(L(2, 'side'), 4, 'side-tilt', 'Tilted'),
  tilt(L(3, 'stack'), 4, 'stack-tilt', 'Tilted'),
  mk('collage', 'Collage', 3, [[M, M, 720, 810], [M + 756, M, 480, 387], [M + 756, M + 423, 480, 387]]),
  tilt(L(3, 'across'), 5, 'across-tilt', 'Tilted'),
  tilt(L(4, '2x2'), 4, '2x2-tilt', 'Tilted 2×2'),
  tilt(L(4, 'strip'), 3, 'strip-tilt', 'Tilted strip'),
  tilt(L(4, 'across'), 3, 'across-tilt', 'Tilted'),
  mk('bricks', 'Bricks', 4, bricks(2, 525, 700, 380)),
  mk('stagger', 'Staggered', 4, stagger(2, 2, 540, 405, 150)),
  mk('collage', 'Collage', 4, [[M, M, 640, 480], [M + 676, M, 460, 345], [M + 676, M + 381, 460, 345], [M, M + 516, 640, 210]]),
  tilt(L(6, '2x3'), 4, '2x3-tilt', 'Tilted 2×3'),
  tilt(L(6, '3x2'), 4, '3x2-tilt', 'Tilted 3×2'),
  mk('bricks', 'Bricks', 6, bricks(3, 480, 640, 440)),
  mk('stagger', 'Staggered', 6, stagger(3, 2, 480, 360, 120)),
  tilt(L(8, '4x2'), 4, '4x2-tilt', 'Tilted 4×2'),
  mk('bricks', 'Bricks', 8, bricks(4, 405, 640, 440)),
  tilt(L(9, '3x3'), 4, '3x3-tilt', 'Tilted 3×3'),
  mk('stagger', 'Staggered', 9, stagger(3, 3, 400, 300, 90)),
)

export const layoutsFor = (n: number) => KATALOG.filter((l) => l.photos === n)
export const getLayout = (n: number, id: string) => layoutsFor(n).find((l) => l.id === id) ?? layoutsFor(n)[0]
export const hasLayouts = (n: number) => (COUNTS as readonly number[]).includes(n)

export function mulberry32(a: number) {
  return () => {
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

/** Permutasi acak yang stabil untuk seed yang sama dan tidak pernah sama dengan urutan asli. */
export function seededPerm(n: number, seed: number): number[] {
  const rnd = mulberry32(seed || 1)
  const p = Array.from({ length: n }, (_, i) => i)
  for (let i = n - 1; i > 0; i--) {
    const j = Math.floor(rnd() * (i + 1))
    ;[p[i], p[j]] = [p[j], p[i]]
  }
  return n > 1 && p.every((v, i) => v === i) ? p.map((_, i) => (i + 1) % n) : p
}

/** Slot ke-i diisi foto nomor berapa. */
export function slotPhotos(def: LayoutDef, seed: number): number[] {
  const map = def.slots.map((_, i) => i)
  if (def.shuffled) {
    const perm = seededPerm(def.photos, seed)
    def.shuffled.forEach((slot, k) => {
      map[slot] = perm[k]
    })
  }
  return map
}

/** Sudut putar (radian) tiap slot; acak tapi stabil untuk seed yang sama. */
export function slotRotations(def: LayoutDef, seed: number, extraDeg = 0): number[] {
  const max = ((def.rotate ?? 0) + extraDeg) * (Math.PI / 180)
  if (!max) return def.slots.map(() => 0)
  const rnd = mulberry32((seed || 1) + 7919)
  return def.slots.map(() => (rnd() * 2 - 1) * max)
}

/** Tukar isi dua slot. */
export const swapMap = (map: number[], i: number, j: number) => {
  const m = [...map]
  ;[m[i], m[j]] = [m[j], m[i]]
  return m
}
