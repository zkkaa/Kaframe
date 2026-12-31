import { describe, expect, test } from 'vitest'
import { COUNTS } from '../core/flow/flow'
import { layoutsFor, FOOT } from '../core/layout/layouts'
import { TEMPLATES, getTemplate } from '../core/template/templates'
import { buildScene, isDark, MAX_TEXT, PALETTE, textKey, tint } from '../core/template/scene'
import { filler } from '../core/template/draw'
import { torchSupported } from '../core/camera/camera'
import { ELEMENTS } from '../core/elements/elements'
import { FILTERS, FILTER_ORDER } from '../core/render/filter'
import { assembleTimeline } from '../core/export/assemble'

const date = new Date(2026, 11, 21)
const base = { showDate: true, lang: 'en', seed: 2026, date }

describe('mesin template (D45, D46)', () => {
  test('minimal 26 template dengan id unik; template pertama polos', () => {
    expect(TEMPLATES.length).toBeGreaterThanOrEqual(26)
    expect(new Set(TEMPLATES.map((t) => t.id)).size).toBe(TEMPLATES.length)
    expect(TEMPLATES[0].id).toBe('plain')
    expect(getTemplate('tidak-ada').id).toBe('plain')
  })

  test('semua template x semua layout: slot, teks, dan merek ada di dalam kanvas', () => {
    for (const n of COUNTS) for (const layout of layoutsFor(n)) for (const tpl of TEMPLATES) {
      const tag = `${tpl.id}/${n}/${layout.id}`
      const s = buildScene({ layout, tpl, ...base })
      expect(s.w, tag).toBe(layout.w + 2 * tpl.padX)
      expect(s.h, tag).toBe(tpl.top + layout.h - FOOT + tpl.foot)
      for (const sl of s.slots) {
        expect(sl.x, tag).toBeGreaterThanOrEqual(tpl.padX)
        expect(sl.y + sl.h, tag).toBeLessThanOrEqual(s.h - tpl.foot)
      }
      for (const f of s.fields) {
        expect(f.box.x, `${tag}/${f.id}`).toBeGreaterThanOrEqual(-1)
        expect(f.box.x + f.box.w, `${tag}/${f.id}`).toBeLessThanOrEqual(s.w + 1)
        expect(f.box.y, `${tag}/${f.id}`).toBeGreaterThanOrEqual(0)
        expect(f.box.y + f.box.h, `${tag}/${f.id}`).toBeLessThanOrEqual(s.h + 1)
      }
      expect(s.brand.x, tag).toBeGreaterThan(0)
      expect(s.brand.y, tag).toBeLessThanOrEqual(s.h)
    }
  })

  test('teks bawaan maksimal 20 huruf (EN dan ID); id field unik; ada tanggal', () => {
    for (const tpl of TEMPLATES) {
      expect(new Set(tpl.fields.map((f) => f.id)).size).toBe(tpl.fields.length)
      expect(tpl.fields.some((f) => f.kind === 'date'), tpl.id).toBe(true)
      for (const f of tpl.fields) {
        expect(f.def.length, `${tpl.id}.${f.id}`).toBeLessThanOrEqual(MAX_TEXT)
        expect((f.defId ?? '').length, `${tpl.id}.${f.id} id`).toBeLessThanOrEqual(MAX_TEXT)
      }
    }
  })

  test('teks yang diubah dipakai; tanggal bisa disembunyikan; tahun bawaan dari tanggal sesi', () => {
    const tpl = getTemplate('news')
    const layout = layoutsFor(4)[0]
    const s = buildScene({ layout, tpl, ...base, texts: { [textKey(tpl, 'headline')]: 'HELLO' } })
    expect(s.fields.find((f) => f.id === 'headline')!.value).toBe('HELLO')
    expect(s.fields.find((f) => f.id === 'date')!.value).toMatch(/2026/)
    expect(buildScene({ layout, tpl, ...base, showDate: false }).fields.find((f) => f.id === 'date')!.value).toBe('')
    const cin = buildScene({ layout, tpl: getTemplate('cinema'), ...base })
    expect(cin.fields.find((f) => f.id === 'year')!.value).toBe('2026')
    const id = buildScene({ layout, tpl, ...base, lang: 'id' })
    expect(id.fields.find((f) => f.id === 'headline')!.value).toBe('HARI YANG INDAH')
  })

  test('warna bingkai: palet, gelap/terang, tint', () => {
    expect(PALETTE.every((c) => /^#[0-9A-F]{6}$/i.test(c))).toBe(true)
    expect(isDark('#1F1B1A')).toBe(true)
    expect(isDark('#FFFFFF')).toBe(false)
    expect(tint('#000000', 0.5)).toBe('#808080')
    const s = buildScene({ layout: layoutsFor(4)[0], tpl: getTemplate('plain'), color: '#2E2A2A', ...base })
    expect(s.dark).toBe(true)
    expect(s.text).toBe('#F7F1EA')
  })

  test('urutan foto: override dipakai; acak stabil per seed', () => {
    const layout = layoutsFor(4)[0]
    const tpl = getTemplate('plain')
    expect(buildScene({ layout, tpl, ...base, map: [3, 1, 2, 0] }).map).toEqual([3, 1, 2, 0])
    expect(buildScene({ layout, tpl, ...base, map: [1, 2] }).map).toEqual([0, 1, 2, 3])
    expect(filler(5, 3, 'en')).toBe(filler(5, 3, 'en'))
    expect(filler(5, 3, 'id')).not.toBe(filler(5, 3, 'en'))
  })

  test('torch kamera belakang: hanya bila perangkat melaporkan kemampuannya', () => {
    const track = (caps: unknown) => ({ getCapabilities: () => caps }) as unknown as MediaStreamTrack
    expect(torchSupported(track({ torch: true }))).toBe(true)
    expect(torchSupported(track({}))).toBe(false)
    expect(torchSupported(track({ torch: false }))).toBe(false)
    expect(torchSupported({} as MediaStreamTrack)).toBe(false)
    expect(torchSupported(null)).toBe(false)
  })

  test('elemen: 30 doodle; posisi tersimpan sebagai pecahan dan ikut ke scene; ukuran dibatasi', () => {
    expect(ELEMENTS.length).toBe(30)
    expect(new Set(ELEMENTS.map((e) => e.id)).size).toBe(30)
    const layout = layoutsFor(4)[0]
    const s = buildScene({ layout, tpl: getTemplate('plain'), ...base, elements: [{ id: 'a', kind: 'heart', x: 0.5, y: 0.25 }] })
    expect(s.elements).toEqual([{ id: 'a', kind: 'heart', x: 0.5, y: 0.25 }])
    expect(s.elementSize).toBeGreaterThanOrEqual(150)
    expect(s.elementSize).toBeLessThanOrEqual(220)
    expect(buildScene({ layout, tpl: getTemplate('plain'), ...base }).elements).toEqual([])
  })

  test('filter: urutan kunci = nomor mode shader (jangan berubah); 10 filter tampil', () => {
    const keys = Object.keys(FILTERS)
    expect(keys.slice(0, 7)).toEqual(['none', 'warm', 'pastel', 'bw', 'grain', 'dreamy', 'glow'])
    expect(keys.slice(7)).toEqual(['cinematic', 'film', 'latte'])
    expect([...FILTER_ORDER].sort()).toEqual([...keys].sort())
    expect(FILTER_ORDER[0]).toBe('none')
  })

  test('jadwal video animasi: foto satu per satu, teks setelahnya, lalu jeda', () => {
    for (const n of [1, 4, 9]) {
      const T = assembleTimeline(n)
      expect(T.top).toBeGreaterThan(T.base + (n - 1) * T.step)
      expect(T.end).toBeGreaterThan(T.top + 600)
      expect(T.end).toBeLessThan(9000)
    }
  })

  test('struk: ucapan terima kasih berada di bawah barcode', () => {
    const s = buildScene({ layout: layoutsFor(4)[0], tpl: getTemplate('receipt'), ...base })
    const th = s.fields.find((f) => f.id === 'thanks')!
    expect(th.box.y).toBeGreaterThanOrEqual(s.h - s.foot + 340 + 50)
    expect(th.box.y + th.box.h).toBeLessThanOrEqual(s.h)
  })

  test('teks bisa digeser: posisi, kotak, dan pergeseran ikut berubah', () => {
    const tpl = getTemplate('plain')
    const layout = layoutsFor(4)[0]
    const a = buildScene({ layout, tpl, ...base })
    const b = buildScene({ layout, tpl, ...base, shifts: { [textKey(tpl, 'title')]: { x: 0.1, y: -0.05 } } })
    const fa = a.fields.find((f) => f.id === 'title')!
    const fb = b.fields.find((f) => f.id === 'title')!
    expect(fb.x - fa.x).toBeCloseTo(0.1 * a.w)
    expect(fb.y - fa.y).toBeCloseTo(-0.05 * a.h)
    expect(fb.box.x - fa.box.x).toBeCloseTo(0.1 * a.w)
    expect([fa.dx, fa.dy, fb.dx, fb.dy]).toEqual([0, 0, 0.1, -0.05])
    expect(b.fields.find((f) => f.id === 'date')!.x).toBe(a.fields.find((f) => f.id === 'date')!.x)
    expect(b.brand).toEqual(a.brand) // merek tetap di tempatnya
  })
})
