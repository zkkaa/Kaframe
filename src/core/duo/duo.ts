// Logika murni Foto Berdua (tanpa React/canvas).
// Foto disimpan per "setengah": indeks = kotak * 2 + sisi (0 = kiri, 1 = kanan).

/** 'sides' = semua sisi kiri dulu lalu semua kanan; 'box' = kiri lalu kanan di tiap kotak. */
export type ShotOrder = 'sides' | 'box'

export type DuoLayout = {
  id: string
  name: string // kunci terjemahan
  style: 'Straight' | 'Tilted'
  boxes: number
  layoutId: string // layout di KATALOG (core/layout/layouts.ts)
  love?: boolean
}

const d = (id: string, name: string, boxes: number, layoutId: string, style: DuoLayout['style'] = 'Straight'): DuoLayout => ({ id, name, boxes, layoutId, style })

export const DUO_LAYOUTS: DuoLayout[] = [
  d('strip4', 'Strip 4', 4, 'strip'),
  d('strip4-tilt', 'Strip 4', 4, 'strip-tilt', 'Tilted'),
  d('across4', 'Strip 4 sideways', 4, 'across'),
  d('across4-tilt', 'Strip 4 sideways', 4, 'across-tilt', 'Tilted'),
  d('strip3', 'Strip 3', 3, 'stack'),
  d('strip3-tilt', 'Strip 3', 3, 'stack-tilt', 'Tilted'),
  d('across3', 'Strip 3 sideways', 3, 'across'),
  d('across3-tilt', 'Strip 3 sideways', 3, 'across-tilt', 'Tilted'),
  d('2x2', '2×2', 4, '2x2'),
  d('2x2-tilt', '2×2', 4, '2x2-tilt', 'Tilted'),
  { ...d('love', 'Love 3×3', 9, '3x3'), love: true },
]

export const getDuo = (id: string | null) => DUO_LAYOUTS.find((l) => l.id === id)

export const boxOf = (half: number) => Math.floor(half / 2)
export const sideOf = (half: number) => (half % 2) as 0 | 1

/** Urutan indeks setengah yang dipotret. */
export function shotSequence(boxes: number, order: ShotOrder): number[] {
  const all = Array.from({ length: boxes * 2 }, (_, i) => i)
  return order === 'box' ? all : [...all.filter((i) => i % 2 === 0), ...all.filter((i) => i % 2 === 1)]
}

/** Setengah kosong berikutnya sesuai urutan, atau -1 bila sudah penuh. */
export const nextShot = (photos: (string | null)[], order: ShotOrder) => shotSequence(photos.length / 2, order).find((i) => !photos[i]) ?? -1

/** Momen ganti orang pada urutan 'sides': semua kiri sudah ada, belum satu pun kanan. */
export const needsHandoff = (photos: (string | null)[]) => photos.length > 0 && photos.every((p, i) => (sideOf(i) === 0 ? !!p : !p))

// ---- Love 3x3 ----
// Garis hati di ruang 1200 x 900 (9 kotak 400 x 300, tanpa jarak). Kotak tengah tidak dilewati garis.
export const CELL_W = 400
export const CELL_H = 300

type Pt = [number, number]
const CURVES: [Pt, Pt, Pt, Pt][] = [
  [[600, 230], [500, 40], [120, 40], [120, 320]],
  [[120, 320], [120, 540], [400, 690], [600, 830]],
  [[600, 830], [800, 690], [1080, 540], [1080, 320]],
  [[1080, 320], [1080, 40], [700, 40], [600, 230]],
]

export const HEART_D = `M600 230${CURVES.map(([, a, b, c]) => ` C${a} ${b} ${c}`).join('')}Z`

const samples: Pt[] = CURVES.flatMap(([p0, p1, p2, p3]) =>
  Array.from({ length: 101 }, (_, i): Pt => {
    const t = i / 100
    const u = 1 - t
    const at = (k: 0 | 1) => u * u * u * p0[k] + 3 * u * u * t * p1[k] + 3 * u * t * t * p2[k] + t * t * t * p3[k]
    return [at(0), at(1)]
  }),
)

/** Bagian kanvas hati yang tampil di satu setengah kotak. */
export const halfView = (box: number, side: 0 | 1) => ({ x: (box % 3) * CELL_W + (side * CELL_W) / 2, y: Math.floor(box / 3) * CELL_H, w: CELL_W / 2, h: CELL_H })

export function hasLine(box: number, side: 0 | 1) {
  const v = halfView(box, side)
  return samples.some(([x, y]) => x > v.x + 8 && x < v.x + v.w - 8 && y > v.y + 8 && y < v.y + v.h - 8)
}

// ---- Teks perintah pose (kunci terjemahan) ----
const POSES = ['Make a heart', 'Funny faces', 'Look at each other', 'Chin on hands']
const LOVE_POSES = [
  'Arm up from low left, curve to the right',
  'Dip your arms into the middle',
  'Curve over, then arm down on the right',
  'Arm down the left, leaning inward',
  'Big smile in the middle',
  'Arm down the right, leaning inward',
  'Point down toward the middle',
  'Arms meet low to make the tip',
  'Point down toward the middle',
]

export function posePrompt(box: number, side: 0 | 1, love?: boolean): string {
  if (!love) return POSES[box % POSES.length]
  return box !== 4 && !hasLine(box, side) ? 'No line here. Just smile!' : LOVE_POSES[box]
}
