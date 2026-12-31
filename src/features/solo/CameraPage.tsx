import { quality } from '../../core/ml/quality'
import { useCallback, useEffect, useRef, useState } from 'react'
import { Link, Navigate, useLocation, useNavigate } from 'react-router-dom'
import { t } from '../../core/i18n'
import { cameraMessage, captureFrame, mirrorFor, openCamera, setTorch, stopCamera, torchSupported, type Facing } from '../../core/camera/camera'
import { filled, isComplete, nextEmpty } from '../../core/flow/flow'
import { useFlow } from '../../core/flow/store'
import { AR_ITEMS, stickerSrc, type Sticker } from '../../core/ml/stickers'
import type { Backdrop } from '../../core/ml/backdrop'
import { play } from '../../core/audio/sfx'
import { Aska } from '../../ui/Aska'
import { useStickers } from '../booth/useEffects'
import { useBackdrop } from '../booth/useBackdrop'
import { useGesture } from '../booth/useGesture'
import { useVoice, voiceSupported } from '../booth/useVoice'
import { CameraIntro } from './CameraIntro'
import { boxOf, getDuo, needsHandoff, nextShot, posePrompt, sideOf } from '../../core/duo/duo'
import { Heart } from '../duo/Heart'
import { OrderToggle } from '../duo/OrderToggle'
import '../duo/duo.css'
import './camera.css'

const TIMERS = [3, 5, 10]
// Latar hanya Normal: pilihan disembunyikan, kode backdrop tetap disimpan di core/ml/backdrop.ts.
const wait = (ms: number) => new Promise((r) => setTimeout(r, ms))

/** Penjaga: tanpa pilihan kembali ke /solo atau /berdua; bila foto sudah penuh (bukan ulang), ke /review. Dicek sekali saat masuk. */
export function CameraPage() {
  const { pathname } = useLocation()
  const [to] = useState(() => {
    const s = useFlow.getState()
    return s.total === 0 ? (pathname.startsWith('/berdua') ? '/berdua' : '/solo') : s.retake === null && isComplete(s.photos) ? '/review' : null
  })
  return to ? <Navigate to={to} replace /> : <Camera />
}

const Bolt = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M13 2 4 14h7l-1 8 9-12h-7z" /></svg>
)
const Flip = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M20 7H8a4 4 0 0 0-4 4v1M4 17h12a4 4 0 0 0 4-4v-1" /><path d="m17 4 3 3-3 3M7 20l-3-3 3-3" /></svg>
)

function Camera() {
  const nav = useNavigate()
  const total = useFlow((s) => s.total)
  const photos = useFlow((s) => s.photos)
  const retake = useFlow((s) => s.retake)
  const setPhoto = useFlow((s) => s.setPhoto)
  const clearRetake = useFlow((s) => s.clearRetake)

  const duo = getDuo(useFlow((s) => s.duo))
  const order = useFlow((s) => s.order)
  const [handed, setHanded] = useState(false)

  const video = useRef<HTMLVideoElement>(null)
  const layer = useRef<HTMLCanvasElement>(null)
  const deco = useRef<HTMLCanvasElement>(null)
  const run = useRef(0)
  const track = useRef<MediaStreamTrack | null>(null)

  const [intro, setIntro] = useState(true)
  const [facing, setFacing] = useState<Facing>('user')
  const [timer, setTimer] = useState(3)
  const [screenFlash, setScreenFlash] = useState(false)
  const [bg] = useState<Backdrop>('none')
  const [sticker, setSticker] = useState<Sticker>('none')
  const [ready, setReady] = useState(false)
  const [error, setError] = useState('')
  const [attempt, setAttempt] = useState(0)
  const [busy, setBusy] = useState(false)
  const [count, setCount] = useState<number | null>(null)
  const [flash, setFlash] = useState(0)
  const [last, setLast] = useState<[string, string] | null>(null)
  const [lit, setLit] = useState(false)
  const [torchOk, setTorchOk] = useState(false)

  // Preview dan hasil jepretan sama-sama dicermin untuk kamera depan (D63).
  const mirror = mirrorFor(facing)
  const flip = { transform: mirror ? 'scaleX(-1)' : 'none' }

  useEffect(() => {
    let dead = false
    let stream: MediaStream | null = null
    setReady(false)
    setError('')
    setTorchOk(false)
    const fail = (e: unknown) => {
      run.current++
      setBusy(false)
      setCount(null)
      setError(cameraMessage(e))
    }
    openCamera(facing).then(
      (s) => {
        if (dead) return stopCamera(s)
        stream = s
        track.current = s.getVideoTracks()[0] ?? null
        setTorchOk(torchSupported(track.current))
        s.getVideoTracks()[0]?.addEventListener('ended', () => fail(null))
        const v = video.current!
        v.srcObject = s
        v.play()?.catch(fail)
      },
      (e) => !dead && fail(e),
    )
    return () => {
      dead = true
      stopCamera(stream)
    }
  }, [facing, attempt])

  useEffect(() => () => void run.current++, [])

  const target = retake ?? (duo ? nextShot(photos, order) : nextEmpty(photos))
  const box = boxOf(Math.max(target, 0))
  const side = sideOf(Math.max(target, 0))
  const s = side === 0 ? 'l' : 'r'
  const handoff = !!duo && order === 'sides' && retake === null && !handed && needsHandoff(photos)

  const shoot = useCallback(
    async (slot: number) => {
      if (slot < 0) return
      const id = ++run.current
      setBusy(true)
      for (let n = timer; n > 0; n--) {
        setCount(n)
        play('beep')
        await wait(1000)
        if (run.current !== id) return
      }
      setCount(null)
      // Kamera depan: layar menyala putih. Kamera belakang: lampu LED (torch) bila perangkat mendukung.
      const useTorch = !mirror && screenFlash && track.current && torchSupported(track.current)
      if (screenFlash && mirror) setLit(true)
      if (useTorch) await setTorch(track.current, true)
      if (screenFlash && (mirror || useTorch)) {
        await wait(350) // beri waktu kamera menyesuaikan cahaya
        if (run.current !== id) return
      }
      setFlash((f) => f + 1)
      play('shutter')
      const shot = captureFrame(bg !== 'none' ? layer.current! : video.current!, mirror, sticker !== 'none' ? deco.current! : undefined, !!useFlow.getState().duo)
      setLit(false)
      if (useTorch) void setTorch(track.current, false)
      setPhoto(slot, shot)
      setLast([shot, slot % 2 ? 'r' : 'l'])
      await wait(700)
      if (run.current !== id) return
      const st = useFlow.getState()
      const wasRetake = st.retake !== null
      if (wasRetake) clearRetake()
      setBusy(false)
      if (wasRetake || isComplete(st.photos)) nav('/review')
    },
    [timer, bg, sticker, screenFlash, mirror, setPhoto, clearRetake, nav],
  )

  const bgStatus = useBackdrop(video, layer, bg, ready && !error)
  const bgOk = bg === 'none' || bgStatus === 'ready'
  const stickerStatus = useStickers(video, deco, sticker, ready && !error)
  const canShoot = ready && !error && !intro && !handoff && bgOk && (sticker === 'none' || stickerStatus === 'ready')
  const live = canShoot && !busy && target >= 0
  const fire = () => void shoot(target)
  // Gesture peace dan "cheese" selalu aktif (D42). Bila izin mikrofon ditolak, suara mati diam-diam.
  useVoice(live, fire)
  const gesture = useGesture(video, true, live, fire)

  const shown = retake !== null ? retake + 1 : Math.min(filled(photos) + 1, total)
  const sideName = side === 0 ? t('Left') : t('Right')
  const other = duo ? photos[box * 2 + (1 - side)] : null

  return (
    <main className="cam">
      {lit && <div className="lit" />}
      <div className="cam-in">
        <div className="cam-top">
          <Link className="chip" to={retake !== null ? '/review' : duo ? '/berdua' : '/solo'}>{t('Back')}</Link>
          <span className="cam-title" aria-live="polite">{duo ? `${t('Box')} ${box + 1} / ${duo.boxes} · ${sideName}` : `${t('Photo')} ${shown} / ${total}`}</span>
          <span className="cam-tools">
            <button className="ico" aria-pressed={screenFlash && (mirror || torchOk)} aria-label={t('Flash')} disabled={busy || (!mirror && !torchOk)} onClick={() => setScreenFlash((v) => !v)}><Bolt /></button>
            <button className="ico" aria-label={t('Switch camera')} disabled={busy} onClick={() => setFacing((f) => (f === 'user' ? 'environment' : 'user'))}><Flip /></button>
          </span>
        </div>
        <div className="view" aria-label={t('Camera booth')}>
          <div className={duo ? `live ${s}` : 'live'}>
            <video ref={video} playsInline muted onPlaying={() => setReady(true)} style={flip} />
          <canvas ref={layer} width={960} height={720} className="layer" hidden={bg === 'none' || bgStatus !== 'ready'} style={flip} />
          <canvas ref={deco} width={960} height={720} className="layer" style={flip} />
          </div>
          {duo && (
            <>
              <div className={`half ${side === 0 ? 'r' : 'l'}`}>
                {other ? <img src={other} alt={t('Your partner’s half')} /> : <span>{side === 0 ? t('Right side goes here') : t('Left side goes here')}</span>}
              </div>
              <span className="seam" />
              {duo.love && <Heart className={`guide ${s}`} view={`${(box % 3) * 400 + side * 200} ${Math.floor(box / 3) * 300} 200 300`} />}
              <span className={`side-tag ${s}`}>{sideName}</span>
            </>
          )}
          {sticker !== 'none' && ready && !error && stickerStatus === 'error' && (
            <p className="view-msg" role="status">{t('This effect is unavailable. Choose None to keep shooting.')}</p>
          )}
          {bg !== 'none' && ready && !error && bgStatus !== 'ready' && (
            <p className="view-msg" role="status">{bgStatus === 'error' ? t('Backdrop unavailable. Choose None to keep shooting.') : t('Painting your backdrop…')}</p>
          )}
          {!ready && !error && <p className="view-msg">{t('Waking up the camera…')}</p>}
          {error && (
            <div className="view-msg" role="alert">
              <Aska pose="surprised" />
              <p>{t(error)}</p>
              <button className="btn sk sm" onClick={() => setAttempt((a) => a + 1)}>{t('Try again')}</button>
            </div>
          )}
          <div className="count" aria-live="assertive">
            {count !== null && <span key={count} className="pop">{count}</span>}
          </div>
          {live && (
            <div className="ges" role="status" style={{ '--p': gesture.progress } as React.CSSProperties}>
              <i />
              {gesture.status === 'loading' ? t('Loading hand detector…') : gesture.status === 'error' ? t('Gesture unavailable. Use the button.') : t('Hold a peace sign ✌')}
            </div>
          )}
          {flash > 0 && <div key={flash} className="flash on" />}
          {last && <img key={`shot-${flash}`} className={duo ? `shot ${last[1]}` : 'shot'} src={last[0]} alt="" />}
          {handoff && !intro && (
            <div className="handoff" role="dialog" aria-label={t('Switch places')}>
              <p className="intro-h">{t('Switch places')}</p>
              <p>{t('All left halves are done. Your friend now takes the right side.')}</p>
              <button className="btn sk sm" autoFocus onClick={() => setHanded(true)}>{t('Ready')}</button>
            </div>
          )}
          {intro && <CameraIntro onSkip={() => setIntro(false)} />}
        </div>
        {duo && target >= 0 && <p className="prompt" role="status">{t(posePrompt(box, side, duo.love))}</p>}
        {quality.level() === 'low' && <p className="cam-note" role="status">{t('Power saver is on to keep the camera smooth.')}</p>}
        <p className="cam-hint">{voiceSupported() ? t('Pose ✌, say “cheese”, or press the button.') : t('Pose ✌ or press the button.')}</p>
        {!mirror && ready && !error && !torchOk && <p className="cam-note" role="status">{t('This device can’t use the rear flash.')}</p>}
        {duo ? (
          <>
            <ul className={duo.love ? 'pairs love' : 'pairs'} aria-label={t('Your photos')}>
              {Array.from({ length: duo.boxes }, (_, b) => (
                <li key={b}>
                  {[0, 1].map((k) => {
                    const i = b * 2 + k
                    const p = photos[i]
                    return <span key={k} className={i === target ? 'on' : undefined}>{p ? <img src={p} alt={`${t('Box')} ${b + 1} ${k ? t('Right') : t('Left')}`} /> : b + 1}</span>
                  })}
                </li>
              ))}
              {duo.love && <Heart />}
            </ul>
            <OrderToggle disabled={busy || retake !== null} />
          </>
        ) : (
        <ul className="cam-thumbs" aria-label={t('Your photos')}>
            {photos.map((p, i) => (
              <li key={i} className={i === target ? 'on' : undefined}>{p ? <img src={p} alt={`${t('Photo')} ${i + 1}`} /> : i + 1}</li>
            ))}
          </ul>
        )}
        <div className="cam-ctl" role="group" aria-label={t('Timer')}>
          {TIMERS.map((s) => (
            <button key={s} className="chip" aria-pressed={timer === s} disabled={busy} onClick={() => setTimer(s)}>{s}s</button>
          ))}
        </div>
        <div className="cam-ctl ar-row" role="group" aria-label={t('Stickers')}>
          <button className="chip" aria-pressed={sticker === 'none'} disabled={busy} onClick={() => setSticker('none')}>{t('None')}</button>
          {AR_ITEMS.map(([id, name]) => (
            <button key={id} className="ar-btn" aria-label={t(name)} title={t(name)} aria-pressed={sticker === id} disabled={busy} onClick={() => setSticker(id)}>
              <img src={stickerSrc(id)} alt="" loading="lazy" />
            </button>
          ))}
        </div>
        <button className="btn sk" disabled={busy || !canShoot || target < 0} onClick={fire}>
          {busy ? t('Hold that pose') : t('Start countdown')}
        </button>
      </div>
    </main>
  )
}
