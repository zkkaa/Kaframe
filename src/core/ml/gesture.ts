export type Point = { x: number; y: number }
const dist = (a: Point, b: Point) => Math.hypot(a.x - b.x, a.y - b.y)

/** 21 landmark MediaPipe: telunjuk & tengah lurus, manis, kelingking, jempol tertekuk. */
export function isPeace(p: Point[]): boolean {
  if (p.length < 21) return false
  const up = (tip: number, pip: number) => dist(p[0], p[tip]) > dist(p[0], p[pip]) * 1.15
  const thumbIn = dist(p[4], p[17]) < dist(p[3], p[17]) * 1.1
  return up(8, 6) && up(12, 10) && !up(16, 14) && !up(20, 18) && thumbIn
}

/** Pose harus ditahan; setelah memicu, tangan harus dilepas dulu. */
export function createHold(holdMs = 600) {
  let since: number | null = null
  let armed = true
  return (peace: boolean, now: number) => {
    if (!peace) {
      since = null
      armed = true
      return { progress: 0, fire: false }
    }
    if (!armed) return { progress: 0, fire: false }
    since ??= now
    const progress = Math.min(1, (now - since) / holdMs)
    if (progress === 1) {
      armed = false
      since = null
    }
    return { progress, fire: progress === 1 }
  }
}

/** Jeda antar inferensi menyesuaikan kecepatan perangkat (high/medium/low). */
export const nextDelay = (ms: number) => (ms < 40 ? 80 : ms < 90 ? 160 : 260)
