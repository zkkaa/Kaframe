export type Shape = 'rect' | 'round' | 'circle' | 'heart' | 'arch'

const f = (n: number) => +n.toFixed(2)

/** Persegi sudut membulat dengan jari-jari r. */
export function roundedD(x: number, y: number, w: number, h: number, r: number): string {
  r = Math.max(0, Math.min(r, w / 2, h / 2))
  if (!r) return `M${f(x)} ${f(y)}H${f(x + w)}V${f(y + h)}H${f(x)}Z`
  return `M${f(x + r)} ${f(y)}H${f(x + w - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h - r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w - r)} ${f(y + h)}H${f(x + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x)} ${f(y + h - r)}V${f(y + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + r)} ${f(y)}Z`
}

/** Path SVG (juga dipakai Path2D di canvas) untuk bentuk slot di dalam kotak x, y, w, h. */
export function shapeD(shape: Shape, x: number, y: number, w: number, h: number): string {
  if (shape === 'circle') {
    const rx = w / 2
    const ry = h / 2
    return `M${f(x)} ${f(y + ry)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x + w)} ${f(y + ry)}A${f(rx)} ${f(ry)} 0 1 0 ${f(x)} ${f(y + ry)}Z`
  }
  if (shape === 'round') return roundedD(x, y, w, h, Math.min(w, h) * 0.08)
  if (shape === 'arch') {
    const r = w / 2
    return `M${f(x)} ${f(y + h)}V${f(y + r)}A${f(r)} ${f(r)} 0 0 1 ${f(x + w)} ${f(y + r)}V${f(y + h)}Z`
  }
  if (shape === 'heart') {
    const p = (a: number, b: number) => `${f(x + a * w)} ${f(y + b * h)}`
    return `M${p(0.5, 0.92)}C${p(0.05, 0.6)} ${p(0, 0.25)} ${p(0.25, 0.12)}C${p(0.4, 0.04)} ${p(0.5, 0.14)} ${p(0.5, 0.26)}C${p(0.5, 0.14)} ${p(0.6, 0.04)} ${p(0.75, 0.12)}C${p(1, 0.25)} ${p(0.95, 0.6)} ${p(0.5, 0.92)}Z`
  }
  return `M${f(x)} ${f(y)}H${f(x + w)}V${f(y + h)}H${f(x)}Z`
}
