import { useMemo, useState } from 'react'
import type { CipherPuzzle, DialPuzzle, OrderPuzzle, PlayerIndex, Puzzle, Secret } from '../engine/types'
import { checkPuzzle } from '../engine/logic'
import { ALPHABET, encipher, keyedAlphabet, normalize } from '../engine/cipher'
import { useGame, useNames } from '../engine/store'
import { audio } from '../engine/audio'
import { Doc, Exhibit, Handoff, Icon, Modal } from '../ui/kit'

interface Props {
  puzzle: Puzzle
  onSolved: () => void
  onClose: () => void
}

export function PuzzleModal({ puzzle, onSolved, onClose }: Props) {
  const patch = useGame((s) => s.patch)
  const { fmt, list } = useNames()
  const [hints, setHints] = useState(0)
  const [peek, setPeek] = useState<PlayerIndex | null>(null)
  const [seen, setSeen] = useState<[boolean, boolean]>([false, false])
  const [shake, setShake] = useState(0)
  const [solved, setSolved] = useState(false)

  const attempt = (value: string | string[]) => {
    if (checkPuzzle(puzzle, value)) {
      audio.unlock()
      setSolved(true)
    } else {
      audio.wrong()
      setShake((n) => n + 1)
      patch((p) => ({ wrongAnswers: p.wrongAnswers + 1 }))
    }
  }

  const takeHint = () => {
    if (hints >= 3) return
    audio.click()
    setHints(hints + 1)
    patch((p) => ({ hints: p.hints + 1 }))
  }

  if (peek !== null && puzzle.secrets) {
    const secret = puzzle.secrets[peek]
    return (
      <Handoff player={peek} title={secret.title} onDone={() => { setSeen((s) => (peek === 0 ? [true, s[1]] : [s[0], true])); setPeek(null) }}>
        <SecretView secret={secret} />
      </Handoff>
    )
  }

  return (
    <Modal onClose={solved ? undefined : onClose} wide label={puzzle.title}>
      <div className="puzzle">
        <div className="eyebrow"><Icon id="lock" size={15} /> {solved ? 'Solved' : 'Puzzle'}</div>
        <h2>{puzzle.title}</h2>

        {solved ? (
          <div className="puzzle-success">
            {puzzle.success.map((s, i) => <p key={i}>{fmt(s)}</p>)}
            <button className="btn btn-primary" onClick={() => { audio.click(); onSolved() }}>Continue</button>
          </div>
        ) : (
          <>
            <div className="puzzle-prompt">{puzzle.prompt.map((s, i) => <p key={i}>{fmt(s)}</p>)}</div>

            {puzzle.secrets && (
              <div className="secret-row">
                {puzzle.secrets.map((s, i) => (
                  <button key={i} className={`secret-btn player-${i} ${seen[i] ? 'is-seen' : ''}`} onClick={() => { audio.click(); setPeek(i as PlayerIndex) }}>
                    <Icon id="eye" size={20} />
                    <span>
                      <b>{list[i]} only</b>
                      <small>{s.title}{seen[i] ? ' · look again' : ''}</small>
                    </span>
                  </button>
                ))}
              </div>
            )}

            {puzzle.kind !== 'cipher' && puzzle.doc && <div className="puzzle-doc"><Doc doc={puzzle.doc} /></div>}
            {puzzle.kind !== 'cipher' && puzzle.exhibit && <div className="puzzle-doc"><Exhibit name={puzzle.exhibit} /></div>}

            <div className={`puzzle-input ${shake ? 'do-shake' : ''}`} key={shake}>
              {puzzle.kind === 'code' && <CodeInput placeholder={puzzle.placeholder} onSubmit={attempt} />}
              {puzzle.kind === 'dial' && <DialInput puzzle={puzzle} onSubmit={attempt} />}
              {puzzle.kind === 'order' && <OrderInput puzzle={puzzle} onSubmit={attempt} />}
              {puzzle.kind === 'choice' && (
                <ChoiceInput options={puzzle.options.map((o) => ({ id: o.id, text: fmt(o.text) }))} onSubmit={attempt} />
              )}
              {puzzle.kind === 'cipher' && <CipherInput puzzle={puzzle} onSubmit={attempt} onMiss={() => { audio.wrong(); setShake((n) => n + 1); patch((p) => ({ wrongAnswers: p.wrongAnswers + 1 })) }} />}
            </div>

            <div className="hints">
              {puzzle.hints.slice(0, hints).map((h, i) => (
                <p key={i} className="hint"><b>Hint {i + 1}.</b> {fmt(h)}</p>
              ))}
              {hints < 3 && (
                <button className="btn btn-ghost btn-sm" onClick={takeHint}>
                  <Icon id="insight" size={16} /> {hints === 0 ? 'Stuck? Take a hint' : 'Another hint'} <small>({3 - hints} left · costs a little score)</small>
                </button>
              )}
            </div>
          </>
        )}
      </div>
    </Modal>
  )
}

export function SecretView({ secret }: { secret: Secret }) {
  const { fmt } = useNames()
  return (
    <div className="secret-view">
      {secret.text?.map((t, i) => <p key={i}>{fmt(t)}</p>)}
      {secret.doc && <Doc doc={secret.doc} />}
      {secret.exhibit && <Exhibit name={secret.exhibit} />}
    </div>
  )
}

function CodeInput({ placeholder, onSubmit }: { placeholder: string; onSubmit: (v: string) => void }) {
  const [value, setValue] = useState('')
  return (
    <form className="code-input" onSubmit={(e) => { e.preventDefault(); if (value.trim()) onSubmit(value) }}>
      <input value={value} onChange={(e) => setValue(e.target.value)} placeholder={placeholder} autoFocus aria-label="Your answer" />
      <button className="btn btn-primary" type="submit" disabled={!value.trim()}>Try it</button>
    </form>
  )
}

const WHEELS = { digits: '0123456789', letters: ALPHABET, notes: 'ABCDEFG' }

function DialInput({ puzzle, onSubmit }: { puzzle: DialPuzzle; onSubmit: (v: string) => void }) {
  const symbols = WHEELS[puzzle.alphabet]
  const [idx, setIdx] = useState<number[]>(() => Array(puzzle.solution.length).fill(0))
  const turn = (i: number, by: number) => {
    audio.type()
    setIdx((cur) => cur.map((v, j) => (j === i ? (v + by + symbols.length) % symbols.length : v)))
  }
  return (
    <div className="dial-input">
      <div className="dials">
        {idx.map((v, i) => (
          <div className="dial" key={i}>
            <button onClick={() => turn(i, 1)} aria-label={`Wheel ${i + 1} up`}>▲</button>
            <div
              className="dial-face"
              tabIndex={0}
              role="spinbutton"
              aria-label={`Wheel ${i + 1}`}
              aria-valuetext={symbols[v]}
              onKeyDown={(e) => {
                if (e.key === 'ArrowUp') turn(i, 1)
                if (e.key === 'ArrowDown') turn(i, -1)
                const at = symbols.indexOf(e.key.toUpperCase())
                if (at >= 0) setIdx((cur) => cur.map((x, j) => (j === i ? at : x)))
              }}
            >
              <span className="dial-ghost">{symbols[(v + 1) % symbols.length]}</span>
              <span className="dial-value">{symbols[v]}</span>
              <span className="dial-ghost">{symbols[(v - 1 + symbols.length) % symbols.length]}</span>
            </div>
            <button onClick={() => turn(i, -1)} aria-label={`Wheel ${i + 1} down`}>▼</button>
          </div>
        ))}
      </div>
      <button className="btn btn-primary" onClick={() => onSubmit(idx.map((v) => symbols[v]).join(''))}>Try the lock</button>
    </div>
  )
}

function OrderInput({ puzzle, onSubmit }: { puzzle: OrderPuzzle; onSubmit: (v: string[]) => void }) {
  const initial = useMemo(() => {
    // A fixed scramble, so the list never starts solved and looks the same on every visit.
    const ids = puzzle.items.map((it) => it.id)
    const scrambled = ids.filter((_, i) => i % 2 === 1).concat(ids.filter((_, i) => i % 2 === 0).reverse())
    return scrambled.join('|') === puzzle.order.join('|') ? scrambled.reverse() : scrambled
  }, [puzzle])
  const [order, setOrder] = useState(initial)
  const move = (i: number, by: number) => {
    const j = i + by
    if (j < 0 || j >= order.length) return
    audio.paper()
    setOrder((cur) => {
      const next = [...cur]
      ;[next[i], next[j]] = [next[j], next[i]]
      return next
    })
  }
  const { fmt } = useNames()
  return (
    <div className="order-input">
      <ol>
        {order.map((id, i) => (
          <li key={id}>
            <span className="order-n">{i + 1}</span>
            <span className="order-text">{fmt(puzzle.items.find((it) => it.id === id)!.text)}</span>
            <span className="order-move">
              <button onClick={() => move(i, -1)} disabled={i === 0} aria-label="Move earlier">▲</button>
              <button onClick={() => move(i, 1)} disabled={i === order.length - 1} aria-label="Move later">▼</button>
            </span>
          </li>
        ))}
      </ol>
      <button className="btn btn-primary" onClick={() => onSubmit(order)}>That is how it happened</button>
    </div>
  )
}

function ChoiceInput({ options, onSubmit }: { options: { id: string; text: string }[]; onSubmit: (v: string) => void }) {
  const [pick, setPick] = useState<string | null>(null)
  return (
    <div className="choice-input">
      {options.map((o) => (
        <button key={o.id} className={`choice ${pick === o.id ? 'is-picked' : ''}`} onClick={() => { audio.click(); setPick(o.id) }}>{o.text}</button>
      ))}
      <button className="btn btn-primary" disabled={!pick} onClick={() => pick && onSubmit(pick)}>We are sure</button>
    </div>
  )
}

function CipherInput({ puzzle, onSubmit, onMiss }: { puzzle: CipherPuzzle; onSubmit: (v: string) => void; onMiss: () => void }) {
  const [key, setKey] = useState('')
  const [unlocked, setUnlocked] = useState(false)
  const [answer, setAnswer] = useState('')
  const keyed = keyedAlphabet(puzzle.keyword)

  const tryKey = (e: React.FormEvent) => {
    e.preventDefault()
    if (normalize(key) === normalize(puzzle.keyword)) {
      audio.insight()
      setUnlocked(true)
    } else onMiss()
  }

  return (
    <div className="cipher">
      <div className="cipher-page">
        {puzzle.solvedLines.map((line, i) => (
          <div className="cipher-line" key={i}>
            <span className="cipher-text">{encipher(line, puzzle.keyword)}</span>
            {unlocked && <span className="cipher-plain" style={{ animationDelay: `${i * 0.5}s` }}>{line}</span>}
          </div>
        ))}
        <div className="cipher-line is-fresh">
          <span className="cipher-text">{encipher(puzzle.finalLine, puzzle.keyword)}</span>
          <span className="cipher-note">written later, in a darker pencil</span>
        </div>
      </div>

      {!unlocked ? (
        <form className="code-input" onSubmit={tryKey}>
          <input value={key} onChange={(e) => setKey(e.target.value)} placeholder="The key…" autoFocus aria-label="Cipher key" />
          <button className="btn btn-primary" type="submit" disabled={!key.trim()}>Try the key</button>
        </form>
      ) : (
        <>
          <div className="cipher-table" aria-label="Cipher alphabet">
            <div className="cipher-row"><b>written</b>{keyed.split('').map((ch, i) => <span key={i}>{ch}</span>)}</div>
            <div className="cipher-row is-plain"><b>means</b>{ALPHABET.split('').map((ch, i) => <span key={i}>{ch}</span>)}</div>
          </div>
          <p className="cipher-ask">The old lines read themselves now. The last one is yours: decode it with the table, and type what it says.</p>
          <form className="code-input" onSubmit={(e) => { e.preventDefault(); if (answer.trim()) onSubmit(answer) }}>
            <input value={answer} onChange={(e) => setAnswer(e.target.value)} placeholder="The last line says…" autoFocus aria-label="Decoded line" />
            <button className="btn btn-primary" type="submit" disabled={!answer.trim()}>That is the message</button>
          </form>
        </>
      )}
    </div>
  )
}
