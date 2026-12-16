import type { CaseFile, Flag, PlayerIndex, Puzzle, Secret } from '../engine/types'
import { asideFlag, openDossiers, shortName } from '../engine/logic'
import { useNames } from '../engine/store'
import { Handoff } from '../ui/kit'
import { Lines } from './Interrogation'
import { SecretView } from './PuzzleModal'

interface Confidence { id: string; name: string; short: string; topic: string; lines: string[] }

/** What one partner holds that the other has never seen: their half of each file, and what was said to them alone. */
export function privateItems(c: CaseFile, flags: ReadonlySet<Flag>, player: PlayerIndex) {
  const files: { puzzle: Puzzle; secret: Secret }[] = openDossiers(c, flags)
    .flatMap((pz) => (pz.secrets ? [{ puzzle: pz, secret: pz.secrets[player] }] : []))
  const confidences: Confidence[] = c.people.flatMap((person) =>
    person.topics
      .filter((t) => t.aside?.to === player && flags.has(asideFlag(person.id, t.id)))
      .map((t) => ({ id: `${person.id}.${t.id}`, name: person.name, short: person.short ?? shortName(person.name), topic: t.label, lines: t.aside!.lines })),
  )
  return { files, confidences, count: files.length + confidences.length }
}

export function PrivateNotebook({ c, flags, player, onClose }: { c: CaseFile; flags: ReadonlySet<Flag>; player: PlayerIndex; onClose: () => void }) {
  const { list, fmt } = useNames()
  const { files, confidences, count } = privateItems(c, flags, player)
  const speaker = (short: string) => (w: string) => (w === 'A' ? list[0] : w === 'B' ? list[1] : w === 'S' ? short : '')

  return (
    <Handoff player={player} title={`${list[player]}'s notebook`} doneLabel="Close it" onDone={onClose}>
      <div className="private-notes">
        {count === 0 && <p className="private-empty">Nothing private yet. Files arrive as chapters begin; some people will only talk to one of you.</p>}
        {files.map(({ puzzle, secret }) => (
          <section key={puzzle.id} className="private-item">
            <h3>{secret.title}</h3>
            <SecretView secret={secret} />
          </section>
        ))}
        {confidences.map((x) => (
          <section key={x.id} className="private-item">
            <h3>{x.name}, in private</h3>
            <p className="private-sub">{fmt(`After “${x.topic}”`)}</p>
            <Lines lines={x.lines} who={speaker(x.short)} fmt={fmt} />
          </section>
        ))}
      </div>
    </Handoff>
  )
}
