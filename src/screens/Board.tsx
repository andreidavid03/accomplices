import { useRef, useState } from 'react'
import type { CaseFile, Deduction, Evidence } from '../engine/types'
import { findDeduction, heldEvidence, openQuestions } from '../engine/logic'
import { useGame, useNames } from '../engine/store'
import { audio } from '../engine/audio'
import { Icon, Modal } from '../ui/kit'
import { useCaseCtx } from './common'

const CARD_W = 172
const CARD_H = 104
const COLS = 5
const GAP_X = 212
const GAP_Y = 150

/** Where a card sits until the players move it: a loose grid, knocked slightly askew. */
function homeSpot(index: number) {
  const col = index % COLS
  const row = Math.floor(index / COLS)
  const jitter = (n: number) => ((Math.sin(n * 12.9898) * 43758.5453) % 1) * 18
  return { x: 40 + col * GAP_X + jitter(index + 1), y: 36 + row * GAP_Y + jitter(index + 40) }
}

export function Board({ c, onInspect }: { c: CaseFile; onInspect: (e: Evidence) => void }) {
  const { p, flags, give } = useCaseCtx(c)
  const patch = useGame((s) => s.patch)
  const toast = useGame((s) => s.toast)
  const { fmt } = useNames()
  const [selected, setSelected] = useState<string | null>(null)
  const [insight, setInsight] = useState<Deduction | null>(null)
  const [miss, setMiss] = useState(0)
  const [dragPos, setDragPos] = useState<{ id: string; x: number; y: number } | null>(null)
  const drag = useRef<{ id: string; dx: number; dy: number; moved: boolean } | null>(null)
  const surface = useRef<HTMLDivElement>(null)

  const held = heldEvidence(c, flags)
  const made = c.deductions.filter((d) => flags.has(`dd.${d.id}`))
  const open = openQuestions(c, flags)
  const rows = Math.max(3, Math.ceil(held.length / COLS))
  const width = 40 + COLS * GAP_X
  const height = 60 + rows * GAP_Y

  const spot = (id: string) => {
    if (dragPos?.id === id) return dragPos
    return p.board[id] ?? homeSpot(held.findIndex((e) => e.id === id))
  }

  const link = (aId: string, bId: string) => {
    const d = findDeduction(c, aId, bId)
    if (d && !flags.has(`dd.${d.id}`)) {
      audio.string()
      setTimeout(() => audio.insight(), 260)
      give([`dd.${d.id}`, ...(d.grants ?? [])])
      toast({ kind: 'insight', title: d.title, body: 'A new deduction' })
      setInsight(d)
    } else if (d) {
      setInsight(d)
    } else {
      audio.wrong()
      setMiss((n) => n + 1)
      patch((prog) => ({ wrongLinks: prog.wrongLinks + 1 }))
    }
  }

  const onDown = (e: React.PointerEvent, id: string) => {
    const rect = surface.current!.getBoundingClientRect()
    const at = spot(id)
    drag.current = { id, dx: e.clientX - rect.left - at.x, dy: e.clientY - rect.top - at.y, moved: false }
    ;(e.currentTarget as HTMLElement).setPointerCapture(e.pointerId)
  }
  const onMove = (e: React.PointerEvent) => {
    const d = drag.current
    if (!d) return
    const rect = surface.current!.getBoundingClientRect()
    const x = Math.max(0, Math.min(width - CARD_W, e.clientX - rect.left - d.dx))
    const y = Math.max(0, Math.min(height - CARD_H, e.clientY - rect.top - d.dy))
    const at = spot(d.id)
    if (!d.moved && Math.hypot(x - at.x, y - at.y) < 6) return
    d.moved = true
    setDragPos({ id: d.id, x, y })
  }
  const onUp = (id: string) => {
    const d = drag.current
    drag.current = null
    if (d?.moved && dragPos) {
      const { x, y } = dragPos
      patch((prog) => ({ board: { ...prog.board, [id]: { x, y } } }))
      setDragPos(null)
      return
    }
    setDragPos(null)
    if (selected === null) {
      audio.click()
      setSelected(id)
    } else if (selected === id) {
      setSelected(null)
    } else {
      link(selected, id)
      setSelected(null)
    }
  }

  return (
    <div className="board-wrap">
      <div className="board-frame">
        <div className="board-scroll">
          <div className="board" ref={surface} style={{ width, height }}>
            <svg className="board-strings" width={width} height={height} aria-hidden="true">
              {made.map((d) => {
                if (!flags.has(`ev.${d.a}`) || !flags.has(`ev.${d.b}`)) return null
                const a = spot(d.a), b = spot(d.b)
                const ax = a.x + CARD_W / 2, ay = a.y + 8, bx = b.x + CARD_W / 2, by = b.y + 8
                const sag = 26 + Math.abs(ax - bx) * 0.08
                return (
                  <g key={d.id}>
                    <path d={`M${ax} ${ay}Q${(ax + bx) / 2} ${(ay + by) / 2 + sag} ${bx} ${by}`} className="string-shadow" />
                    <path d={`M${ax} ${ay}Q${(ax + bx) / 2} ${(ay + by) / 2 + sag} ${bx} ${by}`} className="string" />
                  </g>
                )
              })}
            </svg>
            {held.map((e) => {
              const at = spot(e.id)
              const index = held.indexOf(e)
              return (
                <div
                  key={e.id}
                  className={`pin-card ${selected === e.id ? 'is-selected' : ''} ${dragPos?.id === e.id ? 'is-dragging' : ''}`}
                  style={{ left: at.x, top: at.y, width: CARD_W, minHeight: CARD_H, '--tilt': `${((index * 37) % 7) - 3}deg` } as React.CSSProperties}
                  onPointerDown={(ev) => onDown(ev, e.id)}
                  onPointerMove={onMove}
                  onPointerUp={() => onUp(e.id)}
                  role="button"
                  tabIndex={0}
                  aria-pressed={selected === e.id}
                  onKeyDown={(ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); onUp(e.id) } }}
                >
                  <span className="pin" />
                  <span className="pin-icon"><Icon id={e.icon} size={16} /></span>
                  <span className="pin-name">{e.name}</span>
                  <span className="pin-summary">{e.summary}</span>
                  <button
                    className="pin-open"
                    onPointerDown={(ev) => ev.stopPropagation()}
                    onPointerUp={(ev) => ev.stopPropagation()}
                    onClick={(ev) => { ev.stopPropagation(); onInspect(e) }}
                    aria-label={`Open ${e.name}`}
                  >
                    <Icon id="eye" size={14} />
                  </button>
                </div>
              )
            })}
          </div>
        </div>
        {/* Over the frame, not the board: the board is wider than the view and scrolls. */}
        {held.length === 0 && <p className="board-empty">Nothing pinned yet. Go and find something.</p>}
      </div>

      <aside className="board-side">
        <div className={`board-help ${miss ? 'do-shake' : ''}`} key={miss}>
          {selected
            ? 'Now pick the second piece. If the two belong together, the string goes up.'
            : miss
              ? 'Those two do not connect. Yet, or ever.'
              : 'Tap one piece of evidence, then another, to tie them together. Drag to rearrange.'}
        </div>

        <h3>Open questions</h3>
        {open.length === 0 && <p className="fine">Nothing you hold is waiting to be connected.</p>}
        <ul className="question-list">
          {open.map((d) => <li key={d.id}>{fmt(d.question)}</li>)}
        </ul>

        <h3>Deductions</h3>
        {made.length === 0 && <p className="fine">None yet.</p>}
        <ul className="insight-list">
          {made.map((d) => (
            <li key={d.id}><button onClick={() => setInsight(d)}><Icon id="insight" size={15} /> {d.title}</button></li>
          ))}
        </ul>
      </aside>

      {insight && (
        <Modal onClose={() => setInsight(null)} label={insight.title}>
          <div className="insight">
            <div className="eyebrow"><Icon id="insight" size={15} /> Deduction</div>
            <h2>{insight.title}</h2>
            {insight.text.map((t, i) => <p key={i}>{fmt(t)}</p>)}
            <button className="btn btn-primary" onClick={() => setInsight(null)}>Pinned</button>
          </div>
        </Modal>
      )}
    </div>
  )
}
