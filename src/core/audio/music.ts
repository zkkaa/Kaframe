import { isMuted } from './sfx'

// Lagu latar: taruh berkasnya di public/audio/fotokitablur.mp3. Tanpa berkas, tidak terjadi apa-apa.
let song: HTMLAudioElement | null = null

/** Main hanya bila suara menyala dan bukan di halaman kamera (agar ucapan "cheese" tetap terdengar). */
export function syncMusic() {
  if (isMuted() || location.pathname.endsWith('/kamera')) {
    song?.pause()
    return
  }
  if (!song) {
    song = new Audio('/audio/fotokitablur.mp3')
    song.loop = true
    song.volume = 0.35
  }
  if (song.paused) void song.play()?.catch(() => {})
}

// Browser baru mengizinkan audio setelah ada sentuhan; sinkronkan setelah klik atau tombol.
if (typeof document !== 'undefined')
  for (const e of ['click', 'keyup']) document.addEventListener(e, () => setTimeout(syncMusic, 0))
