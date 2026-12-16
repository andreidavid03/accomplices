import { useCallback, useMemo } from 'react'
import type { CaseFile, Evidence, Flag } from '../engine/types'
import { useGame, useProgress } from '../engine/store'
import { audio } from '../engine/audio'

/** The active case's progress, its flags as a set, and a `give` that grants flags and announces new evidence. */
export function useCaseCtx(c: CaseFile) {
  const p = useProgress()!
  const flags = useMemo(() => new Set(p.flags), [p.flags])
  const grant = useGame((s) => s.grant)
  const toast = useGame((s) => s.toast)

  const give = useCallback(
    (list: Flag[]): Evidence[] => {
      const fresh = grant(list)
      const found = fresh
        .filter((f) => f.startsWith('ev.'))
        .map((f) => c.evidence.find((e) => e.id === f.slice(3)))
        .filter((e): e is Evidence => !!e)
      found.forEach((e) => toast({ kind: 'evidence', title: e.name, body: 'Added to your evidence' }))
      if (found.length) audio.found()
      return found
    },
    [c, grant, toast],
  )

  return { p, flags, give }
}

export const ROMAN = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII']
