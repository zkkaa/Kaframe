import { afterEach, beforeEach, expect, test } from 'vitest'
import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import App from '../App'
import { useFlow } from '../core/flow/store'
import { DUO_LAYOUTS, hasLine, needsHandoff, nextShot, posePrompt, shotSequence } from '../core/duo/duo'
import { layoutsFor } from '../core/layout/layouts'
import id from '../core/i18n/id.json'

const at = (p: string) => render(<MemoryRouter initialEntries={[p]}><App /></MemoryRouter>)
beforeEach(() => {
  window.scrollTo = (() => {}) as typeof window.scrollTo
  useFlow.getState().reset()
  useFlow.getState().setOrder('sides')
})
afterEach(cleanup)

test('dua urutan jepret dan momen gantian', () => {
  expect(shotSequence(3, 'sides')).toEqual([0, 2, 4, 1, 3, 5])
  expect(shotSequence(3, 'box')).toEqual([0, 1, 2, 3, 4, 5])
  expect(nextShot(['a', null, null, null], 'sides')).toBe(2)
  expect(nextShot(['a', null, null, null], 'box')).toBe(1)
  expect(nextShot(['a', 'b'], 'box')).toBe(-1)
  expect(needsHandoff(['a', null, 'c', null])).toBe(true)
  expect(needsHandoff(['a', 'b', 'c', null])).toBe(false)
})

test('setiap layout Berdua ada di KATALOG', () => {
  for (const d of DUO_LAYOUTS) expect(layoutsFor(d.boxes).some((l) => l.id === d.layoutId), d.id).toBe(true)
})

test('garis hati: kotak tengah kosong, semua kotak lain kena, teks pose punya terjemahan', () => {
  for (let b = 0; b < 9; b++) expect(hasLine(b, 0) || hasLine(b, 1), `kotak ${b}`).toBe(b !== 4)
  for (let b = 0; b < 9; b++)
    for (const s of [0, 1] as const)
      for (const love of [true, false]) expect((id as Record<string, string>)[posePrompt(b, s, love)]).toBeTruthy()
})

test('pilih layout Berdua membuka kamera setengah bingkai', () => {
  at('/berdua')
  fireEvent.click(screen.getByRole('button', { name: 'Love 3×3' }))
  expect(useFlow.getState().photos).toHaveLength(18)
  expect(screen.getByText('Box 1 / 9 · Left')).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Take turns each frame' }))
  expect(useFlow.getState().order).toBe('box')
})

test('review Berdua: ulangi satu sisi saja; Customize tanpa gabungan kembali ke review', () => {
  useFlow.getState().startDuo('strip3')
  for (let i = 0; i < 6; i++) useFlow.getState().setPhoto(i, `data:image/jpeg;base64,${i}`)
  at('/customize')
  fireEvent.click(screen.getByRole('button', { name: 'Retake right 2' }))
  expect(useFlow.getState().retake).toBe(3)
  expect(screen.getByText('Box 2 / 3 · Right')).toBeTruthy()
})

test('Customize Berdua tanpa tab Layout; Love tidak bisa tukar foto', () => {
  useFlow.getState().startDuo('love')
  for (let i = 0; i < 18; i++) useFlow.getState().setPhoto(i, `data:image/jpeg;base64,${i}`)
  useFlow.getState().setMerged(Array(9).fill('data:image/jpeg;base64,x'))
  at('/customize')
  expect(screen.queryByRole('tab', { name: 'Layout' })).toBeNull()
  expect(screen.getByRole('tab', { name: 'Template' }).getAttribute('aria-selected')).toBe('true')
  expect(document.querySelector('[data-slot]')).toBeNull()
})

test('mulai Solo menghapus mode Berdua', () => {
  useFlow.getState().startDuo('2x2')
  useFlow.getState().start(4)
  expect(useFlow.getState().duo).toBeNull()
})

test('keluar saat ada progres minta konfirmasi; Review bisa memperbesar foto', () => {
  useFlow.getState().start(1)
  useFlow.getState().setPhoto(0, 'data:image/jpeg;base64,a')
  at('/review')
  fireEvent.click(screen.getByRole('button', { name: 'View 1' }))
  fireEvent.click(screen.getByRole('button', { name: '✕ Close' }))
  fireEvent.click(screen.getAllByRole('link', { name: 'Gallery' })[0])
  fireEvent.click(screen.getByRole('button', { name: 'Stay here' }))
  expect(useFlow.getState().photos[0]).toBeTruthy()
  fireEvent.click(screen.getAllByRole('link', { name: 'Gallery' })[0])
  fireEvent.click(screen.getByRole('button', { name: 'Leave' }))
  expect(useFlow.getState().total).toBe(0)
})
