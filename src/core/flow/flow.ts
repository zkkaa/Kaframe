// Logika murni alur foto (tanpa React) supaya mudah diuji.
export const COUNTS = [1, 2, 3, 4, 6, 8, 9] as const
export type Photos = (string | null)[]

export const isCount = (n: number) => (COUNTS as readonly number[]).includes(n)
export const emptyPhotos = (n: number): Photos => Array.from({ length: n }, () => null)
/** Indeks foto kosong pertama, atau -1 bila sudah penuh. */
export const nextEmpty = (p: Photos) => p.findIndex((x) => !x)
export const filled = (p: Photos) => p.filter(Boolean).length
export const isComplete = (p: Photos) => p.length > 0 && p.every(Boolean)
/** Jumlah kolom untuk ikon/grid pratinjau per jumlah foto. */
export const gridCols = (n: number) => ({ 1: 1, 2: 2, 3: 3, 4: 2, 6: 3, 8: 4, 9: 3 } as Record<number, number>)[n] ?? 2
