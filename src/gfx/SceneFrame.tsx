import { useEffect, useId, useRef, type ReactNode } from 'react'
import { rigs, scenes } from '../cases/registry'
import { W, H, type Rig } from './sceneKit'

export interface SceneSpot {
  id: string
  x: number
  y: number
  label: string
  done: boolean
}

interface Props {
  scene: string
  /** Lets a scene change as the case advances (an opened panel, an unlocked drawer). */
  flags?: ReadonlySet<string>
  spots?: SceneSpot[]
  onSpot?: (id: string) => void
  /** Darkens the scene except around the pointer, so the players search by lamplight. */
  lantern?: boolean
  /** How dark the scene is away from the lamp, 0 to 1. */
  dark?: number
  weather?: 'rain' | 'dust' | 'spray' | 'none'
  /** Bump to briefly reveal every remaining hotspot. */
  sweep?: number
  /** Slow push-in, for cover art and intro slides. */
  drift?: boolean
  children?: ReactNode
}

const LANTERN_R = 470
const NO_FLAGS: ReadonlySet<string> = new Set()

export function SceneFrame({ scene, flags = NO_FLAGS, spots, onSpot, lantern, dark = 0.74, weather = 'none', sweep = 0, drift, children }: Props) {
  const frameRef = useRef<HTMLDivElement>(null)
  const svgRef = useRef<SVGSVGElement>(null)
  const gradRef = useRef<SVGRadialGradientElement>(null)
  const spotRefs = useRef(new Map<string, SVGGElement>())
  const Scene = scenes[scene]
  const rig = rigs[scene]
  const lanternId = `lantern${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const interactive = lantern || !!spots

  useEffect(() => {
    const frame = frameRef.current
    if (!frame) return
    const svg = svgRef.current
    const place = (sx: number, sy: number) => {
      gradRef.current?.setAttribute('cx', String(sx))
      gradRef.current?.setAttribute('cy', String(sy))
      spotRefs.current.forEach((el) => {
        const dx = Number(el.dataset.x) - sx
        const dy = Number(el.dataset.y) - sy
        const dist = Math.hypot(dx, dy)
        el.style.setProperty('--near', String(Math.max(0, Math.min(1, 1 - (dist - 110) / 250))))
      })
    }
    const onMove = (e: PointerEvent) => {
      const rect = frame.getBoundingClientRect()
      const nx = ((e.clientX - rect.left) / rect.width) * 2 - 1
      const ny = ((e.clientY - rect.top) / rect.height) * 2 - 1
      frame.style.setProperty('--px', nx.toFixed(3))
      frame.style.setProperty('--py', ny.toFixed(3))
      const ctm = svg?.getScreenCTM()
      if (!svg || !ctm) return
      const pt = svg.createSVGPoint()
      pt.x = e.clientX
      pt.y = e.clientY
      const p = pt.matrixTransform(ctm.inverse())
      place(p.x, p.y)
    }
    place(W / 2, H / 2)
    frame.addEventListener('pointermove', onMove)
    frame.addEventListener('pointerdown', onMove)
    return () => {
      frame.removeEventListener('pointermove', onMove)
      frame.removeEventListener('pointerdown', onMove)
    }
  }, [scene, lantern, spots?.length])

  useEffect(() => {
    const svg = svgRef.current
    if (!svg || !sweep) return
    svg.classList.add('is-sweeping')
    const timer = setTimeout(() => svg.classList.remove('is-sweeping'), 2600)
    return () => clearTimeout(timer)
  }, [sweep])

  const box = { viewBox: `0 0 ${W} ${H}`, preserveAspectRatio: 'xMidYMid slice' }

  return (
    <div ref={frameRef} className={`scene-frame ${drift ? 'is-drifting' : ''}`}>
      <div className="scene-stack">
        <svg className="scene-svg" {...box} role="img" aria-label="Scene">
          <defs>
            <filter id="softBlur" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur stdDeviation="6" /></filter>
            <filter id="bigBlur" x="-30%" y="-30%" width="160%" height="160%"><feGaussianBlur stdDeviation="18" /></filter>
          </defs>
          {Scene ? <Scene flags={flags} /> : <rect width={W} height={H} fill="#0a0c12" />}
        </svg>
        {/* The search lamp brings its own dark, so the room's shade gives way to it. */}
        {rig && <Lighting rig={rig} box={box} depth={lantern ? rig.depth * 0.6 : rig.depth} />}
        <div className="scene-mottle" aria-hidden="true" />
        {interactive && (
          <svg ref={svgRef} className="scene-svg scene-ui" {...box}>
            <defs>
              <radialGradient id={lanternId} ref={gradRef} gradientUnits="userSpaceOnUse" cx={W / 2} cy={H / 2} r={LANTERN_R}>
                <stop offset="0" stopColor="#000" stopOpacity="0" />
                <stop offset="0.45" stopColor="#000" stopOpacity={dark * 0.2} />
                <stop offset="1" stopColor="#020308" stopOpacity={dark} />
              </radialGradient>
            </defs>
            {lantern && <rect className="lantern-dark" x={-200} y={-200} width={W + 400} height={H + 400} fill={`url(#${lanternId})`} />}
            {spots && (
              <g className="spots">
                {spots.map((s) => (
                  <g
                    key={s.id}
                    ref={(el) => { if (el) spotRefs.current.set(s.id, el); else spotRefs.current.delete(s.id) }}
                    className={`spot ${s.done ? 'is-done' : ''}`}
                    data-x={s.x}
                    data-y={s.y}
                    transform={`translate(${s.x} ${s.y})`}
                    onClick={() => onSpot?.(s.id)}
                    role="button"
                    tabIndex={0}
                    aria-label={s.label}
                    onKeyDown={(e) => (e.key === 'Enter' || e.key === ' ') && onSpot?.(s.id)}
                  >
                    <circle className="spot-hit" r="52" />
                    <circle className="spot-halo" r="30" />
                    <circle className="spot-ring" r="17" />
                    <circle className="spot-dot" r="4.5" />
                    <text className="spot-label" y={s.y < 120 ? 58 : -40} textAnchor="middle">{s.label}</text>
                  </g>
                ))}
              </g>
            )}
          </svg>
        )}
      </div>
      {weather !== 'none' && <Weather kind={weather} />}
      <div className="scene-grain" aria-hidden="true" />
      <div className="scene-vignette" aria-hidden="true" />
      {children}
    </div>
  )
}

/**
 * The scene's light, laid over the drawing as still layers so it costs nothing per frame:
 * a multiply pass that lets the room fall into shade away from its lights, an overlay pass
 * that gives lit surfaces the colour of what lights them, and an optional screen of low haze.
 */
function Lighting({ rig, box, depth }: { rig: Rig; box: { viewBox: string; preserveAspectRatio: string }; depth: number }) {
  const id = `rig${useId().replace(/[^a-zA-Z0-9]/g, '')}`
  const big = { x: -200, y: -200, width: W + 400, height: H + 400 }
  return (
    <>
      <svg className="scene-svg scene-shade" {...box} aria-hidden="true">
        <defs>
          {rig.lights.map((l, i) => (
            <radialGradient key={i} id={`${id}h${i}`}>
              <stop offset="0" stopColor="#000" stopOpacity={l.power ?? 1} />
              <stop offset="0.4" stopColor="#000" stopOpacity={(l.power ?? 1) * 0.72} />
              <stop offset="0.75" stopColor="#000" stopOpacity={(l.power ?? 1) * 0.26} />
              <stop offset="1" stopColor="#000" stopOpacity="0" />
            </radialGradient>
          ))}
          <mask id={`${id}m`} maskUnits="userSpaceOnUse" {...big}>
            <rect {...big} fill="#fff" />
            {rig.lights.map((l, i) => <ellipse key={i} cx={l.x} cy={l.y} rx={l.r} ry={l.ry ?? l.r} fill={`url(#${id}h${i})`} />)}
          </mask>
        </defs>
        <rect {...big} fill={rig.shade} opacity={depth} mask={`url(#${id}m)`} />
      </svg>
      <svg className="scene-svg scene-tint" {...box} aria-hidden="true">
        <defs>
          {rig.lights.map((l, i) => (
            <radialGradient key={i} id={`${id}t${i}`}>
              <stop offset="0" stopColor={l.color} stopOpacity={0.75 * (l.power ?? 1)} />
              <stop offset="0.5" stopColor={l.color} stopOpacity={0.3 * (l.power ?? 1)} />
              <stop offset="1" stopColor={l.color} stopOpacity="0" />
            </radialGradient>
          ))}
        </defs>
        {rig.lights.map((l, i) => <ellipse key={i} cx={l.x} cy={l.y} rx={l.r} ry={l.ry ?? l.r} fill={`url(#${id}t${i})`} />)}
      </svg>
      {rig.haze && (
        <svg className="scene-svg scene-haze" {...box} aria-hidden="true">
          <defs>
            <linearGradient id={`${id}z`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor={rig.haze.color} stopOpacity="0" />
              <stop offset="0.6" stopColor={rig.haze.color} stopOpacity={rig.haze.o} />
              <stop offset="1" stopColor={rig.haze.color} stopOpacity={rig.haze.o * 0.6} />
            </linearGradient>
          </defs>
          <rect x={-200} y={rig.haze.y0} width={W + 400} height={rig.haze.y1 - rig.haze.y0} fill={`url(#${id}z)`} />
        </svg>
      )}
    </>
  )
}

function Weather({ kind }: { kind: 'rain' | 'dust' | 'spray' }) {
  const ref = useRef<HTMLCanvasElement>(null)
  useEffect(() => {
    const canvas = ref.current
    const ctx = canvas?.getContext('2d')
    if (!canvas || !ctx) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    let w = 0, h = 0
    const resize = () => {
      w = canvas.width = canvas.clientWidth
      h = canvas.height = canvas.clientHeight
    }
    resize()
    window.addEventListener('resize', resize)

    const count = kind === 'rain' ? 150 : kind === 'spray' ? 110 : 60
    const parts = Array.from({ length: count }, () => ({
      x: Math.random(), y: Math.random(), z: 0.3 + Math.random() * 0.7, p: Math.random() * Math.PI * 2,
    }))
    let raf = 0
    let last = performance.now()
    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      ctx.clearRect(0, 0, w, h)
      for (const p of parts) {
        if (kind === 'rain') {
          p.y += dt * (0.9 + p.z * 1.3)
          p.x -= dt * 0.12 * p.z
          if (p.y > 1.05) { p.y = -0.05; p.x = Math.random() * 1.15 }
          const len = 12 + p.z * 26
          ctx.strokeStyle = `rgba(190,210,240,${0.05 + p.z * 0.16})`
          ctx.lineWidth = p.z * 1.3
          ctx.beginPath()
          ctx.moveTo(p.x * w, p.y * h)
          ctx.lineTo(p.x * w - len * 0.13, p.y * h + len)
          ctx.stroke()
        } else if (kind === 'spray') {
          p.x += dt * (0.25 + p.z * 0.5)
          p.y += dt * (0.05 + Math.sin(now / 900 + p.p) * 0.06)
          if (p.x > 1.05) { p.x = -0.05; p.y = Math.random() }
          ctx.fillStyle = `rgba(215,230,245,${0.05 + p.z * 0.2})`
          ctx.beginPath()
          ctx.ellipse(p.x * w, p.y * h, 1 + p.z * 5, 0.6 + p.z * 1.2, -0.15, 0, Math.PI * 2)
          ctx.fill()
        } else {
          p.p += dt * 0.5
          p.y -= dt * 0.012 * p.z
          p.x += Math.sin(p.p) * dt * 0.012
          if (p.y < -0.02) p.y = 1.02
          const glow = 0.25 + 0.75 * Math.abs(Math.sin(p.p * 0.7))
          ctx.fillStyle = `rgba(255,226,180,${0.05 + glow * 0.22 * p.z})`
          ctx.beginPath()
          ctx.arc(p.x * w, p.y * h, 0.6 + p.z * 1.7, 0, Math.PI * 2)
          ctx.fill()
        }
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [kind])
  return <canvas ref={ref} className="scene-weather" aria-hidden="true" />
}
