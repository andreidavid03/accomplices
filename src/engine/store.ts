import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { CaseProgress, Flag, PollResult } from './types'
import { newProgress } from './logic'
import type { Mix } from './audio'

export type Screen = 'title' | 'setup' | 'cases' | 'case'
export type TextSpeed = 'slow' | 'normal' | 'fast' | 'instant'

export interface Toast {
  id: number
  kind: 'evidence' | 'insight' | 'info'
  title: string
  body?: string
}

interface GameState {
  names: [string, string]
  profileReady: boolean
  sound: boolean
  mix: Mix
  textSpeed: TextSpeed
  screen: Screen
  activeCase: string | null
  saves: Record<string, CaseProgress>
  toasts: Toast[]

  setNames: (names: [string, string]) => void
  toggleSound: () => void
  setMix: (mix: Partial<Mix>) => void
  setTextSpeed: (speed: TextSpeed) => void
  go: (screen: Screen) => void
  openCase: (id: string) => void
  resetCase: (id: string) => void
  patch: (fn: (p: CaseProgress) => Partial<CaseProgress>) => void
  /** Adds flags to the active case; returns the ones that were new. */
  grant: (flags: Flag[]) => Flag[]
  markSeen: (evidenceId: string) => void
  recordPoll: (poll: PollResult) => void
  toast: (t: Omit<Toast, 'id'>) => void
  dismissToast: (id: number) => void
  wipe: () => void
}

let toastId = 1

export const useGame = create<GameState>()(
  persist(
    (set, get) => ({
      names: ['', ''],
      profileReady: false,
      sound: true,
      mix: { music: 0.7, ambience: 0.8, effects: 0.8 },
      textSpeed: 'normal',
      screen: 'title',
      activeCase: null,
      saves: {},
      toasts: [],

      setNames: (names) => set({ names, profileReady: true }),
      toggleSound: () => set((s) => ({ sound: !s.sound })),
      setMix: (mix) => set((s) => ({ mix: { ...s.mix, ...mix } })),
      setTextSpeed: (textSpeed) => set({ textSpeed }),
      go: (screen) => set({ screen }),

      openCase: (id) =>
        set((s) => ({
          activeCase: id,
          screen: 'case',
          saves: s.saves[id] ? s.saves : { ...s.saves, [id]: newProgress() },
        })),

      resetCase: (id) =>
        set((s) => {
          const saves = { ...s.saves }
          delete saves[id]
          return { saves }
        }),

      patch: (fn) =>
        set((s) => {
          const id = s.activeCase
          if (!id || !s.saves[id]) return s
          const current = s.saves[id]
          return { saves: { ...s.saves, [id]: { ...current, ...fn(current) } } }
        }),

      grant: (flags) => {
        const s = get()
        const id = s.activeCase
        if (!id || !s.saves[id]) return []
        const current = s.saves[id]
        const fresh = flags.filter((f) => !current.flags.includes(f))
        if (fresh.length === 0) return []
        set({ saves: { ...s.saves, [id]: { ...current, flags: [...current.flags, ...fresh] } } })
        return fresh
      },

      markSeen: (evidenceId) =>
        get().patch((p) => (p.seen.includes(evidenceId) ? {} : { seen: [...p.seen, evidenceId] })),

      recordPoll: (poll) =>
        get().patch((p) => ({ polls: [...p.polls.filter((x) => x.id !== poll.id), poll] })),

      toast: (t) => set((s) => ({ toasts: [...s.toasts.slice(-3), { ...t, id: toastId++ }] })),
      dismissToast: (id) => set((s) => ({ toasts: s.toasts.filter((t) => t.id !== id) })),

      wipe: () => set({ names: ['', ''], profileReady: false, saves: {}, activeCase: null, screen: 'title' }),
    }),
    {
      name: 'accomplices-save-v1',
      partialize: (s) => ({
        names: s.names,
        profileReady: s.profileReady,
        sound: s.sound,
        mix: s.mix,
        textSpeed: s.textSpeed,
        screen: s.screen,
        activeCase: s.activeCase,
        saves: s.saves,
      }),
    },
  ),
)

export const useProgress = (): CaseProgress | null =>
  useGame((s) => (s.activeCase ? s.saves[s.activeCase] ?? null : null))

/** Replaces {A}/{B} with the two detectives' names. */
export function useNames() {
  const names = useGame((s) => s.names)
  const a = names[0] || 'Detective One'
  const b = names[1] || 'Detective Two'
  return {
    a,
    b,
    list: [a, b] as [string, string],
    fmt: (text: string) => text.replaceAll('{A}', a).replaceAll('{B}', b),
  }
}
