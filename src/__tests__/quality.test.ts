import { expect, test } from 'vitest'
import { createQuality } from '../core/ml/quality'

test('kualitas turun di perangkat lambat dan naik lagi', () => {
  const q = createQuality()
  expect(q.report(10)).toBe('high')
  for (let i = 0; i < 60; i++) q.report(120)
  expect(q.level()).toBe('low')
  expect(q.delay(200)).toBe(220)
  for (let i = 0; i < 60; i++) q.report(10)
  expect(q.level()).toBe('high')
})
