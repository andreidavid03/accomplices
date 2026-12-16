import type { Ambience } from './types'

/** Where the music is: the menus, the investigation desk, or the reckoning at the end. */
export type Mood = 'menu' | 'desk' | 'finale'

/** Levels for the three channels, 0 to 1. */
export interface Mix {
  music: number
  ambience: number
  effects: number
}

interface Piece {
  bpm: number
  /** Each bar: a bass note and the chord voiced above it (MIDI numbers). */
  bars: { bass: number; chord: number[] }[]
  /** Notes the melody may walk along. */
  scale: number[]
  /** How busy the piano is: chance of a note on each half-beat. */
  arp: number
  /** Chance of a melody note on each beat, in the phrases that carry one. */
  tune: number
  pad: number
}

/*
 * The score. Slow, soft, minor: a felt piano over a warm pad, the way a late-night
 * detective story sounds. Each piece loops its chords but never plays the same notes twice.
 */
const PIECES: Record<Mood, Piece> = {
  // A minor nocturne: Am9, Fmaj9, Dm9, E7(b9).
  menu: {
    bpm: 64,
    bars: [
      { bass: 45, chord: [57, 60, 64, 67, 71] },
      { bass: 41, chord: [53, 57, 60, 64, 67] },
      { bass: 38, chord: [50, 53, 57, 60, 64] },
      { bass: 40, chord: [52, 56, 59, 62, 65] },
    ],
    scale: [64, 67, 69, 71, 72, 74, 76, 79, 81],
    arp: 0.55,
    tune: 0.42,
    pad: 1,
  },
  // D minor, thinking: Dm9, Bbmaj7, Gm9, A7sus4.
  desk: {
    bpm: 56,
    bars: [
      { bass: 38, chord: [50, 53, 57, 60, 64] },
      { bass: 34, chord: [50, 53, 57, 62] },
      { bass: 43, chord: [53, 57, 58, 62] },
      { bass: 45, chord: [50, 52, 55, 57, 62] },
    ],
    scale: [62, 64, 65, 67, 69, 70, 72, 74],
    arp: 0.34,
    tune: 0.22,
    pad: 0.8,
  },
  // C minor, the end of the case: Cm(add9), Abmaj7, Fm9, G7(b9).
  finale: {
    bpm: 50,
    bars: [
      { bass: 36, chord: [55, 60, 62, 63, 67] },
      { bass: 44, chord: [51, 55, 60, 63, 67] },
      { bass: 41, chord: [51, 56, 60, 63, 67] },
      { bass: 43, chord: [53, 55, 59, 62, 68] },
    ],
    scale: [60, 62, 63, 65, 67, 68, 71, 72, 75],
    arp: 0.4,
    tune: 0.3,
    pad: 1.1,
  },
}

const hz = (midi: number) => 440 * 2 ** ((midi - 69) / 12)

/**
 * Everything you hear is synthesised: there are no audio files. Ambience is filtered noise
 * plus a slow drone; effects are short envelopes on oscillators; the music is a generative
 * piano and pad played through a synthetic room.
 */
class AudioEngine {
  private ctx: AudioContext | null = null
  private master: GainNode | null = null
  private buses: { music: GainNode; ambience: GainNode; effects: GainNode } | null = null
  private reverb: ConvolverNode | null = null
  private noise: AudioBuffer | null = null
  private ambience: { gain: GainNode; stop: () => void } | null = null
  private ambienceKind: Ambience | 'menu' | null = null
  private music: { gain: GainNode; timer: number } | null = null
  private mood: Mood | null = null
  private mix: Mix = { music: 0.7, ambience: 0.8, effects: 0.8 }
  private lastHover = 0
  enabled = true

  private ensure(): AudioContext | null {
    if (!this.enabled) return null
    if (!this.ctx) {
      const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext
      if (!Ctor) return null
      const ctx = new Ctor()
      this.ctx = ctx
      // A gentle limiter on the way out, so a chord landing on an effect never clips.
      const limiter = ctx.createDynamicsCompressor()
      limiter.threshold.value = -12
      limiter.ratio.value = 4
      limiter.attack.value = 0.005
      limiter.release.value = 0.25
      limiter.connect(ctx.destination)
      this.master = ctx.createGain()
      this.master.gain.value = 0.6
      this.master.connect(limiter)

      this.reverb = ctx.createConvolver()
      this.reverb.buffer = this.room(ctx)
      const wet = ctx.createGain()
      wet.gain.value = 0.55
      this.reverb.connect(wet).connect(this.master)

      const bus = (level: number, send: number) => {
        const g = ctx.createGain()
        g.gain.value = level
        g.connect(this.master!)
        if (send > 0) {
          const s = ctx.createGain()
          s.gain.value = send
          g.connect(s).connect(this.reverb!)
        }
        return g
      }
      this.buses = {
        music: bus(this.mix.music * 0.42, 0.7),
        ambience: bus(this.mix.ambience, 0),
        effects: bus(this.mix.effects, 0.22),
      }
    }
    if (this.ctx.state === 'suspended') void this.ctx.resume()
    return this.ctx
  }

  /** A synthetic room: stereo noise with a long, darkening tail. */
  private room(ctx: AudioContext) {
    const seconds = 3.4
    const len = Math.floor(ctx.sampleRate * seconds)
    const buffer = ctx.createBuffer(2, len, ctx.sampleRate)
    for (let ch = 0; ch < 2; ch++) {
      const data = buffer.getChannelData(ch)
      let low = 0
      for (let i = 0; i < len; i++) {
        const t = i / len
        low += 0.3 * (Math.random() * 2 - 1 - low)
        data[i] = i < ctx.sampleRate * 0.012 ? 0 : low * (1 - t) ** 2.8
      }
    }
    return buffer
  }

  /** Call from a click or key press: browsers only let sound start after one. */
  wake() {
    this.ensure()
  }

  setEnabled(on: boolean) {
    this.enabled = on
    if (!on) {
      this.stopAmbience()
      this.stopMusic()
    } else {
      if (this.ambienceKind) {
        const kind = this.ambienceKind
        this.ambienceKind = null
        this.setAmbience(kind)
      }
      if (this.mood) {
        const mood = this.mood
        this.mood = null
        this.setMusic(mood)
      }
    }
  }

  setMix(mix: Mix) {
    this.mix = mix
    if (!this.ctx || !this.buses) return
    const now = this.ctx.currentTime
    this.buses.music.gain.setTargetAtTime(mix.music * 0.42, now, 0.08)
    this.buses.ambience.gain.setTargetAtTime(mix.ambience, now, 0.08)
    this.buses.effects.gain.setTargetAtTime(mix.effects, now, 0.08)
  }

  private noiseBuffer(ctx: AudioContext, seconds = 3) {
    const buffer = ctx.createBuffer(1, ctx.sampleRate * seconds, ctx.sampleRate)
    const data = buffer.getChannelData(0)
    let last = 0
    for (let i = 0; i < data.length; i++) {
      // Slightly browned noise: softer on the ear than white.
      const white = Math.random() * 2 - 1
      last = (last + 0.04 * white) / 1.04
      data[i] = last * 6 + white * 0.15
    }
    return buffer
  }

  /* ---------- ambience ---------- */

  private stopAmbience() {
    const a = this.ambience
    if (!a || !this.ctx) return
    a.gain.gain.cancelScheduledValues(this.ctx.currentTime)
    a.gain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.4)
    setTimeout(a.stop, 1600)
    this.ambience = null
  }

  setAmbience(kind: Ambience | 'menu' | null) {
    if (kind === this.ambienceKind && this.ambience) return
    this.ambienceKind = kind
    this.stopAmbience()
    if (!kind) return
    const ctx = this.ensure()
    if (!ctx || !this.buses) return

    const out = ctx.createGain()
    out.gain.value = 0
    out.connect(this.buses.ambience)
    const nodes: (AudioScheduledSourceNode)[] = []

    const noise = ctx.createBufferSource()
    noise.buffer = this.noiseBuffer(ctx)
    noise.loop = true
    const filter = ctx.createBiquadFilter()
    const noiseGain = ctx.createGain()
    noise.connect(filter).connect(noiseGain).connect(out)
    nodes.push(noise)

    // The slow swell that makes sea and wind breathe.
    const lfo = ctx.createOscillator()
    const lfoDepth = ctx.createGain()
    lfo.connect(lfoDepth).connect(noiseGain.gain)
    nodes.push(lfo)

    const drone = (freq: number, level: number) => {
      const osc = ctx.createOscillator()
      osc.type = 'sine'
      osc.frequency.value = freq
      const g = ctx.createGain()
      g.gain.value = level
      osc.connect(g).connect(out)
      nodes.push(osc)
    }

    switch (kind) {
      case 'rain':
        filter.type = 'highpass'; filter.frequency.value = 1400
        noiseGain.gain.value = 0.22; lfo.frequency.value = 0.07; lfoDepth.gain.value = 0.05
        drone(55, 0.05); drone(82.4, 0.025)
        break
      case 'sea':
        filter.type = 'lowpass'; filter.frequency.value = 520
        noiseGain.gain.value = 0.5; lfo.frequency.value = 0.11; lfoDepth.gain.value = 0.38
        drone(49, 0.05); drone(73.4, 0.02)
        break
      case 'shore':
        filter.type = 'lowpass'; filter.frequency.value = 900
        noiseGain.gain.value = 0.3; lfo.frequency.value = 0.09; lfoDepth.gain.value = 0.24
        drone(65.4, 0.035); drone(98, 0.02)
        break
      case 'wind':
        filter.type = 'bandpass'; filter.frequency.value = 420; filter.Q.value = 0.8
        noiseGain.gain.value = 0.45; lfo.frequency.value = 0.16; lfoDepth.gain.value = 0.3
        drone(46.2, 0.05)
        break
      case 'room':
        // Tuned to D, so it sits under the desk music rather than against it.
        filter.type = 'lowpass'; filter.frequency.value = 260
        noiseGain.gain.value = 0.2; lfo.frequency.value = 0.05; lfoDepth.gain.value = 0.04
        drone(73.4, 0.05); drone(110, 0.025); drone(146.8, 0.01)
        break
      case 'menu':
        // Rain at the window of the title screen's study.
        filter.type = 'highpass'; filter.frequency.value = 1100
        noiseGain.gain.value = 0.16; lfo.frequency.value = 0.06; lfoDepth.gain.value = 0.04
        drone(55, 0.035)
        break
    }

    nodes.forEach((n) => n.start())
    out.gain.setTargetAtTime(0.5, ctx.currentTime, 1.2)
    this.ambience = { gain: out, stop: () => nodes.forEach((n) => { try { n.stop() } catch { /* already stopped */ } }) }
  }

  /* ---------- music ---------- */

  private stopMusic() {
    const m = this.music
    if (!m || !this.ctx) return
    clearInterval(m.timer)
    m.gain.gain.cancelScheduledValues(this.ctx.currentTime)
    m.gain.gain.setTargetAtTime(0, this.ctx.currentTime, 0.9)
    setTimeout(() => m.gain.disconnect(), 6000)
    this.music = null
  }

  setMusic(mood: Mood | null) {
    if (mood === this.mood && this.music) return
    this.mood = mood
    this.stopMusic()
    if (!mood) return
    const ctx = this.ensure()
    if (!ctx || !this.buses) return

    const piece = PIECES[mood]
    const out = ctx.createGain()
    out.gain.value = 0
    out.connect(this.buses.music)
    out.gain.setTargetAtTime(1, ctx.currentTime + 0.2, 1.4)

    const beat = 60 / piece.bpm
    const barLen = beat * 4
    let bar = 0
    let next = ctx.currentTime + 0.25
    let note = piece.scale[Math.floor(piece.scale.length / 2)]

    const playBar = (t0: number) => {
      const { bass, chord } = piece.bars[bar % piece.bars.length]
      const phrase = Math.floor(bar / piece.bars.length)
      const intro = bar < 2
      this.pad(out, t0, chord, barLen, piece.pad)
      this.bass(out, t0, bass, barLen)
      if (bar % 2 === 1) this.bass(out, t0 + beat * 2.5, bass + 12, barLen * 0.5, 0.35)

      if (!intro) {
        // Broken chords in the right hand, an octave up, thinning out at the end of each phrase.
        const tones = chord.slice(1).map((m) => m + 12)
        const thin = bar % piece.bars.length === piece.bars.length - 1 ? 0.5 : 1
        for (let s = 0; s < 8; s++) {
          if (Math.random() > piece.arp * thin * (s === 0 ? 1.6 : 1)) continue
          const pick = tones[(s * 2 + phrase) % tones.length]
          const swing = s % 2 ? beat * 0.08 : 0
          this.piano(out, t0 + s * (beat / 2) + swing + Math.random() * 0.02, pick, 0.12 + Math.random() * 0.06)
        }
      }

      // Every other phrase, a melody wanders over the top, leaning on chord tones on the beat.
      if (phrase % 2 === 1) {
        for (let b = 0; b < 4; b++) {
          if (Math.random() > piece.tune * (b === 0 ? 1.5 : 1)) continue
          const i = piece.scale.indexOf(note)
          const step = Math.round((Math.random() - 0.5) * 4)
          let ni = Math.max(0, Math.min(piece.scale.length - 1, (i < 0 ? 3 : i) + step))
          if (b === 0) {
            const pcs = chord.map((m) => m % 12)
            const near = piece.scale.findIndex((m, k) => Math.abs(k - ni) <= 1 && pcs.includes(m % 12))
            if (near >= 0) ni = near
          }
          note = piece.scale[ni]
          const late = Math.random() < 0.3 ? beat / 2 : 0
          this.piano(out, t0 + b * beat + late, note, 0.2 + Math.random() * 0.06, 1.25)
        }
      }
      bar++
    }

    const timer = window.setInterval(() => {
      if (ctx.state !== 'running') return
      while (next < ctx.currentTime + 1.5) {
        playBar(next)
        next += barLen
      }
    }, 300)
    this.music = { gain: out, timer }
  }

  /** A soft felt piano: a few decaying partials through a dark filter. */
  private piano(out: AudioNode, t: number, midi: number, vel: number, sustain = 1) {
    const ctx = this.ctx!
    const f = hz(midi)
    const env = ctx.createGain()
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = Math.min(5200, f * 5)
    filter.Q.value = 0.4
    filter.connect(env).connect(out)
    const decay = Math.max(0.5, (2.4 - (midi - 48) * 0.035) * sustain)
    env.gain.setValueAtTime(0, t)
    env.gain.linearRampToValueAtTime(vel, t + 0.008)
    env.gain.setTargetAtTime(vel * 0.4, t + 0.008, 0.14)
    env.gain.setTargetAtTime(0, t + 0.3, decay)
    const end = t + 0.3 + decay * 5
    ;[[1, 1], [2, 0.36], [3, 0.12], [4.02, 0.05]].forEach(([ratio, amp]) => {
      const osc = ctx.createOscillator()
      osc.frequency.value = f * ratio
      osc.detune.value = (Math.random() - 0.5) * 6
      const g = ctx.createGain()
      g.gain.value = amp
      osc.connect(g).connect(filter)
      osc.start(t)
      osc.stop(end)
    })
  }

  /** A warm bed under the chord: detuned triangles, slow to arrive and slow to leave. */
  private pad(out: AudioNode, t: number, chord: number[], len: number, level: number) {
    const ctx = this.ctx!
    const env = ctx.createGain()
    const filter = ctx.createBiquadFilter()
    filter.type = 'lowpass'
    filter.frequency.value = 820
    filter.connect(env).connect(out)
    const peak = 0.016 * level
    env.gain.setValueAtTime(0, t)
    env.gain.linearRampToValueAtTime(peak, t + len * 0.45)
    env.gain.setValueAtTime(peak, t + len * 0.8)
    env.gain.linearRampToValueAtTime(0, t + len * 1.35)
    chord.forEach((m) => {
      ;[-7, 7].forEach((cents) => {
        const osc = ctx.createOscillator()
        osc.type = 'triangle'
        osc.frequency.value = hz(m)
        osc.detune.value = cents
        osc.connect(filter)
        osc.start(t)
        osc.stop(t + len * 1.4)
      })
    })
  }

  private bass(out: AudioNode, t: number, midi: number, len: number, level = 1) {
    const ctx = this.ctx!
    const osc = ctx.createOscillator()
    osc.frequency.value = hz(midi)
    const env = ctx.createGain()
    const peak = 0.09 * level
    env.gain.setValueAtTime(0, t)
    env.gain.linearRampToValueAtTime(peak, t + 0.04)
    env.gain.setTargetAtTime(0, t + 0.05, len * 0.35)
    osc.connect(env).connect(out)
    osc.start(t)
    osc.stop(t + len * 1.6)
  }

  /* ---------- effects ---------- */

  private tone(freq: number, at: number, dur: number, level: number, type: OscillatorType = 'sine', slideTo?: number) {
    const ctx = this.ensure()
    if (!ctx || !this.buses) return
    const t = ctx.currentTime + at
    const osc = ctx.createOscillator()
    osc.type = type
    osc.frequency.setValueAtTime(freq, t)
    if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + dur)
    const g = ctx.createGain()
    g.gain.setValueAtTime(0.0001, t)
    g.gain.exponentialRampToValueAtTime(level, t + 0.012)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    osc.connect(g).connect(this.buses.effects)
    osc.start(t)
    osc.stop(t + dur + 0.05)
  }

  private burst(dur: number, level: number, freq: number, q = 1) {
    const ctx = this.ensure()
    if (!ctx || !this.buses) return
    this.noise ??= this.noiseBuffer(ctx, 0.5)
    const src = ctx.createBufferSource()
    src.buffer = this.noise
    const f = ctx.createBiquadFilter()
    f.type = 'bandpass'; f.frequency.value = freq; f.Q.value = q
    const g = ctx.createGain()
    const t = ctx.currentTime
    g.gain.setValueAtTime(level, t)
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur)
    src.connect(f).connect(g).connect(this.buses.effects)
    src.start(t, Math.random() * 0.3)
    src.stop(t + dur + 0.05)
  }

  /** The faint tick of a pointer crossing something it can press. */
  hover() {
    if (!this.ctx || this.ctx.state !== 'running') return
    const now = performance.now()
    if (now - this.lastHover < 45) return
    this.lastHover = now
    this.burst(0.018, 0.09, 4200, 3)
  }

  click() { this.tone(520, 0, 0.06, 0.05, 'triangle', 380); this.burst(0.02, 0.12, 2800, 2) }
  paper() { this.burst(0.18, 0.5, 2600, 0.7) }
  type() { this.burst(0.03, 0.25, 3200, 2) }
  found() { this.tone(659, 0, 0.5, 0.08); this.tone(988, 0.09, 0.6, 0.06) }
  insight() { [523, 659, 784, 1047].forEach((f, i) => this.tone(f, i * 0.09, 0.9, 0.06)) }
  wrong() { this.tone(160, 0, 0.3, 0.12, 'sawtooth', 90) }
  unlock() { this.burst(0.05, 0.6, 1800, 3); this.tone(880, 0.07, 0.4, 0.06); this.tone(1320, 0.16, 0.6, 0.05) }
  string() { this.tone(196, 0, 0.7, 0.12, 'triangle', 190) }
  heartbeat() { this.tone(58, 0, 0.16, 0.3); this.tone(52, 0.2, 0.2, 0.22) }
  press() { this.tone(98, 0, 0.5, 0.16, 'sawtooth', 62); this.burst(0.2, 0.3, 300, 1) }
  chapter() { [220, 277, 330, 440].forEach((f, i) => this.tone(f, i * 0.16, 1.8, 0.07)) }
  verdict() { this.tone(110, 0, 2.2, 0.14); this.tone(164.8, 0.05, 2.2, 0.08); this.tone(220, 0.1, 2.4, 0.06) }
  /** The title's first chord, when the players arrive. */
  arrive() { [45, 57, 64, 71].forEach((m, i) => this.tone(hz(m), i * 0.05, 3.2, 0.05)) }
}

export const audio = new AudioEngine()

// For poking at the mix from the browser console while developing.
if (import.meta.env.DEV) (window as unknown as { __audio: AudioEngine }).__audio = audio
