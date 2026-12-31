const TYPES = ['image/png', 'image/gif', 'video/mp4', 'video/webm']
const MAX = 15 * 1024 * 1024
const TTL = 24 * 60 * 60 // detik; KV menghapus otomatis

export default {
  async fetch(req, env) {
    const url = new URL(req.url)
    const origin = req.headers.get('Origin') ?? ''
    const allowed = env.ALLOWED_ORIGINS.split(',').includes(origin)
    const cors = allowed ? { 'Access-Control-Allow-Origin': origin, Vary: 'Origin' } : {}
    const reply = (status, body) => Response.json(body, { status, headers: cors })

    if (url.pathname === '/upload') {
      if (!allowed) return reply(403, { error: 'origin' })
      if (req.method === 'OPTIONS') return new Response(null, { headers: { ...cors, 'Access-Control-Allow-Headers': 'Content-Type' } })
      if (req.method !== 'POST') return reply(405, { error: 'method' })
      const ip = req.headers.get('CF-Connecting-IP') ?? 'local'
      if (env.LIMIT && !(await env.LIMIT.limit({ key: ip })).success) return reply(429, { error: 'rate' })
      const type = req.headers.get('Content-Type') ?? ''
      if (!TYPES.includes(type)) return reply(415, { error: 'type' })
      if (Number(req.headers.get('Content-Length')) > MAX) return reply(413, { error: 'size' })
      const body = await req.arrayBuffer()
      if (!body.byteLength || body.byteLength > MAX) return reply(413, { error: 'size' })
      const token = [...crypto.getRandomValues(new Uint8Array(16))].map((b) => b.toString(16).padStart(2, '0')).join('')
      const expiresAt = Date.now() + TTL * 1000
      try {
        await env.SHARE.put(token, body, { expirationTtl: TTL, metadata: { type, expiresAt } })
      } catch {
        return reply(503, { error: 'quota' }) // mis. batas tulis harian paket gratis
      }
      return reply(200, { url: `${url.origin}/s/${token}`, expiresAt })
    }

    const match = url.pathname.match(/^\/(s|f)\/([0-9a-f]{32})$/)
    if (!match || req.method !== 'GET') return new Response('Not found', { status: 404 })
    const [, kind, token] = match
    const { value, metadata } = await env.SHARE.getWithMetadata(token, { type: 'stream' })
    if (!value || Date.now() > metadata.expiresAt) {
      return new Response('This link has expired.', { status: 410 })
    }
    const type = metadata.type
    const name = `kaframe.${type.split('/')[1]}`
    const safe = { 'Cache-Control': 'private, no-store', 'X-Content-Type-Options': 'nosniff', 'X-Robots-Tag': 'noindex' }
    if (kind === 'f') {
      return new Response(value, { headers: { ...safe, 'Content-Type': type, 'Content-Disposition': `inline; filename="${name}"` } })
    }
    const media = type.startsWith('video') ? `<video src="/f/${token}" controls autoplay loop muted playsinline></video>` : `<img src="/f/${token}" alt="Your Kaframe photos">`
    const html = `<!doctype html><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>Kaframe</title>
<style>body{margin:0;padding:1.5rem;background:#FBF1E6;color:#3B2F2F;font:1.1rem system-ui;text-align:center}img,video{max-width:100%;max-height:70vh;border:2px solid #4A3B3B;border-radius:10px}a{display:inline-block;margin:1rem;padding:.6rem 1.4rem;background:#E5604C;color:#FFF8EE;border-radius:999px;text-decoration:none;font-weight:700}</style>
<h1>Kaframe</h1>${media}<br><a href="/f/${token}" download="${name}">Download</a><p>This link stops working 24 hours after upload.</p>`
    return new Response(html, { headers: { ...safe, 'Content-Type': 'text/html; charset=utf-8' } })
  },
}
