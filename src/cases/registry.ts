import type { FC } from 'react'
import type { Rig } from '../gfx/sceneKit'
import { vaneExhibits, vaneRigs, vaneScenes } from './vane/scenes'
import { lampExhibits, lampRigs, lampScenes } from './lamp/scenes'
import { verseExhibits, verseRigs, verseScenes } from './verse/scenes'
import { titleRigs, titleScenes } from '../gfx/titleScene'

export interface SceneProps {
  /** The active case's flags, so a scene can change as the story does. */
  flags: ReadonlySet<string>
}

export const scenes: Record<string, FC<SceneProps>> = { ...vaneScenes, ...lampScenes, ...verseScenes, ...titleScenes }
export const rigs: Record<string, Rig> = { ...vaneRigs, ...lampRigs, ...verseRigs, ...titleRigs }
export const exhibits: Record<string, FC> = { ...vaneExhibits, ...lampExhibits, ...verseExhibits }
