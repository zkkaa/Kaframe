import { beforeEach, describe, expect, test } from 'vitest'
import { COUNTS, emptyPhotos, filled, gridCols, isComplete, isCount, nextEmpty } from '../core/flow/flow'
import { useFlow } from '../core/flow/store'
import { AR_ITEMS } from '../core/ml/stickers'
import { BACKDROPS } from '../core/ml/backdrop'
import { mirrorFor } from '../core/camera/camera'

describe('alur foto (logika murni)', () => {
  test('jumlah foto yang diizinkan (D40) dan bentuk grid', () => {
    expect([...COUNTS]).toEqual([1, 2, 3, 4, 6, 8, 9])
    expect(isCount(9) && isCount(8) && !isCount(5) && !isCount(0)).toBe(true)
    expect(gridCols(9)).toBe(3)
    expect(gridCols(8)).toBe(4)
  })
  test('nextEmpty, filled, isComplete', () => {
    const p = emptyPhotos(3)
    expect(nextEmpty(p)).toBe(0)
    p[0] = 'a'
    p[2] = 'c'
    expect([nextEmpty(p), filled(p), isComplete(p)]).toEqual([1, 2, false])
    p[1] = 'b'
    expect([nextEmpty(p), isComplete(p)]).toEqual([-1, true])
    expect(isComplete([])).toBe(false)
  })
})

describe('store alur', () => {
  beforeEach(() => useFlow.getState().reset())

  test('start, setPhoto, ulang satu, ulang semua', () => {
    const f = useFlow.getState()
    f.start(4)
    expect(useFlow.getState().photos).toEqual([null, null, null, null])
    ;['a', 'b', 'c', 'd'].forEach((u, i) => useFlow.getState().setPhoto(i, u))
    expect(isComplete(useFlow.getState().photos)).toBe(true)
    useFlow.getState().retakeOne(2)
    expect(useFlow.getState().retake).toBe(2)
    useFlow.getState().setPhoto(2, 'z')
    expect(useFlow.getState().photos[2]).toBe('z')
    useFlow.getState().clearRetake()
    useFlow.getState().retakeAll()
    expect(useFlow.getState().photos).toEqual([null, null, null, null])
    expect(useFlow.getState().total).toBe(4)
  })
  test('design hasil dibuang saat mulai baru atau ulang semua', () => {
    const d = { scene: {} as never, photos: ['a'], file: new File(['x'], 'a.png') }
    useFlow.getState().start(2)
    useFlow.getState().setDesign(d)
    expect(useFlow.getState().design).toBe(d)
    useFlow.getState().retakeAll()
    expect(useFlow.getState().design).toBeNull()
    useFlow.getState().setDesign(d)
    useFlow.getState().start(3)
    expect(useFlow.getState().design).toBeNull()
  })
  test('loadPhotos (unggah foto sendiri) menentukan jumlah', () => {
    useFlow.getState().loadPhotos(['a', 'b', 'c', 'd', 'e', 'f'])
    expect(useFlow.getState().total).toBe(6)
    expect(isComplete(useFlow.getState().photos)).toBe(true)
  })
})

describe('kamera: pilihan UI (D41) dan arah cermin (D63)', () => {
  test('stiker AR: 29 aksesori dengan id unik', () => {
    expect(new Set(AR_ITEMS.map((a) => a[0])).size).toBe(29)
  })
  test('kode backdrop lain tetap tersimpan', () => {
    expect(Object.keys(BACKDROPS)).toEqual(['none', 'blur', 'clouds', 'dots', 'stars'])
  })
  test('kamera depan dicermin (preview = hasil), kamera belakang tidak', () => {
    expect(mirrorFor('user')).toBe(true)
    expect(mirrorFor('environment')).toBe(false)
  })
})
