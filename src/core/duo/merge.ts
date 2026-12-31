const load = (src: string) =>
  new Promise<HTMLImageElement>((ok, fail) => {
    const i = new Image()
    i.onload = () => ok(i)
    i.onerror = () => fail(new Error('image'))
    i.src = src
  })

/**
 * Gabungkan setengah kiri dan kanan jadi satu foto 4:3 per kotak.
 * Setelah ini seluruh mesin Solo (template, filter, elemen, ekspor) dipakai apa adanya.
 */
export async function mergePairs(halves: string[]): Promise<string[]> {
  const out: string[] = []
  for (let i = 0; i < halves.length; i += 2) {
    const [a, b] = await Promise.all([load(halves[i]), load(halves[i + 1])])
    const c = document.createElement('canvas')
    c.width = a.width * 2
    c.height = a.height
    const g = c.getContext('2d')!
    g.drawImage(a, 0, 0, a.width, a.height)
    g.drawImage(b, a.width, 0, a.width, a.height)
    out.push(c.toDataURL('image/jpeg', 0.92))
  }
  return out
}
