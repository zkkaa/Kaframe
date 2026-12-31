import { describe, expect, test } from 'vitest'
import { COUNTS } from '../core/flow/flow'
import { FOOT, getLayout, layoutsFor, seededPerm, slotPhotos, slotRotations, swapMap, type LayoutDef, type Slot } from '../core/layout/layouts'
import { shapeD, type Shape } from '../core/layout/shapes'

const overlap = (a: Slot, b: Slot) => a.x < b.x + b.w && b.x < a.x + a.w && a.y < b.y + b.h && b.y < a.y + a.h

describe('mesin layout (D44, D57)', () => {
  test('setiap jumlah foto punya layout; id unik per jumlah', () => {
    for (const n of COUNTS) {
      const ls = layoutsFor(n)
      expect(ls.length, `jumlah ${n}`).toBeGreaterThan(0)
      expect(new Set(ls.map((l) => l.id)).size).toBe(ls.length)
      expect(ls.every((l) => l.photos === n)).toBe(true)
    }
  })

  test('geometri: slot di dalam kanvas, tidak saling tumpang, ada ruang teks, jumlah slot benar', () => {
    for (const n of COUNTS) {
      for (const l of layoutsFor(n)) {
        const tag = `${n}/${l.id}`
        expect(l.slots.length, tag).toBe(l.shuffled ? 8 : n)
        for (const s of l.slots) {
          expect(s.x, tag).toBeGreaterThanOrEqual(0)
          expect(s.y, tag).toBeGreaterThanOrEqual(0)
          expect(s.x + s.w, tag).toBeLessThanOrEqual(l.w)
          expect(s.y + s.h, tag).toBeLessThanOrEqual(l.h - FOOT)
        }
        l.slots.forEach((a, i) => l.slots.slice(i + 1).forEach((b) => expect(overlap(a, b), tag).toBe(false)))
      }
    }
  })

  test('D57: 9 foto = 3×3; 8 foto = 4×2 dan 2×4', () => {
    const l9 = getLayout(9, '3x3')
    expect(l9.slots.length).toBe(9)
    expect(new Set(l9.slots.map((s) => s.x)).size).toBe(3)
    expect(new Set(l9.slots.map((s) => s.y)).size).toBe(3)
    const l42 = getLayout(8, '4x2')
    const l24 = getLayout(8, '2x4')
    expect([new Set(l42.slots.map((s) => s.x)).size, new Set(l42.slots.map((s) => s.y)).size]).toEqual([4, 2])
    expect([new Set(l24.slots.map((s) => s.x)).size, new Set(l24.slots.map((s) => s.y)).size]).toEqual([2, 4])
    expect(layoutsFor(8).map((l) => l.id).slice(0, 2)).toEqual(['4x2', '2x4'])
  })

  test('strip 4 foto tetap 1200×3708 seperti sebelumnya; id asing jatuh ke layout pertama', () => {
    const s = getLayout(4, 'strip')
    expect([s.w, s.h]).toEqual([1200, 3708])
    expect(getLayout(4, 'tidak-ada').id).toBe('strip')
  })

  test('"8 slot": 4 foto berurutan di atas, 4 foto acak di bawah, stabil per seed', () => {
    const def: LayoutDef = getLayout(4, '8slots')
    const m = slotPhotos(def, 123)
    expect(m.slice(0, 4)).toEqual([0, 1, 2, 3])
    expect([...m.slice(4)].sort()).toEqual([0, 1, 2, 3])
    expect(m.slice(4)).not.toEqual([0, 1, 2, 3])
    expect(slotPhotos(def, 123)).toEqual(m)
    for (const seed of [0, 1, 2, 3, 99, 2026]) expect(seededPerm(4, seed)).not.toEqual([0, 1, 2, 3])
  })

  test('layout biasa: slot ke-i = foto ke-i', () => {
    expect(slotPhotos(getLayout(9, '3x3'), 7)).toEqual([0, 1, 2, 3, 4, 5, 6, 7, 8])
  })

  test('path bentuk tersedia untuk semua bentuk', () => {
    for (const sh of ['rect', 'round', 'circle', 'heart', 'arch'] as Shape[]) {
      const d = shapeD(sh, 10, 20, 300, 200)
      expect(d.startsWith('M') && d.endsWith('Z')).toBe(true)
    }
  })

  test('layout bebas (D64): ada versi miring, bata, berselang, kolase; rotasi acak stabil dan terbatas', () => {
    const ids = (n: number) => layoutsFor(n).map((l) => l.id)
    expect(ids(4)).toEqual(expect.arrayContaining(['2x2-tilt', 'bricks', 'stagger', 'collage']))
    expect(ids(9)).toContain('3x3-tilt')
    expect(ids(1)).toContain('polaroid-tilt')
    const tl = getLayout(4, '2x2-tilt')
    const r = slotRotations(tl, 11)
    expect(r).toEqual(slotRotations(tl, 11))
    expect(r.some((v) => v !== 0)).toBe(true)
    expect(r.every((v) => Math.abs(v) <= (4 * Math.PI) / 180 + 1e-9)).toBe(true)
    expect(slotRotations(getLayout(4, '2x2'), 11).every((v) => v === 0)).toBe(true)
  })

  test('tukar posisi foto', () => {
    expect(swapMap([0, 1, 2, 3], 0, 3)).toEqual([3, 1, 2, 0])
    expect(swapMap([0, 1, 2], 1, 1)).toEqual([0, 1, 2])
  })
})
