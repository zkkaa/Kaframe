import { getLayout } from '../core/layout/layouts'
import { getTemplate } from '../core/template/templates'
import { buildScene } from '../core/template/scene'

const scene = buildScene({ layout: getLayout(4, 'strip'), tpl: getTemplate('plain'), showDate: true, lang: 'en', seed: 1, date: new Date(2026, 11, 21) })
import { cleanup, render } from '@testing-library/react'
import { StrictMode } from 'react'
import { afterEach, expect, test } from 'vitest'
import { StripPanel } from '../features/booth/StripPanel'

afterEach(() => {
  cleanup()
  delete (Element.prototype as Partial<Element>).scrollIntoView
})

// Chromium baru (Chrome/Edge) mengembalikan Promise dari scrollIntoView.
test('panel strip tidak crash saat scrollIntoView mengembalikan Promise', () => {
  Element.prototype.scrollIntoView = (() => Promise.resolve()) as unknown as Element['scrollIntoView']
  expect(() => {
    render(
      <StrictMode>
        <StripPanel photos={['a', 'b', 'c', 'd']} scene={scene} onStatus={() => {}} overlay={{ selected: null, onText: () => {}, onSwap: () => {}, onSelect: () => {}, onGrab: () => {}, onMove: () => {}, onDelete: () => {}, onTextMove: () => {} }} />
      </StrictMode>,
    ).unmount()
  }).not.toThrow()
})
