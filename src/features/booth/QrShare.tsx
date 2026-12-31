import { t } from '../../core/i18n'
import { useState } from 'react'
import { SHARE_URL, upload } from '../../core/share/share'

export function QrShare({ file }: { file: File }) {
  const [busy, setBusy] = useState(false)
  const [link, setLink] = useState<{ url: string; qr: string } | null>(null)
  const [error, setError] = useState('')
  if (!SHARE_URL) return null

  const send = async () => {
    setBusy(true)
    setError('')
    try {
      const url = await upload(file)
      const { toDataURL } = await import('qrcode')
      setLink({ url, qr: await toDataURL(url, { width: 240, margin: 2 }) })
    } catch (e) {
      const code = (e as Error).message
      setError(code === '429' ? t('Too many uploads. Wait a minute, then try again.') : code === '413' ? t('This file is too large to share. Download it instead.') : 'Upload failed. Check your connection and try again.')
    }
    setBusy(false)
  }

  if (link) {
    return (
      <div className="qr">
        <img src={link.qr} alt="QR code for your file" width={200} height={200} />
        <a href={link.url} target="_blank" rel="noreferrer">{t('Open link')}</a>
        <p>{t('Anyone with this link can open the file for 24 hours.')}</p>
      </div>
    )
  }
  return (
    <div className="qr">
      <button className="chip" disabled={busy} onClick={send}>{busy ? t('Uploading…') : t('Upload and show QR')}</button>
      <p>{t('This uploads the file to our server for 24 hours.')}</p>
      {error && <p role="alert">{t(error)}</p>}
    </div>
  )
}
