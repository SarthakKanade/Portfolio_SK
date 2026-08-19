// ============================================================================
//  WebAudio 8-Bit Synthesizer Engine — Zero external audio files required.
//  Pure mathematical oscillators for authentic retro gaming feedback.
// ============================================================================

let ctx: AudioContext | null = null
let enabled = false
const listeners = new Set<(on: boolean) => void>()

function ac(): AudioContext {
  if (!ctx) {
    const AudioCtx = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext
    ctx = new AudioCtx()
  }
  if (ctx.state === 'suspended') {
    ctx.resume()
  }
  return ctx
}

function blip(freq: number, dur: number, type: OscillatorType, vol: number, slide = 0, delay = 0) {
  if (!enabled) return
  try {
    const c = ac()
    const startTime = c.currentTime + delay
    const o = c.createOscillator()
    const g = c.createGain()

    o.type = type
    o.frequency.setValueAtTime(freq, startTime)
    if (slide !== 0) {
      o.frequency.exponentialRampToValueAtTime(Math.max(40, freq + slide), startTime + dur)
    }

    g.gain.setValueAtTime(vol, startTime)
    g.gain.exponentialRampToValueAtTime(0.0001, startTime + dur)

    o.connect(g).connect(c.destination)
    o.start(startTime)
    o.stop(startTime + dur)
  } catch {
    // Audio context may be restricted by browser policy before interaction
  }
}

export const sfx = {
  get enabled() {
    return enabled
  },
  toggle() {
    enabled = !enabled
    if (enabled) ac()
    listeners.forEach((l) => l(enabled))
    return enabled
  },
  subscribe(l: (on: boolean) => void) {
    listeners.add(l)
    return () => {
      listeners.delete(l)
    }
  },
  hover() {
    blip(880, 0.04, 'square', 0.02)
  },
  tick() {
    blip(660, 0.03, 'triangle', 0.025)
  },
  coin() {
    blip(988, 0.07, 'square', 0.04)
    blip(1319, 0.16, 'square', 0.04, 0, 0.06)
  },
  equip() {
    blip(520, 0.05, 'triangle', 0.04)
    blip(1040, 0.08, 'sine', 0.04, 0, 0.04)
  },
  dialogue() {
    blip(420 + Math.random() * 80, 0.025, 'triangle', 0.015)
  },
  whoosh() {
    blip(280, 0.22, 'sawtooth', 0.025, -180)
  },
  start() {
    blip(523, 0.09, 'square', 0.04)
    blip(659, 0.09, 'square', 0.04, 0, 0.08)
    blip(784, 0.09, 'square', 0.04, 0, 0.16)
    blip(1047, 0.22, 'square', 0.05, 0, 0.24)
  },
  levelUp() {
    blip(440, 0.08, 'triangle', 0.04, 0, 0.00)
    blip(554, 0.08, 'triangle', 0.04, 0, 0.07)
    blip(659, 0.08, 'triangle', 0.04, 0, 0.14)
    blip(880, 0.25, 'square', 0.05, 0, 0.21)
  },
}
