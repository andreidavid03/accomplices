import { useEffect, useRef, useState, type CSSProperties } from 'react'
import type { CaseFile, Evidence, Person, PlayerIndex, Topic } from '../engine/types'
import {
  approachFlag, asideFlag, castApproach, heldEvidence, pressFlag, shortName, topicFlag, topicIsFresh, visibleTopics,
} from '../engine/logic'
import { useGame, useNames } from '../engine/store'
import { audio } from '../engine/audio'
import { Portrait } from '../gfx/Portrait'
import { EvidenceCard, Handoff, Icon, Typed } from '../ui/kit'
import { useCaseCtx } from './common'

interface Said {
  who: 'A' | 'B' | 'S' | 'N'
  text: string
  key: number
}

let lineKey = 1
const parse = (lines: string[]): Said[] =>
  lines.map((l) => ({ who: l[0] as Said['who'], text: l.slice(3), key: lineKey++ }))

/** What waits at the end of a topic's lines: a word in private, or a choice of who leads. */
type Beat = { kind: 'aside' | 'approach'; topic: Topic } | null
/** The secret show of hands before a case-breaking piece of evidence goes on the table. */
type Ballot = { step: PlayerIndex | 'reveal'; picks: [string, string] } | null

export function Interrogation({ c, person, onClose, onPause }: { c: CaseFile; person: Person; onClose: () => void; onPause: () => void }) {
  const { p, flags, give } = useCaseCtx(c)
  const patch = useGame((s) => s.patch)
  const grant = useGame((s) => s.grant)
  const { a, b, list, fmt } = useNames()
  const [said, setSaid] = useState<Said[]>(() => [{ who: 'S', text: person.greeting, key: lineKey++ }])
  const [queue, setQueue] = useState<Said[]>([])
  const [onTable, setOnTable] = useState<Topic | null>(null)
  const [after, setAfter] = useState<(() => void) | null>(null)
  const [beat, setBeat] = useState<Beat>(null)
  const [confiding, setConfiding] = useState<Topic | null>(null)
  const [closed, setClosed] = useState<string[]>([])
  const [ballot, setBallot] = useState<Ballot>(null)
  const [picking, setPicking] = useState(false)
  const [reading, setReading] = useState(false)
  const [shown, setShown] = useState<{ ev: Evidence; hit: boolean; n: number } | null>(null)
  const [rattled, setRattled] = useState(0)
  const [typing, setTyping] = useState(true)
  const [skip, setSkip] = useState(0)
  const box = useRef<HTMLDivElement>(null)

  const overlay = picking || reading || !!confiding || !!ballot
  useEffect(() => { audio.setAmbience('room') }, [])
  // Mark the greeting as heard so a first visit registers even if nothing is asked.
  useEffect(() => { grant([`met.${person.id}`]) }, [grant, person.id])
  // Keyboard play: with nothing open, Space and Enter belong to the conversation.
  useEffect(() => { if (!overlay) box.current?.focus({ preventScroll: true }) }, [overlay])

  const topics = visibleTopics(person, flags)
  const speaking = queue.length > 0 || typing
  const waiting = !speaking && !!beat
  const busy = speaking || !!beat
  const cracked = person.topics.filter((t) => flags.has(pressFlag(person.id, t.id))).length
  const held = heldEvidence(c, flags)
  const line = said[said.length - 1]
  const short = person.short ?? shortName(person.name)
  const hardOne = p.hard
  // Everything they have said on the record, on this visit and every earlier one, by subject.
  const record = person.topics.filter((t) => flags.has(topicFlag(person.id, t.id)))
  const evidenceName = (id: string) => c.evidence.find((e) => e.id === id)?.name ?? id
  const other = (i: PlayerIndex) => (i === 0 ? '{B}' : '{A}')

  const finish = (then?: (() => void) | null) => {
    then?.()
    setAfter(null)
  }
  const say = (lines: Said[], then?: () => void) => {
    setSaid((cur) => [...cur, lines[0]])
    setQueue(lines.slice(1))
    setTyping(true)
    setAfter(() => then ?? null)
    if (lines.length === 1) finish(then)
  }
  const next = () => {
    if (queue.length === 0) return
    audio.type()
    const [head, ...rest] = queue
    setSaid((cur) => [...cur, head])
    setQueue(rest)
    setTyping(true)
    if (rest.length === 0) finish(after)
  }
  // A click while a line is still typing finishes it; the next click moves on.
  const advance = () => {
    if (typing) setSkip((n) => n + 1)
    else if (queue.length > 0) next()
    else if (beat?.kind === 'aside') { audio.heartbeat(); setConfiding(beat.topic) }
  }

  const ask = (t: Topic) => {
    if (busy || closed.includes(t.id)) return
    audio.click()
    setOnTable(t)
    setShown(null)
    const lines = parse(t.lines)
    let then: Beat = null
    if (t.aside && !flags.has(asideFlag(person.id, t.id))) {
      lines.push({ who: 'N', text: t.aside.cue, key: lineKey++ })
      then = { kind: 'aside', topic: t }
    } else if (t.approach && !flags.has(approachFlag(person.id, t.id))) {
      then = { kind: 'approach', topic: t }
    }
    setBeat(then)
    say(lines, () => { give([topicFlag(person.id, t.id), ...(t.grants ?? [])]) })
    box.current?.focus({ preventScroll: true })
  }

  const confided = (t: Topic) => {
    if (!t.aside) return
    setConfiding(null)
    setBeat(null)
    give([asideFlag(person.id, t.id), ...(t.aside.grants ?? [])])
    say([{ who: 'N', text: `${other(t.aside.to)} comes back to the table.`, key: lineKey++ }])
  }

  const lead = (t: Topic, how: 'hard' | 'soft') => {
    const ap = t.approach
    if (!ap || hardOne === undefined) return
    audio.click()
    setBeat(null)
    const lines = parse(castApproach(ap[how], hardOne))
    if (how === ap.works) {
      say(lines, () => { give([approachFlag(person.id, t.id), ...(ap.grants ?? [])]) })
    } else {
      lines.push({ who: 'N', text: `${short} will not be drawn on that again today. Come back another time.`, key: lineKey++ })
      say(lines, () => {
        audio.wrong()
        patch((prog) => ({ wrongAnswers: prog.wrongAnswers + 1 }))
        setClosed((cur) => [...cur, t.id])
      })
    }
  }

  const present = (ev: Evidence) => {
    setPicking(false)
    setBallot(null)
    if (!onTable) return
    const press = onTable.press
    const hit = !!press && press.evidence === ev.id && !flags.has(pressFlag(person.id, onTable.id))
    // Things somebody said are brought up, not put on the table.
    const shownAs = `${ev.icon === 'testimony' || ev.icon === 'insight' ? 'You bring it up' : 'You put it on the table'}: ${ev.name}.`
    setShown({ ev, hit, n: lineKey })
    box.current?.focus({ preventScroll: true })
    if (hit && press) {
      audio.press()
      setRattled((n) => n + 1)
      const topic = onTable
      say(
        [{ who: 'N', text: shownAs, key: lineKey++ }, ...parse(press.lines)],
        () => { give([pressFlag(person.id, topic.id), ...(press.grants ?? [])]) },
      )
    } else {
      audio.wrong()
      patch((prog) => ({ wrongPresents: prog.wrongPresents + 1 }))
      const reply = person.deflect[Math.floor(Math.random() * person.deflect.length)]
      say([
        { who: 'N', text: shownAs, key: lineKey++ },
        { who: 'S', text: reply, key: lineKey++ },
      ])
    }
  }

  const showEvidence = () => {
    if (!onTable) return
    audio.click()
    const decisive = onTable.press?.together && !flags.has(pressFlag(person.id, onTable.id))
    if (decisive) setBallot({ step: 0, picks: ['', ''] })
    else setPicking(true)
  }

  const reveal = (picks: [string, string]) => {
    if (!onTable) return
    const key = `${person.id}.${onTable.id}`
    const agree = picks[0] === picks[1]
    // Only the first show of hands counts towards being in sync.
    patch((prog) => (prog.pointed && key in prog.pointed ? {} : { pointed: { ...(prog.pointed ?? {}), [key]: agree } }))
    audio.paper()
    setBallot({ step: 'reveal', picks })
  }

  // Space or Enter moves the conversation on, 1–9 asks a question, Escape closes the drawer or the picker.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && (picking || reading)) {
        e.stopImmediatePropagation()
        setPicking(false)
        setReading(false)
        return
      }
      if (overlay || e.metaKey || e.ctrlKey || e.altKey || document.querySelector('.pause')) return
      const target = e.target instanceof Element ? e.target : null
      if (target?.closest('input, textarea, select')) return
      if ((e.key === ' ' || e.key === 'Enter') && !target?.closest('button')) {
        e.preventDefault()
        advance()
        return
      }
      const n = Number(e.key)
      if (Number.isInteger(n) && n >= 1 && n <= topics.length) ask(topics[n - 1])
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  })

  const who = (w: Said['who']) => (w === 'A' ? a : w === 'B' ? b : w === 'S' ? short : '')
  const tone = (w: Said['who']) => (w === 'A' ? 'var(--p0)' : w === 'B' ? 'var(--p1)' : 'var(--accent)')
  const listening = line.who === 'A' || line.who === 'B'
  const evidence = (id: string) => held.find((e) => e.id === id)

  return (
    <div className="iv" style={{ '--tint': person.portrait.bg } as CSSProperties}>
      <div className="iv-stage">
        <div className={`iv-lamp ${rattled ? 'is-swinging' : ''}`} key={`lamp${rattled}`} aria-hidden="true">
          <i className="iv-cord" />
          <svg className="iv-shade" viewBox="0 0 160 92">
            <defs>
              <linearGradient id="ivEnamel" x1="0" x2="1">
                <stop offset="0" stopColor="#081712" />
                <stop offset="0.32" stopColor="#2c5a47" />
                <stop offset="0.5" stopColor="#1d4535" />
                <stop offset="1" stopColor="#06120d" />
              </linearGradient>
              <radialGradient id="ivBulb">
                <stop offset="0" stopColor="#fffaf0" />
                <stop offset="0.45" stopColor="#ffd690" />
                <stop offset="1" stopColor="#ffb24a" stopOpacity="0" />
              </radialGradient>
            </defs>
            <rect x="72" y="0" width="16" height="16" rx="2" fill="#15110c" />
            <rect x="70" y="12" width="20" height="5" rx="1.5" fill="#8a6a35" />
            <path d="M80 14C52 15 36 42 9 74H151C124 42 108 15 80 14Z" fill="url(#ivEnamel)" />
            <path d="M80 18C60 20 50 38 34 60" fill="none" stroke="#9fd2b8" strokeOpacity="0.22" strokeWidth="3" strokeLinecap="round" />
            <ellipse cx="80" cy="75" rx="72" ry="9" fill="#f6e2b6" />
            <ellipse cx="80" cy="74" rx="72" ry="9" fill="none" stroke="#b08a48" strokeWidth="2.4" />
            <ellipse cx="80" cy="79" rx="26" ry="11" fill="url(#ivBulb)" />
          </svg>
          <svg className="iv-beam" viewBox="0 0 1000 1000" preserveAspectRatio="none">
            <defs>
              <linearGradient id="ivBeam" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#ffd9a0" stopOpacity="0.34" />
                <stop offset="0.5" stopColor="#ffd9a0" stopOpacity="0.1" />
                <stop offset="1" stopColor="#ffd9a0" stopOpacity="0" />
              </linearGradient>
              <filter id="ivSoft" x="-20%" y="-5%" width="140%" height="110%"><feGaussianBlur stdDeviation="16" /></filter>
            </defs>
            <path d="M435 0H565L1000 1000H0Z" fill="url(#ivBeam)" filter="url(#ivSoft)" />
          </svg>
        </div>

        <div className={`iv-sitter ${listening ? 'is-listening' : ''} ${rattled ? 'is-rattled' : ''}`} key={`sit${rattled}`}>
          <Portrait spec={person.portrait} bare />
        </div>

        <div className="iv-table" aria-hidden="true" />

        {shown && (
          <div className={`iv-exhibit ${shown.hit ? 'is-hit' : ''}`} key={shown.n}>
            <span className="iv-exhibit-icon"><Icon id={shown.ev.icon} size={24} /></span>
            <span className="iv-exhibit-name">{shown.ev.name}</span>
          </div>
        )}
      </div>

      <header className="iv-bar">
        <button className="icon-btn" onClick={() => { audio.click(); onClose() }} aria-label="Back to the desk" title="Back to the desk"><Icon id="back" /></button>
        <div className="desk-title">
          <span className="eyebrow">Case {c.number} · Interview</span>
          <h1>{person.name}</h1>
        </div>
        <button className="btn btn-glass iv-log-btn" onClick={() => { audio.paper(); setReading(true) }}>
          <Icon id="testimony" size={18} /> <span>Statement</span>
        </button>
        <button className="icon-btn" onClick={() => { audio.click(); onPause() }} aria-label="Menu" title="Menu (Esc)"><Icon id="menu" /></button>
      </header>

      <div
        className={`iv-say ${line.who === 'N' ? 'is-narration' : ''}`}
        ref={box}
        role="button"
        tabIndex={0}
        aria-label={queue.length > 0 ? 'Continue' : undefined}
        onClick={advance}
        style={{ '--who': tone(line.who) } as CSSProperties}
      >
        {line.who !== 'N' && <span className="iv-say-who">{who(line.who)}</span>}
        <p className="iv-say-text" key={line.key} aria-live="polite">
          <Typed text={fmt(line.text)} speed={12} skip={skip} onDone={() => setTyping(false)} />
        </p>
        {!typing && (queue.length > 0 || beat?.kind === 'aside') && <span className="iv-say-more"><Icon id="arrow" size={18} /></span>}

        {waiting && beat?.kind === 'approach' && (
          <div className="iv-lead" onClick={(e) => e.stopPropagation()}>
            {hardOne === undefined ? (
              <>
                <p>{short} will not just tell you. One of you leans on them, the other plays it kind. Who is the hard one, for the rest of the case?</p>
                <div className="iv-lead-row">
                  {([0, 1] as PlayerIndex[]).map((i) => (
                    <button key={i} className={`iv-lead-btn player-${i}`} onClick={() => { audio.click(); patch(() => ({ hard: i })) }}>{list[i]}</button>
                  ))}
                </div>
              </>
            ) : (
              <>
                <p>Who takes this one? Read {short} first: only one of these will work.</p>
                <div className="iv-lead-row">
                  <button className={`iv-lead-btn player-${hardOne}`} onClick={() => lead(beat.topic, 'hard')}>
                    <b>{list[hardOne]} leans on {short}</b><small>Pressure, no patience</small>
                  </button>
                  <button className={`iv-lead-btn player-${hardOne === 0 ? 1 : 0}`} onClick={() => lead(beat.topic, 'soft')}>
                    <b>{list[hardOne === 0 ? 1 : 0]} goes gently</b><small>Time, and a kind word</small>
                  </button>
                </div>
              </>
            )}
          </div>
        )}
      </div>

      <aside className="iv-notes">
        <p className="iv-role">{person.role}, {person.age}</p>
        {person.bio.map((t, i) => <p key={i} className="iv-bio">{fmt(t)}</p>)}

        <h3>Questions</h3>
        <ol className="iv-questions">
          {topics.map((t, i) => {
            const asked = flags.has(topicFlag(person.id, t.id))
            const broken = flags.has(pressFlag(person.id, t.id))
            const shut = closed.includes(t.id)
            const more = asked && topicIsFresh(person, t, flags)
            const state = broken ? 'is-broken' : asked && !more ? 'is-asked' : ''
            return (
              <li key={t.id}>
                <button className={`iv-q ${state} ${onTable?.id === t.id ? 'is-current' : ''} ${shut ? 'is-shut' : ''}`} onClick={() => ask(t)} disabled={busy || shut}>
                  <span className="goal-box">{asked && !more && <Icon id="check" size={14} />}</span>
                  <span className="iv-q-label">
                    {t.label}
                    {shut && <small>Not today</small>}
                    {!shut && more && <small>There is more here</small>}
                  </span>
                  {broken && <span className="iv-q-lie">lie</span>}
                  {i < 9 && <kbd>{i + 1}</kbd>}
                </button>
              </li>
            )
          })}
        </ol>

        <div className="iv-notes-foot">
          {cracked > 0 && <p className="iv-cracks">{cracked === 1 ? 'One lie broken' : `${cracked} lies broken`}</p>}
          <button className="btn btn-press" disabled={busy || !onTable || held.length === 0} onClick={showEvidence}>
            <Icon id="document" size={18} />
            <span>
              {held.length === 0 ? 'No evidence in the file yet'
                : onTable ? <>Show evidence against <i>“{onTable.label}”</i></>
                : 'Ask something first, then show evidence against it'}
            </span>
          </button>
        </div>
      </aside>

      {picking && onTable && (
        <div className="picker-veil" role="dialog" aria-modal="true" aria-label="Show evidence" onMouseDown={(e) => e.target === e.currentTarget && setPicking(false)}>
          <div className="picker">
            <div className="eyebrow">Against “{onTable.label}”</div>
            <h2>What proves {short} wrong?</h2>
            <p className="fine">A wrong guess costs a little score, and a little dignity.</p>
            <div className="picker-grid">
              {held.map((e) => <EvidenceCard key={e.id} ev={e} compact onClick={() => present(e)} />)}
            </div>
            <button className="btn btn-ghost" onClick={() => setPicking(false)}>Never mind</button>
          </div>
        </div>
      )}

      {confiding?.aside && (
        <Handoff player={confiding.aside.to} title={`${short}, in private`} doneLabel={`Call ${list[confiding.aside.to === 0 ? 1 : 0]} back`} onDone={() => confided(confiding)}>
          <div className="aside">
            <Lines lines={confiding.aside.lines} who={who} fmt={fmt} />
            <p className="aside-foot">This stays in your notebook. What {list[confiding.aside.to === 0 ? 1 : 0]} learns of it is up to you.</p>
          </div>
        </Handoff>
      )}

      {ballot && onTable && ballot.step !== 'reveal' && (
        <Handoff
          key={ballot.step}
          player={ballot.step}
          title="Point at the proof"
          doneLabel="Seal my choice"
          onDone={() => {
            if (ballot.step === 'reveal' || !ballot.picks[ballot.step]) return
            if (ballot.step === 0) setBallot({ step: 1, picks: ballot.picks })
            else reveal(ballot.picks)
          }}
        >
          <div className="ballot">
            <h3>Against “{onTable.label}”: what proves {short} wrong?</h3>
            <p className="fine">This is the one that could break the case. Choose without a word to {list[ballot.step === 0 ? 1 : 0]}.</p>
            <div className="picker-grid">
              {held.map((e) => (
                <EvidenceCard
                  key={e.id}
                  ev={e}
                  compact
                  selected={ballot.picks[ballot.step as PlayerIndex] === e.id}
                  onClick={() => {
                    audio.click()
                    const picks: [string, string] = [...ballot.picks]
                    picks[ballot.step as PlayerIndex] = e.id
                    setBallot({ step: ballot.step, picks })
                  }}
                />
              ))}
            </div>
            {!ballot.picks[ballot.step] && <p className="fine">Choose one to seal it.</p>}
          </div>
        </Handoff>
      )}

      {ballot?.step === 'reveal' && onTable && (
        <div className="picker-veil" role="dialog" aria-modal="true" aria-label="Your choices">
          <div className="picker pointed">
            <div className="eyebrow">Against “{onTable.label}”</div>
            <h2>{ballot.picks[0] === ballot.picks[1] ? 'You both pointed at the same thing.' : 'You pointed at different things.'}</h2>
            <div className="pointed-pair">
              {([0, 1] as PlayerIndex[]).map((i) => {
                const ev = evidence(ballot.picks[i])
                return (
                  <div key={i} className={`pointed-side player-${i}`}>
                    <span className="pointed-name">{list[i]}</span>
                    {ev && <EvidenceCard ev={ev} compact onClick={() => present(ev)} />}
                  </div>
                )
              })}
            </div>
            {ballot.picks[0] === ballot.picks[1] ? (
              <button className="btn btn-primary" onClick={() => { const ev = evidence(ballot.picks[0]); if (ev) present(ev) }}>Put it on the table</button>
            ) : (
              <>
                <p className="fine">Talk it over. Then put one of them on the table, together.</p>
                <div className="pointed-choose">
                  {[...new Set(ballot.picks)].map((id) => {
                    const ev = evidence(id)
                    return ev && <button key={id} className="btn btn-glass" onClick={() => present(ev)}>{ev.name}</button>
                  })}
                  <button className="btn btn-ghost" onClick={() => { setBallot(null); setPicking(true) }}>Something else</button>
                </div>
              </>
            )}
          </div>
        </div>
      )}

      {reading && (
        <div className="iv-log-veil" role="dialog" aria-modal="true" aria-label="Statement" onMouseDown={(e) => e.target === e.currentTarget && setReading(false)}>
          <section className="iv-log">
            <button className="modal-close" onClick={() => setReading(false)} aria-label="Close"><Icon id="close" /></button>
            <h2>Statement of {person.name}</h2>
            <p className="iv-log-meta">Taken by {a} and {b}</p>
            <Lines lines={[`S: ${person.greeting}`]} who={who} fmt={fmt} />
            {record.map((t) => (
              <section key={t.id} className="iv-log-topic">
                <h3>{t.label}</h3>
                <Lines lines={t.lines} who={who} fmt={fmt} />
                {t.aside && flags.has(asideFlag(person.id, t.id)) && (
                  <p className="iv-log-aside">{fmt(`Then a word to {${t.aside.to === 0 ? 'A' : 'B'}} alone, not taken down here. Ask {${t.aside.to === 0 ? 'A' : 'B'}}.`)}</p>
                )}
                {t.approach && hardOne !== undefined && flags.has(approachFlag(person.id, t.id)) && (
                  <Lines lines={castApproach(t.approach[t.approach.works], hardOne)} who={who} fmt={fmt} />
                )}
                {t.press && flags.has(pressFlag(person.id, t.id)) && (
                  <Lines lines={[`N: You put it on the table: ${evidenceName(t.press.evidence)}.`, ...t.press.lines]} who={who} fmt={fmt} />
                )}
              </section>
            ))}
            {record.length === 0 && <p className="iv-log-empty">Nothing else on the record yet. Ask them something from the notebook.</p>}
          </section>
        </div>
      )}
    </div>
  )
}

export function Lines({ lines, who, fmt }: { lines: string[]; who: (w: Said['who']) => string; fmt: (t: string) => string }) {
  return (
    <ol className="iv-log-lines">
      {lines.map((l, i) => {
        const w = l[0] as Said['who']
        return (
          <li key={i} className={`iv-log-${w}`}>
            {w !== 'N' && <b>{who(w)}:</b>} {fmt(l.slice(3))}
          </li>
        )
      })}
    </ol>
  )
}
