import type { CaseFile } from '../engine/types'
import { vane } from './vane/data'
import { lamp } from './lamp/data'
import { verse } from './verse/data'

export const cases: CaseFile[] = [vane, lamp, verse]
export const caseById = (id: string | null) => cases.find((c) => c.id === id) ?? null
