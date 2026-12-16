import { useEffect, useState } from 'react'
import type { CaseFile, Evidence, PlayerIndex, Puzzle } from '../engine/types'
import {
  chapterDone, freshHotspots, freshTopics, heldEvidence, openDossiers, openQuestions, visibleLocations, visiblePeople,
} from '../engine/logic'
import { useGame, useNames } from '../engine/store'
import { audio } from '../engine/audio'
import { ShaderBackdrop } from '../gfx/ShaderBackdrop'
import { SceneFrame } from '../gfx/SceneFrame'
import { Portrait } from '../gfx/Portrait'
import { EvidenceCard, EvidenceDetail, Icon, type IconName } from '../ui/kit'
import { PauseMenu } from '../ui/Settings'
import { Board } from './Board'
import { Interrogation } from './Interrogation'
import { LocationView } from './LocationView'
import { MomentFlow } from './Moments'
import { PrivateNotebook, privateItems } from './PrivateNotes'
import { PuzzleModal } from './PuzzleModal'
import { ROMAN, useCaseCtx } from './common'

type Tab = 'places' | 'people' | 'evidence' | 'board'
const TABS: { id: Tab; label: string; icon: IconName }[] = [
  { id: 'places', label: 'Places', icon: 'place' },
  { id: 'people', label: 'People', icon: 'people' },
  { id: 'evidence', label: 'Evidence', icon: 'document' },
  { id: 'board', label: 'The Board', icon: 'board' },
]

export function Desk({ c }: { c: CaseFile }) {
  const { p, flags, give } = useCaseCtx(c)
  const patch = useGame((s) => s.patch)
  const go = useGame((s) => s.go)
  const markSeen = useGame((s) => s.markSeen)
  const { fmt, a, b } = useNames()
  const [tab, setTab] = useState<Tab>('places')
  const [locId, setLocId] = useState<string | null>(null)
  const [personId, setPersonId] = useState<string | null>(null)
  const [detail, setDetail] = useState<Evidence | null>(null)
  const [endStep, setEndStep] = useState<'outro' | 'moment'>('outro')
  const [paused, setPaused] = useState(false)
  const [notesFor, setNotesFor] = useState<PlayerIndex | null>(null)
  const [dossier, setDossier] = useState<Puzzle | null>(null)

  const location = c.locations.find((l) => l.id === locId) ?? null
  const person = c.people.find((x) => x.id === personId) ?? null
  const away = !!location || !!person

  const ready = p.chapter >= c.chapters.length
  const chapter = c.chapters[Math.min(p.chapter, c.chapters.length - 1)]
  const needsBrief = !ready && p.briefed < p.chapter
  const finished = !ready && !needsBrief && chapterDone(c, p.chapter, flags)

  useEffect(() => { if (!away) audio.setAmbience('room') }, [away])
  // The desk has its own music; rooms and interviews are left to their own sounds.
  useEffect(() => { audio.setMusic(away ? null : 'desk') }, [away])
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || paused) return
      // Escape closes whatever is open first; only on the bare desk does it pause.
      if (document.querySelector('[role="dialog"], .chapter-veil, .moment, .finding, .handoff')) return
      setPaused(true)
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [paused])
  useEffect(() => { if (finished && !away) audio.chapter() }, [finished, away])

  const places = visibleLocations(c, flags)
  const people = visiblePeople(c, flags)
  const held = heldEvidence(c, flags)
  const questions = openQuestions(c, flags)
  const unseen = held.filter((e) => !p.seen.includes(e.id)).length
  const files = openDossiers(c, flags)
  const toCompare = files.filter((pz) => !flags.has(`pz.${pz.id}`))
  const privates = [privateItems(c, flags, 0).count, privateItems(c, flags, 1).count]

  const advance = () => {
    setEndStep('outro')
    const next = p.chapter + 1
    patch(() => ({ chapter: next }))
    give([`ch.${next}`])
  }

  const pause = paused && (
    <PauseMenu
      caseTitle={c.title}
      where={ready ? 'The file is complete' : `Chapter ${ROMAN[p.chapter]}: ${chapter.title}`}
      onResume={() => setPaused(false)}
      onLeave={() => go('cases')}
      onTitle={() => go('title')}
    />
  )

  if (location) return <><LocationView c={c} location={location} onClose={() => setLocId(null)} />{pause}</>
  if (person) return <><Interrogation c={c} person={person} onClose={() => setPersonId(null)} onPause={() => setPaused(true)} />{pause}</>

  const badge = (t: Tab) =>
    t === 'places' ? places.reduce((n, l) => n + freshHotspots(l, flags), 0)
    : t === 'people' ? people.reduce((n, x) => n + freshTopics(x, flags), 0)
    : t === 'evidence' ? unseen
    : questions.length

  return (
    <div className="desk">
      <ShaderBackdrop mode={c.theme.shader} colorA={c.theme.accent2} colorB={c.theme.accent} dim={0.42} />

      <header className="desk-bar">
        <button className="icon-btn" onClick={() => { audio.click(); go('cases') }} aria-label="Back to the cabinet" title="Back to the cabinet"><Icon id="back" /></button>
        <div className="desk-title">
          <span className="eyebrow">Case {c.number} · {a} &amp; {b}</span>
          <h1>{c.title}</h1>
        </div>
        <div className="chapter-dots" aria-label={`Chapter ${Math.min(p.chapter + 1, c.chapters.length)} of ${c.chapters.length}`}>
          {c.chapters.map((ch, i) => <i key={ch.id} className={i < p.chapter ? 'is-done' : i === p.chapter ? 'is-now' : ''} title={i <= p.chapter ? ch.title : '—'} />)}
        </div>
        <button className="icon-btn" onClick={() => { audio.click(); setPaused(true) }} aria-label="Menu" title="Menu (Esc)"><Icon id="menu" /></button>
      </header>

      <div className="desk-body">
        <aside className="notebook">
          {ready ? (
            <>
              <div className="eyebrow">The file is complete</div>
              <h2>Say it out loud</h2>
              <p>You have everything you are going to get. Talk it through one last time. When you are both ready, name names.</p>
              <button className="btn btn-primary btn-lg" onClick={() => { audio.verdict(); patch(() => ({ stage: 'accuse' })) }}>Make the accusation</button>
            </>
          ) : (
            <>
              <div className="eyebrow">Chapter {ROMAN[p.chapter]} of {ROMAN[c.chapters.length - 1]}</div>
              <h2>{chapter.title}</h2>
              {chapter.brief.map((t, i) => <p key={i} className="notebook-brief">{fmt(t)}</p>)}
              <h3>To do</h3>
              <ul className="goals">
                {chapter.goals.map((g) => (
                  <li key={g.flag} className={flags.has(g.flag) ? 'is-done' : ''}>
                    <span className="goal-box">{flags.has(g.flag) && <Icon id="check" size={14} />}</span>
                    {fmt(g.text)}
                  </li>
                ))}
              </ul>
            </>
          )}
          {privates[0] + privates[1] > 0 && (
            <>
              <h3>Private</h3>
              <div className="private-row">
                {([0, 1] as PlayerIndex[]).map((i) => (
                  <button key={i} className={`private-btn player-${i}`} onClick={() => { audio.click(); setNotesFor(i) }} disabled={privates[i] === 0}>
                    <Icon id="eye" size={18} />
                    <span><b>{i === 0 ? a : b}</b><small>{privates[i] === 0 ? 'nothing yet' : privates[i] === 1 ? '1 page' : `${privates[i]} pages`}</small></span>
                  </button>
                ))}
              </div>
              {toCompare.map((pz) => (
                <button key={pz.id} className="btn btn-primary private-compare" onClick={() => { audio.paper(); setDossier(pz) }}>
                  Put your files together
                  {toCompare.length > 1 && <small>{pz.title}</small>}
                </button>
              ))}
            </>
          )}
          {questions.length > 0 && (
            <>
              <h3>Open questions</h3>
              <ul className="question-list">
                {questions.map((d) => <li key={d.id}><button onClick={() => setTab('board')}>{fmt(d.question)}</button></li>)}
              </ul>
            </>
          )}
        </aside>

        <main className="desk-main">
          <nav className="tabs" role="tablist">
            {TABS.map((t) => (
              <button key={t.id} role="tab" aria-selected={tab === t.id} className={tab === t.id ? 'is-active' : ''} onClick={() => { audio.click(); setTab(t.id) }}>
                <Icon id={t.icon} size={18} /> {t.label}
                {badge(t.id) > 0 && <span className="tab-badge">{badge(t.id)}</span>}
              </button>
            ))}
          </nav>

          <div className="tab-panel" key={tab}>
            {tab === 'places' && (
              <div className="place-grid">
                {places.map((l) => {
                  const fresh = freshHotspots(l, flags)
                  return (
                    <button key={l.id} className="place-card" onClick={() => { audio.paper(); setLocId(l.id) }}>
                      <div className="place-art"><SceneFrame scene={l.scene} flags={flags} /></div>
                      <div className="place-text">
                        <h3>{l.name}</h3>
                        <span>{l.sub}</span>
                      </div>
                      {fresh > 0 ? <span className="badge-new">{fresh} to find</span> : <span className="badge-done"><Icon id="check" size={13} /> searched</span>}
                    </button>
                  )
                })}
                {/* Places the case has not opened yet: empty corners on the blotter, waiting. */}
                {Array.from({ length: c.locations.length - places.length }, (_, i) => (
                  <div key={`locked${i}`} className="place-card is-locked" aria-hidden="true">
                    <div className="place-art"><Icon id="lock" size={22} /></div>
                    <div className="place-text"><h3>Not yet</h3><span>Opens as the case goes on</span></div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'people' && (
              <div className="people-grid">
                {people.map((x) => {
                  const fresh = freshTopics(x, flags)
                  return (
                    <button key={x.id} className="person-card" onClick={() => { audio.paper(); setPersonId(x.id) }}>
                      <div className="person-art"><Portrait spec={x.portrait} /></div>
                      <div className="person-text">
                        <h3>{x.name}</h3>
                        <span>{x.role}</span>
                      </div>
                      {fresh > 0 && <span className="badge-new">{fresh} to ask</span>}
                    </button>
                  )
                })}
                {Array.from({ length: c.people.length - people.length }, (_, i) => (
                  <div key={`locked${i}`} className="person-card is-locked" aria-hidden="true">
                    <div className="person-art">
                      <svg viewBox="0 0 120 136" className="person-unknown"><path d="M60 26a22 24 0 1 1 0 48 22 24 0 1 1 0-48Zm-44 110c2-30 20-46 44-46s42 16 44 46Z" /></svg>
                    </div>
                    <div className="person-text"><h3>Unknown</h3><span>Not met yet</span></div>
                  </div>
                ))}
              </div>
            )}

            {tab === 'evidence' && (
              <div className="evidence-grid">
                {held.length === 0 && (
                  <div className="empty-state">
                    <Icon id="document" size={30} />
                    <p>Nothing in the file yet.</p>
                    <button className="btn btn-ghost btn-sm" onClick={() => { audio.click(); setTab('places') }}>Search the places</button>
                  </div>
                )}
                {held.map((e) => (
                  <EvidenceCard key={e.id} ev={e} fresh={!p.seen.includes(e.id)} onClick={() => { audio.paper(); markSeen(e.id); setDetail(e) }} />
                ))}
              </div>
            )}

            {tab === 'board' && <Board c={c} onInspect={(e) => { markSeen(e.id); setDetail(e) }} />}
          </div>
        </main>
      </div>

      {detail && <EvidenceDetail ev={detail} onClose={() => setDetail(null)} />}
      {notesFor !== null && <PrivateNotebook c={c} flags={flags} player={notesFor} onClose={() => setNotesFor(null)} />}
      {dossier && (
        <PuzzleModal
          puzzle={dossier}
          onClose={() => setDossier(null)}
          onSolved={() => { give([`pz.${dossier.id}`, ...dossier.grants]); setDossier(null) }}
        />
      )}
      {pause}

      {needsBrief && (
        <div className="chapter-veil">
          <div className="chapter-card">
            <div className="chapter-numeral">{ROMAN[p.chapter]}</div>
            <div className="eyebrow">Chapter {ROMAN[p.chapter]}</div>
            <h2>{chapter.title}</h2>
            {chapter.brief.map((t, i) => <p key={i}>{fmt(t)}</p>)}
            <button className="btn btn-primary" onClick={() => { audio.paper(); patch((prog) => ({ briefed: prog.chapter })) }}>Begin</button>
          </div>
        </div>
      )}

      {finished && endStep === 'outro' && (
        <div className="chapter-veil">
          <div className="chapter-card is-outro">
            <div className="eyebrow">Chapter {ROMAN[p.chapter]} closed</div>
            <h2>{chapter.title}</h2>
            {chapter.outro.map((t, i) => <p key={i}>{fmt(t)}</p>)}
            <button className="btn btn-primary" onClick={() => { audio.click(); if (chapter.moment) setEndStep('moment'); else advance() }}>Continue</button>
          </div>
        </div>
      )}
      {finished && endStep === 'moment' && chapter.moment && (
        <MomentFlow c={c} moment={chapter.moment} flags={flags} onDone={advance} />
      )}
    </div>
  )
}
