// @vitest-environment node
import { readdirSync, readFileSync } from 'node:fs'
import { expect, test } from 'vitest'

// Nilai yang dipakai untuk logika tidak boleh diterjemahkan (pernah merusak filter di mode ID).
test('tidak ada perbandingan yang memakai t()', () => {
  const files = (readdirSync('src', { recursive: true }) as string[]).filter((f) => f.endsWith('.tsx'))
  expect(files.length).toBeGreaterThan(5)
  for (const f of files) expect(readFileSync(`src/${f}`, 'utf8'), f).not.toMatch(/(===|!==)\s*t\(/)
})
