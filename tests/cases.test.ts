import { describe, expect, it } from 'vitest'
import { cases } from '../src/cases'
import { scenes, exhibits } from '../src/cases/registry'
import { autoSolve, checkPuzzle, endingFor, newProgress, scoreCase, validateCase } from '../src/engine/logic'
import type { CaseFile, DocSpec } from '../src/engine/types'

/** Every scene and exhibit a case names, wherever it names it. */
function referencedArt(c: CaseFile) {
  const sceneIds = [c.cover, ...c.locations.map((l) => l.scene), ...c.intro.flatMap((s) => (s.scene ? [s.scene] : []))]
  const exhibitIds = [
    ...c.evidence.flatMap((e) => (e.exhibit ? [e.exhibit] : [])),
    ...c.locations.flatMap((l) => l.hotspots.flatMap((h) => (h.exhibit ? [h.exhibit] : []))),
    ...c.puzzles.flatMap((p) => [p.exhibit, ...(p.secrets?.map((s) => s.exhibit) ?? [])]).filter((x): x is string => !!x),
  ]
  return { sceneIds, exhibitIds }
}

const allDocs = (c: CaseFile): DocSpec[] => [
  ...c.evidence.flatMap((e) => (e.doc ? [e.doc] : [])),
  ...c.locations.flatMap((l) => l.hotspots.flatMap((h) => (h.doc ? [h.doc] : []))),
  ...c.puzzles.flatMap((p) => [p.doc, ...(p.secrets?.map((s) => s.doc) ?? [])]).filter((d): d is DocSpec => !!d),
]

describe.each(cases.map((c) => [c.title, c] as const))('%s', (_title, c) => {
  it('refers only to things that exist', () => {
    expect(validateCase(c)).toEqual([])
  })

  it('has artwork for every scene and exhibit it names', () => {
    const { sceneIds, exhibitIds } = referencedArt(c)
    expect(sceneIds.filter((id) => !scenes[id])).toEqual([])
    expect(exhibitIds.filter((id) => !exhibits[id])).toEqual([])
  })

  it('can be played from the first chapter to the last', () => {
    const run = autoSolve(c)
    const stuckOn = run.chapter < c.chapters.length
      ? c.chapters[run.chapter].goals.filter((g) => !run.flags.has(g.flag)).map((g) => g.flag)
      : []
    expect(stuckOn).toEqual([])
    expect(run.chapter).toBe(c.chapters.length)
  })

  it('leaves nothing unreachable', () => {
    const { flags } = autoSolve(c)
    expect(c.evidence.filter((e) => !flags.has(`ev.${e.id}`)).map((e) => e.id)).toEqual([])
    expect(c.deductions.filter((d) => !flags.has(`dd.${d.id}`)).map((d) => d.id)).toEqual([])
    expect(c.locations.filter((l) => l.requires && !l.requires.every((f) => flags.has(f))).map((l) => l.id)).toEqual([])
    expect(c.people.filter((p) => p.requires && !p.requires.every((f) => flags.has(f))).map((p) => p.id)).toEqual([])
    for (const person of c.people) {
      const locked = person.topics.filter((t) => t.requires && !t.requires.every((f) => flags.has(f))).map((t) => t.id)
      expect(locked, `topics of ${person.id}`).toEqual([])
    }
  })

  it('only sets goals that something in the case can satisfy', () => {
    const { flags } = autoSolve(c)
    const impossible = c.chapters.flatMap((ch) => ch.goals).filter((g) => !flags.has(g.flag)).map((g) => g.flag)
    expect(impossible).toEqual([])
  })

  it('keeps hotspots from sitting on top of each other', () => {
    for (const l of c.locations) {
      for (let i = 0; i < l.hotspots.length; i++) {
        for (let j = i + 1; j < l.hotspots.length; j++) {
          const a = l.hotspots[i], b = l.hotspots[j]
          expect(Math.hypot(a.x - b.x, a.y - b.y), `${l.id}: ${a.id} / ${b.id}`).toBeGreaterThan(70)
        }
      }
    }
  })

  it('accepts its own puzzle answers and rejects nonsense', () => {
    for (const p of c.puzzles) {
      const right =
        p.kind === 'code' ? p.answers[0]
        : p.kind === 'dial' ? p.solution
        : p.kind === 'choice' ? p.correct
        : p.kind === 'order' ? p.order
        : p.finalAnswer
      expect(checkPuzzle(p, right), p.id).toBe(true)
      expect(checkPuzzle(p, p.kind === 'order' ? [...p.order].reverse() : 'zzz'), p.id).toBe(false)
      expect(p.hints).toHaveLength(3)
    }
  })

  it('scores a perfect accusation as solved and an empty one as failed', () => {
    const perfect = { ...newProgress(), accusation: Object.fromEntries(c.finale.questions.map((q) => [q.id, q.answer])) }
    expect(endingFor(c, perfect)).toBe('solved')
    expect(scoreCase(c, perfect).correct).toBe(c.finale.questions.length)
    expect(scoreCase(c, perfect).score).toBeGreaterThanOrEqual(90)
    expect(endingFor(c, newProgress())).toBe('failed')
  })

  it('gives every chapter a brief, goals and an outro, and every verdict an epilogue', () => {
    for (const ch of c.chapters) {
      expect(ch.brief.length).toBeGreaterThan(0)
      expect(ch.goals.length).toBeGreaterThan(0)
      expect(ch.outro.length).toBeGreaterThan(0)
    }
    for (const option of c.finale.verdict.options) expect(option.epilogue.length).toBeGreaterThan(0)
    expect(c.facts.some((f) => f.real) && c.facts.some((f) => !f.real)).toBe(true)
  })

  it('has no empty documents', () => {
    for (const doc of allDocs(c)) expect(doc.body.length).toBeGreaterThan(0)
  })

  it('gives each of you something the other cannot see, and makes you choose together', () => {
    const topics = c.people.flatMap((p) => p.topics)
    const asides = topics.flatMap((t) => (t.aside ? [t.aside] : []))
    expect(asides.map((a) => a.to).sort()).toEqual(expect.arrayContaining([0, 1]))
    const approaches = topics.flatMap((t) => (t.approach ? [t.approach] : []))
    expect(approaches.length).toBeGreaterThanOrEqual(2)
    expect(new Set(approaches.map((a) => a.works)).size).toBe(2)
    expect(c.chapters.filter((ch) => ch.dossier).length).toBeGreaterThanOrEqual(2)
    // Files arrive once the people in them are on the board, never before the first chapter is done.
    expect(c.chapters[0].dossier).toBeUndefined()
    expect(topics.filter((t) => t.press?.together).length).toBe(1)
  })

  it('makes every private confidence worth passing on', () => {
    const pressed = new Set(c.people.flatMap((p) => p.topics.flatMap((t) => (t.press ? [t.press.evidence] : []))))
    const told = c.people.flatMap((p) => p.topics.flatMap((t) => t.aside?.grants ?? []))
    expect(told.filter((f) => f.startsWith('ev.') && !pressed.has(f.slice(3)))).toEqual([])
  })
})
