import { useMemo, useState } from 'react'
import { Link, Navigate, useNavigate } from 'react-router-dom'
import { t, lang } from '../../core/i18n'
import { isComplete } from '../../core/flow/flow'
import { useFlow } from '../../core/flow/store'
import { getDuo } from '../../core/duo/duo'
import { getLayout, layoutsFor, swapMap } from '../../core/layout/layouts'
import { getTemplate } from '../../core/template/templates'
import { buildScene, MAX_TEXT, PALETTE, textKey } from '../../core/template/scene'
import type { Filter } from '../../core/render/filter'
import type { PlacedElement } from '../../core/template/types'
import { StripPanel } from '../booth/StripPanel'
import { FilterPicker } from './FilterPicker'
import { ElementPicker } from './ElementPicker'
import { useFiltered } from './useFiltered'
import { LayoutPicker } from './LayoutPicker'
import { TemplatePicker } from './TemplatePicker'
import './customize.css'

const TABS = [
  ['layout', 'Layout'],
  ['template', 'Template'],
  ['elements', 'Elements'],
  ['filter', 'Filter'],
  ['frame', 'Frame'],
] as const
type Tab = (typeof TABS)[number][0]
const COLOR_NAMES = ['White', 'Cream', 'Gray', 'Blue', 'Pink', 'Peach', 'Mint', 'Lilac', 'Butter', 'Black']

/**
 * Customize (D44): hasil di kiri, kontrol di kanan, lima tab.
 * S4: kelima tab berfungsi. "Selesai" membawa desain ke halaman Hasil.
 */
export function CustomizePage() {
  const [to] = useState(() => {
    const s = useFlow.getState()
    if (s.total === 0) return '/solo'
    if (!isComplete(s.photos)) return s.duo ? '/berdua/kamera' : '/solo/kamera'
    return s.duo && !s.merged ? '/review' : null
  })
  return to ? <Navigate to={to} replace /> : <Customize />
}

function Customize() {
  const nav = useNavigate()
  const duo = getDuo(useFlow((s) => s.duo))
  const shots = useFlow((s) => s.photos)
  const merged = useFlow((s) => s.merged)
  const rawPhotos = (duo ? merged : shots) as string[]
  const setDesign = useFlow((s) => s.setDesign)
  const sessionId = useFlow((s) => s.sessionId)
  const count = rawPhotos.length
  const [filter, setFilter] = useState<Filter>('none')
  const { photos, busy: filtering } = useFiltered(rawPhotos, filter)
  const [els, setEls] = useState<PlacedElement[]>([])
  const [past, setPast] = useState<PlacedElement[][]>([])
  const [selId, setSelId] = useState<string | null>(null)
  const [file, setFile] = useState<File | null>(null)
  const date = useMemo(() => new Date(sessionId), [sessionId])
  const [layoutId, setLayoutId] = useState(() => duo?.layoutId ?? layoutsFor(count)[0].id)
  const [tplId, setTplId] = useState('plain')
  const [color, setColor] = useState<string | null>(null)
  const [texts, setTexts] = useState<Record<string, string>>({})
  const [shifts, setShifts] = useState<Record<string, { x: number; y: number }>>({})
  const [showDate, setShowDate] = useState(true)
  const [order, setOrder] = useState<{ layout: string; map: number[] } | null>(null)
  const [tab, setTab] = useState<Tab>(duo ? 'template' : 'layout')
  const layout = getLayout(count, layoutId)
  const tpl = getTemplate(tplId)
  const map = order && order.layout === layout.id ? order.map : null

  const scene = useMemo(
    () => buildScene({ layout, tpl, color, texts, showDate, lang, seed: sessionId, date, map, elements: els, shifts }),
    [layout, tpl, color, texts, showDate, lang, sessionId, date, map, els, shifts],
  )
  const onText = (id: string, v: string) => setTexts((x) => ({ ...x, [textKey(tpl, id)]: v.slice(0, MAX_TEXT) }))
  const onSwap = (i: number, j: number) => setOrder({ layout: layout.id, map: swapMap(scene.map, i, j) })

  // Elemen: tiap perubahan menyimpan keadaan sebelumnya untuk undo (maks 50).
  const remember = () => setPast((p) => [...p.slice(-49), els])
  const addEl = (kind: string) => {
    const n = els.length
    const id = `e${Date.now().toString(36)}${n}`
    const x = Math.min(0.88, Math.max(0.12, 0.5 + ((n * 0.173) % 0.5) - 0.25))
    const y = Math.min(0.88, Math.max(0.12, 0.5 + ((n * 0.231) % 0.5) - 0.25))
    remember()
    setEls([...els, { id, kind, x, y }])
    setSelId(id)
  }
  const delEl = () => {
    if (!selId) return
    remember()
    setEls(els.filter((e) => e.id !== selId))
    setSelId(null)
  }
  const undo = () => {
    if (!past.length) return
    setEls(past[past.length - 1])
    setPast(past.slice(0, -1))
    setSelId(null)
  }
  const done = () => {
    if (!file || filtering) return
    setDesign({ scene, photos, file })
    nav('/hasil')
  }

  return (
    <main className="page">
      <h1 className="pg-h">{t('Make it yours')}</h1>
      <p className="lead">{duo ? t('Pick a template, then tap the strip to edit it.') : t('Pick a layout and a template, then tap the strip to edit it.')}</p>
      <div className="cz">
        <div>
          <StripPanel
            photos={photos}
            scene={scene}
            onStatus={setFile}
            overlay={{ lockPhotos: duo?.love, selected: selId, onText, onSwap, onSelect: setSelId, onGrab: remember, onMove: (id, x, y) => setEls((cur) => cur.map((e) => (e.id === id ? { ...e, x, y } : e))), onDelete: delEl, onTextMove: (id, x, y) => setShifts((cur) => ({ ...cur, [textKey(tpl, id)]: { x, y } })) }}
          />
          <button className="btn sk cz-done" disabled={!file || filtering} onClick={done}>{file && !filtering ? t('Done →') : t('Developing…')}</button>
        </div>
        <section className="cz-ctl">
          <div className="tabs" role="tablist" aria-label={t('Customize')}>
            {TABS.filter(([id]) => !duo || id !== 'layout').map(([id, label]) => (
              <button key={id} role="tab" id={`tab-${id}`} aria-selected={tab === id} aria-controls={`panel-${id}`} className="tab" onClick={() => setTab(id)}>
                {t(label)}
              </button>
            ))}
          </div>
          <div className="cz-panel" role="tabpanel" id={`panel-${tab}`} aria-labelledby={`tab-${tab}`} key={tab}>
            {tab === 'layout' && <LayoutPicker count={count} value={layout.id} seed={sessionId} onChange={setLayoutId} />}
            {tab === 'template' && <TemplatePicker value={tpl.id} layout={layout} color={color} seed={sessionId} onChange={setTplId} />}
            {tab === 'elements' && (
              <>
                <div className="res-row">
                  <button className="chip" disabled={!past.length} onClick={undo}>{t('Undo')}</button>
                  <button className="chip" disabled={!selId} onClick={delEl}>{t('Delete')}</button>
                  <button className="chip" disabled={!els.length} onClick={() => { remember(); setEls([]); setSelId(null) }}>{t('Clear all')}</button>
                </div>
                <ElementPicker onAdd={addEl} />
              </>
            )}
            {tab === 'filter' && <FilterPicker sample={rawPhotos[0]} value={filter} onChange={setFilter} />}
            {tab === 'frame' && (
              <>
                <p className="sub">{t('Color')}</p>
                <div className="sws" role="radiogroup" aria-label={t('Frame color')}>
                  <button className="chip" role="radio" aria-checked={color === null} onClick={() => setColor(null)}>{t('Default')}</button>
                  {PALETTE.map((hex, i) => (
                    <button key={hex} className="sw" role="radio" aria-checked={color === hex} aria-label={t(COLOR_NAMES[i])} style={{ background: hex }} onClick={() => setColor(hex)} />
                  ))}
                </div>
                <p className="sub">{t('Text')}</p>
                {scene.fields.filter((f) => f.kind === 'text').map((f) => (
                  <label key={f.id} className="fld">
                    {t(f.label)}
                    <input className="res-input" value={f.value} maxLength={MAX_TEXT} onChange={(e) => onText(f.id, e.target.value)} />
                  </label>
                ))}
                <div className="res-row">
                  <button className="chip" aria-pressed={showDate} onClick={() => setShowDate((v) => !v)}>{t('Date')}</button>
                  {map && <button className="chip" onClick={() => setOrder(null)}>{t('Reset photo order')}</button>}
                  {Object.keys(shifts).some((k) => k.startsWith(`${tpl.id}.`)) && (
                    <button className="chip" onClick={() => setShifts((cur) => Object.fromEntries(Object.entries(cur).filter(([k]) => !k.startsWith(`${tpl.id}.`))))}>{t('Reset text positions')}</button>
                  )}
                </div>
              </>
            )}
          </div>
          <p className="note">{duo?.love ? t('Tap a text to edit it, or drag it to move it. Drag stickers to move them.') : t('Tap a text to edit it, or drag it to move it. Tap two photos to swap them, or drag one onto another. Drag stickers to move them.')}</p>
        </section>
      </div>
      <div className="rv-acts">
        <Link className="chip" to="/review">{t('Back to review')}</Link>
      </div>
    </main>
  )
}
