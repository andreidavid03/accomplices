import { useId, type CSSProperties, type ReactNode } from 'react'

/** Scenes are drawn in a fixed 1600x900 space and scaled to cover the viewport. */
export const W = 1600
export const H = 900

export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a |= 0; a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const useSvgId = () => useId().replace(/[^a-zA-Z0-9]/g, '')

/** A light that actually lights the room: the area around it is spared from the scene's shade. */
export interface Light {
  x: number
  y: number
  r: number
  ry?: number
  color: string
  /** 0 to 1: how fully it holds back the dark, and how strongly it tints what it falls on. */
  power?: number
}

/**
 * How a scene is lit. SceneFrame lays this over the drawing: the room falls away into `shade`
 * except where a light reaches, lit surfaces take on the light's colour, and haze hangs low.
 */
export interface Rig {
  shade: string
  /** How far the unlit parts of the room fall, 0 to 1. */
  depth: number
  lights: Light[]
  haze?: { color: string; y0: number; y1: number; o: number }
}

/** A parallax layer. Positive depth moves with the pointer (foreground), negative against it. */
export function Layer({ depth, children }: { depth: number; children: ReactNode }) {
  return <g className="px-layer" style={{ '--d': depth } as CSSProperties}>{children}</g>
}

export function VGrad({ id, stops }: { id: string; stops: [number, string, number?][] }) {
  return (
    <linearGradient id={id} x1="0" y1="0" x2="0" y2="1">
      {stops.map(([o, c, a], i) => <stop key={i} offset={o} stopColor={c} stopOpacity={a ?? 1} />)}
    </linearGradient>
  )
}

/** Soft additive light: lamps, embers, the moon. */
export function Glow({ x, y, r, color, o = 0.9, flicker, ry }: { x: number; y: number; r: number; color: string; o?: number; flicker?: boolean; ry?: number }) {
  const id = useSvgId()
  // Each flame keeps its own rhythm, so two lamps in a room never pulse in step.
  const k = ((x * 7 + y * 13) % 97) / 97
  const rhythm = flicker ? { animationDelay: `${(-k * 5).toFixed(2)}s`, animationDuration: `${(3.6 + k * 2.2).toFixed(2)}s` } : null
  return (
    <g className={flicker ? 'fx-flicker' : undefined} style={{ mixBlendMode: 'screen', ...rhythm }}>
      <defs>
        <radialGradient id={id}>
          <stop offset="0" stopColor={color} stopOpacity={o} />
          <stop offset="0.35" stopColor={color} stopOpacity={o * 0.42} />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
      </defs>
      <ellipse cx={x} cy={y} rx={r} ry={ry ?? r} fill={`url(#${id})`} />
    </g>
  )
}

/** A shaft of light: a quadrilateral that fades along its length. */
export function Shaft({ points, color, o = 0.35, x1 = 0, y1 = 0, x2 = 0, y2 = 1 }: { points: string; color: string; o?: number; x1?: number; y1?: number; x2?: number; y2?: number }) {
  const id = useSvgId()
  return (
    <g style={{ mixBlendMode: 'screen' }}>
      <defs>
        <linearGradient id={id} x1={x1} y1={y1} x2={x2} y2={y2}>
          <stop offset="0" stopColor={color} stopOpacity={o} />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polygon points={points} fill={`url(#${id})`} />
    </g>
  )
}

/** Back wall and a floor in simple one-point perspective. */
export function Room({ wall, wallLow, floor, floorFar, horizon = 610, boards = 14, vanish = 800 }: { wall: string; wallLow: string; floor: string; floorFar: string; horizon?: number; boards?: number; vanish?: number }) {
  const id = useSvgId()
  const lines = []
  for (let i = 0; i <= boards; i++) {
    const x = -500 + (i * (W + 1000)) / boards
    lines.push(<line key={i} x1={vanish + (x - vanish) * 0.42} y1={horizon} x2={x} y2={H} stroke="#000" strokeOpacity="0.28" strokeWidth="2" />)
  }
  return (
    <g>
      <defs>
        <VGrad id={`${id}w`} stops={[[0, wall], [1, wallLow]]} />
        <VGrad id={`${id}f`} stops={[[0, floorFar], [1, floor]]} />
        <VGrad id={`${id}ao`} stops={[[0, '#000', 0], [1, '#000', 0.42]]} />
        <linearGradient id={`${id}sides`} x1="0" y1="0" x2="1" y2="0">
          <stop offset="0" stopColor="#000" stopOpacity="0.45" /><stop offset="0.16" stopColor="#000" stopOpacity="0" />
          <stop offset="0.84" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity="0.45" />
        </linearGradient>
      </defs>
      <rect width={W} height={horizon} fill={`url(#${id}w)`} />
      <rect y={horizon} width={W} height={H - horizon} fill={`url(#${id}f)`} />
      {lines}
      {/* contact shadow where wall meets floor and ceiling, and corners that fall off into the dark */}
      <rect y={horizon - 110} width={W} height="110" fill={`url(#${id}ao)`} />
      <rect y={horizon} width={W} height="120" fill={`url(#${id}ao)`} transform={`matrix(1 0 0 -1 0 ${horizon * 2 + 120})`} opacity="0.8" />
      <rect width={W} height="140" fill={`url(#${id}ao)`} transform="matrix(1 0 0 -1 0 140)" opacity="0.7" />
      <rect width={W} height={H} fill={`url(#${id}sides)`} />
      <rect y={horizon - 14} width={W} height="14" fill="#000" opacity="0.35" />
      <rect y={horizon} width={W} height="5" fill="#fff" opacity="0.04" />
    </g>
  )
}

/** A tall night window with mullions; optional rain streaks, and children for the view beyond the glass. */
export function NightWindow({ x, y, w, h, cols = 3, rows = 4, sky = '#16233a', skyLow = '#31465f', frame = '#0c0f15', rain, arch, children }: { x: number; y: number; w: number; h: number; cols?: number; rows?: number; sky?: string; skyLow?: string; frame?: string; rain?: boolean; arch?: boolean; children?: ReactNode }) {
  const id = useSvgId()
  const r = rng(Math.round(x * 13 + y))
  const shape = arch
    ? `M${x} ${y + h}V${y + w / 2}a${w / 2} ${w / 2} 0 0 1 ${w} 0V${y + h}Z`
    : `M${x} ${y}h${w}v${h}h${-w}Z`
  return (
    <g>
      <defs>
        <VGrad id={`${id}s`} stops={[[0, sky], [1, skyLow]]} />
        <clipPath id={`${id}c`}><path d={shape} /></clipPath>
      </defs>
      <path d={shape} fill={`url(#${id}s)`} />
      <g clipPath={`url(#${id}c)`}>
        {/* whatever is out there: a skyline, a sea */}
        {children}
        {rain && Array.from({ length: 34 }, (_, i) => {
          const rx = x + r() * w
          const ry = y + r() * h
          const len = 24 + r() * 60
          return <line key={i} className="fx-drip" style={{ animationDelay: `${-r() * 6}s`, animationDuration: `${4 + r() * 5}s` }} x1={rx} y1={ry} x2={rx - 3} y2={ry + len} stroke="#cfe0ff" strokeOpacity={0.12 + r() * 0.22} strokeWidth="1.6" strokeLinecap="round" />
        })}
        {/* the room reflected faintly in the glass */}
        <path d={`M${x + w * 0.12} ${y + h}L${x + w * 0.62} ${y}H${x + w * 0.8}L${x + w * 0.3} ${y + h}Z`} fill="#fff" opacity="0.05" />
        <path d={`M${x + w * 0.42} ${y + h}L${x + w * 0.92} ${y}H${x + w * 0.97}L${x + w * 0.47} ${y + h}Z`} fill="#fff" opacity="0.035" />
        {Array.from({ length: cols - 1 }, (_, i) => <rect key={`c${i}`} x={x + ((i + 1) * w) / cols - 4} y={y} width="8" height={h} fill={frame} />)}
        {Array.from({ length: rows - 1 }, (_, i) => <rect key={`r${i}`} x={x} y={y + ((i + 1) * h) / rows - 4} width={w} height="8" fill={frame} />)}
        <path d={shape} fill="none" stroke="#000" strokeOpacity="0.5" strokeWidth="26" />
      </g>
      <path d={shape} fill="none" stroke={frame} strokeWidth="16" />
      <rect x={x - 22} y={y + h} width={w + 44} height="16" fill={frame} />
      <rect x={x - 22} y={y + h} width={w + 44} height="3" fill={skyLow} opacity="0.45" />
    </g>
  )
}

/** Gilded picture frame. Children are the painting; leave empty for a bare wall behind the frame. */
export function PictureFrame({ x, y, w, h, children, empty, gold = '#c9a04e', dark = '#5f4418', backing = '#141a1c' }: { x: number; y: number; w: number; h: number; children?: ReactNode; empty?: boolean; gold?: string; dark?: string; backing?: string }) {
  const id = useSvgId()
  const b = Math.max(12, Math.min(w, h) * 0.085)
  return (
    <g>
      <defs>
        <linearGradient id={`${id}g`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor={gold} /><stop offset="0.5" stopColor={dark} /><stop offset="1" stopColor={gold} stopOpacity="0.75" />
        </linearGradient>
        <clipPath id={`${id}c`}><rect x={x + b} y={y + b} width={w - 2 * b} height={h - 2 * b} /></clipPath>
      </defs>
      <rect x={x + 8} y={y + 12} width={w} height={h} fill="#000" opacity="0.45" />
      <rect x={x} y={y} width={w} height={h} fill={`url(#${id}g)`} />
      {/* bevel: the top and left mouldings catch the light, the others turn away */}
      <path d={`M${x + 1.5} ${y + h - 1.5}V${y + 1.5}H${x + w - 1.5}`} fill="none" stroke="#fff6dc" strokeOpacity="0.35" strokeWidth="3" />
      <path d={`M${x + w - 1.5} ${y + 1.5}V${y + h - 1.5}H${x + 1.5}`} fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="3" />
      <rect x={x + b * 0.34} y={y + b * 0.34} width={w - b * 0.68} height={h - b * 0.68} fill="none" stroke="#000" strokeOpacity="0.35" strokeWidth="2" />
      <rect x={x + b} y={y + b} width={w - 2 * b} height={h - 2 * b} fill={empty ? backing : '#0d0f12'} />
      <g clipPath={`url(#${id}c)`}>{children}</g>
      <rect x={x + b} y={y + b} width={w - 2 * b} height={h - 2 * b} fill="none" stroke="#000" strokeOpacity="0.6" strokeWidth="3" />
      {empty && <rect x={x + b} y={y + b} width={w - 2 * b} height={h - 2 * b} fill="none" stroke="#fff" strokeOpacity="0.05" strokeDasharray="3 9" />}
    </g>
  )
}

/** A row of book spines. */
export function Books({ x, y, w, h, seed, palette }: { x: number; y: number; w: number; h: number; seed: number; palette: string[] }) {
  const r = rng(seed)
  const out = []
  let cx = x
  let i = 0
  while (cx < x + w - 10) {
    const bw = 12 + r() * 22
    const bh = h * (0.7 + r() * 0.3)
    const lean = r() > 0.9 ? 6 : 0
    const fill = palette[Math.floor(r() * palette.length)]
    out.push(
      <g key={i++} transform={lean ? `rotate(${lean} ${cx} ${y + h})` : undefined}>
        <rect x={cx} y={y + h - bh} width={Math.min(bw, x + w - cx)} height={bh} fill={fill} />
        <rect x={cx} y={y + h - bh + bh * 0.16} width={Math.min(bw, x + w - cx)} height="3" fill="#fff" opacity="0.14" />
        <rect x={cx} y={y + h - bh} width="2" height={bh} fill="#000" opacity="0.3" />
      </g>,
    )
    cx += bw + 1
  }
  return <g>{out}</g>
}

export function Shelves({ x, y, w, h, rows, seed, palette, wood = '#1c1410' }: { x: number; y: number; w: number; h: number; rows: number; seed: number; palette: string[]; wood?: string }) {
  const rowH = h / rows
  return (
    <g>
      <rect x={x - 10} y={y - 10} width={w + 20} height={h + 20} fill={wood} />
      <rect x={x} y={y} width={w} height={h} fill="#000" opacity="0.5" />
      {Array.from({ length: rows }, (_, i) => (
        <g key={i}>
          <Books x={x + 6} y={y + i * rowH + 8} w={w - 12} h={rowH - 18} seed={seed + i * 7} palette={palette} />
          <rect x={x - 10} y={y + (i + 1) * rowH - 10} width={w + 20} height="10" fill={wood} />
        </g>
      ))}
    </g>
  )
}

/** Dark shape in front of everything: gives the scene a foreground to peer past. */
export function Foreground({ d, fill = '#04060a', o = 0.96 }: { d: string; fill?: string; o?: number }) {
  return <path d={d} fill={fill} opacity={o} />
}

/** Drifting specks (stars, dust) scattered deterministically. */
export function Specks({ seed, n, x = 0, y = 0, w = W, h = H, color = '#fff', max = 1.6, twinkle }: { seed: number; n: number; x?: number; y?: number; w?: number; h?: number; color?: string; max?: number; twinkle?: boolean }) {
  const r = rng(seed)
  return (
    <g>
      {Array.from({ length: n }, (_, i) => (
        <circle key={i} className={twinkle ? 'fx-twinkle' : undefined} style={twinkle ? { animationDelay: `${-r() * 5}s` } : undefined} cx={x + r() * w} cy={y + r() * h} r={0.4 + r() * max} fill={color} opacity={0.2 + r() * 0.7} />
      ))}
    </g>
  )
}

/** Jagged rock silhouette along a baseline. `rim` lights the ridge, as if from the sky behind. */
export function Rocks({ seed, x0, x1, base, height, fill, rough = 1, rim }: { seed: number; x0: number; x1: number; base: number; height: number; fill: string; rough?: number; rim?: string }) {
  const r = rng(seed)
  let ridge = ''
  const steps = Math.max(6, Math.round((x1 - x0) / 46))
  for (let i = 0; i <= steps; i++) {
    const t = i / steps
    const x = x0 + (x1 - x0) * t
    const env = Math.sin(t * Math.PI) ** 0.7
    const y = base - height * env * (0.55 + r() * 0.45 * rough)
    ridge += ` L${x.toFixed(0)} ${y.toFixed(0)}`
  }
  return (
    <g>
      <path d={`M${x0} ${base}${ridge} L${x1} ${base} Z`} fill={fill} />
      {rim && <path d={`M${ridge.slice(2)}`} fill="none" stroke={rim} strokeOpacity="0.45" strokeWidth="2.5" strokeLinejoin="round" />}
    </g>
  )
}

/** Rolling water: stacked wavy bands. */
export function Waves({ y, rows, color, colorFar, seed, amp = 9 }: { y: number; rows: number; color: string; colorFar: string; seed: number; amp?: number }) {
  const id = useSvgId()
  const r = rng(seed)
  const bands = []
  for (let i = 0; i < rows; i++) {
    const t = i / (rows - 1)
    const by = y + (H - y) * t * t
    const a = amp * (0.4 + t * 1.6)
    const len = 120 + t * 260
    let crest = `M-200 ${by}`
    for (let x = -200; x <= W + 200; x += len) crest += ` q${len / 4} ${-a * (0.6 + r())} ${len / 2} 0 t${len / 2} 0`
    bands.push(
      <g key={i} className="fx-swell" style={{ animationDuration: `${7 + t * 6}s`, animationDelay: `${-r() * 8}s` }}>
        <path d={`${crest} V${H} H-200 Z`} fill={`url(#${id})`} opacity={0.5 + t * 0.5} />
        {/* light caught along the crest */}
        <path d={crest} fill="none" stroke={colorFar} strokeOpacity={0.18 + t * 0.2} strokeWidth={1 + t * 2} />
      </g>,
    )
  }
  return (
    <g>
      <defs><VGrad id={id} stops={[[0, colorFar], [1, color]]} /></defs>
      {bands}
    </g>
  )
}
