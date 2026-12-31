// @vitest-environment node
import { expect, test } from 'vitest'
import { encodeGif, pickVideoType } from '../core/export/media'

test('GIF punya header benar; tipe video jatuh ke webm bila mp4 tidak ada', async () => {
  const bytes = await encodeGif([new Uint8ClampedArray(16).fill(255), new Uint8ClampedArray(16)], 2, 2)
  expect(String.fromCharCode(...bytes.slice(0, 6))).toBe('GIF89a')
  expect(pickVideoType((t) => t.startsWith('video/webm'))).toBe('video/webm;codecs=vp9')
  expect(pickVideoType(() => false)).toBeUndefined()
})
