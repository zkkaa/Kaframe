import { create } from 'zustand'
import { emptyPhotos, type Photos } from './flow'
import { getDuo, type ShotOrder } from '../duo/duo'
import type { Scene } from '../template/types'

/** Hasil akhir dari Customize yang dibaca halaman Hasil. photos = foto setelah filter. */
export type Design = { scene: Scene; photos: string[]; file: File }

type Flow = {
  total: number // jumlah foto Solo yang dipilih (0 = belum memilih)
  photos: Photos
  retake: number | null // indeks foto yang sedang diulang (null = alur biasa)
  sessionId: number // id sesi foto; dipakai sebagai id entri galeri
  design: Design | null
  duo: string | null // id layout Foto Berdua (null = Solo); photos lalu berisi setengah-setengah
  order: ShotOrder // urutan jepret Foto Berdua; tetap diingat saat mulai ulang
  merged: string[] | null // pasangan yang sudah digabung, satu per kotak
  startDuo: (id: string) => void
  setOrder: (o: ShotOrder) => void
  setMerged: (m: string[]) => void
  setDesign: (d: Design | null) => void
  start: (n: number) => void
  loadPhotos: (urls: string[]) => void
  setPhoto: (i: number, url: string) => void
  retakeOne: (i: number) => void
  retakeAll: () => void
  clearRetake: () => void
  reset: () => void
}

const blank = { total: 0, photos: [] as Photos, retake: null as number | null, sessionId: 0, design: null as Design | null, duo: null as string | null, merged: null as string[] | null }

export const useFlow = create<Flow>()((set) => ({
  ...blank,
  order: 'sides',
  startDuo: (id) => {
    const d = getDuo(id)
    if (d) set({ ...blank, duo: id, total: d.boxes * 2, photos: emptyPhotos(d.boxes * 2), sessionId: Date.now() })
  },
  setOrder: (order) => set({ order }),
  setMerged: (merged) => set({ merged }),
  start: (n) => set({ duo: null, merged: null, total: n, photos: emptyPhotos(n), retake: null, sessionId: Date.now(), design: null }),
  loadPhotos: (urls) => set({ duo: null, merged: null, total: urls.length, photos: urls, retake: null, sessionId: Date.now(), design: null }),
  setPhoto: (i, url) => set((s) => ({ merged: null, photos: s.photos.map((p, k) => (k === i ? url : p)) })),
  retakeOne: (i) => set({ retake: i }),
  retakeAll: () => set((s) => ({ photos: emptyPhotos(s.total), retake: null, design: null, merged: null })),
  setDesign: (design) => set({ design }),
  clearRetake: () => set({ retake: null }),
  reset: () => set(blank),
}))
