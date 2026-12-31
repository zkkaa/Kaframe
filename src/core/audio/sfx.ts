// Efek suara disintesis dengan WebAudio, tanpa berkas audio.
export type Sound = 'coin' | 'beep' | 'shutter' | 'print'
let ctx: AudioContext | null = null

export function isMuted() {
  try { return localStorage.getItem('kaframe-mute') === '1' } catch { return false }
}
export function setMuted(m: boolean) {
  try { localStorage.setItem('kaframe-mute', m ? '1' : '0') } catch { /* mode privat */ }
}

const NOTES: Record<Sound, [freq: number, at: number, len: number][]> = {
  coin: [[988, 0, 0.08], [1319, 0.08, 0.25]],
  beep: [[880, 0, 0.12]],
  shutter: [[2200, 0, 0.03], [700, 0.05, 0.05]],
  print: [0, 1, 2, 3, 4, 5, 6, 7].map((i) => [i % 2 ? 220 : 180, i * 0.16, 0.1]),
}

export function play(sound: Sound) {
  if (isMuted() || !window.AudioContext) return
  ctx ??= new AudioContext()
  void ctx.resume()
  for (const [freq, at, len] of NOTES[sound]) {
    const osc = ctx.createOscillator()
    const gain = ctx.createGain()
    const t = ctx.currentTime + at
    osc.type = sound === 'beep' ? 'sine' : 'square'
    osc.frequency.value = freq
    gain.gain.setValueAtTime(0.08, t)
    gain.gain.exponentialRampToValueAtTime(0.001, t + len)
    osc.connect(gain).connect(ctx.destination)
    osc.start(t)
    osc.stop(t + len)
  }
}
