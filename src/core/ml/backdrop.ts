export const BACKDROPS = { none: 'None', blur: 'Blur', clouds: 'Clouds', dots: 'Dots', stars: 'Stars' } as const
export type Backdrop = keyof typeof BACKDROPS

/** Keyakinan "orang" (0..1) menjadi alpha, dengan tepi lembut. */
export function alphaFrom(v: number) {
  const t = Math.min(1, Math.max(0, (v - 0.3) / 0.4))
  return Math.round(t * t * (3 - 2 * t) * 255)
}

/** Menggambar latar pastel 4:3 (tanpa teks, aman saat di-mirror). */
export function paintBackdrop(g: CanvasRenderingContext2D, kind: 'clouds' | 'dots' | 'stars', w: number, h: number) {
  g.fillStyle = { clouds: '#C4DAF0', dots: '#C9E6D6', stars: '#D9C9EE' }[kind]
  g.fillRect(0, 0, w, h)
  g.fillStyle = kind === 'stars' ? '#FBE3A0' : '#FFF9F1'
  g.strokeStyle = '#4A3B3B'
  g.lineWidth = 2
  for (let row = 0; row < 6; row++) {
    for (let col = 0; col < 7; col++) {
      const x = col * (w / 6) + (row % 2) * (w / 12)
      const y = row * (h / 5)
      g.beginPath()
      if (kind === 'dots') g.arc(x, y, w / 50, 0, Math.PI * 2)
      else if (kind === 'stars') {
        for (let i = 0; i < 10; i++) {
          const a = -Math.PI / 2 + (i * Math.PI) / 5
          const r = (w / 40) * (i % 2 ? 0.45 : 1)
          g.lineTo(x + Math.cos(a) * r, y + Math.sin(a) * r)
        }
      } else if ((row + col) % 3 === 0) {
        for (const [dx, r] of [[-32, 22], [0, 34], [34, 24]]) {
          g.moveTo(x + dx + r, y)
          g.arc(x + dx, y, r, 0, Math.PI * 2)
        }
      }
      g.closePath()
      if (kind === 'stars') g.stroke()
      g.fill()
    }
  }
}
