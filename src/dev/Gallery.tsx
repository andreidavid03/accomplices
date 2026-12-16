import { cases } from '../cases'
import { scenes } from '../cases/registry'
import { SceneFrame } from '../gfx/SceneFrame'
import { Portrait } from '../gfx/Portrait'

/**
 * Dev-only contact sheet for art work. Open /#gallery for every scene and portrait,
 * or /#scene=lamp.kitchen (add &lantern to search by lamplight) for one scene full size.
 */
export function Gallery() {
  const one = location.hash.match(/^#scene=([\w.]+)/)?.[1]
  if (one) {
    return (
      <div className="screen" style={{ background: '#000', animation: 'none' }}>
        <SceneFrame scene={one} lantern={location.hash.includes('&lantern')} />
      </div>
    )
  }
  return (
    <div className="screen" style={{ padding: 16, background: '#05070a', animation: 'none' }}>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(4, 1fr)', gap: 10 }}>
        {Object.keys(scenes).map((id) => (
          <figure key={id} style={{ margin: 0 }}>
            <div style={{ position: 'relative', aspectRatio: '16 / 9', borderRadius: 6, overflow: 'hidden' }}><SceneFrame scene={id} /></div>
            <figcaption style={{ font: '12px var(--sans)', color: '#9aa', marginTop: 4 }}>{id}</figcaption>
          </figure>
        ))}
      </div>
      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(10, 1fr)', gap: 8, marginTop: 16 }}>
        {cases.flatMap((c) => c.people).map((p) => (
          <div key={p.id} style={{ aspectRatio: '300 / 380', borderRadius: 6, overflow: 'hidden' }}><Portrait spec={p.portrait} /></div>
        ))}
      </div>
    </div>
  )
}
