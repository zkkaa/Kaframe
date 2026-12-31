import 'fake-indexeddb/auto'
import { expect, test } from 'vitest'
import { listStrips, removeStrip, saveStrip } from '../core/storage/gallery'

test('galeri: simpan, timpa sesi yang sama, urut terbaru, hapus', async () => {
  await saveStrip(1, new Blob(['a']))
  await saveStrip(2, new Blob(['b']))
  await saveStrip(1, new Blob(['c']))
  expect((await listStrips()).map((s) => s.id)).toEqual([2, 1])
  await removeStrip(2)
  expect((await listStrips()).map((s) => s.id)).toEqual([1])
})
