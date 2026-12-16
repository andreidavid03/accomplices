import { useEffect, useRef } from 'react'

const VERT = `
attribute vec2 p;
void main() { gl_Position = vec4(p, 0.0, 1.0); }
`

/**
 * One fragment shader, three moods:
 *   0  city night: rain on glass, drifting fog, bokeh street lights
 *   1  storm sea: rolling swell, a lighthouse beam sweeping through spray
 *   2  dusk shore: a low sun, slow water, heat-haze dust
 */
const FRAG = `
precision highp float;
uniform vec2 uRes;
uniform float uTime;
uniform float uMode;
uniform vec3 uA;
uniform vec3 uB;
uniform vec2 uMouse;
uniform float uDim;

float hash(vec2 p) { p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1, 0)), u.x), mix(hash(i + vec2(0, 1)), hash(i + vec2(1, 1)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 5; i++) { v += a * noise(p); p = p * 2.03 + vec2(17.1, 9.2); a *= 0.5; }
  return v;
}

float bokeh(vec2 uv, float t) {
  float sum = 0.0;
  for (int i = 0; i < 14; i++) {
    float fi = float(i);
    vec2 c = vec2(hash(vec2(fi, 1.7)) * 2.6 - 1.3, hash(vec2(fi, 9.1)) * 0.9 - 0.55);
    c.x += sin(t * 0.07 + fi) * 0.05;
    float r = 0.035 + hash(vec2(fi, 4.4)) * 0.09;
    float d = length(uv - c);
    float flick = 0.6 + 0.4 * sin(t * (0.4 + hash(vec2(fi, 2.2))) + fi * 3.0);
    sum += smoothstep(r, r * 0.72, d) * (0.25 + 0.5 * hash(vec2(fi, 7.7))) * flick;
  }
  return sum;
}

float rain(vec2 uv, float t) {
  float r = 0.0;
  for (int l = 0; l < 3; l++) {
    float fl = float(l);
    float scale = 18.0 + fl * 16.0;
    vec2 g = uv * vec2(scale, scale * 0.12);
    g.x += fl * 3.7;
    g.y += t * (1.6 + fl * 0.9) + hash(vec2(floor(g.x), fl)) * 20.0;
    vec2 id = floor(g);
    vec2 f = fract(g) - 0.5;
    float on = step(0.72, hash(id + fl * 11.0));
    float streak = smoothstep(0.07, 0.0, abs(f.x + (hash(id) - 0.5) * 0.5)) * smoothstep(0.5, 0.0, abs(f.y));
    r += streak * on * (0.5 - fl * 0.12);
  }
  return r;
}

void main() {
  vec2 uv = (gl_FragCoord.xy - 0.5 * uRes) / uRes.y;
  vec2 st = gl_FragCoord.xy / uRes;
  float t = uTime;
  vec3 col;

  if (uMode < 0.5) {
    col = mix(vec3(0.015, 0.02, 0.035), uA * 0.22, smoothstep(-0.6, 0.7, uv.y + fbm(uv * 1.5 + t * 0.02) * 0.4));
    float b = bokeh(uv + uMouse * 0.03, t);
    col += mix(uB, uA, fbm(uv * 3.0)) * b * 0.55;
    float fog = fbm(uv * 1.8 + vec2(t * 0.03, -t * 0.012));
    col += uA * 0.1 * fog * fog * 1.6;
    float rn = rain(uv + vec2(uv.y * 0.12, 0.0), t);
    col += vec3(0.55, 0.62, 0.75) * rn * 0.2;
    float sweep = smoothstep(0.35, 0.0, abs(uv.x - uv.y * 0.6 + 0.9 - mod(t * 0.05, 3.2)));
    col += uB * sweep * 0.035;
  } else if (uMode < 1.5) {
    float horizon = -0.06;
    float sky = smoothstep(horizon, 0.7, uv.y);
    col = mix(uA * 0.16, vec3(0.012, 0.018, 0.03), sky);
    float cloud = fbm(vec2(uv.x * 1.3 + t * 0.03, uv.y * 2.6 - t * 0.01));
    col += uA * 0.16 * smoothstep(0.4, 0.9, cloud) * step(horizon, uv.y);
    vec2 lp = vec2(0.46 + uMouse.x * 0.02, 0.2);
    vec2 d = uv - lp;
    float ang = atan(d.y, d.x);
    float beamA = t * 0.42;
    float diff = abs(mod(ang - beamA + 3.14159, 6.28318) - 3.14159);
    float diff2 = abs(mod(ang - beamA, 6.28318) - 3.14159);
    float reach = exp(-length(d) * 1.1);
    float beam = (smoothstep(0.24, 0.0, diff) + smoothstep(0.24, 0.0, diff2)) * reach;
    float haze = 0.55 + 0.45 * fbm(uv * 4.0 + t * 0.1);
    col += uB * beam * haze * 0.6;
    col += uB * smoothstep(0.05, 0.0, length(d)) * 1.3;
    col += uB * 0.2 * exp(-length(d) * 6.0);
    if (uv.y < horizon) {
      float depth = (horizon - uv.y);
      float w = fbm(vec2(uv.x * 3.0 / (depth + 0.18) + t * 0.22, 5.0 / (depth + 0.12) + t * 0.55));
      vec3 sea = mix(vec3(0.008, 0.016, 0.028), uA * 0.2, w * 0.8);
      float glint = smoothstep(0.62, 0.9, w) * exp(-abs(uv.x - lp.x) * 2.2) * (0.3 + beam * 2.5);
      col = sea + uB * glint * 0.4;
      col += vec3(0.6, 0.7, 0.8) * smoothstep(0.78, 0.98, w) * 0.07;
    }
    col += vec3(0.6, 0.66, 0.75) * rain(uv + vec2(uv.y * 0.3, 0.0), t * 1.3) * 0.1;
  } else {
    float horizon = -0.02;
    vec2 sun = vec2(-0.32 + uMouse.x * 0.02, 0.08);
    float sd = length(uv - sun);
    col = mix(uA * 0.55, vec3(0.03, 0.03, 0.07), smoothstep(-0.1, 0.75, uv.y));
    col += uB * exp(-sd * 3.2) * 0.75;
    col += vec3(1.0, 0.86, 0.66) * smoothstep(0.07, 0.055, sd) * 0.8;
    float cl = fbm(vec2(uv.x * 2.0 - t * 0.012, uv.y * 7.0));
    col = mix(col, uB * 0.55, smoothstep(0.52, 0.85, cl) * 0.3 * step(horizon, uv.y));
    if (uv.y < horizon) {
      float depth = horizon - uv.y;
      float w = fbm(vec2(uv.x * 2.2 / (depth + 0.22) + t * 0.08, 3.5 / (depth + 0.1) + t * 0.25));
      vec3 sea = mix(vec3(0.02, 0.03, 0.06), uA * 0.3, w);
      float path = exp(-abs(uv.x - sun.x) * (3.5 - depth * 2.0)) * smoothstep(0.45, 0.85, w);
      col = sea + uB * path * 0.6;
    }
    float dust = smoothstep(0.985, 1.0, noise(uv * 46.0 + vec2(t * 0.25, t * 0.11)));
    col += uB * dust * 0.3;
  }

  float vig = smoothstep(1.25, 0.25, length((st - 0.5) * vec2(1.25, 1.0)) * 1.5);
  col *= mix(0.25, 1.0, vig);
  col += (hash(gl_FragCoord.xy + fract(t) * 91.0) - 0.5) * 0.035;
  col *= uDim;
  gl_FragColor = vec4(max(col, 0.0), 1.0);
}
`

const hexToRgb = (hex: string): [number, number, number] => {
  const n = parseInt(hex.replace('#', ''), 16)
  return [((n >> 16) & 255) / 255, ((n >> 8) & 255) / 255, (n & 255) / 255]
}

interface Props {
  mode: 0 | 1 | 2
  colorA: string
  colorB: string
  dim?: number
}

export function ShaderBackdrop({ mode, colorA, colorB, dim = 1 }: Props) {
  const ref = useRef<HTMLCanvasElement>(null)
  const params = useRef({ mode, colorA, colorB, dim })
  params.current = { mode, colorA, colorB, dim }
  const redraw = useRef<(() => void) | null>(null)
  useEffect(() => { redraw.current?.() }, [mode, colorA, colorB, dim])

  useEffect(() => {
    const canvas = ref.current
    if (!canvas) return
    const gl = canvas.getContext('webgl', { antialias: false, alpha: false, powerPreference: 'low-power' })
    if (!gl) {
      canvas.classList.add('shader-fallback')
      return
    }
    const compile = (type: number, src: string) => {
      const shader = gl.createShader(type)!
      gl.shaderSource(shader, src)
      gl.compileShader(shader)
      if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) console.warn(gl.getShaderInfoLog(shader))
      return shader
    }
    const program = gl.createProgram()!
    gl.attachShader(program, compile(gl.VERTEX_SHADER, VERT))
    gl.attachShader(program, compile(gl.FRAGMENT_SHADER, FRAG))
    gl.linkProgram(program)
    gl.useProgram(program)

    const buffer = gl.createBuffer()
    gl.bindBuffer(gl.ARRAY_BUFFER, buffer)
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW)
    const loc = gl.getAttribLocation(program, 'p')
    gl.enableVertexAttribArray(loc)
    gl.vertexAttribPointer(loc, 2, gl.FLOAT, false, 0, 0)

    const u = (name: string) => gl.getUniformLocation(program, name)
    const uRes = u('uRes'), uTime = u('uTime'), uMode = u('uMode'), uA = u('uA'), uB = u('uB'), uMouse = u('uMouse'), uDim = u('uDim')

    const mouse = { x: 0, y: 0, tx: 0, ty: 0 }
    const onMove = (e: PointerEvent) => {
      mouse.tx = (e.clientX / window.innerWidth) * 2 - 1
      mouse.ty = (e.clientY / window.innerHeight) * 2 - 1
    }
    window.addEventListener('pointermove', onMove)

    const resize = () => {
      // The shader is soft by nature, so render it small and let the browser upscale.
      const scale = Math.min(window.devicePixelRatio || 1, 1.25) * 0.75
      canvas.width = Math.max(2, Math.floor(canvas.clientWidth * scale))
      canvas.height = Math.max(2, Math.floor(canvas.clientHeight * scale))
      gl.viewport(0, 0, canvas.width, canvas.height)
    }
    resize()
    window.addEventListener('resize', resize)

    let raf = 0
    const start = performance.now()
    let last = start
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    // A change of mood (the cabinet follows whichever case is hovered) dips to dark and back
    // rather than cutting from one sky to another.
    const shown = { ...params.current, k: 1 }
    const frame = (now: number) => {
      const p = params.current
      const dt = Math.min(0.1, (now - last) / 1000)
      last = now
      const changed = p.mode !== shown.mode || p.colorA !== shown.colorA || p.colorB !== shown.colorB
      if (changed && !reduce) {
        shown.k = Math.max(0, shown.k - dt / 0.22)
        if (shown.k === 0) Object.assign(shown, p, { k: 0 })
      } else {
        if (changed) Object.assign(shown, p)
        shown.k = reduce ? 1 : Math.min(1, shown.k + dt / 0.45)
      }
      mouse.x += (mouse.tx - mouse.x) * 0.04
      mouse.y += (mouse.ty - mouse.y) * 0.04
      gl.uniform2f(uRes, canvas.width, canvas.height)
      gl.uniform1f(uTime, reduce ? 12 : (now - start) / 1000)
      gl.uniform1f(uMode, shown.mode)
      gl.uniform3fv(uA, hexToRgb(shown.colorA))
      gl.uniform3fv(uB, hexToRgb(shown.colorB))
      gl.uniform2f(uMouse, mouse.x, mouse.y)
      gl.uniform1f(uDim, p.dim * shown.k * shown.k * (3 - 2 * shown.k))
      gl.drawArrays(gl.TRIANGLE_STRIP, 0, 4)
      if (!reduce) raf = requestAnimationFrame(frame)
    }
    raf = requestAnimationFrame(frame)
    // With motion reduced there is no loop, so redraw the still frame whenever the mood changes.
    redraw.current = reduce ? () => { raf = requestAnimationFrame(frame) } : null

    const onVisibility = () => {
      cancelAnimationFrame(raf)
      if (!document.hidden && !reduce) raf = requestAnimationFrame(frame)
    }
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('resize', resize)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [])

  return <canvas ref={ref} className="shader-backdrop" aria-hidden="true" />
}
