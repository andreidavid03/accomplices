import { useState } from 'react'
import type { CaseFile, Moment, PlayerIndex } from '../engine/types'
import { visiblePeople } from '../engine/logic'
import { useGame, useNames } from '../engine/store'
import { audio } from '../engine/audio'
import { Portrait } from '../gfx/Portrait'
import { Handoff, Icon } from '../ui/kit'

interface Option {
  id: string
  label: string
  personId?: string
}

/** The pause between chapters: a question to talk over, or a secret ballot. */
export function MomentFlow({ c, moment, flags, onDone }: { c: CaseFile; moment: Moment; flags: ReadonlySet<string>; onDone: () => void }) {
  const { fmt } = useNames()

  if (moment.kind === 'fireside') {
    return (
      <div className="moment">
        <div className="moment-card fireside">
          <div className="moment-icon"><Icon id="heart" size={28} /></div>
          <div className="eyebrow">Fireside · just for the two of you</div>
          <h2>{fmt(moment.prompt)}</h2>
          {moment.follow && <p className="lede">{fmt(moment.follow)}</p>}
          <p className="fine">No score here. Take as long as you like.</p>
          <button className="btn btn-primary" onClick={() => { audio.click(); onDone() }}>Back to the case</button>
        </div>
      </div>
    )
  }

  const options: Option[] =
    moment.options === 'suspects'
      ? visiblePeople(c, flags).filter((p) => p.suspect).map((p) => ({ id: p.id, label: p.name, personId: p.id }))
      : moment.options

  return <Poll c={c} id={moment.id} prompt={fmt(moment.prompt)} options={options} onDone={onDone} />
}

function Poll({ c, id, prompt, options, onDone }: { c: CaseFile; id: string; prompt: string; options: Option[]; onDone: () => void }) {
  const { list } = useNames()
  const recordPoll = useGame((s) => s.recordPoll)
  const [step, setStep] = useState<'intro' | 0 | 1 | 'reveal'>('intro')
  const [picks, setPicks] = useState<[string, string]>(['', ''])
  const [guesses, setGuesses] = useState<[string, string]>(['', ''])

  const label = (optionId: string) => options.find((o) => o.id === optionId)?.label ?? '—'
  const person = (optionId: string) => c.people.find((p) => p.id === options.find((o) => o.id === optionId)?.personId)

  if (step === 'intro') {
    return (
      <div className="moment">
        <div className="moment-card">
          <div className="moment-icon"><Icon id="eye" size={28} /></div>
          <div className="eyebrow">Secret ballot</div>
          <h2>{prompt}</h2>
          <p className="lede">Answer in private, one at a time. Then guess what your partner said. You score for reading each other, not for being right.</p>
          <button className="btn btn-primary" onClick={() => { audio.click(); setStep(0) }}>{list[0]} goes first</button>
        </div>
      </div>
    )
  }

  if (step === 0 || step === 1) {
    const me = step as PlayerIndex
    const other = (me === 0 ? 1 : 0) as PlayerIndex
    const ready = picks[me] && guesses[me]
    const set = (kind: 'pick' | 'guess', value: string) => {
      audio.click()
      const apply = (cur: [string, string]): [string, string] => (me === 0 ? [value, cur[1]] : [cur[0], value])
      if (kind === 'pick') setPicks(apply)
      else setGuesses(apply)
    }
    return (
      <Handoff key={me} player={me} title="Secret ballot" doneLabel="Seal my answer" onDone={() => { if (ready) setStep(me === 0 ? 1 : 'reveal') }}>
        <div className="ballot">
          <h3>{prompt}</h3>
          <div className="ballot-options">
            {options.map((o) => (
              <button key={o.id} className={`choice ${picks[me] === o.id ? 'is-picked' : ''}`} onClick={() => set('pick', o.id)}>{o.label}</button>
            ))}
          </div>
          <h3>And what will {list[other]} say?</h3>
          <div className="ballot-options">
            {options.map((o) => (
              <button key={o.id} className={`choice ${guesses[me] === o.id ? 'is-picked' : ''}`} onClick={() => set('guess', o.id)}>{o.label}</button>
            ))}
          </div>
          {!ready && <p className="fine">Choose one of each to seal your ballot.</p>}
        </div>
      </Handoff>
    )
  }

  const readA = guesses[0] === picks[1]
  const readB = guesses[1] === picks[0]
  const agree = picks[0] === picks[1]
  const points = Number(readA) + Number(readB) + Number(agree)

  return (
    <div className="moment">
      <div className="moment-card reveal">
        <div className="eyebrow">The ballots are open</div>
        <h2>{prompt}</h2>
        <div className="reveal-pair">
          {([0, 1] as PlayerIndex[]).map((i) => {
            const who = person(picks[i])
            const read = i === 0 ? readB : readA
            return (
              <div key={i} className={`reveal-side player-${i}`}>
                <div className="reveal-name">{list[i]} said</div>
                {who && <div className="reveal-portrait"><Portrait spec={who.portrait} /></div>}
                <div className="reveal-pick">{label(picks[i])}</div>
                <div className={`reveal-read ${read ? 'is-hit' : ''}`}>
                  {read ? `${list[i === 0 ? 1 : 0]} saw it coming` : `${list[i === 0 ? 1 : 0]} guessed ${label(guesses[i === 0 ? 1 : 0])}`}
                </div>
              </div>
            )
          })}
        </div>
        <p className="sync-line">
          {agree ? 'You are of one mind. ' : 'You disagree, which is half the fun. '}
          <b>+{points} in sync</b>
        </p>
        <button
          className="btn btn-primary"
          onClick={() => {
            audio.click()
            recordPoll({ id, picks, guesses })
            onDone()
          }}
        >
          Back to the case
        </button>
      </div>
    </div>
  )
}
