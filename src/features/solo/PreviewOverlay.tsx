import { useRef, useState, type CSSProperties } from 'react'
import { t } from '../../core/i18n'
import { MAX_TEXT } from '../../core/template/scene'
import type { Rect, Scene } from '../../core/template/types'

export type OverlayProps = {
  scene: Scene
  selected: string | null
  lockPhotos?: boolean // Love 3x3: posisi foto tidak boleh ditukar
  onText: (id: string, v: string) => void
  onSwap: (i: number, j: number) => void
  onSelect: (id: string | null) => void
  onGrab: () => void // dipanggil sekali sebelum elemen mulai digeser (untuk undo)
  onMove: (id: string, x: number, y: number) => void
  onDelete: () => void
  onTextMove: (id: string, dx: number, dy: number) => void // pergeseran total teks (pecahan)
}

const clamp = (v: number) => Math.max(0.02, Math.min(0.98, v))

/**
 * Lapisan interaktif di atas pratinjau: ketuk teks untuk mengubahnya langsung (maks 20 huruf);
 * ketuk dua foto (atau seret satu ke foto lain) untuk menukar posisinya; seret stiker untuk memindahkannya.
 * Posisi memakai persen dari scene.
 */
export function PreviewOverlay({ scene, lockPhotos, selected, onText, onSwap, onSelect, onGrab, onMove, onDelete, onTextMove }: OverlayProps) {
  const [sel, setSel] = useState<number | null>(null)
  const [edit, setEdit] = useState<string | null>(null)
  const from = useRef<number | null>(null)
  const skip = useRef(false)
  const root = useRef<HTMLDivElement>(null)
  const drag = useRef<{ id: string; dx: number; dy: number; moved: boolean } | null>(null)
  const tdrag = useRef<{ id: string; x0: number; y0: number; bx: number; by: number; moved: boolean } | null>(null)
  const tskip = useRef(false)

  const box = (r: Rect): CSSProperties => ({ left: `${(r.x / scene.w) * 100}%`, top: `${(r.y / scene.h) * 100}%`, width: `${(r.w / scene.w) * 100}%`, height: `${(r.h / scene.h) * 100}%` })
  const pointer = (e: { clientX: number; clientY: number }) => {
    const r = root.current!.getBoundingClientRect()
    return { x: (e.clientX - r.left) / r.width, y: (e.clientY - r.top) / r.height }
  }
  const sz = scene.elementSize

  return (
    <div className="ov" ref={root}>
      {!lockPhotos && scene.slots.map((s, i) => (
        <button
          key={i}
          data-slot={i}
          className={sel === i ? 'ov-slot on' : 'ov-slot'}
          aria-label={`${t('Photo')} ${scene.map[i] + 1}`}
          aria-pressed={sel === i}
          style={{ ...box(s), transform: `rotate(${s.rot}rad)` }}
          onPointerDown={() => {
            from.current = i
            onSelect(null)
          }}
          onPointerUp={(e) => {
            const hit = document.elementFromPoint?.(e.clientX, e.clientY)?.closest('[data-slot]')
            const j = hit ? Number(hit.getAttribute('data-slot')) : i
            if (from.current !== null && j !== from.current) {
              onSwap(from.current, j)
              skip.current = true
              setSel(null)
            }
            from.current = null
          }}
          onClick={() => {
            if (skip.current) {
              skip.current = false
              return
            }
            if (sel === null) setSel(i)
            else if (sel === i) setSel(null)
            else {
              onSwap(sel, i)
              setSel(null)
            }
          }}
        />
      ))}
      {scene.fields
        .filter((f) => f.kind === 'text')
        .map((f) =>
          edit === f.id ? (
            <input
              key={f.id}
              className="ov-input"
              autoFocus
              maxLength={MAX_TEXT}
              value={f.value}
              aria-label={t(f.label)}
              style={{ ...box(f.box), fontSize: `${(f.size / scene.w) * 100}cqw`, fontFamily: f.family, fontWeight: f.weight ?? 700, fontStyle: f.italic ? 'italic' : 'normal', textAlign: f.align, transform: f.rot ? `rotate(${f.rot}rad)` : undefined }}
              onChange={(e) => onText(f.id, e.target.value)}
              onBlur={() => setEdit(null)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === 'Escape') setEdit(null)
              }}
            />
          ) : (
            <button
              key={f.id}
              className="ov-text"
              aria-label={`${t('Edit text')}: ${t(f.label)}`}
              style={{ ...box(f.box), transform: f.rot ? `rotate(${f.rot}rad)` : undefined }}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture?.(e.pointerId)
                tdrag.current = { id: f.id, x0: e.clientX, y0: e.clientY, bx: f.dx, by: f.dy, moved: false }
              }}
              onPointerMove={(e) => {
                const d = tdrag.current
                if (!d || d.id !== f.id) return
                const r = root.current!.getBoundingClientRect()
                if (!d.moved && Math.hypot(e.clientX - d.x0, e.clientY - d.y0) < 5) return
                d.moved = true
                const lim = (v: number) => Math.max(-0.5, Math.min(0.5, v))
                onTextMove(f.id, lim(d.bx + (e.clientX - d.x0) / r.width), lim(d.by + (e.clientY - d.y0) / r.height))
              }}
              onPointerUp={() => {
                tskip.current = !!tdrag.current?.moved
                tdrag.current = null
              }}
              onPointerCancel={() => {
                tdrag.current = null
              }}
              onClick={() => {
                if (tskip.current) {
                  tskip.current = false
                  return
                }
                setEdit(f.id)
              }}
              onKeyDown={(e) => {
                const step = 0.01
                const mv: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }
                if (mv[e.key]) {
                  e.preventDefault()
                  onTextMove(f.id, f.dx + mv[e.key][0], f.dy + mv[e.key][1])
                }
              }}
            />
          ),
        )}
      {scene.elements.map((el) => {
        const r = { x: el.x * scene.w - sz / 2, y: el.y * scene.h - sz / 2, w: sz, h: sz }
        const on = selected === el.id
        return (
          <div key={el.id}>
            <button
              className={on ? 'ov-el on' : 'ov-el'}
              data-el={el.id}
              aria-label={`${t('Sticker')}: ${el.kind}`}
              aria-pressed={on}
              style={box(r)}
              onPointerDown={(e) => {
                e.currentTarget.setPointerCapture?.(e.pointerId)
                const p = pointer(e)
                drag.current = { id: el.id, dx: p.x - el.x, dy: p.y - el.y, moved: false }
                onSelect(el.id)
              }}
              onPointerMove={(e) => {
                const d = drag.current
                if (!d || d.id !== el.id) return
                if (!d.moved) {
                  d.moved = true
                  onGrab()
                }
                const p = pointer(e)
                onMove(el.id, clamp(p.x - d.dx), clamp(p.y - d.dy))
              }}
              onPointerUp={() => {
                drag.current = null
              }}
              onPointerCancel={() => {
                drag.current = null
              }}
              onKeyDown={(e) => {
                const step = 0.015
                const mv: Record<string, [number, number]> = { ArrowLeft: [-step, 0], ArrowRight: [step, 0], ArrowUp: [0, -step], ArrowDown: [0, step] }
                if (e.key === 'Delete' || e.key === 'Backspace') {
                  e.preventDefault()
                  onDelete()
                } else if (mv[e.key]) {
                  e.preventDefault()
                  onGrab()
                  onMove(el.id, clamp(el.x + mv[e.key][0]), clamp(el.y + mv[e.key][1]))
                }
              }}
            />
            {on && (
              <button className="ov-del" aria-label={t('Delete sticker')} style={{ left: `${((r.x + r.w - 6) / scene.w) * 100}%`, top: `${((r.y - 6) / scene.h) * 100}%` }} onClick={onDelete}>✕</button>
            )}
          </div>
        )
      })}
    </div>
  )
}
