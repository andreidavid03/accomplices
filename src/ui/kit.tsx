import { useEffect, useRef, useState, type ReactNode } from 'react'
import type { DocSpec, Evidence, IconId, PlayerIndex } from '../engine/types'
import { useGame, useNames } from '../engine/store'
import { audio } from '../engine/audio'
import { exhibits } from '../cases/registry'

const ICON_PATHS: Record<IconId | 'pin' | 'lock' | 'check' | 'back' | 'sound' | 'mute' | 'eye' | 'heart' | 'spark' | 'people' | 'place' | 'board' | 'close' | 'arrow' | 'sliders' | 'menu' | 'expand', string> = {
  object: 'M12 3 4 7v10l8 4 8-4V7l-8-4Zm0 0v18M4 7l8 4 8-4',
  document: 'M7 3h7l4 4v14H7V3Zm7 0v4h4M10 12h5M10 16h5',
  photo: 'M4 6h16v13H4V6Zm3 10 3.5-4 2.5 3 2-2 2.5 3M9 10.2a1 1 0 1 0 0-2 1 1 0 0 0 0 2Z',
  testimony: 'M5 5h14v10h-8l-4 4v-4H5V5Zm4 4h6M9 12h4',
  record: 'M5 4h14v16H5V4Zm3 4h8M8 12h8M8 16h5',
  key: 'M14.5 4a5 5 0 1 0 3.9 8.1L21 12v-2h-2V8h-2.6A5 5 0 0 0 14.5 4ZM3 20l7.5-7.5M6 17l2 2',
  letter: 'M4 6h16v12H4V6Zm0 0 8 7 8-7',
  tool: 'm14 6 4 4-9.5 9.5H4.5V15.5L14 6Zm-2 2 4 4',
  book: 'M5 4h11a3 3 0 0 1 3 3v13H8a3 3 0 0 1-3-3V4Zm0 13a3 3 0 0 1 3-3h11',
  bottle: 'M10 3h4v4l2 3v10a1 1 0 0 1-1 1H9a1 1 0 0 1-1-1V10l2-3V3Zm-2 10h8',
  map: 'm4 6 5-2 6 2 5-2v14l-5 2-6-2-5 2V6Zm5-2v14m6-12v14',
  money: 'M3 7h18v10H3V7Zm9 7.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5ZM6 10v4m12-4v4',
  cloth: 'M8 3 3 7l3 3 1-1v11h10V9l1 1 3-3-5-4a4 4 0 0 1-8 0Z',
  insight: 'M12 3a6 6 0 0 0-3.5 10.9V16h7v-2.1A6 6 0 0 0 12 3Zm-2.5 16h5M10.5 21h3',
  pin: 'M12 21s6-5.7 6-10.5A6 6 0 0 0 6 10.500C6 15.3 12 21 12 21Zm0-8.5a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  lock: 'M7 11V8a5 5 0 0 1 10 0v3m-12 0h14v9H5v-9Zm7 3v3',
  check: 'm5 12.5 4.5 4.5L19 7.5',
  back: 'M14 6l-6 6 6 6',
  sound: 'M4 9.5h3.5L12 6v12l-4.5-3.500H4v-5Zm11.500-.5a4 4 0 0 1 0 6m2.500-8.500a7.500 7.500 0 0 1 0 11',
  mute: 'M4 9.5h3.5L12 6v12l-4.5-3.500H4v-5Zm11.500.5 5 5m0-5-5 5',
  eye: 'M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12Zm9.500 3a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z',
  heart: 'M12 20s-7.500-4.600-7.500-10.200A4.300 4.300 0 0 1 12 7.500a4.300 4.300 0 0 1 7.500 2.300C19.500 15.400 12 20 12 20Z',
  spark: 'M12 3v5m0 8v5M3 12h5m8 0h5M6 6l3 3m6 6 3 3M18 6l-3 3m-6 6-3 3',
  people: 'M9 11a3.500 3.500 0 1 0 0-7 3.500 3.500 0 0 0 0 7Zm-6 9a6 6 0 0 1 12 0m1.500-9.500a3 3 0 1 0-1-5.800M17 14.500a5 5 0 0 1 4 5',
  place: 'M4 20V9l8-5 8 5v11h-5v-6H9v6H4Z',
  board: 'M4 5h16v14H4V5Zm4 4h3v3H8V9Zm6 4h3v3h-3v-3Zm-3-2.500 3 3',
  close: 'M6 6l12 12M18 6 6 18',
  arrow: 'M5 12h14m-5-5 5 5-5 5',
  sliders: 'M4 7h8m4 0h4M4 17h4m4 0h8M14 9a2 2 0 1 0 0-4 2 2 0 0 0 0 4Zm-4 10a2 2 0 1 0 0-4 2 2 0 0 0 0 4Z',
  menu: 'M5 7h14M5 12h14M5 17h9',
  expand: 'M4 9V4h5m6 0h5v5m0 6v5h-5m-6 0H4v-5',
}

export type IconName = keyof typeof ICON_PATHS

export function Icon({ id, size = 20 }: { id: IconName; size?: number }) {
  return (
    <svg className="icon" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d={ICON_PATHS[id]} />
    </svg>
  )
}

/** The two-lens emblem: one magnifier each, overlapping. */
export function Emblem({ size = 96 }: { size?: number }) {
  return (
    <svg className="emblem" width={size} height={size} viewBox="0 0 120 120" aria-hidden="true">
      <defs>
        <linearGradient id="emblemA" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f6dba0" /><stop offset="1" stopColor="#b9832f" />
        </linearGradient>
        <linearGradient id="emblemB" x1="1" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#ffc1ac" /><stop offset="1" stopColor="#d25a48" />
        </linearGradient>
      </defs>
      <g fill="none" strokeLinecap="round" strokeWidth="5">
        <path d="M31 73 14 100" stroke="url(#emblemA)" />
        <path d="M89 73l17 27" stroke="url(#emblemB)" />
        <circle cx="46" cy="50" r="27" stroke="url(#emblemA)" />
        <circle cx="74" cy="50" r="27" stroke="url(#emblemB)" />
      </g>
      <path d="M60 27.500a27 27 0 0 1 0 45 27 27 0 0 1 0-45Z" fill="#fff" opacity=".1" />
    </svg>
  )
}

/** Reveals text a few characters at a time. Click anywhere on it to finish early. */
const PACE = { slow: 1.7, normal: 1, fast: 0.45, instant: 0 }

/** Types `text` out. Changing `skip` to a new non-zero value finishes the line at once. */
export function Typed({ text, speed = 14, onDone, skip = 0 }: { text: string; speed?: number; onDone?: () => void; skip?: number }) {
  const [n, setN] = useState(0)
  const pace = PACE[useGame((s) => s.textSpeed)] ?? 1
  const done = useRef(onDone)
  done.current = onDone
  const timer = useRef(0)
  useEffect(() => {
    setN(0)
    if (pace === 0 || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setN(text.length)
      done.current?.()
      return
    }
    let i = 0
    timer.current = window.setInterval(() => {
      i = Math.min(text.length, i + 2)
      setN(i)
      if (i >= text.length) {
        clearInterval(timer.current)
        done.current?.()
      }
    }, speed * pace)
    return () => clearInterval(timer.current)
  }, [text, speed, pace])
  const finish = () => { if (n < text.length) { clearInterval(timer.current); setN(text.length); done.current?.() } }
  const skipped = useRef(skip)
  useEffect(() => {
    if (skip === skipped.current) return
    skipped.current = skip
    finish()
  })
  return (
    <span className="typed" onClick={finish}>
      {text.slice(0, n)}
      <span className="typed-rest" aria-hidden="true">{text.slice(n)}</span>
    </span>
  )
}

export function Doc({ doc }: { doc: DocSpec }) {
  const { fmt } = useNames()
  return (
    <div className={`doc doc-${doc.style}`}>
      {doc.style === 'print' && <div className="doc-holes" aria-hidden="true" />}
      {(doc.title || doc.meta) && (
        <header className="doc-head">
          {doc.title && <div className="doc-title">{fmt(doc.title)}</div>}
          {doc.meta && <div className="doc-meta">{fmt(doc.meta)}</div>}
        </header>
      )}
      <div className="doc-body">
        {doc.body.map((line, i) =>
          line === '---' ? <hr key={i} /> : line === '' ? <div key={i} className="doc-gap" /> : <p key={i}>{fmt(line)}</p>,
        )}
      </div>
      {doc.sign && <div className="doc-sign">{fmt(doc.sign)}</div>}
      {doc.stamp && <div className="doc-stamp">{doc.stamp}</div>}
    </div>
  )
}

export function Exhibit({ name }: { name: string }) {
  const Component = exhibits[name]
  return Component ? <div className="exhibit"><Component /></div> : null
}

export function Modal({ children, onClose, wide, label }: { children: ReactNode; onClose?: () => void; wide?: boolean; label: string }) {
  useEffect(() => {
    if (!onClose) return
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && onClose()
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])
  return (
    <div className="modal-veil" role="dialog" aria-modal="true" aria-label={label} onMouseDown={(e) => e.target === e.currentTarget && onClose?.()}>
      <div className={`modal ${wide ? 'modal-wide' : ''}`}>
        {onClose && (
          <button className="modal-close" onClick={onClose} aria-label="Close"><Icon id="close" /></button>
        )}
        {children}
      </div>
    </div>
  )
}

export function EvidenceCard({ ev, fresh, selected, onClick, compact }: { ev: Evidence; fresh?: boolean; selected?: boolean; onClick?: () => void; compact?: boolean }) {
  const { fmt } = useNames()
  return (
    <button className={`ev-card ${selected ? 'is-selected' : ''} ${compact ? 'is-compact' : ''}`} onClick={onClick}>
      <span className="ev-icon"><Icon id={ev.icon} size={compact ? 18 : 22} /></span>
      <span className="ev-text">
        <span className="ev-name">{fmt(ev.name)}</span>
        {!compact && <span className="ev-summary">{fmt(ev.summary)}</span>}
      </span>
      {fresh && <span className="badge-new">new</span>}
    </button>
  )
}

export function EvidenceDetail({ ev, onClose }: { ev: Evidence; onClose: () => void }) {
  const { fmt } = useNames()
  return (
    <Modal onClose={onClose} wide={!!(ev.doc || ev.exhibit)} label={ev.name}>
      <div className="ev-detail">
        <div className="ev-detail-text">
          <div className="eyebrow"><Icon id={ev.icon} size={16} /> Evidence</div>
          <h2>{fmt(ev.name)}</h2>
          {ev.detail.map((p, i) => <p key={i}>{fmt(p)}</p>)}
        </div>
        {(ev.doc || ev.exhibit) && (
          <div className="ev-detail-doc">
            {ev.doc && <Doc doc={ev.doc} />}
            {ev.exhibit && <Exhibit name={ev.exhibit} />}
          </div>
        )}
      </div>
    </Modal>
  )
}

/**
 * The pass-the-device ritual. One partner looks away; the other holds the seal to read
 * something meant only for them.
 */
export function Handoff({ player, title, children, onDone, doneLabel = 'Memorised — hide it' }: { player: PlayerIndex; title: string; children: ReactNode; onDone: () => void; doneLabel?: string }) {
  const { list } = useNames()
  const [open, setOpen] = useState(false)
  const [hold, setHold] = useState(0)
  const timer = useRef<number | null>(null)
  const me = list[player]
  const other = list[player === 0 ? 1 : 0]

  const stop = () => {
    if (timer.current) window.clearInterval(timer.current)
    timer.current = null
    setHold(0)
  }
  const start = () => {
    stop()
    audio.heartbeat()
    const began = performance.now()
    timer.current = window.setInterval(() => {
      const amount = Math.min(1, (performance.now() - began) / 900)
      setHold(amount)
      if (amount >= 1) {
        stop()
        setOpen(true)
        audio.paper()
      }
    }, 30)
  }
  useEffect(() => stop, [])

  return (
    <div className={`handoff player-${player}`} role="dialog" aria-modal="true" aria-label={`Private for ${me}`}>
      {!open ? (
        <div className="handoff-gate">
          <div className="eyebrow">For one pair of eyes</div>
          <h2>Pass the screen to <em>{me}</em></h2>
          <p>{other}, look away. No peeking — what {me} is about to see, they'll have to tell you in their own words.</p>
          <button
            className="seal"
            onPointerDown={start}
            onPointerUp={stop}
            onPointerLeave={stop}
            onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && !timer.current && start()}
            onKeyUp={stop}
            style={{ '--hold': hold } as React.CSSProperties}
          >
            <span className="seal-ring" />
            <Icon id="eye" size={30} />
            <span className="seal-label">Hold to reveal</span>
          </button>
          <div className="handoff-title">{title}</div>
        </div>
      ) : (
        <div className="handoff-secret">
          <div className="eyebrow">{me} only · {title}</div>
          <div className="handoff-content">{children}</div>
          <button className="btn btn-primary" onClick={() => { audio.click(); onDone() }}>{doneLabel}</button>
        </div>
      )}
    </div>
  )
}

export function Toasts() {
  const toasts = useGame((s) => s.toasts)
  const dismiss = useGame((s) => s.dismissToast)
  useEffect(() => {
    if (toasts.length === 0) return
    const timer = setTimeout(() => dismiss(toasts[0].id), 3600)
    return () => clearTimeout(timer)
  }, [toasts, dismiss])
  return (
    <div className="toasts" aria-live="polite">
      {toasts.map((t) => (
        <div key={t.id} className={`toast toast-${t.kind}`} onClick={() => dismiss(t.id)}>
          <span className="toast-icon"><Icon id={t.kind === 'evidence' ? 'document' : t.kind === 'insight' ? 'insight' : 'spark'} size={18} /></span>
          <span>
            <span className="toast-title">{t.title}</span>
            {t.body && <span className="toast-body">{t.body}</span>}
          </span>
        </div>
      ))}
    </div>
  )
}

export function Pips({ value, max = 5 }: { value: number; max?: number }) {
  return (
    <span className="pips" aria-label={`${value} of ${max}`}>
      {Array.from({ length: max }, (_, i) => <i key={i} className={i < value ? 'on' : ''} />)}
    </span>
  )
}
