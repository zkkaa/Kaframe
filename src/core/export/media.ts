const load = (src: string) =>
  new Promise<HTMLImageElement>((ok, fail) => {
    const img = new Image()
    img.onload = () => ok(img)
    img.onerror = fail
    img.src = src
  })
const make = (w: number, h: number) => {
  const c = Object.assign(document.createElement('canvas'), { width: w, height: h })
  return [c, c.getContext('2d', { willReadFrequently: true })!] as const
}

export async function encodeGif(frames: Uint8ClampedArray[], w: number, h: number, delay = 600) {
  const { GIFEncoder, quantize, applyPalette } = await import('gifenc')
  const gif = GIFEncoder()
  for (const data of frames) {
    const palette = quantize(data, 256)
    gif.writeFrame(applyPalette(data, palette), w, h, { palette, delay })
    await new Promise((r) => setTimeout(r)) // beri napas ke UI
  }
  gif.finish()
  return gif.bytes() as Uint8Array<ArrayBuffer>
}

export async function makeGif(photos: string[]) {
  const [, g] = make(480, 360)
  const frames = []
  for (const img of await Promise.all(photos.map(load))) {
    g.drawImage(img, 0, 0, 480, 360)
    frames.push(g.getImageData(0, 0, 480, 360).data)
  }
  return new Blob([await encodeGif(frames, 480, 360)], { type: 'image/gif' })
}

/** mp4 lebih mudah dibagikan; webm sebagai cadangan. */
export const pickVideoType = (ok: (t: string) => boolean) =>
  ['video/mp4;codecs=avc1', 'video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find(ok)

export async function makeVideo(photos: string[]) {
  const type = window.MediaRecorder && pickVideoType((t) => MediaRecorder.isTypeSupported(t))
  if (!type) throw new Error('unsupported')
  const images = await Promise.all(photos.map(load))
  const [canvas, g] = make(960, 720)
  g.drawImage(images[0], 0, 0, 960, 720)
  const stream = canvas.captureStream(30)
  const rec = new MediaRecorder(stream, { mimeType: type, videoBitsPerSecond: 4_000_000 })
  const chunks: Blob[] = []
  rec.ondataavailable = (e) => chunks.push(e.data)
  const stopped = new Promise((ok, fail) => {
    rec.onstop = ok
    rec.onerror = fail
  })
  const start = performance.now()
  const timer = setInterval(() => {
    const step = Math.floor((performance.now() - start) / 700)
    if (step >= images.length * 2) {
      clearInterval(timer)
      rec.stop()
    } else g.drawImage(images[step % images.length], 0, 0, 960, 720)
  }, 33)
  rec.start()
  try {
    await stopped
  } finally {
    clearInterval(timer)
    stream.getTracks().forEach((t) => t.stop())
  }
  return new Blob(chunks, { type: type.split(';')[0] })
}

/** Story 9:16: strip utuh di tengah latar warna tema. */
export async function makeStory(strip: Blob, color: string) {
  const url = URL.createObjectURL(strip)
  const img = await load(url).finally(() => URL.revokeObjectURL(url))
  const [canvas, g] = make(1080, 1920)
  g.fillStyle = color
  g.fillRect(0, 0, 1080, 1920)
  const k = Math.min(1000 / img.width, 1760 / img.height)
  const w = img.width * k
  const h = img.height * k
  const y = (1920 - h) / 2
  g.fillStyle = '#4A3B3B'
  g.fillRect((1080 - w) / 2 - 6, y - 6, w + 12, h + 12)
  g.drawImage(img, (1080 - w) / 2, y, w, h)
  return new Promise<Blob>((ok, fail) => canvas.toBlob((b) => (b ? ok(b) : fail(new Error('toBlob'))), 'image/png'))
}
