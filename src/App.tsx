import { useEffect } from 'react'
import { caseById } from './cases'
import { useGame } from './engine/store'
import { audio } from './engine/audio'
import { Cabinet } from './screens/Cabinet'
import { CaseScreen } from './screens/CaseScreen'
import { Setup, Title } from './screens/Title'
import { Toasts } from './ui/kit'
import { Gallery } from './dev/Gallery'

/** Things a pointer can press: they answer with a faint tick as it crosses them. */
const PRESSABLE = '.btn, .menu-item, .icon-btn, .tabs button, .place-card, .person-card, .ev-card, .folder, .iv-q, .choice'

export default function App() {
  const screen = useGame((s) => s.screen)
  const sound = useGame((s) => s.sound)
  const mix = useGame((s) => s.mix)
  const activeCase = useGame((s) => s.activeCase)
  const go = useGame((s) => s.go)
  const c = caseById(activeCase)

  useEffect(() => { audio.setEnabled(sound) }, [sound])
  useEffect(() => { audio.setMix(mix) }, [mix])
  // A save can outlive the case it points at; fall back to the cabinet rather than a blank screen.
  useEffect(() => { if (screen === 'case' && !c) go('cases') }, [screen, c, go])

  useEffect(() => {
    let last: Element | null = null
    const onOver = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const hit = (e.target as Element).closest?.(PRESSABLE) ?? null
      if (hit && hit !== last && !(hit as HTMLButtonElement).disabled) audio.hover()
      last = hit
    }
    window.addEventListener('pointerover', onOver)
    return () => window.removeEventListener('pointerover', onOver)
  }, [])

  if (import.meta.env.DEV && /^#(gallery|scene=)/.test(location.hash)) return <Gallery />

  return (
    <div className="app">
      {screen === 'title' && <Title />}
      {screen === 'setup' && <Setup />}
      {screen === 'cases' && <Cabinet />}
      {screen === 'case' && c && <CaseScreen key={c.id} c={c} />}
      {/* Every change of screen is a cut through black, like a film. */}
      <div className="curtain" key={`${screen}:${activeCase ?? ''}`} aria-hidden="true" />
      <Toasts />
    </div>
  )
}
