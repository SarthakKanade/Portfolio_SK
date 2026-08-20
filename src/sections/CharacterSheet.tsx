import { useEffect, useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  Package,
  Layers,
  Sparkles,
  Bug,
  Zap,
  Target,
  Terminal,
  CheckCircle2,
  FileText,
} from 'lucide-react'
import {
  characterStats,
  characterMetrics,
  characterTraits,
  bioText,
  equippedGear,
  RESUME_LINK,
  type GearItem,
  type CharacterTrait,
} from '../data/projects'
import photoFormal from '../assets/art/photo-formal.jpeg'
import { sfx } from '../lib/sfx'

function useTypewriter(text: string, start: boolean, speed = 18) {
  const [out, setOut] = useState('')
  useEffect(() => {
    if (!start) return
    let i = 0
    const t = setInterval(() => {
      i++
      setOut(text.slice(0, i))
      if (i % 4 === 0) sfx.dialogue()
      if (i >= text.length) clearInterval(t)
    }, speed)
    return () => clearInterval(t)
  }, [start, text, speed])
  return out
}

const traitIcons: Record<string, React.ReactNode> = {
  systems: <Layers className="size-4 text-[hsl(var(--coral))]" />,
  kinematics: <Sparkles className="size-4 text-[hsl(var(--teal))]" />,
  troubleshooter: <Bug className="size-4 text-[hsl(var(--coral))]" />,
  velocity: <Zap className="size-4 text-[hsl(var(--mustard))]" />,
}

const archetypeTagStyles: Record<string, string> = {
  coral: 'bg-[hsl(var(--coral))] text-white',
  teal: 'bg-[hsl(var(--teal))] text-[hsl(var(--ink))]',
  mustard: 'bg-[hsl(var(--mustard))] text-[hsl(var(--ink))]',
}

export default function CharacterSheet() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const typed = useTypewriter(bioText, inView)
  const [selectedGear, setSelectedGear] = useState<GearItem | null>(equippedGear[0])
  const [activeTrait, setActiveTrait] = useState<string | null>(characterTraits[0].id)

  return (
    <section
      id="character"
      className="border-y-[3px] border-[hsl(var(--ink))] bg-[hsl(var(--ink))] py-20 text-[hsl(var(--paper))]"
    >
      <div ref={ref} className="mx-auto max-w-6xl space-y-8 px-5">
        {/* Unified Wide Character Dossier Card with Perks Attached to the Side */}
        <motion.div
          initial={{ opacity: 0, rotate: -1, y: 30 }}
          whileInView={{ opacity: 1, rotate: 0, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="sticker rounded-2xl bg-[hsl(var(--paper))] p-6 text-[hsl(var(--ink))]"
        >
          <div className="grid gap-8 lg:grid-cols-[1.1fr_1.2fr]">
            {/* Left Wing: Profile, Telemetry Metrics, Core Info & Loadout */}
            <div className="flex flex-col justify-between space-y-5">
              <div>
                <div className="font-mono2 text-xs font-bold tracking-[0.35em] text-[hsl(var(--coral))]">
                  // CHARACTER MATRIX
                </div>

                {/* Profile Header */}
                <div className="mt-3 flex items-center gap-4 border-b-2 border-[hsl(var(--ink))] pb-4">
                  <div className="sticker-sm size-14 shrink-0 overflow-hidden rounded-xl border-2 border-[hsl(var(--ink))] bg-[hsl(var(--mustard))]">
                    <img
                      src={photoFormal}
                      alt="Sarthak Kanade"
                      className="size-full object-cover object-top"
                    />
                  </div>
                  <div>
                    <h2 className="font-display text-2xl font-extrabold leading-none">SARTHAK KANADE</h2>
                    <div className="mt-1 font-mono2 text-xs font-bold text-[hsl(var(--coral))]">
                      ROLE: GAMEPLAY & SYSTEMS PROGRAMMER
                    </div>
                  </div>
                </div>

                {/* Telemetry Metric Counters */}
                <div className="mt-4 grid grid-cols-3 gap-2">
                  {characterMetrics.map((m) => (
                    <div
                      key={m.label}
                      className="sticker-sm rounded-xl bg-white p-2.5 text-center transition-all hover:bg-[hsl(var(--paper-deep))]"
                    >
                      <div className="font-display text-base font-extrabold text-[hsl(var(--coral))] sm:text-lg">
                        {m.value}
                      </div>
                      <div className="font-mono2 text-[9px] font-extrabold leading-tight text-[hsl(var(--ink))]">
                        {m.label}
                      </div>
                      <div className="mt-0.5 font-mono2 text-[8px] text-[hsl(var(--ink-soft))] truncate">{m.sub}</div>
                    </div>
                  ))}
                </div>

                {/* Core Info Grid */}
                <div className="mt-4 grid grid-cols-2 gap-2 border-t-2 border-[hsl(var(--ink))] pt-4">
                  {characterStats.map((s) => (
                    <div key={s.label} className="sticker-sm rounded-lg bg-white px-3 py-2">
                      <div className="font-mono2 text-[9px] font-bold tracking-widest text-[hsl(var(--ink-soft))]">
                        {s.label}
                      </div>
                      <div className="mt-0.5 text-xs font-bold text-[hsl(var(--ink))] truncate">{s.value}</div>
                    </div>
                  ))}
                </div>

                {/* Direct Resume Access Dossier Button */}
                <div className="mt-3">
                  <a
                    href={RESUME_LINK}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={() => sfx.hover()}
                    onClick={() => sfx.coin()}
                    className="sticker-sm sticker-hover sticker-press flex items-center justify-between rounded-xl bg-[hsl(var(--mustard))] px-3.5 py-2.5 font-mono2 text-xs font-bold text-[hsl(var(--ink))] transition-all hover:bg-[hsl(var(--coral))] hover:text-white"
                  >
                    <span className="flex items-center gap-2">
                      <FileText className="size-4" />
                      <span>OFFICIAL RESUME / CV DOSSIER</span>
                    </span>
                    <span className="rounded bg-white/80 px-2 py-0.5 text-[9px] font-bold text-[hsl(var(--ink))]">
                      DRIVE ↗
                    </span>
                  </a>
                </div>
              </div>

              {/* Equipped Workflow Loadout */}
              <div className="border-t-2 border-[hsl(var(--ink))] pt-4">
                <div className="mb-2.5 flex items-center justify-between">
                  <span className="flex items-center gap-1.5 font-mono2 text-xs font-bold tracking-wider text-[hsl(var(--ink))]">
                    <Package className="size-4 text-[hsl(var(--coral))]" /> WORKFLOW & GEAR
                  </span>
                  <span className="font-mono2 text-[10px] text-[hsl(var(--ink-soft))]">CLICK TO INSPECT</span>
                </div>

                <div className="grid grid-cols-5 gap-1.5">
                  {equippedGear.map((gear) => {
                    const isSelected = selectedGear?.slot === gear.slot
                    return (
                      <button
                        key={gear.slot}
                        onClick={() => {
                          sfx.equip()
                          setSelectedGear(gear)
                        }}
                        className={`sticker-sm rounded-lg p-2 text-center transition-all ${
                          isSelected
                            ? 'bg-[hsl(var(--mustard))] ring-2 ring-[hsl(var(--ink))]'
                            : 'bg-white hover:bg-[hsl(var(--paper-deep))]'
                        }`}
                      >
                        <div className="font-mono2 text-[8px] font-bold truncate text-[hsl(var(--ink-soft))]">
                          {gear.slot.split(' ')[0]}
                        </div>
                        <div className="font-mono2 text-[10px] font-extrabold truncate text-[hsl(var(--ink))]">
                          {gear.name.split(' ')[0]}
                        </div>
                      </button>
                    )
                  })}
                </div>

                {/* Gear Detail Inspector Card */}
                {selectedGear && (
                  <div className="sticker-sm mt-3 rounded-lg bg-[hsl(var(--paper-light))] p-3">
                    <div className="flex items-center justify-between">
                      <span className="font-mono2 text-[10px] font-bold text-[hsl(var(--coral))]">
                        {selectedGear.slot} // {selectedGear.type}
                      </span>
                      <span className="rounded bg-[hsl(var(--teal))] px-1.5 py-0.5 font-mono2 text-[9px] font-bold text-[hsl(var(--ink))]">
                        {selectedGear.buff}
                      </span>
                    </div>
                    <div className="mt-1 font-display text-sm font-bold text-[hsl(var(--ink))]">
                      {selectedGear.name}
                    </div>
                    <p className="mt-0.5 text-xs text-[hsl(var(--ink-soft))]">{selectedGear.desc}</p>
                  </div>
                )}
              </div>
            </div>

            {/* Right Wing: Developer Archetypes & Perks Attached to the Side */}
            <div className="border-t-2 border-[hsl(var(--ink))] pt-6 lg:border-t-0 lg:border-l-2 lg:border-[hsl(var(--ink))] lg:pl-8">
              <div className="mb-4 flex items-center justify-between border-b-2 border-[hsl(var(--ink))] pb-3">
                <span className="flex items-center gap-1.5 font-mono2 text-xs font-bold tracking-wider text-[hsl(var(--ink))]">
                  <Target className="size-4 text-[hsl(var(--coral))]" /> DEVELOPER ARCHETYPES & PERKS
                </span>
                <span className="font-mono2 text-[10px] text-[hsl(var(--ink-soft))]">CLICK TO INSPECT</span>
              </div>

              <div className="space-y-3">
                {characterTraits.map((t: CharacterTrait) => {
                  const isSelected = activeTrait === t.id
                  return (
                    <motion.div
                      key={t.id}
                      onClick={() => {
                        sfx.tick()
                        setActiveTrait(isSelected ? null : t.id)
                      }}
                      className={`sticker-sm cursor-pointer rounded-xl bg-white p-3.5 transition-all ${
                        isSelected
                          ? 'ring-2 ring-[hsl(var(--ink))] bg-[hsl(var(--paper-light))] shadow-md'
                          : 'hover:bg-[hsl(var(--paper-deep))]'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <div className="flex items-center gap-2">
                          <span className="grid size-7 place-items-center rounded-lg bg-[hsl(var(--paper))]">
                            {traitIcons[t.id]}
                          </span>
                          <span className="font-display text-sm font-bold text-[hsl(var(--ink))]">
                            {t.title}
                          </span>
                        </div>
                        <span
                          className={`sticker-sm rounded px-2 py-0.5 font-mono2 text-[8px] font-bold tracking-wider shrink-0 ${
                            archetypeTagStyles[t.tagColor]
                          }`}
                        >
                          {t.archetype}
                        </span>
                      </div>

                      <p className="mt-2 text-xs font-medium text-[hsl(var(--ink-soft))] leading-relaxed">
                        {t.desc}
                      </p>

                      {isSelected && (
                        <div className="mt-2.5 flex items-center gap-1.5 rounded-lg border border-[hsl(var(--teal)/0.4)] bg-[hsl(var(--paper))] px-2.5 py-1 font-mono2 text-[10px] font-bold text-[hsl(var(--ink))]">
                          <CheckCircle2 className="size-3.5 text-[hsl(var(--teal))] shrink-0" />
                          <span>TACTICAL IMPACT: {t.impact}</span>
                        </div>
                      )}
                    </motion.div>
                  )
                })}
              </div>
            </div>
          </div>
        </motion.div>

        {/* Wide Holographic Terminal Bio Transmission */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-100px' }}
          className="holo scanlines rounded-2xl p-6 sm:p-8"
        >
          <div className="mb-3 flex items-center justify-between border-b border-[hsl(var(--teal)/0.3)] pb-2 font-mono2 text-xs tracking-widest opacity-80">
            <span className="flex items-center gap-1.5">
              <Terminal className="size-3.5" /> TRANSMISSION // BIO.LOG
            </span>
            <span className="flex items-center gap-1.5 text-[hsl(var(--coral))]">
              <span className="size-2 rounded-full bg-[hsl(var(--coral))] animate-ping" /> REC ● LIVE
            </span>
          </div>

          <p className="caret min-h-24 font-mono2 text-sm leading-relaxed text-[hsl(var(--teal-glow))] sm:text-base">
            {typed}
          </p>

          {/* Tactical Tags */}
          <div className="mt-5 flex flex-wrap gap-2 font-mono2 text-xs">
            {[
              'SYSTEMS ARCHITECTURE',
              'TACTILE GAME FEEL',
              'PROBLEM SOLVER',
              'FAST PROTOTYPER',
              'UNITY & PHYSX',
              'CLEAN CODEBASE',
            ].map((tag) => (
              <span
                key={tag}
                className="rounded-lg border border-[hsl(var(--teal)/0.4)] bg-[hsl(228_45%_12%)] px-3 py-1 tracking-wider text-[hsl(var(--teal-glow))]"
              >
                #{tag}
              </span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
