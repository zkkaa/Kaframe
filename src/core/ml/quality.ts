// Mode kualitas otomatis: makin lambat inferensi di perangkat, makin jarang loop ML dijalankan.
export type Level = 'high' | 'medium' | 'low'
const FACTOR: Record<Level, number> = { high: 1, medium: 1.7, low: 2.6 }

export function createQuality() {
  let avg = 0
  let level: Level = 'high'
  return {
    level: () => level,
    /** cost = lama satu inferensi (ms). Ambang naik dan turun dibedakan agar tidak bolak-balik. */
    report(cost: number) {
      avg = avg ? avg * 0.9 + cost * 0.1 : cost
      if (avg > 70) level = 'low'
      else if (avg > 35) level = level === 'low' && avg > 55 ? 'low' : 'medium'
      else if (avg < 25) level = 'high'
      return level
    },
    /** Jeda berikutnya; dibatasi 220 ms agar gestur dan stiker tetap responsif. */
    delay: (base: number) => Math.min(220, base * FACTOR[level]),
  }
}

export const quality = createQuality()
