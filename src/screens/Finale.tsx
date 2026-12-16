import { useEffect, useState } from 'react'
import type { CaseFile, PlayerIndex } from '../engine/types'
import { endingFor, scoreCase, syncTally } from '../engine/logic'
import { useGame, useNames } from '../engine/store'
import { audio } from '../engine/audio'
import { ShaderBackdrop } from '../gfx/ShaderBackdrop'
import { Handoff, Icon } from '../ui/kit'
import { useCaseCtx } from './common'

function Stage({ c, children, dim = 0.5 }: { c: CaseFile; children: React.ReactNode; dim?: number }) {
  return (
    <div className="finale">
      <ShaderBackdrop mode={c.theme.shader} colorA={c.theme.accent2} colorB={c.theme.accent} dim={dim} />
      <div className="finale-inner">{children}</div>
    </div>
  )
}

/* ---------- the accusation ---------- */

export function Accusation({ c }: { c: CaseFile }) {
  const { p } = useCaseCtx(c)
  const patch = useGame((s) => s.patch)
  const { fmt } = useNames()
  const [i, setI] = useState(0)
  const [answers, setAnswers] = useState<Record<string, string>>(p.accusation)
  const q = c.finale.questions[i]
  const last = i === c.finale.questions.length - 1

  useEffect(() => { audio.setAmbience('room') }, [])

  return (
    <Stage c={c} dim={0.35}>
      <div className="eyebrow">The accusation · {i + 1} of {c.finale.questions.length}</div>
      <h1>{fmt(q.prompt)}</h1>
      <p className="lede">Agree on one answer between you. There is no taking it back once it is sealed.</p>
      <div className="accuse-options">
        {q.options.map((o) => (
          <button key={o.id} className={`choice ${answers[q.id] === o.id ? 'is-picked' : ''}`} onClick={() => { audio.click(); setAnswers({ ...answers, [q.id]: o.id }) }}>
            {fmt(o.label)}
          </button>
        ))}
      </div>
      <div className="finale-nav">
        <button className="btn btn-ghost" onClick={() => (i === 0 ? patch(() => ({ stage: 'investigate' })) : setI(i - 1))}>
          {i === 0 ? 'Not yet. Back to the desk' : 'Previous'}
        </button>
        <button
          className="btn btn-primary btn-lg"
          disabled={!answers[q.id]}
          onClick={() => {
            if (!last) { audio.click(); setI(i + 1); return }
            audio.verdict()
            patch(() => ({ accusation: answers, stage: 'truth' }))
          }}
        >
          {last ? 'Seal the accusation' : 'Next'}
        </button>
      </div>
    </Stage>
  )
}

/* ---------- what really happened ---------- */

export function Truth({ c }: { c: CaseFile }) {
  const { p } = useCaseCtx(c)
  const patch = useGame((s) => s.patch)
  const { fmt } = useNames()
  const ending = endingFor(c, p)
  const { correct, total } = scoreCase(c, p)

  return (
    <Stage c={c}>
      <div className="eyebrow">{correct} of {total} right</div>
      <h1>{ending === 'solved' ? 'Case solved.' : ending === 'partial' ? 'Close. Very close.' : 'The house kept its secret.'}</h1>
      {c.finale.endings[ending].map((t, i) => <p key={i} className="lede">{fmt(t)}</p>)}

      <div className="verdict-list">
        {c.finale.questions.map((q) => {
          const right = p.accusation[q.id] === q.answer
          return (
            <div key={q.id} className={`verdict-row ${right ? 'is-right' : 'is-wrong'}`}>
              <span className="verdict-mark"><Icon id={right ? 'check' : 'close'} size={18} /></span>
              <div>
                <h3>{fmt(q.prompt)}</h3>
                {!right && <p className="verdict-yours">You said: {fmt(q.options.find((o) => o.id === p.accusation[q.id])?.label ?? '—')}</p>}
                <p className="verdict-answer">{fmt(q.options.find((o) => o.id === q.answer)!.label)}</p>
                <p className="fine">{fmt(q.explain)}</p>
              </div>
            </div>
          )
        })}
      </div>

      <div className="truth">
        <div className="eyebrow">What really happened</div>
        {c.finale.truth.map((t, i) => <p key={i}>{fmt(t)}</p>)}
      </div>

      <div className="finale-nav">
        <span />
        <button className="btn btn-primary btn-lg" onClick={() => { audio.heartbeat(); patch(() => ({ stage: 'verdict' })) }}>One decision left</button>
      </div>
    </Stage>
  )
}

/* ---------- the choice the two of them must agree on ---------- */

export function Verdict({ c }: { c: CaseFile }) {
  const { p } = useCaseCtx(c)
  const patch = useGame((s) => s.patch)
  const { fmt, list } = useNames()
  const [step, setStep] = useState<'intro' | 0 | 1 | 'hung' | 'done'>(p.verdict ? 'done' : 'intro')
  const [votes, setVotes] = useState<[string, string]>(['', ''])
  const v = c.finale.verdict
  const label = (id: string) => v.options.find((o) => o.id === id)?.label ?? ''

  if (step === 'intro' || step === 'hung') {
    return (
      <Stage c={c} dim={0.3}>
        <div className="eyebrow">{step === 'hung' ? 'A hung jury' : 'The verdict'}</div>
        <h1>{step === 'hung' ? 'You do not agree.' : 'What is the truth for?'}</h1>
        {step === 'hung' ? (
          <>
            <p className="lede">{list[0]} chose “{label(votes[0])}”. {list[1]} chose “{label(votes[1])}”.</p>
            <p className="lede">Neither of you is wrong. But there is only one case file, and it needs both your names on it. Talk. Then vote again.</p>
          </>
        ) : (
          v.prompt.map((t, i) => <p key={i} className="lede">{fmt(t)}</p>)
        )}
        <div className="verdict-options">
          {v.options.map((o) => (
            <div key={o.id} className="verdict-option">
              <h3>{o.label}</h3>
              <p>{fmt(o.desc)}</p>
            </div>
          ))}
        </div>
        <div className="finale-nav">
          <span />
          <button className="btn btn-primary btn-lg" onClick={() => { audio.click(); setVotes(['', '']); setStep(0) }}>
            {step === 'hung' ? 'Vote again' : `${list[0]} votes first`}
          </button>
        </div>
      </Stage>
    )
  }

  if (step === 0 || step === 1) {
    const me = step as PlayerIndex
    const cast = (id: string) => {
      audio.click()
      setVotes((cur) => (me === 0 ? [id, cur[1]] : [cur[0], id]))
    }
    return (
      <Handoff
        key={me}
        player={me}
        title="Your verdict"
        doneLabel="Seal my vote"
        onDone={() => {
          if (!votes[me]) return
          if (me === 0) { setStep(1); return }
          if (votes[0] === votes[1]) {
            audio.verdict()
            patch(() => ({ verdict: votes[0] }))
            setStep('done')
          } else {
            audio.heartbeat()
            patch((prog) => ({ hungJuries: prog.hungJuries + 1 }))
            setStep('hung')
          }
        }}
      >
        <div className="ballot">
          <h3>What should happen now?</h3>
          <div className="ballot-options is-stacked">
            {v.options.map((o) => (
              <button key={o.id} className={`choice ${votes[me] === o.id ? 'is-picked' : ''}`} onClick={() => cast(o.id)}>
                <b>{o.label}</b>
                <small>{fmt(o.desc)}</small>
              </button>
            ))}
          </div>
        </div>
      </Handoff>
    )
  }

  const chosen = v.options.find((o) => o.id === p.verdict) ?? v.options[0]
  return (
    <Stage c={c}>
      <div className="eyebrow">{p.hungJuries === 0 ? 'Unanimous, first time' : `Agreed, after ${p.hungJuries} hung ${p.hungJuries === 1 ? 'jury' : 'juries'}`}</div>
      <h1>{chosen.label}</h1>
      <div className="truth epilogue">
        {chosen.epilogue.map((t, i) => <p key={i}>{fmt(t)}</p>)}
      </div>
      <div className="finale-nav">
        <span />
        <button className="btn btn-primary btn-lg" onClick={() => { audio.paper(); patch(() => ({ stage: 'debrief' })) }}>How much of that was real?</button>
      </div>
    </Stage>
  )
}

/* ---------- real or invented ---------- */

export function Debrief({ c }: { c: CaseFile }) {
  const { p } = useCaseCtx(c)
  const patch = useGame((s) => s.patch)
  const [i, setI] = useState(() => Math.min(Object.keys(p.factVotes).length, c.facts.length - 1))
  const fact = c.facts[i]
  const voted = fact.id in p.factVotes
  const right = voted && p.factVotes[fact.id] === fact.real
  const tally = c.facts.filter((f) => p.factVotes[f.id] === f.real).length
  const last = i === c.facts.length - 1

  const vote = (real: boolean) => {
    if (real === fact.real) audio.found()
    else audio.wrong()
    patch((prog) => ({ factVotes: { ...prog.factVotes, [fact.id]: real } }))
  }

  return (
    <Stage c={c}>
      <div className="eyebrow">The debrief · {i + 1} of {c.facts.length}</div>
      <h1>Real, or invented?</h1>
      <p className="lede">This story was built on {c.inspiredBy}. Some of what you just lived through actually happened. Decide together.</p>

      <div className={`fact-card ${voted ? (fact.real ? 'is-real' : 'is-fake') : ''}`} key={fact.id}>
        <p className="fact-claim">{fact.claim}</p>
        {!voted ? (
          <div className="fact-buttons">
            <button className="btn btn-real" onClick={() => vote(true)}>It really happened</button>
            <button className="btn btn-fake" onClick={() => vote(false)}>We made it up</button>
          </div>
        ) : (
          <div className="fact-reveal">
            <div className="fact-stamp">{fact.real ? 'Real' : 'Invented'}</div>
            <p className="fact-result">{right ? 'You called it.' : 'It fooled you.'}</p>
            <p>{fact.explain}</p>
          </div>
        )}
      </div>

      <div className="finale-nav">
        <span className="fine">{tally} right so far</span>
        <button
          className="btn btn-primary btn-lg"
          disabled={!voted}
          onClick={() => {
            audio.click()
            if (!last) setI(i + 1)
            else patch((prog) => ({ stage: 'report', finishedAt: prog.finishedAt ?? Date.now() }))
          }}
        >
          {last ? 'See your report' : 'Next'}
        </button>
      </div>
    </Stage>
  )
}

/* ---------- the partnership report ---------- */

export function Report({ c }: { c: CaseFile }) {
  const { p } = useCaseCtx(c)
  const go = useGame((s) => s.go)
  const { list } = useNames()
  const s = scoreCase(c, p)
  const sync = syncTally(p)
  const facts = c.facts.filter((f) => p.factVotes[f.id] === f.real).length
  const minutes = Math.max(1, Math.round(((p.finishedAt ?? Date.now()) - p.startedAt) / 60000))
  const readA = p.polls.filter((poll) => poll.guesses[0] === poll.picks[1]).length
  const readB = p.polls.filter((poll) => poll.guesses[1] === poll.picks[0]).length
  const reader = readA === readB ? null : readA > readB ? 0 : 1
  const verdict = c.finale.verdict.options.find((o) => o.id === p.verdict)

  useEffect(() => { audio.insight() }, [])

  return (
    <Stage c={c}>
      <div className="eyebrow">Case {c.number} · {c.title} · closed</div>
      <div className="report-rank">
        <div className="score-ring" style={{ '--pct': s.score } as React.CSSProperties}><b>{s.score}</b><span>of 100</span></div>
        <div>
          <h1>{s.rank}</h1>
          <p className="lede">{list[0]} &amp; {list[1]}. {s.rankLine}</p>
        </div>
      </div>

      <div className="report-grid">
        <div className="report-tile"><b>{s.correct}/{s.total}</b><span>of the accusation right</span></div>
        <div className="report-tile"><b>{sync.possible ? `${sync.earned}/${sync.possible}` : '—'}</b><span>in sync on the ballots</span></div>
        <div className="report-tile"><b>{p.hints}</b><span>{p.hints === 1 ? 'hint taken' : 'hints taken'}</span></div>
        <div className="report-tile"><b>{p.wrongPresents + p.wrongLinks + p.wrongAnswers}</b><span>wrong turns</span></div>
        <div className="report-tile"><b>{facts}/{c.facts.length}</b><span>real-or-invented calls</span></div>
        <div className="report-tile"><b>{minutes < 600 ? `${minutes} min` : '—'}</b><span>on the case</span></div>
      </div>

      <div className="truth">
        <div className="eyebrow">As partners</div>
        {p.polls.length > 0 && (
          <p>
            {reader === null
              ? 'You read each other equally well. Nobody gets to be smug.'
              : `${list[reader]} is the mind-reader of the two: ${Math.max(readA, readB)} of ${p.polls.length} ballots called exactly.`}
          </p>
        )}
        {Object.keys(p.pointed ?? {}).length > 0 && (
          <p>
            {Object.values(p.pointed ?? {}).every(Boolean)
              ? 'At the moment that broke the case, you both pointed at the same piece of evidence without a word.'
              : 'At the moment that broke the case, you pointed at different things and had to talk your way to one.'}
          </p>
        )}
        <p>
          {p.hungJuries === 0
            ? 'When it came to the verdict, you chose the same thing without a word between you.'
            : `It took ${p.hungJuries + 1} votes to agree on a verdict. The argument was the point.`}
          {verdict && ` You chose: ${verdict.label.toLowerCase()}.`}
        </p>
      </div>

      <div className="finale-nav">
        <span />
        <button className="btn btn-primary btn-lg" onClick={() => { audio.click(); audio.setAmbience('menu'); go('cases') }}>Back to the cabinet</button>
      </div>
    </Stage>
  )
}
