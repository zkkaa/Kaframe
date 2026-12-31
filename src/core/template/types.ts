import type { Shape } from '../layout/shapes'
import type { LayoutDef } from '../layout/layouts'

export type Rect = { x: number; y: number; w: number; h: number }
export type SceneSlot = Rect & { shape: Shape; rot: number }

/** Ukuran kanvas yang dipakai template untuk menaruh teks. */
export type Geo = { w: number; h: number; top: number; foot: number; dark: boolean; text: string }
export type Pos = {
  x: number
  y: number // garis dasar teks
  w: number // lebar maksimum
  size: number
  family: string
  weight?: number | string
  italic?: boolean
  align: 'left' | 'center' | 'right'
  color?: string
  upper?: boolean
  rot?: number
  spacing?: number
  glow?: string
}
export type FieldDef = { id: string; kind?: 'text' | 'date'; label: string; def: string; defId?: string; pos: (g: Geo) => Pos }
/** dx, dy = pergeseran oleh user (pecahan lebar/tinggi scene); sudah termasuk di x, y, dan box. */
export type Field = Pos & { id: string; kind: 'text' | 'date'; label: string; value: string; box: Rect; dx: number; dy: number }

/** Gaya tiap slot foto. Tanpa card: memakai bentuk slot dari layout + garis tepi. */
export type SlotFx = {
  card?: string // warna kartu di belakang foto ('frame' = warna bingkai)
  pad?: [top: number, right: number, bottom: number, left: number]
  radius?: number
  shadow?: boolean
  stroke?: string | false
  strokeW?: number
  shape?: Shape // paksa bentuk
  glow?: string // cahaya neon di garis tepi
}

export type PlacedElement = { id: string; kind: string; x: number; y: number } // x, y = pecahan 0..1 dari lebar/tinggi scene

export type Brand = { x: number; y: number; align: 'left' | 'center' | 'right'; size: number; color?: string }

export type Scene = {
  w: number
  h: number
  top: number
  foot: number
  color: string
  dark: boolean
  text: string
  slots: SceneSlot[]
  map: number[]
  fields: Field[]
  showDate: boolean
  lang: string
  seed: number
  date: Date
  tpl: TemplateDef
  layout: LayoutDef
  brand: Brand
  elements: PlacedElement[]
  elementSize: number
}

export type TemplateDef = {
  id: string
  name: string // kunci terjemahan (Inggris)
  color: string // warna bingkai awal
  top: number // area tambahan di atas foto
  foot: number // area bawah (teks)
  padX: number // lebar tambahan kiri-kanan
  fx: SlotFx
  tilt?: number // kemiringan acak tambahan (derajat)
  fonts: string[] // dimuat sebelum menggambar
  fields: FieldDef[]
  paint?: (g: CanvasRenderingContext2D, s: Scene) => void // latar dan dekor di bawah foto
  paintTop?: (g: CanvasRenderingContext2D, s: Scene) => void // dekor di atas foto
  cut?: (g: CanvasRenderingContext2D, s: Scene) => void // pelubangan transparan (perforasi, takik)
  brand?: (g: Geo) => Brand
}
