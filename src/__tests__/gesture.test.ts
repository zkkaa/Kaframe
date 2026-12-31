import { expect, test } from 'vitest'
import { alphaFrom } from '../core/ml/backdrop'
import { toView } from '../core/ml/stickers'
import { createHold, isPeace, nextDelay } from '../core/ml/gesture'

// Tangan tegak: pergelangan di (0,0), ujung jari lurus lebih jauh daripada sendi tengahnya.
function hand(up: number[]) {
  const p = Array.from({ length: 21 }, () => ({ x: 0, y: 0 }))
  for (const tip of [8, 12, 16, 20]) {
    p[tip - 2] = { x: 0, y: 5 }
    p[tip] = { x: 0, y: up.includes(tip) ? 9 : 3 }
  }
  p[17] = { x: 3, y: 3 }
  p[3] = { x: -2, y: 3 }
  p[4] = { x: 0, y: 3 }
  return p
}

test('hanya pose peace yang dikenali', () => {
  expect(isPeace(hand([8, 12]))).toBe(true)
  expect(isPeace(hand([8, 12, 16, 20]))).toBe(false)
  expect(isPeace(hand([]))).toBe(false)
})

test('hold memicu sekali setelah 600 ms dan perlu dilepas', () => {
  const h = createHold()
  expect(h(true, 0).fire).toBe(false)
  expect(h(true, 600).fire).toBe(true)
  expect(h(true, 1500).fire).toBe(false)
  h(false, 1600)
  h(true, 1700)
  expect(h(true, 2300).fire).toBe(true)
  expect([nextDelay(10), nextDelay(60), nextDelay(200)]).toEqual([80, 160, 260])
})

test('mask orang menjadi alpha lembut', () => {
  expect([alphaFrom(0.1), alphaFrom(0.5), alphaFrom(0.9)]).toEqual([0, 128, 255])
})

test('landmark dipetakan ke crop 4:3', () => {
  expect(toView({ x: 0.5, y: 0.5 }, 1280, 720)).toEqual({ x: 480, y: 360 })
  expect(toView({ x: 0.125, y: 0 }, 1280, 720)).toEqual({ x: 0, y: 0 })
})
