import { useEffect, useRef, useState, type ReactNode } from 'react'
import { useGame, type TextSpeed } from '../engine/store'
import { audio, type Mix } from '../engine/audio'
import { Icon, Modal } from './kit'

const SPEEDS: { id: TextSpeed; label: string }[] = [
  { id: 'slow', label: 'Slow' },
  { id: 'normal', label: 'Normal' },
  { id: 'fast', label: 'Fast' },
  { id: 'instant', label: 'Instant' },
]

const CHANNELS: { id: keyof Mix; label: string; note: string }[] = [
  { id: 'music', label: 'Music', note: 'The piano and strings' },
  { id: 'ambience', label: 'Atmosphere', note: 'Rain, sea, wind, rooms' },
  { id: 'effects', label: 'Effects', note: 'Clicks, clues, verdicts' },
]

export function SettingsPanel({ onClose }: { onClose: () => void }) {
  const sound = useGame((s) => s.sound)
  const toggleSound = useGame((s) => s.toggleSound)
  const mix = useGame((s) => s.mix)
  const setMix = useGame((s) => s.setMix)
  const textSpeed = useGame((s) => s.textSpeed)
  const setTextSpeed = useGame((s) => s.setTextSpeed)
  const wipe = useGame((s) => s.wipe)
  const [confirmWipe, setConfirmWipe] = useState(false)
  const [full, setFull] = useState(!!document.fullscreenElement)

  useEffect(() => {
    const onChange = () => setFull(!!document.fullscreenElement)
    document.addEventListener('fullscreenchange', onChange)
    return () => document.removeEventListener('fullscreenchange', onChange)
  }, [])

  const toggleFull = () => {
    audio.click()
    if (document.fullscreenElement) void document.exitFullscreen()
    else void document.documentElement.requestFullscreen?.().catch(() => {})
  }

  return (
    <Modal onClose={onClose} label="Settings">
      <div className="settings">
        <h2>Settings</h2>

        <section>
          <div className="settings-row">
            <div>
              <h3>Sound</h3>
              <p className="fine">Everything you hear is played live, in the browser.</p>
            </div>
            <Switch on={sound} onChange={() => { toggleSound(); audio.click() }} label="Sound" />
          </div>
          {CHANNELS.map((ch) => (
            <label key={ch.id} className={`settings-slider ${sound ? '' : 'is-off'}`}>
              <span><b>{ch.label}</b><small>{ch.note}</small></span>
              <input
                type="range" min={0} max={100} step={5}
                value={Math.round(mix[ch.id] * 100)}
                disabled={!sound}
                onChange={(e) => setMix({ [ch.id]: Number(e.target.value) / 100 })}
                onPointerUp={() => ch.id === 'effects' && audio.found()}
                style={{ '--fill': `${mix[ch.id] * 100}%` } as React.CSSProperties}
              />
              <output>{Math.round(mix[ch.id] * 100)}</output>
            </label>
          ))}
        </section>

        <section>
          <h3>Text speed</h3>
          <div className="segmented" role="radiogroup" aria-label="Text speed">
            {SPEEDS.map((s) => (
              <button key={s.id} role="radio" aria-checked={textSpeed === s.id} className={textSpeed === s.id ? 'is-on' : ''} onClick={() => { audio.click(); setTextSpeed(s.id) }}>
                {s.label}
              </button>
            ))}
          </div>
        </section>

        {document.fullscreenEnabled && (
          <section className="settings-row">
            <div>
              <h3>Full screen</h3>
              <p className="fine">Hides the browser around the game.</p>
            </div>
            <Switch on={full} onChange={toggleFull} label="Full screen" />
          </section>
        )}

        <section className="settings-row settings-danger">
          <div>
            <h3>Start from nothing</h3>
            <p className="fine">Erases both names and every case. This cannot be undone.</p>
          </div>
          {confirmWipe ? (
            <span className="settings-confirm">
              <button className="btn btn-ghost btn-sm" onClick={() => setConfirmWipe(false)}>Keep it</button>
              <button className="btn btn-danger btn-sm" onClick={() => { wipe(); onClose() }}>Erase everything</button>
            </span>
          ) : (
            <button className="btn btn-ghost btn-sm" onClick={() => setConfirmWipe(true)}>Erase…</button>
          )}
        </section>
      </div>
    </Modal>
  )
}

function Switch({ on, onChange, label }: { on: boolean; onChange: () => void; label: string }) {
  return (
    <button className={`switch ${on ? 'is-on' : ''}`} role="switch" aria-checked={on} aria-label={label} onClick={onChange}>
      <span />
    </button>
  )
}

/** The corner button on menus: opens the settings. */
export function SettingsButton() {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button className="icon-btn" onClick={() => { audio.click(); setOpen(true) }} aria-label="Settings" title="Settings">
        <Icon id="sliders" />
      </button>
      {open && <SettingsPanel onClose={() => setOpen(false)} />}
    </>
  )
}

export interface PauseItem {
  label: string
  onSelect: () => void
}

/** A list of large menu lines, steerable with the arrow keys like a game menu. */
export function MenuList({ items, className = '' }: { items: (PauseItem & { note?: ReactNode; key?: string })[]; className?: string }) {
  const ref = useRef<HTMLDivElement>(null)
  const onKey = (e: React.KeyboardEvent) => {
    if (e.key !== 'ArrowDown' && e.key !== 'ArrowUp') return
    e.preventDefault()
    const buttons = Array.from(ref.current?.querySelectorAll<HTMLButtonElement>('.menu-item') ?? [])
    const at = buttons.indexOf(document.activeElement as HTMLButtonElement)
    const next = at < 0 ? 0 : (at + (e.key === 'ArrowDown' ? 1 : -1) + buttons.length) % buttons.length
    buttons[next]?.focus()
  }
  return (
    <div className={`menu ${className}`} ref={ref} onKeyDown={onKey} role="menu">
      {items.map((it) => (
        <button key={it.key ?? it.label} role="menuitem" className="menu-item" onClick={it.onSelect} onFocus={() => audio.hover()}>
          <span className="menu-label">{it.label}</span>
          {it.note && <span className="menu-note">{it.note}</span>}
        </button>
      ))}
    </div>
  )
}

/** The case's pause screen: Escape or the menu button. */
export function PauseMenu({ caseTitle, where, onResume, onLeave, onTitle }: { caseTitle: string; where: string; onResume: () => void; onLeave: () => void; onTitle: () => void }) {
  const [settings, setSettings] = useState(false)
  const first = useRef<HTMLDivElement>(null)
  useEffect(() => {
    first.current?.querySelector<HTMLButtonElement>('.menu-item')?.focus()
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && !settings) onResume() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onResume, settings])

  return (
    <div className="pause" role="dialog" aria-modal="true" aria-label="Paused">
      <div className="pause-inner" ref={first}>
        <p className="pause-kicker">Paused</p>
        <h2>{caseTitle}</h2>
        <p className="pause-where">{where}</p>
        <MenuList
          items={[
            { label: 'Resume', onSelect: () => { audio.click(); onResume() } },
            { label: 'Settings', onSelect: () => { audio.click(); setSettings(true) } },
            { label: 'Back to the cabinet', onSelect: () => { audio.click(); onLeave() } },
            { label: 'Title screen', onSelect: () => { audio.click(); onTitle() } },
          ]}
        />
        <p className="pause-foot">Your progress is saved as you play.</p>
      </div>
      {settings && <SettingsPanel onClose={() => setSettings(false)} />}
    </div>
  )
}
