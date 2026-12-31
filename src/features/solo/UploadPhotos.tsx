import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { t } from '../../core/i18n'
import { coverRect } from '../../core/camera/camera'
import { isCount } from '../../core/flow/flow'
import { useFlow } from '../../core/flow/store'

async function crop(file: File) {
  const url = URL.createObjectURL(file)
  try {
    const img = new Image()
    img.src = url
    await img.decode()
    const { sx, sy, sw, sh } = coverRect(img.naturalWidth, img.naturalHeight)
    const c = Object.assign(document.createElement('canvas'), { width: 1080, height: 810 })
    c.getContext('2d')!.drawImage(img, sx, sy, sw, sh, 0, 0, 1080, 810)
    return c.toDataURL('image/jpeg', 0.92)
  } finally {
    URL.revokeObjectURL(url)
  }
}

/** Pakai foto dari perangkat: jumlah file (1, 2, 3, 4, 6, 8, 9) menentukan jumlah foto; langsung ke Review. */
export function UploadPhotos() {
  const nav = useNavigate()
  const loadPhotos = useFlow((s) => s.loadPhotos)
  const [note, setNote] = useState('')

  const pick = async (input: HTMLInputElement) => {
    const files = Array.from(input.files ?? [])
    input.value = ''
    if (!files.length) return
    if (!isCount(files.length)) return setNote('Choose 1, 2, 3, 4, 6, 8 or 9 photos.')
    try {
      loadPhotos(await Promise.all(files.map(crop)))
      nav('/review')
    } catch {
      setNote('One of those files could not be read. Try JPG or PNG.')
    }
  }

  return (
    <div className="extra">
      <label className="chip">
        {t('Use my photos')}
        <input type="file" accept="image/*" multiple className="sr" onChange={(e) => void pick(e.target)} />
      </label>
      {note && <p role="alert">{t(note)}</p>}
    </div>
  )
}
