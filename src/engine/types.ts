/**
 * Content model for a case file. Cases are pure data: the engine in logic.ts
 * decides what is reachable, and the screens render whatever the data says.
 *
 * Everything the players unlock is a string flag:
 *   ev.<id>              evidence collected
 *   hs.<loc>.<id>        hotspot examined
 *   tp.<person>.<id>     topic asked
 *   pr.<person>.<id>     topic pressed successfully with evidence
 *   pz.<id>              puzzle solved
 *   dd.<id>              deduction made on the board
 *   ch.<n>               chapter n has begun (0-based)
 *   as.<person>.<id>     a confidence heard (see Aside)
 *   ap.<person>.<id>     the right approach taken (see Approach)
 * plus any free-form flag a case wants to grant.
 */

export type Flag = string
export type PlayerIndex = 0 | 1

/** "A: text" / "B: text" = the two detectives, "S: text" = the person interviewed, "N: text" = narration. */
export type Script = string[]

export type IconId =
  | 'object' | 'document' | 'photo' | 'testimony' | 'record' | 'key' | 'letter' | 'tool'
  | 'book' | 'bottle' | 'map' | 'money' | 'cloth' | 'insight'

export interface DocSpec {
  style: 'typed' | 'hand' | 'print' | 'telegram' | 'ledger' | 'letter' | 'news' | 'card'
  title?: string
  meta?: string
  body: string[]
  sign?: string
  stamp?: string
}

export interface Evidence {
  id: string
  name: string
  icon: IconId
  summary: string
  detail: string[]
  doc?: DocSpec
  /** Name of a bespoke exhibit component registered by the case. */
  exhibit?: string
}

export interface Hotspot {
  id: string
  /** Scene coordinates in the 1600x900 scene space. */
  x: number
  y: number
  label: string
  requires?: Flag[]
  text: string[]
  grants?: Flag[]
  /** A puzzle that must be solved before `grants` are given. */
  puzzle?: string
  /** Shows a document or bespoke exhibit when examined, without adding evidence. */
  doc?: DocSpec
  exhibit?: string
}

export type Ambience = 'rain' | 'sea' | 'room' | 'wind' | 'shore'

export interface Location {
  id: string
  name: string
  sub: string
  scene: string
  requires?: Flag[]
  intro: string[]
  ambience: Ambience
  weather?: 'rain' | 'dust' | 'spray' | 'none'
  /** How dark it is beyond the lamp, 0 to 1. Rooms default to 0.74; daylight wants much less. */
  dark?: number
  hotspots: Hotspot[]
}

export interface Press {
  evidence: string
  lines: Script
  grants?: Flag[]
  /** The case-breaking lie: each partner points at the evidence in secret before anything is shown. */
  together?: boolean
}

/**
 * Something said to one partner alone, after a topic's public lines. The other steps out,
 * so whatever it grants means nothing to them until they are told.
 */
export interface Aside {
  to: PlayerIndex
  /** Narration that sends the other partner out of the room. */
  cue: string
  /** The person's words, plus narration and the confidant's own replies. */
  lines: Script
  grants?: Flag[]
}

/**
 * Good cop, bad cop. "H: " lines belong to whichever partner plays the hard one, "G: " to
 * the gentle one. Only the approach the person answers to gives anything up; the other
 * closes the subject until the next visit.
 */
export interface Approach {
  works: 'hard' | 'soft'
  hard: Script
  soft: Script
  grants?: Flag[]
}

export interface Topic {
  id: string
  label: string
  requires?: Flag[]
  lines: Script
  grants?: Flag[]
  press?: Press
  aside?: Aside
  approach?: Approach
}

export type HairStyle =
  | 'short' | 'bald' | 'receding' | 'bob' | 'bun' | 'long' | 'curly' | 'slick' | 'crop' | 'waves' | 'side'
export type Outfit =
  | 'suit' | 'uniform' | 'coat' | 'sweater' | 'blouse' | 'labcoat' | 'highneck' | 'shawl' | 'apron' | 'gansey'

export interface PortraitSpec {
  skin: string
  hair: string
  hairStyle: HairStyle
  outfit: Outfit
  cloth: string
  accent: string
  bg: string
  age: 'young' | 'mid' | 'old'
  mood: 'calm' | 'stern' | 'warm' | 'wary' | 'sly'
  glasses?: boolean
  beard?: 'full' | 'moustache' | 'stubble' | 'chin'
  hat?: 'homburg' | 'cap' | 'beret' | 'scarf'
  earrings?: boolean
  jaw?: 'soft' | 'square' | 'narrow'
}

export interface Person {
  id: string
  name: string
  /** What the detectives call them across the table, when the first name would be too familiar. */
  short?: string
  role: string
  age: string
  portrait: PortraitSpec
  bio: string[]
  requires?: Flag[]
  /** Listed in "who do you suspect" ballots. */
  suspect: boolean
  greeting: string
  deflect: string[]
  topics: Topic[]
}

export interface Deduction {
  id: string
  a: string
  b: string
  /** The open question shown in the notebook once both pieces are held. */
  question: string
  title: string
  text: string[]
  grants?: Flag[]
}

export interface Secret {
  title: string
  text?: string[]
  doc?: DocSpec
  exhibit?: string
}

interface PuzzleBase {
  id: string
  title: string
  prompt: string[]
  doc?: DocSpec
  exhibit?: string
  /** Private briefings, one per partner, shown through the hand-off screen. */
  secrets?: [Secret, Secret]
  hints: [string, string, string]
  success: string[]
  grants: Flag[]
}

export interface CodePuzzle extends PuzzleBase {
  kind: 'code'
  answers: string[]
  placeholder: string
}
export interface DialPuzzle extends PuzzleBase {
  kind: 'dial'
  alphabet: 'digits' | 'letters' | 'notes'
  solution: string
}
export interface OrderPuzzle extends PuzzleBase {
  kind: 'order'
  items: { id: string; text: string }[]
  /** Item ids in the correct order. */
  order: string[]
}
export interface ChoicePuzzle extends PuzzleBase {
  kind: 'choice'
  options: { id: string; text: string }[]
  correct: string
}
/** Two stages: find the keyword, then decode the final line by hand. */
export interface CipherPuzzle extends PuzzleBase {
  kind: 'cipher'
  keyword: string
  /** Plaintext lines revealed once the keyword is found. */
  solvedLines: string[]
  /** Plaintext the players must decode themselves; stored plain, shown enciphered. */
  finalLine: string
  /** The word(s) of finalLine they must type to finish. */
  finalAnswer: string
}

export type Puzzle = CodePuzzle | DialPuzzle | OrderPuzzle | ChoicePuzzle | CipherPuzzle

export type Moment =
  | { kind: 'fireside'; prompt: string; follow?: string }
  | { kind: 'poll'; id: string; prompt: string; options: 'suspects' | { id: string; label: string }[] }

export interface Chapter {
  id: string
  title: string
  brief: string[]
  goals: { flag: Flag; text: string }[]
  outro: string[]
  moment?: Moment
  /** A puzzle with a private file for each partner, opened from the notebook once the chapter begins. */
  dossier?: string
}

export interface FinaleQuestion {
  id: string
  prompt: string
  options: { id: string; label: string }[]
  answer: string
  explain: string
}

export interface VerdictOption {
  id: string
  label: string
  desc: string
  epilogue: string[]
}

export interface Finale {
  questions: FinaleQuestion[]
  truth: string[]
  verdict: { prompt: string[]; options: VerdictOption[] }
  endings: { solved: string[]; partial: string[]; failed: string[] }
}

export interface Fact {
  id: string
  claim: string
  real: boolean
  explain: string
}

export interface Theme {
  accent: string
  accent2: string
  ink: string
  glow: string
  shader: 0 | 1 | 2
}

export interface IntroSlide {
  text: string[]
  scene?: string
  caption?: string
}

export interface CaseFile {
  id: string
  number: string
  title: string
  tagline: string
  era: string
  place: string
  difficulty: 1 | 2 | 3 | 4 | 5
  minutes: number
  inspiredBy: string
  theme: Theme
  cover: string
  intro: IntroSlide[]
  chapters: Chapter[]
  locations: Location[]
  people: Person[]
  evidence: Evidence[]
  deductions: Deduction[]
  puzzles: Puzzle[]
  finale: Finale
  facts: Fact[]
}

export interface PollResult {
  id: string
  picks: [string, string]
  guesses: [string, string]
}

export interface CaseProgress {
  startedAt: number
  introSeen: boolean
  chapter: number
  /** The chapter whose brief the players have read; -1 until the first one. */
  briefed: number
  flags: Flag[]
  seen: string[]
  hints: number
  wrongPresents: number
  wrongLinks: number
  wrongAnswers: number
  polls: PollResult[]
  board: Record<string, { x: number; y: number }>
  accusation: Record<string, string>
  verdict: string | null
  hungJuries: number
  factVotes: Record<string, boolean>
  /** Which partner plays the hard one in interviews, once they have decided. */
  hard?: PlayerIndex
  /** For each case-breaking lie: whether both partners pointed at the same evidence. */
  pointed?: Record<string, boolean>
  stage: 'investigate' | 'accuse' | 'truth' | 'verdict' | 'debrief' | 'report'
  finishedAt: number | null
}
