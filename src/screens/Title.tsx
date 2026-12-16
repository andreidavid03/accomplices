import { useEffect, useState } from 'react'
import { caseById, cases } from '../cases'
import { useGame } from '../engine/store'
import { audio } from '../engine/audio'
import { SceneFrame } from '../gfx/SceneFrame'
import { Emblem, Icon, Modal } from '../ui/kit'
import { MenuList, SettingsButton, SettingsPanel, type PauseItem } from '../ui/Settings'
import { ROMAN } from './common'

const AWAKE = 'accomplices-awake'

export function Title() {
  const go = useGame((s) => s.go)
  const openCase = useGame((s) => s.openCase)
  const ready = useGame((s) => s.profileReady)
  const names = useGame((s) => s.names)
  const activeCase = useGame((s) => s.activeCase)
  const saves = useGame((s) => s.saves)
  // Browsers keep sound off until the first click, so the game asks for one, once a visit.
  const [awake, setAwake] = useState(() => sessionStorage.getItem(AWAKE) === '1')
  const [panel, setPanel] = useState<'settings' | 'credits' | null>(null)

  useEffect(() => {
    if (!awake) return
    audio.setAmbience('menu')
    audio.setMusic('menu')
  }, [awake])

  useEffect(() => {
    if (awake) return
    const onKey = (e: KeyboardEvent) => { if (!e.metaKey && !e.ctrlKey) wake() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const wake = () => {
    audio.wake()
    audio.arrive()
    sessionStorage.setItem(AWAKE, '1')
    setAwake(true)
  }

  const last = caseById(activeCase)
  const lastSave = last ? saves[last.id] : undefined
  const resumable = ready && last && lastSave && lastSave.introSeen && lastSave.stage !== 'report'

  const items: (PauseItem & { note?: string })[] = []
  if (resumable) {
    items.push({
      label: 'Continue',
      note: `${last.title}, chapter ${ROMAN[Math.min(lastSave.chapter, last.chapters.length - 1)]}`,
      onSelect: () => { audio.paper(); openCase(last.id) },
    })
  }
  if (ready) {
    items.push({ label: 'The cabinet', note: resumable ? undefined : `${names[0]} & ${names[1]}`, onSelect: () => { audio.click(); go('cases') } })
    items.push({ label: 'Change detectives', onSelect: () => { audio.click(); go('setup') } })
  } else {
    items.push({ label: 'Begin', note: 'Two detectives, one screen', onSelect: () => { audio.click(); go('setup') } })
  }
  items.push({ label: 'Settings', onSelect: () => { audio.click(); setPanel('settings') } })
  items.push({ label: 'Credits', onSelect: () => { audio.click(); setPanel('credits') } })

  return (
    <div className={`screen title ${awake ? 'is-awake' : ''}`}>
      <div className="title-art"><SceneFrame scene="title" /></div>
      <div className="title-shade" />

      {awake ? (
        <div className="title-inner">
          <div className="title-mark"><Emblem size={58} /></div>
          <h1 className="logo">Accomplices</h1>
          <p className="logo-sub">Mysteries for two</p>
          <MenuList items={items} className="title-menu" />
        </div>
      ) : (
        <button className="splash" onClick={wake} autoFocus aria-label="Start the game">
          <Emblem size={54} />
          <span className="splash-line">Best with sound on, side by side, after dark.</span>
          <span className="splash-cta">Click anywhere to begin</span>
        </button>
      )}

      {awake && (
        <footer className="title-foot">
          <span>v1.0</span>
          <span>{cases.length} cases, each built on a true mystery</span>
        </footer>
      )}

      {panel === 'settings' && <SettingsPanel onClose={() => setPanel(null)} />}
      {panel === 'credits' && <Credits onClose={() => setPanel(null)} />}
    </div>
  )
}

function Credits({ onClose }: { onClose: () => void }) {
  return (
    <Modal onClose={onClose} label="Credits">
      <div className="credits">
        <Emblem size={52} />
        <h2>Accomplices</h2>
        <p className="credits-sub">Mysteries for two</p>
        <dl>
          <div><dt>Made by</dt><dd>David, with Claude</dd></div>
          <div>
            <dt>Built on true mysteries</dt>
            <dd>{cases.map((c) => <span key={c.id} className="credits-case">Case {c.number}: {c.inspiredBy}</span>)}</dd>
          </div>
          <div><dt>Pictures and sound</dt><dd>Every room, face and note is drawn or played by code while you watch. The game has no image or audio files.</dd></div>
          <div><dt>Typefaces</dt><dd>Cormorant Garamond, Libre Franklin, Special Elite, Caveat and IBM Plex Mono, under the SIL Open Font License.</dd></div>
        </dl>
        <p className="credits-thanks">Thank you for playing together.</p>
      </div>
    </Modal>
  )
}

const HOW = [
  { icon: 'place' as const, title: 'Investigate together', text: 'Search rooms by lamplight, question people, and pin what you find to the board.' },
  { icon: 'eye' as const, title: 'For one pair of eyes', text: 'Some clues are shown to only one of you. You will have to describe them out loud.' },
  { icon: 'heart' as const, title: 'Decide as one', text: 'Guess what your partner is thinking. Then agree on what the truth is for.' },
]

export function Setup() {
  const go = useGame((s) => s.go)
  const setNames = useGame((s) => s.setNames)
  const saved = useGame((s) => s.names)
  const [a, setA] = useState(saved[0])
  const [b, setB] = useState(saved[1])
  const valid = a.trim().length > 0 && b.trim().length > 0 && a.trim().toLowerCase() !== b.trim().toLowerCase()

  useEffect(() => {
    audio.setAmbience('menu')
    audio.setMusic('menu')
  }, [])

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!valid) return
    audio.insight()
    setNames([a.trim(), b.trim()])
    go('cases')
  }

  return (
    <div className="screen setup">
      <div className="title-art is-dim"><SceneFrame scene="title" /></div>
      <button className="icon-btn setup-back" type="button" onClick={() => { audio.click(); go('title') }} aria-label="Back to the title screen"><Icon id="back" /></button>
      <div className="corner-tools"><SettingsButton /></div>
      <form className="setup-inner" onSubmit={submit}>
        <h1>Who is on the case?</h1>
        <p className="lede">Two detectives, one screen. The game will ask each of you for things by name.</p>

        <div className="setup-pair">
          <label className="detective player-0">
            <span className="detective-tag">First detective</span>
            <input value={a} onChange={(e) => setA(e.target.value)} placeholder="Name" maxLength={18} autoFocus aria-label="First detective's name" />
          </label>
          <div className="setup-amp">&amp;</div>
          <label className="detective player-1">
            <span className="detective-tag">Second detective</span>
            <input value={b} onChange={(e) => setB(e.target.value)} placeholder="Name" maxLength={18} aria-label="Second detective's name" />
          </label>
        </div>

        <div className="how">
          {HOW.map((h) => (
            <div className="how-card" key={h.title}>
              <Icon id={h.icon} size={22} />
              <h3>{h.title}</h3>
              <p>{h.text}</p>
            </div>
          ))}
        </div>

        <button className="btn btn-primary btn-lg" type="submit" disabled={!valid}>Open the cabinet</button>
      </form>
    </div>
  )
}
