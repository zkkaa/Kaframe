import { afterEach, beforeEach, describe, expect, test } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import { useFlow } from '../core/flow/store'
import { coverRect } from '../core/camera/camera'
import { coverSrc, fileName } from '../core/strip/compose'
import { layoutsFor } from '../core/layout/layouts'
import { TEMPLATES } from '../core/template/templates'
import { buildScene } from '../core/template/scene'

const at = (path: string) =>
  render(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )

// jsdom belum punya PointerEvent; tanpa ini koordinat pointer tidak terbawa.
if (!('PointerEvent' in window)) {
  class PE extends MouseEvent {
    pointerId: number
    constructor(type: string, init: PointerEventInit = {}) {
      super(type, init)
      this.pointerId = init.pointerId ?? 1
    }
  }
  ;(window as unknown as { PointerEvent: typeof PE }).PointerEvent = PE
}

beforeEach(() => {
  window.scrollTo = (() => {}) as typeof window.scrollTo
  useFlow.getState().reset()
})
afterEach(cleanup)

describe('halaman dan rute', () => {
  test('Beranda: judul, cara kerja, Foto Berdua, tombol Mulai foto', () => {
    at('/')
    expect(screen.getByRole('heading', { name: /little moments/i })).toBeTruthy()
    expect(screen.getByRole('heading', { name: /how it works/i })).toBeTruthy()
    expect(screen.getByRole('heading', { name: /together, in turns/i })).toBeTruthy()
    expect(screen.getByRole('link', { name: /start booth/i }).getAttribute('href')).toBe('/solo')
  })

  test('navbar menuju Foto Berdua dan Galeri', () => {
    at('/')
    const nav = screen.getByRole('navigation', { name: 'Main' })
    expect(nav.querySelector('a[href="/berdua"]')).toBeTruthy()
    expect(nav.querySelector('a[href="/galeri"]')).toBeTruthy()
  })

  test('/solo menampilkan 7 pilihan jumlah; memilih 4 membuka kamera (tanpa kamera: pesan ramah)', async () => {
    at('/solo')
    for (const n of [1, 2, 3, 4, 6, 8, 9]) expect(screen.getByRole('button', { name: new RegExp(`^${n} photos?$`) })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: '4 photos' }))
    expect(useFlow.getState().total).toBe(4)
    expect((await screen.findByRole('alert')).textContent).toMatch(/https or on localhost/i)
    expect(screen.getByText('Photo 1 / 4')).toBeTruthy()
    expect(screen.getByRole('button', { name: 'Skip' })).toBeTruthy()
  })

  test('/solo/kamera tanpa pilihan jumlah kembali ke /solo', () => {
    at('/solo/kamera')
    expect(screen.getByRole('heading', { name: /how many photos/i })).toBeTruthy()
  })

  test('/review dan /customize tanpa foto lengkap tidak bisa dibuka', () => {
    at('/review')
    expect(screen.getByRole('heading', { name: /how many photos/i })).toBeTruthy()
    cleanup()
    useFlow.getState().start(3)
    at('/customize')
    expect(screen.getByText('Photo 1 / 3')).toBeTruthy() // diarahkan ke kamera
  })

  test('/review: ulangi satu foto membuka kamera untuk foto itu', async () => {
    useFlow.getState().loadPhotos(['a', 'b', 'c'])
    at('/review')
    const btns = screen.getAllByRole('button', { name: /retake this photo/i })
    expect(btns.length).toBe(3)
    fireEvent.click(btns[1])
    expect(useFlow.getState().retake).toBe(1)
    expect(await screen.findByText('Photo 2 / 3')).toBeTruthy()
  })

  test('/review: ulangi semuanya mengosongkan foto', async () => {
    useFlow.getState().loadPhotos(['a', 'b'])
    at('/review')
    fireEvent.click(screen.getByRole('button', { name: /retake all/i }))
    expect(useFlow.getState().photos).toEqual([null, null])
    expect(await screen.findByText('Photo 1 / 2')).toBeTruthy()
  })

  test('/hasil tanpa desain, /berdua, /galeri dan rute asing', () => {
    at('/hasil')
    expect(screen.getByRole('heading', { name: /how many photos/i })).toBeTruthy() // tanpa desain
    cleanup()
    at('/berdua')
    expect(screen.getByRole('heading', { name: /photos together/i })).toBeTruthy()
    cleanup()
    at('/galeri')
    expect(screen.getByRole('heading', { name: /your strips/i })).toBeTruthy()
    cleanup()
    at('/tidak-ada')
    expect(screen.getByRole('heading', { name: /little moments/i })).toBeTruthy()
  })
})

describe('navbar HP dan Customize', () => {
  test('hamburger membuka sidebar; tombol tutup, Esc, ketuk latar, dan pindah halaman menutupnya', () => {
    at('/')
    const burger = () => screen.getByRole('button', { name: /open menu/i })
    expect(burger().getAttribute('aria-expanded')).toBe('false')
    fireEvent.click(burger())
    expect(burger().getAttribute('aria-expanded')).toBe('true')
    expect(document.querySelector('.scrim')).toBeTruthy()
    expect(document.body.style.overflow).toBe('hidden')
    fireEvent.click(screen.getByRole('button', { name: /close menu/i }))
    expect(burger().getAttribute('aria-expanded')).toBe('false')
    expect(document.querySelector('.scrim')).toBeNull()
    fireEvent.click(burger())
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(burger().getAttribute('aria-expanded')).toBe('false')
    fireEvent.click(burger())
    fireEvent.click(document.querySelector('.scrim')!)
    expect(burger().getAttribute('aria-expanded')).toBe('false')
    fireEvent.click(burger())
    fireEvent.click(screen.getByRole('link', { name: 'Gallery' }))
    expect(burger().getAttribute('aria-expanded')).toBe('false')
    expect(document.body.style.overflow).toBe('')
  })

  test('Customize: tab Layout, Template, Frame berfungsi sesuai jumlah foto', () => {
    useFlow.getState().loadPhotos(['a', 'b', 'c', 'd'])
    at('/customize')
    expect(screen.getAllByRole('tab').map((x) => x.textContent)).toEqual(['Layout', 'Template', 'Elements', 'Filter', 'Frame'])
    const radios = screen.getAllByRole('radio')
    expect(radios.length).toBe(layoutsFor(4).length)
    expect(radios[0].getAttribute('aria-checked')).toBe('true')
    fireEvent.click(screen.getByRole('radio', { name: '2×2' }))
    expect(screen.getByRole('radio', { name: '2×2' }).getAttribute('aria-checked')).toBe('true')
    fireEvent.click(screen.getByRole('tab', { name: 'Template' }))
    expect(screen.getAllByRole('radio').length).toBe(TEMPLATES.length)
    fireEvent.click(screen.getByRole('radio', { name: 'Newspaper' }))
    expect(screen.getByRole('radio', { name: 'Newspaper' }).getAttribute('aria-checked')).toBe('true')
    fireEvent.click(screen.getByRole('tab', { name: 'Frame' }))
    const inputs = screen.getAllByRole('textbox') as HTMLInputElement[]
    expect(inputs.length).toBe(3)
    expect(inputs.every((x) => x.maxLength === 20)).toBe(true)
    fireEvent.change(screen.getByLabelText('Headline'), { target: { value: 'HELLO' } })
    expect((screen.getByLabelText('Headline') as HTMLInputElement).value).toBe('HELLO')
    fireEvent.click(screen.getByRole('radio', { name: 'Pink' }))
    expect(screen.getByRole('radio', { name: 'Pink' }).getAttribute('aria-checked')).toBe('true')
  })

  test('Customize: ketuk dua foto menukar posisi; teks di pratinjau bisa diedit langsung', () => {
    useFlow.getState().loadPhotos(['a', 'b', 'c', 'd'])
    at('/customize')
    fireEvent.click(screen.getByRole('button', { name: 'Photo 1' }))
    expect(screen.getByRole('button', { name: 'Photo 1' }).getAttribute('aria-pressed')).toBe('true')
    fireEvent.click(screen.getByRole('button', { name: 'Photo 3' }))
    // setelah ditukar, slot 1 berisi foto 3 dan sebaliknya
    expect(screen.getByRole('button', { name: 'Photo 3' }).getAttribute('data-slot')).toBe('0')
    fireEvent.click(screen.getByRole('tab', { name: 'Frame' }))
    expect(screen.getByRole('button', { name: 'Reset photo order' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Reset photo order' }))
    expect(screen.queryByRole('button', { name: 'Reset photo order' })).toBeNull()
    fireEvent.click(screen.getByRole('button', { name: /edit text: caption/i }))
    const box = screen.getAllByLabelText('Caption').find((x) => x.tagName === 'INPUT' && x.className.includes('ov-input')) as HTMLInputElement
    fireEvent.change(box, { target: { value: 'abcdefghijklmnopqrstuvwxyz' } })
    expect(box.value.length).toBe(20)
  })

  test('Customize 9 foto: layout 3×3 tersedia dan jadi pilihan awal', () => {
    useFlow.getState().loadPhotos(Array.from({ length: 9 }, (_, i) => String(i)))
    at('/customize')
    expect(screen.getAllByRole('radio')[0].getAttribute('aria-label')).toBe('3×3')
  })
})

describe('S4: elemen, filter, halaman Hasil', () => {
  test('Elements: tambah, pilih, hapus, undo, hapus semua', () => {
    useFlow.getState().loadPhotos(['a', 'b', 'c', 'd'])
    at('/customize')
    fireEvent.click(screen.getByRole('tab', { name: 'Elements' }))
    fireEvent.click(screen.getByRole('button', { name: 'Doodles' }))
    expect(screen.getAllByRole('button', { name: /^Add /i }).length).toBe(30)
    expect((screen.getByRole('button', { name: 'Undo' }) as HTMLButtonElement).disabled).toBe(true)
    fireEvent.click(screen.getByRole('button', { name: 'Doodles' }))
    fireEvent.click(screen.getByRole('button', { name: 'Add Heart' }))
    fireEvent.click(screen.getByRole('button', { name: 'Add Star' }))
    expect(screen.getAllByRole('button', { name: /^Sticker:/ }).length).toBe(2)
    expect(screen.getByRole('button', { name: 'Delete sticker' })).toBeTruthy() // yang baru ditambah terpilih
    fireEvent.click(screen.getByRole('button', { name: 'Delete sticker' }))
    expect(screen.getAllByRole('button', { name: /^Sticker:/ }).length).toBe(1)
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }))
    expect(screen.getAllByRole('button', { name: /^Sticker:/ }).length).toBe(2)
    fireEvent.click(screen.getByRole('button', { name: 'Clear all' }))
    expect(screen.queryAllByRole('button', { name: /^Sticker:/ }).length).toBe(0)
    fireEvent.click(screen.getByRole('button', { name: 'Undo' }))
    expect(screen.getAllByRole('button', { name: /^Sticker:/ }).length).toBe(2)
  })

  test('Elemen bisa digeser dengan pointer', () => {
    useFlow.getState().loadPhotos(['a', 'b', 'c', 'd'])
    at('/customize')
    fireEvent.click(screen.getByRole('tab', { name: 'Elements' }))
    fireEvent.click(screen.getByRole('button', { name: 'Doodles' }))
    fireEvent.click(screen.getByRole('button', { name: 'Add Heart' }))
    const el = screen.getByRole('button', { name: /^Sticker:/ })
    const root = document.querySelector('.ov') as HTMLElement
    root.getBoundingClientRect = () => ({ left: 0, top: 0, width: 1000, height: 2000, right: 1000, bottom: 2000, x: 0, y: 0, toJSON: () => ({}) })
    const before = el.style.left
    fireEvent.pointerDown(el, { clientX: 500, clientY: 1000, pointerId: 1 })
    fireEvent.pointerMove(el, { clientX: 700, clientY: 1200, pointerId: 1 })
    fireEvent.pointerUp(el, { pointerId: 1 })
    expect(screen.getByRole('button', { name: /^Sticker:/ }).style.left).not.toBe(before)
  })

  test('Teks bisa digeser dengan pointer; ketukan biasa tetap membuka editor', () => {
    useFlow.getState().loadPhotos(['a', 'b', 'c', 'd'])
    at('/customize')
    const root = document.querySelector('.ov') as HTMLElement
    root.getBoundingClientRect = () => ({ left: 0, top: 0, width: 1000, height: 3000, right: 1000, bottom: 3000, x: 0, y: 0, toJSON: () => ({}) })
    const txt = () => screen.getByRole('button', { name: /edit text: caption/i })
    const before = txt().style.top
    fireEvent.pointerDown(txt(), { clientX: 500, clientY: 100, pointerId: 1 })
    fireEvent.pointerMove(txt(), { clientX: 500, clientY: 400, pointerId: 1 })
    fireEvent.pointerUp(txt(), { pointerId: 1 })
    fireEvent.click(txt()) // klik susulan setelah seret diabaikan
    expect(screen.queryByRole('textbox')).toBeNull()
    expect(txt().style.top).not.toBe(before)
    fireEvent.click(screen.getByRole('tab', { name: 'Frame' }))
    expect(screen.getByRole('button', { name: 'Reset text positions' })).toBeTruthy()
    fireEvent.click(screen.getByRole('button', { name: 'Reset text positions' }))
    expect(txt().style.top).toBe(before)
    fireEvent.click(txt()) // ketukan biasa
    expect(screen.getAllByRole('textbox').length).toBeGreaterThan(0)
  })

  test('Filter: 10 pilihan, Original terpilih awal, bisa diganti', () => {
    useFlow.getState().loadPhotos(['a', 'b', 'c', 'd'])
    at('/customize')
    fireEvent.click(screen.getByRole('tab', { name: 'Filter' }))
    const radios = screen.getAllByRole('radio')
    expect(radios.map((r) => r.getAttribute('aria-label'))).toEqual(['Original', 'Cinematic', 'Monochrome', 'Film', 'Warm latte', 'Warm film', 'Soft pastel', 'Grain', 'Dreamy', 'Glow'])
    expect(radios[0].getAttribute('aria-checked')).toBe('true')
    fireEvent.click(screen.getByRole('radio', { name: 'Cinematic' }))
    expect(screen.getByRole('radio', { name: 'Cinematic' }).getAttribute('aria-checked')).toBe('true')
  })

  test('/hasil dengan desain: unduh, format tambahan, navigasi', () => {
    URL.createObjectURL = () => 'blob:x'
    URL.revokeObjectURL = () => {}
    const layout = layoutsFor(4)[0]
    const scene = buildScene({ layout, tpl: TEMPLATES[0], showDate: true, lang: 'en', seed: 5, date: new Date(2026, 11, 21) })
    useFlow.getState().loadPhotos(['a', 'b', 'c', 'd'])
    useFlow.getState().setDesign({ scene, photos: ['a', 'b', 'c', 'd'], file: new File(['x'], 'kaframe-20261221.png', { type: 'image/png' }) })
    at('/hasil')
    expect(screen.getByRole('heading', { name: /strip is ready/i })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Download PNG' }).getAttribute('download')).toBe('kaframe-20261221.png')
    for (const n of ['Make GIF', 'Make slideshow video', 'Make animated video', 'Make story']) expect(screen.getByRole('button', { name: n })).toBeTruthy()
    expect(screen.getByRole('link', { name: 'Back to edit' }).getAttribute('href')).toBe('/customize')
    fireEvent.click(screen.getByRole('button', { name: 'Take new photos' }))
    fireEvent.click(screen.getByRole('button', { name: 'Leave' }))
    expect(screen.getByRole('heading', { name: /how many photos/i })).toBeTruthy()
    expect(useFlow.getState().design).toBeNull()
  })
})

describe('util kamera dan strip', () => {
  test('crop 4:3 mengambil bagian tengah', () => {
    expect(coverRect(1280, 720)).toEqual({ sx: 160, sy: 0, sw: 960, sh: 720 })
    expect(coverRect(720, 1280)).toEqual({ sx: 0, sy: 370, sw: 720, sh: 540 })
  })
  test('potongan cover mengikuti aspek slot; nama file bertanggal', () => {
    expect(coverSrc(960, 720, 1)).toEqual({ sx: 120, sy: 0, sw: 720, sh: 720 })
    expect(coverSrc(960, 720, 16 / 9)).toEqual({ sx: 0, sy: 90, sw: 960, sh: 540 })
    expect(fileName(new Date(2026, 11, 7))).toBe('kaframe-20261207.png')
  })
})
