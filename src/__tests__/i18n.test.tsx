import { cleanup, fireEvent, render, screen } from '@testing-library/react'
import { MemoryRouter } from 'react-router-dom'
import { afterEach, beforeEach, expect, test } from 'vitest'
import App from '../App'

beforeEach(() => {
  window.scrollTo = (() => {}) as typeof window.scrollTo
})
afterEach(cleanup)

test('tombol bahasa mengganti teks ke Indonesia dan kembali', () => {
  render(
    <MemoryRouter initialEntries={['/']}>
      <App />
    </MemoryRouter>,
  )
  fireEvent.click(screen.getByRole('button', { name: 'Bahasa / Language' }))
  expect(screen.getByRole('link', { name: /mulai foto/i })).toBeTruthy()
  expect(screen.getByRole('heading', { name: 'Cara kerja' })).toBeTruthy()
  expect(screen.getByRole('link', { name: 'Foto Berdua' })).toBeTruthy()
  fireEvent.click(screen.getByRole('button', { name: 'Bahasa / Language' }))
  expect(screen.getByRole('link', { name: /start booth/i })).toBeTruthy()
})
