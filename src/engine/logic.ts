import type {
  CaseFile, CaseProgress, Deduction, Evidence, Flag, Hotspot, Location, Person, PlayerIndex, Puzzle, Topic,
} from './types'
import { normalize } from './cipher'

export const has = (flags: ReadonlySet<Flag>, requires?: Flag[]) =>
  !requires || requires.every((f) => flags.has(f))

export const newProgress = (): CaseProgress => ({
  startedAt: Date.now(),
  introSeen: false,
  chapter: 0,
  briefed: -1,
  flags: ['ch.0'],
  seen: [],
  hints: 0,
  wrongPresents: 0,
  wrongLinks: 0,
  wrongAnswers: 0,
  polls: [],
  board: {},
  accusation: {},
  verdict: null,
  hungJuries: 0,
  factVotes: {},
  stage: 'investigate',
  finishedAt: null,
})

export const flagSet = (p: CaseProgress) => new Set(p.flags)

export const visibleLocations = (c: CaseFile, flags: ReadonlySet<Flag>): Location[] =>
  c.locations.filter((l) => has(flags, l.requires))

export const visiblePeople = (c: CaseFile, flags: ReadonlySet<Flag>): Person[] =>
  c.people.filter((p) => has(flags, p.requires))

export const visibleHotspots = (l: Location, flags: ReadonlySet<Flag>): Hotspot[] =>
  l.hotspots.filter((h) => has(flags, h.requires))

export const visibleTopics = (p: Person, flags: ReadonlySet<Flag>): Topic[] =>
  p.topics.filter((t) => has(flags, t.requires))

export const heldEvidence = (c: CaseFile, flags: ReadonlySet<Flag>): Evidence[] =>
  c.evidence.filter((e) => flags.has(`ev.${e.id}`))

export const hotspotFlag = (loc: string, hs: string) => `hs.${loc}.${hs}`
export const topicFlag = (person: string, topic: string) => `tp.${person}.${topic}`
export const pressFlag = (person: string, topic: string) => `pr.${person}.${topic}`
export const asideFlag = (person: string, topic: string) => `as.${person}.${topic}`
export const approachFlag = (person: string, topic: string) => `ap.${person}.${topic}`

/** A topic still has something to give: never asked, a confidence not yet heard, or the right approach not yet found. */
export const topicIsFresh = (p: Person, t: Topic, flags: ReadonlySet<Flag>) =>
  !flags.has(topicFlag(p.id, t.id))
  || (!!t.aside && !flags.has(asideFlag(p.id, t.id)))
  || (!!t.approach && !flags.has(approachFlag(p.id, t.id)))

/** Dossier puzzles whose chapter has begun, in chapter order. */
export const openDossiers = (c: CaseFile, flags: ReadonlySet<Flag>): Puzzle[] =>
  c.chapters.flatMap((ch, i) => {
    const pz = ch.dossier && flags.has(`ch.${i}`) ? c.puzzles.find((x) => x.id === ch.dossier) : undefined
    return pz ? [pz] : []
  })

/** Maps the hard and gentle speakers of an approach script onto the two partners. */
export const castApproach = (lines: string[], hard: PlayerIndex): string[] =>
  lines.map((l) => (l.startsWith('H: ') ? `${hard === 0 ? 'A' : 'B'}${l.slice(1)}` : l.startsWith('G: ') ? `${hard === 0 ? 'B' : 'A'}${l.slice(1)}` : l))

/** Deductions whose two pieces are both in hand but which haven't been made yet. */
export const openQuestions = (c: CaseFile, flags: ReadonlySet<Flag>): Deduction[] =>
  c.deductions.filter(
    (d) => !flags.has(`dd.${d.id}`) && flags.has(`ev.${d.a}`) && flags.has(`ev.${d.b}`),
  )

export const findDeduction = (c: CaseFile, a: string, b: string): Deduction | undefined =>
  c.deductions.find((d) => (d.a === a && d.b === b) || (d.a === b && d.b === a))

export const chapterDone = (c: CaseFile, index: number, flags: ReadonlySet<Flag>) =>
  c.chapters[index].goals.every((g) => flags.has(g.flag))

export const caseReadyToClose = (c: CaseFile, p: CaseProgress) =>
  p.chapter >= c.chapters.length

/** How many things in a location still have something new to give. */
export const freshHotspots = (l: Location, flags: ReadonlySet<Flag>) =>
  visibleHotspots(l, flags).filter((h) => !flags.has(hotspotFlag(l.id, h.id))).length

export const freshTopics = (p: Person, flags: ReadonlySet<Flag>) =>
  visibleTopics(p, flags).filter((t) => topicIsFresh(p, t, flags)).length

export function checkPuzzle(puzzle: Puzzle, attempt: string | string[]): boolean {
  switch (puzzle.kind) {
    case 'code':
      return puzzle.answers.some((a) => normalize(a) === normalize(String(attempt)))
    case 'dial':
      return normalize(puzzle.solution) === normalize(String(attempt))
    case 'choice':
      return puzzle.correct === attempt
    case 'order':
      return Array.isArray(attempt) && attempt.join('|') === puzzle.order.join('|')
    case 'cipher':
      // Typing the whole decoded line is as good as typing the word that matters.
      return normalize(String(attempt)).includes(normalize(puzzle.finalAnswer))
  }
}

export interface Score {
  correct: number
  total: number
  accuracy: number
  craft: number
  sync: number
  syncEarned: number
  syncPossible: number
  score: number
  rank: string
  rankLine: string
}

export function syncTally(p: CaseProgress) {
  let earned = 0
  for (const poll of p.polls) {
    if (poll.guesses[0] === poll.picks[1]) earned++
    if (poll.guesses[1] === poll.picks[0]) earned++
    if (poll.picks[0] === poll.picks[1]) earned++
  }
  // Pointing at the same evidence, unprompted, counts as reading each other too.
  const pointed = Object.values(p.pointed ?? {})
  earned += pointed.filter(Boolean).length
  return { earned, possible: p.polls.length * 3 + pointed.length }
}

export function scoreCase(c: CaseFile, p: CaseProgress): Score {
  const total = c.finale.questions.length
  const correct = c.finale.questions.filter((q) => p.accusation[q.id] === q.answer).length
  const accuracy = Math.round((correct / total) * 60)
  const craft = Math.max(0, 25 - p.hints * 3 - p.wrongPresents - p.wrongLinks - p.wrongAnswers)
  const { earned, possible } = syncTally(p)
  const sync = possible === 0 ? 10 : Math.round((earned / possible) * 15)
  const score = Math.min(100, accuracy + craft + sync)
  const [rank, rankLine] =
    score >= 90 ? ['Legendary Accomplices', 'Nothing gets past the two of you. Nothing.']
    : score >= 75 ? ['Master Sleuths', 'A formidable pair. The guilty should be nervous.']
    : score >= 55 ? ['Sharp Partners', 'Good instincts, better teamwork.']
    : ['Promising Rookies', 'Every great partnership has a first case.']
  return { correct, total, accuracy, craft, sync, syncEarned: earned, syncPossible: possible, score, rank, rankLine }
}

export function endingFor(c: CaseFile, p: CaseProgress): 'solved' | 'partial' | 'failed' {
  const { correct, total } = scoreCase(c, p)
  if (correct === total) return 'solved'
  if (correct >= Math.ceil(total / 2)) return 'partial'
  return 'failed'
}

/**
 * Plays a case to exhaustion with perfect information: examines everything reachable,
 * asks and presses every topic, links every deduction, advances chapters when their goals
 * are met. Used by the test-suite to prove every case can be finished.
 */
export function autoSolve(c: CaseFile): { flags: Set<Flag>; chapter: number; steps: number } {
  const flags = new Set<Flag>(['ch.0'])
  let chapter = 0
  let steps = 0
  let changed = true
  const add = (f: Flag) => {
    if (!flags.has(f)) {
      flags.add(f)
      changed = true
    }
  }
  while (changed) {
    changed = false
    steps++
    for (const l of visibleLocations(c, flags)) {
      for (const h of visibleHotspots(l, flags)) {
        add(hotspotFlag(l.id, h.id))
        if (h.puzzle) add(`pz.${h.puzzle}`)
        h.grants?.forEach(add)
        if (h.puzzle) c.puzzles.find((p) => p.id === h.puzzle)?.grants.forEach(add)
      }
    }
    for (const person of visiblePeople(c, flags)) {
      for (const t of visibleTopics(person, flags)) {
        add(topicFlag(person.id, t.id))
        t.grants?.forEach(add)
        if (t.aside) {
          add(asideFlag(person.id, t.id))
          t.aside.grants?.forEach(add)
        }
        if (t.approach) {
          add(approachFlag(person.id, t.id))
          t.approach.grants?.forEach(add)
        }
        if (t.press && flags.has(`ev.${t.press.evidence}`)) {
          add(pressFlag(person.id, t.id))
          t.press.grants?.forEach(add)
        }
      }
    }
    for (const pz of openDossiers(c, flags)) {
      add(`pz.${pz.id}`)
      pz.grants.forEach(add)
    }
    for (const d of c.deductions) {
      if (flags.has(`ev.${d.a}`) && flags.has(`ev.${d.b}`)) {
        add(`dd.${d.id}`)
        d.grants?.forEach(add)
      }
    }
    while (chapter < c.chapters.length && chapterDone(c, chapter, flags)) {
      chapter++
      add(`ch.${chapter}`)
    }
  }
  return { flags, chapter, steps }
}

/** Every id a case refers to must exist. Returns human-readable problems; empty means sound. */
export function validateCase(c: CaseFile): string[] {
  const problems: string[] = []
  const ev = new Set(c.evidence.map((e) => e.id))
  const pz = new Set(c.puzzles.map((p) => p.id))
  const uniq = (kind: string, ids: string[]) => {
    const seen = new Set<string>()
    ids.forEach((id) => (seen.has(id) ? problems.push(`duplicate ${kind} id "${id}"`) : seen.add(id)))
  }
  uniq('evidence', c.evidence.map((e) => e.id))
  uniq('puzzle', c.puzzles.map((p) => p.id))
  uniq('location', c.locations.map((l) => l.id))
  uniq('person', c.people.map((p) => p.id))
  uniq('deduction', c.deductions.map((d) => d.id))

  const checkGrants = (where: string, grants?: Flag[]) =>
    grants?.forEach((g) => {
      if (g.startsWith('ev.') && !ev.has(g.slice(3))) problems.push(`${where} grants unknown evidence "${g}"`)
    })

  for (const l of c.locations) {
    uniq(`hotspot in ${l.id}`, l.hotspots.map((h) => h.id))
    for (const h of l.hotspots) {
      const where = `hotspot ${l.id}/${h.id}`
      if (h.x < 0 || h.x > 1600 || h.y < 0 || h.y > 900) problems.push(`${where} is off-scene`)
      if (h.puzzle && !pz.has(h.puzzle)) problems.push(`${where} uses unknown puzzle "${h.puzzle}"`)
      checkGrants(where, h.grants)
    }
  }
  for (const person of c.people) {
    uniq(`topic of ${person.id}`, person.topics.map((t) => t.id))
    if (person.deflect.length === 0) problems.push(`person ${person.id} has no deflect lines`)
    for (const t of person.topics) {
      const where = `topic ${person.id}/${t.id}`
      checkGrants(where, t.grants)
      if (t.press) {
        if (!ev.has(t.press.evidence)) problems.push(`${where} is pressed with unknown evidence "${t.press.evidence}"`)
        checkGrants(`${where} (press)`, t.press.grants)
      }
      for (const line of [...t.lines, ...(t.press?.lines ?? [])]) {
        if (!/^[ABSN]: /.test(line)) problems.push(`${where} has a line without a speaker: "${line.slice(0, 40)}"`)
      }
      if (t.aside && t.approach) problems.push(`${where} has both a confidence and an approach; give it one`)
      if (t.aside) {
        checkGrants(`${where} (aside)`, t.aside.grants)
        const confidant = t.aside.to === 0 ? 'A' : 'B'
        for (const line of t.aside.lines) {
          if (!new RegExp(`^[${confidant}SN]: `).test(line)) problems.push(`${where} has an aside line not for ${confidant} alone: "${line.slice(0, 40)}"`)
        }
      }
      if (t.approach) {
        checkGrants(`${where} (approach)`, t.approach.grants)
        for (const line of [...t.approach.hard, ...t.approach.soft]) {
          if (!/^[HGSN]: /.test(line)) problems.push(`${where} has an approach line without a speaker: "${line.slice(0, 40)}"`)
        }
      }
    }
  }
  for (const d of c.deductions) {
    if (!ev.has(d.a) || !ev.has(d.b)) problems.push(`deduction ${d.id} links unknown evidence`)
    checkGrants(`deduction ${d.id}`, d.grants)
  }
  for (const p of c.puzzles) {
    checkGrants(`puzzle ${p.id}`, p.grants)
    if (p.kind === 'order') {
      const ids = new Set(p.items.map((i) => i.id))
      if (p.order.length !== p.items.length || !p.order.every((id) => ids.has(id)))
        problems.push(`puzzle ${p.id} has an inconsistent order`)
    }
    if (p.kind === 'choice' && !p.options.some((o) => o.id === p.correct))
      problems.push(`puzzle ${p.id} has no correct option`)
    const inDossier = c.chapters.some((ch) => ch.dossier === p.id)
    if (!inDossier && !c.locations.some((l) => l.hotspots.some((h) => h.puzzle === p.id)))
      problems.push(`puzzle ${p.id} is not reachable from any hotspot`)
    if (inDossier && !p.secrets) problems.push(`dossier ${p.id} has no private files`)
  }
  for (const ch of c.chapters) {
    if (ch.dossier && !pz.has(ch.dossier)) problems.push(`chapter ${ch.id} uses unknown dossier "${ch.dossier}"`)
  }
  for (const q of c.finale.questions) {
    if (!q.options.some((o) => o.id === q.answer)) problems.push(`finale question ${q.id} has no correct option`)
  }
  if (c.finale.verdict.options.length < 2) problems.push('verdict needs at least two options')
  return problems
}

const TITLES = /^(Captain|Sergeant|Inspector|Constable|Mr\.?|Mrs\.?|Miss|Dr\.?|Lady|Sir)$/

/** What the detectives call someone across the table: a nickname, a title and surname, or a first name. */
export function shortName(name: string): string {
  const nick = name.match(/"([^"]+)"/)
  if (nick) return nick[1]
  const words = name.split(' ')
  return TITLES.test(words[0]) ? `${words[0]} ${words[words.length - 1]}` : words[0]
}
