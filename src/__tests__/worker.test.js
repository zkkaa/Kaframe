// @vitest-environment node
import { expect, test, vi } from 'vitest'
import worker from '../../worker/src/index.js'

const store = new Map()
const env = {
  ALLOWED_ORIGINS: 'http://a.test',
  SHARE: {
    put: async (k, value, o) => store.set(k, { value, ...o }),
    getWithMetadata: async (k) => store.get(k) ?? { value: null, metadata: null },
  },
}
const send = (origin, type) =>
  worker.fetch(new Request('https://w.test/upload', { method: 'POST', headers: { Origin: origin, 'Content-Type': type }, body: 'abc' }), env)

test('worker: tolak origin dan tipe asing, unggah, buka, kedaluwarsa', async () => {
  expect((await send('http://jahat.test', 'image/png')).status).toBe(403)
  expect((await send('http://a.test', 'text/html')).status).toBe(415)
  const { url } = await (await send('http://a.test', 'image/png')).json()
  expect((await worker.fetch(new Request(url), env)).status).toBe(200)
  vi.useFakeTimers({ now: Date.now() + 25 * 3600 * 1000 })
  expect((await worker.fetch(new Request(url), env)).status).toBe(410)
  expect([...store.values()][0].expirationTtl).toBe(86400)
  vi.useRealTimers()
})
