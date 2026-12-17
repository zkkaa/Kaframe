import { afterEach, describe, expect, test, vi } from 'vitest'
import { act, cleanup, fireEvent, render, screen } from '@testing-library/react'
import App from '../App'

describe('Kaframe demo booth', () => {
  afterEach(() => {
    cleanup()
    vi.useRealTimers()
  })

  test('halaman render dan semua bagian utama ada', () => {
    render(<App />)
    expect(screen.getByRole('heading', { name: /try the booth/i })).toBeTruthy()
    expect(screen.getByRole('heading', { name: /meet aska/i })).toBeTruthy()
    expect(screen.getByRole('heading', { name: /how it works/i })).toBeTruthy()
    expect(document.querySelectorAll('.pan').length).toBe(4)
  })

  test('Insert coin menjalankan urutan penuh dan strip tercetak', async () => {
    vi.useFakeTimers()
    render(<App />)
    fireEvent.click(screen.getByRole('button', { name: /insert coin/i }))
    await act(async () => {
      await vi.advanceTimersByTimeAsync(1500)
    })
    expect(document.querySelector('.booth.open')).not.toBeNull()
    await act(async () => {
      await vi.advanceTimersByTimeAsync(30000)
    })
    expect(document.querySelector('.strip.printed')).not.toBeNull()
    expect(document.querySelectorAll('.shot:not(.e)').length).toBe(4)
    expect(screen.getByRole('button', { name: /again/i })).toBeTruthy()
    vi.useRealTimers()
  })

  test('pilihan warna frame mengubah tema strip', () => {
    render(<App />)
    fireEvent.click(screen.getByRole('radio', { name: 'Mint' }))
    expect(document.querySelector('.strip')?.getAttribute('data-t')).toBe('mint')
  })
})
