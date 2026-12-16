import { useEffect, useState } from 'react'
import { cases } from '../cases'
import { useGame, useNames } from '../engine/store'
import { audio } from '../engine/audio'
import { scoreCase } from '../engine/logic'
import { SceneFrame } from '../gfx/SceneFrame'
import { Icon, Pips } from '../ui/kit'
import { SettingsButton } from '../ui/Settings'
import { ROMAN } from './common'

/** Each folder lies a little crooked on the desk until you reach for it. */
const TILT = [-1.4, 0.8, -0.5, 1.1]

export function Cabinet() {
  const go = useGame((s) => s.go)
  const openCase = useGame((s) => s.openCase)
  const resetCase = useGame((s) => s.resetCase)
  const saves = useGame((s) => s.saves)
  const { a, b } = useNames()
  const [hover, setHover] = useState(0)
  const [confirmReset, setConfirmReset] = useState<string | null>(null)
  const theme = cases[hover]?.theme ?? cases[0].theme

  useEffect(() => {
    audio.setAmbience('menu')
    audio.setMusic('menu')
  }, [])

  return (
    <div className="screen cabinet" style={{ '--lamp': theme.accent } as React.CSSProperties}>
      <div className="cabinet-desk" aria-hidden="true" />
      <header className="cabinet-head">
        <button className="icon-btn" onClick={() => { audio.click(); go('title') }} aria-label="Back to the title screen"><Icon id="back" /></button>
        <div>
          <h1>The Cabinet</h1>
          <p className="cabinet-who">Case files for {a} &amp; {b}</p>
        </div>
        <SettingsButton />
      </header>

      <div className="folder-row">
        {cases.map((c, i) => {
          const save = saves[c.id]
          const closed = save?.stage === 'report'
          const started = !!save && save.introSeen
          const score = closed ? scoreCase(c, save) : null
          return (
            <article
              key={c.id}
              className={`folder ${hover === i ? 'is-hot' : ''}`}
              style={{ '--accent': c.theme.accent, '--accent2': c.theme.accent2, '--tilt': `${TILT[i % TILT.length]}deg`, animationDelay: `${0.15 + i * 0.12}s` } as React.CSSProperties}
              onPointerEnter={() => setHover(i)}
              onFocus={() => setHover(i)}
            >
              <div className="folder-tab">Case {c.number}</div>
              <div className="folder-face">
                <div className="folder-photo">
                  <div className="folder-print"><SceneFrame scene={c.cover} drift /></div>
                  <svg className="folder-clip" viewBox="0 0 20 64" aria-hidden="true">
                    <path d="M6 54V12a5 5 0 0 1 10 0v38a7.5 7.5 0 0 1-15 0V18" />
                  </svg>
                </div>
                <span className={`folder-stamp ${closed ? 'is-closed' : started ? 'is-open' : ''}`}>
                  {closed ? 'Closed' : started ? 'Open' : 'Unsolved'}
                </span>
                <h2>{c.title}</h2>
                <p className="folder-tagline">{c.tagline}</p>
                <dl className="folder-form">
                  <div><dt>Where</dt><dd>{c.place}</dd></div>
                  <div><dt>When</dt><dd>{c.era}</dd></div>
                  <div><dt>Difficulty</dt><dd><Pips value={c.difficulty} /></dd></div>
                  <div><dt>Evening</dt><dd>about {c.minutes} min</dd></div>
                </dl>
                <p className="folder-status">
                  {closed && score
                    ? `${score.rank}, ${score.score} of 100`
                    : started
                      ? `Chapter ${ROMAN[Math.min(save.chapter, c.chapters.length - 1)]} of ${ROMAN[c.chapters.length - 1]}`
                      : `Built on ${c.inspiredBy}`}
                </p>
                <div className="case-actions">
                  <button className="btn btn-primary" onClick={() => { audio.paper(); openCase(c.id) }}>
                    {closed ? 'Read the report' : started ? 'Resume' : 'Open the file'}
                  </button>
                  {save && (
                    confirmReset === c.id ? (
                      <button className="btn btn-danger" onClick={() => { resetCase(c.id); setConfirmReset(null) }}>Erase progress?</button>
                    ) : (
                      <button className="btn btn-ghost" onClick={() => setConfirmReset(c.id)}>Start over</button>
                    )
                  )}
                </div>
              </div>
            </article>
          )
        })}
      </div>
    </div>
  )
}
