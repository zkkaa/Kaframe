import { useEffect, useState } from 'react'
import type { Filter } from '../../core/render/filter'
import { filterPhotos } from '../../core/render/stills'

/** Foto setelah filter. Selama diproses, foto sebelumnya tetap dipakai agar pratinjau tidak berkedip. */
export function useFiltered(photos: string[], filter: Filter) {
  const [state, setState] = useState<{ key: string; urls: string[] }>({ key: `none|${photos.join()}`, urls: photos })
  const key = `${filter}|${photos.join()}`
  useEffect(() => {
    if (filter === 'none') return
    let dead = false
    filterPhotos(photos, filter).then(
      (urls) => !dead && setState({ key, urls }),
      () => !dead && setState({ key, urls: photos }),
    )
    return () => {
      dead = true
    }
  }, [key, filter, photos])
  if (filter === 'none') return { photos, busy: false }
  return { photos: state.urls, busy: state.key !== key }
}
