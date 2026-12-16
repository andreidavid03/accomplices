import { useEffect, useState } from 'react'
import type { CaseFile } from '../engine/types'
import { useGame, useNames, useProgress } from '../engine/store'
import { audio } from '../engine/audio'
import { SceneFrame } from '../gfx/SceneFrame'
import { Typed } from '../ui/kit'
import { Desk } from './Desk'
import { Accusation, Debrief, Report, Truth, Verdict } from './Finale'

export function CaseScreen({ c }: { c: CaseFile }) {
  const p = useProgress()
  const stage = p?.stage
  // The desk and the cold open choose their own music; the ending has its own.
  useEffect(() => {
    if (!stage || stage === 'investigate') return
    audio.setMusic(stage === 'debrief' || stage === 'report' ? 'menu' : 'finale')
  }, [stage])
  if (!p) return null
  const theme = { '--accent': c.theme.accent, '--accent2': c.theme.accent2, '--glow': c.theme.glow } as React.CSSProperties

  return (
    <div className="screen case" style={theme}>
      {p.stage === 'investigate' && (p.introSeen ? <Desk c={c} /> : <Intro c={c} />)}
      {p.stage === 'accuse' && <Accusation c={c} />}
      {p.stage === 'truth' && <Truth c={c} />}
      {p.stage === 'verdict' && <Verdict c={c} />}
      {p.stage === 'debrief' && <Debrief c={c} />}
      {p.stage === 'report' && <Report c={c} />}
    </div>
  )
}

/** The cold open: a few slides of scene-setting over the case's own artwork. */
function Intro({ c }: { c: CaseFile }) {
  const patch = useGame((s) => s.patch)
  const go = useGame((s) => s.go)
  const { fmt } = useNames()
  const [i, setI] = useState(0)
  const [shown, setShown] = useState(1)
  const slide = c.intro[i]
  const last = i === c.intro.length - 1
  const allShown = shown >= slide.text.length

  useEffect(() => {
    audio.setAmbience(c.locations[0].ambience)
    audio.setMusic(null)
  }, [c])

  const next = () => {
    audio.click()
    if (!allShown) { setShown(shown + 1); return }
    if (!last) { setI(i + 1); setShown(1); return }
    audio.chapter()
    patch(() => ({ introSeen: true }))
  }

  return (
    <div className="intro">
      <div className="intro-art" key={slide.scene}>
        {slide.scene && <SceneFrame scene={slide.scene} drift weather="dust" />}
      </div>
      <div className="intro-shade" />
      <button className="btn btn-glass intro-back" onClick={() => go('cases')}>Back</button>
      <div className="intro-text">
        <div className="intro-case">Case {c.number} · {c.title}</div>
        {slide.caption && <div className="eyebrow">{slide.caption}</div>}
        {slide.text.slice(0, shown).map((t, n) => (
          <p key={`${i}-${n}`}>{n === shown - 1 ? <Typed text={fmt(t)} speed={16} /> : fmt(t)}</p>
        ))}
        <div className="intro-nav">
          <div className="intro-dots">{c.intro.map((_, n) => <i key={n} className={n === i ? 'is-now' : n < i ? 'is-done' : ''} />)}</div>
          <button className="btn btn-primary" onClick={next}>{allShown && last ? 'Begin the investigation' : 'Continue'}</button>
          {!(allShown && last) && <button className="btn btn-ghost btn-sm" onClick={() => { audio.click(); patch(() => ({ introSeen: true })) }}>Skip</button>}
        </div>
      </div>
    </div>
  )
}
