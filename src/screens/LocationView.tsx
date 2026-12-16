import { useEffect, useState } from 'react'
import type { CaseFile, Evidence, Hotspot, Location } from '../engine/types'
import { hotspotFlag, visibleHotspots } from '../engine/logic'
import { useGame, useNames } from '../engine/store'
import { audio } from '../engine/audio'
import { SceneFrame } from '../gfx/SceneFrame'
import { Doc, EvidenceCard, EvidenceDetail, Exhibit, Icon, Typed } from '../ui/kit'
import { PuzzleModal } from './PuzzleModal'
import { useCaseCtx } from './common'

export function LocationView({ c, location, onClose }: { c: CaseFile; location: Location; onClose: () => void }) {
  const { flags, give } = useCaseCtx(c)
  const markSeen = useGame((s) => s.markSeen)
  const { fmt } = useNames()
  const [active, setActive] = useState<Hotspot | null>(null)
  const [found, setFound] = useState<Evidence[]>([])
  const [solvedNow, setSolvedNow] = useState(false)
  const [puzzleOpen, setPuzzleOpen] = useState(false)
  const [detail, setDetail] = useState<Evidence | null>(null)
  const [sweep, setSweep] = useState(0)
  const [arrived, setArrived] = useState(true)

  useEffect(() => {
    audio.setAmbience(location.ambience)
    const timer = setTimeout(() => setArrived(false), 5200)
    return () => clearTimeout(timer)
  }, [location])

  const spots = visibleHotspots(location, flags)
  const remaining = spots.filter((h) => !flags.has(hotspotFlag(location.id, h.id))).length
  const puzzle = active?.puzzle ? c.puzzles.find((p) => p.id === active.puzzle) ?? null : null
  const locked = !!puzzle && !flags.has(`pz.${puzzle.id}`)

  const examine = (id: string) => {
    const h = spots.find((s) => s.id === id)
    if (!h) return
    audio.paper()
    setArrived(false)
    setSolvedNow(false)
    setActive(h)
    const needsPuzzle = h.puzzle && !flags.has(`pz.${h.puzzle}`)
    setFound(needsPuzzle ? [] : give([hotspotFlag(location.id, h.id), ...(h.grants ?? [])]))
  }

  const onSolved = () => {
    if (!active || !puzzle) return
    setPuzzleOpen(false)
    setSolvedNow(true)
    setFound(give([`pz.${puzzle.id}`, hotspotFlag(location.id, active.id), ...(active.grants ?? []), ...puzzle.grants]))
  }

  const alreadyHeld = active && !locked && found.length === 0
    ? [...(active.grants ?? []), ...(puzzle?.grants ?? [])]
        .filter((g) => g.startsWith('ev.'))
        .map((g) => c.evidence.find((e) => e.id === g.slice(3)))
        .filter((e): e is Evidence => !!e)
    : []

  return (
    <div className="location">
      <SceneFrame
        scene={location.scene}
        flags={flags}
        lantern
        dark={location.dark}
        weather={location.weather ?? 'none'}
        sweep={sweep}
        onSpot={examine}
        spots={spots.map((h) => ({ id: h.id, x: h.x, y: h.y, label: h.label, done: flags.has(hotspotFlag(location.id, h.id)) }))}
      />

      <header className="location-bar">
        <button className="btn btn-glass" onClick={() => { audio.click(); onClose() }}><Icon id="back" size={18} /> Back to the desk</button>
        <div className="location-name">
          <h1>{location.name}</h1>
          <span>{location.sub}</span>
        </div>
        <button className="btn btn-glass" onClick={() => { audio.click(); setSweep((n) => n + 1) }} disabled={remaining === 0}>
          <Icon id="spark" size={18} /> {remaining === 0 ? 'Nothing left to find' : `${remaining} left · sweep the room`}
        </button>
      </header>

      {arrived && !active && (
        <div className="location-intro">
          {location.intro.map((t, i) => <p key={i}><Typed text={fmt(t)} /></p>)}
          <span className="fine">Move the lamp around. Things worth a closer look will catch the light.</span>
        </div>
      )}

      {active && (
        <aside className="finding" key={active.id + String(solvedNow)}>
          <button className="modal-close" onClick={() => setActive(null)} aria-label="Close"><Icon id="close" /></button>
          <div className="eyebrow">{locked ? 'Locked' : 'Examined'}</div>
          <h2>{active.label}</h2>
          {active.text.map((t, i) => <p key={i}>{i === 0 ? <Typed text={fmt(t)} /> : fmt(t)}</p>)}
          {solvedNow && puzzle?.success.map((t, i) => <p key={`s${i}`} className="finding-success">{fmt(t)}</p>)}

          {locked && (
            <button className="btn btn-primary" onClick={() => { audio.click(); setPuzzleOpen(true) }}>
              <Icon id="lock" size={18} /> Work on it together
            </button>
          )}

          {!locked && active.doc && <div className="finding-doc"><Doc doc={active.doc} /></div>}
          {!locked && active.exhibit && <div className="finding-doc"><Exhibit name={active.exhibit} /></div>}

          {found.length > 0 && (
            <div className="finding-evidence">
              <div className="eyebrow">Added to evidence</div>
              {found.map((e) => <EvidenceCard key={e.id} ev={e} fresh onClick={() => { markSeen(e.id); setDetail(e) }} />)}
            </div>
          )}
          {alreadyHeld.length > 0 && (
            <div className="finding-evidence">
              <div className="eyebrow">Already in evidence</div>
              {alreadyHeld.map((e) => <EvidenceCard key={e.id} ev={e} onClick={() => setDetail(e)} />)}
            </div>
          )}
        </aside>
      )}

      {puzzleOpen && puzzle && <PuzzleModal puzzle={puzzle} onSolved={onSolved} onClose={() => setPuzzleOpen(false)} />}
      {detail && <EvidenceDetail ev={detail} onClose={() => setDetail(null)} />}
    </div>
  )
}
