export type Facing = 'user' | 'environment'

/** Area tengah sumber dengan rasio tertentu (perilaku object-fit: cover). */
export function coverRect(w: number, h: number, ratio = 4 / 3) {
  const sw = w / h > ratio ? h * ratio : w
  const sh = sw / ratio
  return { sx: (w - sw) / 2, sy: (h - sh) / 2, sw, sh }
}

export function openCamera(facing: Facing): Promise<MediaStream> {
  if (!navigator.mediaDevices?.getUserMedia) return Promise.reject(new DOMException('', 'SecurityError'))
  return navigator.mediaDevices.getUserMedia({
    audio: false,
    video: { facingMode: facing, width: { ideal: 1280 }, height: { ideal: 720 } },
  })
}

export const stopCamera = (s: MediaStream | null) => s?.getTracks().forEach((t) => t.stop())

export function cameraMessage(e: unknown): string {
  const name = (e as { name?: string })?.name
  if (name === 'NotAllowedError') return 'Camera access is blocked. Allow it in your browser settings, then try again.'
  if (name === 'NotFoundError' || name === 'OverconstrainedError') return 'No camera found on this device.'
  if (name === 'NotReadableError') return 'Another app is using your camera. Close it, then try again.'
  if (name === 'SecurityError') return 'The camera only works over HTTPS or on localhost.'
  return 'The camera could not start. Try again.'
}

/** Kamera depan dicermin (preview dan hasil sama, D63); kamera belakang tidak. */
export const mirrorFor = (f: Facing) => f === 'user'

export function captureFrame(source: HTMLVideoElement | HTMLCanvasElement, mirror: boolean, overlay?: HTMLCanvasElement, half = false): string {
  const video = source instanceof HTMLVideoElement
  const { sx, sy, sw, sh } = coverRect(video ? source.videoWidth : source.width, video ? source.videoHeight : source.height)
  const c = document.createElement('canvas')
  c.width = Math.round(sw)
  c.height = Math.round(sh)
  const g = c.getContext('2d')!
  if (mirror) {
    g.translate(c.width, 0)
    g.scale(-1, 1)
  }
  g.drawImage(source, sx, sy, sw, sh, 0, 0, c.width, c.height)
  if (overlay) g.drawImage(overlay, 0, 0, c.width, c.height)
  if (!half) return c.toDataURL('image/jpeg', 0.92)
  // Foto Berdua: simpan hanya setengah bagian tengah (yang terlihat di preview).
  const h = document.createElement('canvas')
  h.width = Math.round(c.width / 2)
  h.height = c.height
  h.getContext('2d')!.drawImage(c, c.width / 4, 0, c.width / 2, c.height, 0, 0, h.width, h.height)
  return h.toDataURL('image/jpeg', 0.92)
}

/** Lampu LED (torch) kamera belakang: hanya ada di sebagian perangkat/browser (umumnya Chrome Android). */
export function torchSupported(track?: MediaStreamTrack | null): boolean {
  const caps = (track as unknown as { getCapabilities?: () => Record<string, unknown> } | null | undefined)?.getCapabilities?.()
  return !!caps && !!caps.torch
}

export async function setTorch(track: MediaStreamTrack | undefined | null, on: boolean): Promise<boolean> {
  if (!track) return false
  try {
    await track.applyConstraints({ advanced: [{ torch: on } as MediaTrackConstraintSet] })
    return true
  } catch {
    return false
  }
}
