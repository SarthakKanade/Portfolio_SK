import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Zap, Cpu, Sparkles, Terminal } from 'lucide-react'
import { skillBranches, type SkillItem, type SkillBranch } from '../data/projects'
import { sfx } from '../lib/sfx'

const colors = {
  coral: 'hsl(var(--coral))',
  teal: 'hsl(var(--teal))',
  mustard: 'hsl(var(--mustard))',
}

export default function SkillTree() {
  const [selectedSkillName, setSelectedSkillName] = useState<string>(
    skillBranches[0].skills[0].name
  )

  // Find currently selected skill and its parent branch
  let currentSkill: SkillItem = skillBranches[0].skills[0]
  let currentBranch: SkillBranch = skillBranches[0]

  for (const branch of skillBranches) {
    const found = branch.skills.find((s) => s.name === selectedSkillName)
    if (found) {
      currentSkill = found
      currentBranch = branch
      break
    }
  }

  return (
    <section
      id="skills"
      className="relative scroll-mt-24 border-y-[3px] border-[hsl(var(--ink))] bg-[hsl(var(--paper-deep))] py-24"
    >
      <div className="mx-auto max-w-6xl px-5">
        {/* Section Header */}
        <div className="flex flex-col items-center text-center">
          <div className="font-mono2 text-xs font-bold tracking-[0.35em] text-[hsl(var(--coral))]">
            // SPECIALIZATION MATRIX
          </div>
          <h2 className="mt-2 font-display text-4xl font-extrabold sm:text-6xl">TECH LOADOUT</h2>
          <p className="mt-3 max-w-xl text-sm font-medium text-[hsl(var(--ink-soft))]">
            Focused gameplay systems, engine architecture, and multiplayer networking. Click any node to inspect architecture and implementation details.
          </p>

          {/* Quick Technical Architecture Badge */}
          <div className="sticker-sm mt-4 flex items-center gap-2 rounded-full bg-white px-4 py-1.5 font-mono2 text-xs font-bold text-[hsl(var(--ink))]">
            <Zap className="size-3.5 fill-[hsl(var(--mustard))] text-[hsl(var(--mustard))]" />
            <span>CORE SYSTEMS & PRODUCTION PIPELINES</span>
          </div>
        </div>

        {/* Root Node: Character Class */}
        <div className="relative z-10 mx-auto mt-10 w-fit">
          <motion.div
            initial={{ scale: 0.9, opacity: 0 }}
            whileInView={{ scale: 1, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ type: 'spring', bounce: 0.4 }}
            className="sticker flex items-center gap-3 rounded-2xl bg-[hsl(var(--ink))] px-6 py-3 text-[hsl(var(--paper))]"
          >
            <Cpu className="size-5 text-[hsl(var(--mustard))]" />
            <div>
              <span className="font-display text-lg font-extrabold tracking-wide sm:text-xl">
                ROLE: GAMEPLAY & SYSTEMS PROGRAMMER
              </span>
              <span className="ml-2 font-mono2 text-[10px] text-[hsl(var(--teal))]">CORE SPECIALIZATION</span>
            </div>
          </motion.div>
        </div>

        {/* SVG Animated Connector Tree (Desktop) */}
        <svg
          className="pointer-events-none mx-auto hidden h-16 w-full max-w-4xl md:block"
          viewBox="0 0 100 40"
          preserveAspectRatio="none"
        >
          <path
            className="path-ants"
            d="M50,0 C50,18 16,18 16,40"
            fill="none"
            stroke="hsl(var(--ink))"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="path-ants"
            d="M50,0 L50,40"
            fill="none"
            stroke="hsl(var(--ink))"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
          <path
            className="path-ants"
            d="M50,0 C50,18 84,18 84,40"
            fill="none"
            stroke="hsl(var(--ink))"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>

        {/* 3 Skill Branches (Side-by-side Columns with Clickable Nodes) */}
        <div className="mx-auto mt-8 grid max-w-6xl gap-5 md:mt-0 md:grid-cols-3">
          {skillBranches.map((branch, bi) => (
            <motion.div
              key={branch.name}
              initial={{ opacity: 0, y: 25 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: bi * 0.1, type: 'spring', bounce: 0.25 }}
              className="sticker rounded-2xl bg-[hsl(var(--paper))] p-5 flex flex-col justify-between"
              style={{ boxShadow: `6px 6px 0 ${colors[branch.color]}, 6px 6px 0 3px hsl(var(--ink))` }}
            >
              <div>
                {/* Branch Tag Header */}
                <div className="flex items-center justify-between gap-2 border-b-2 border-[hsl(var(--ink))] pb-2.5">
                  <span className="font-mono2 text-[10px] font-bold tracking-widest text-[hsl(var(--ink-soft))]">
                    {branch.tag}
                  </span>
                  <span
                    className="sticker-sm rounded px-2 py-0.5 font-mono2 text-[9px] font-bold"
                    style={{ background: colors[branch.color] }}
                  >
                    {branch.statusBadge}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-lg font-extrabold" style={{ color: colors[branch.color] }}>
                  {branch.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[hsl(var(--ink-soft))] leading-snug min-h-[2.75rem]">
                  {branch.summary}
                </p>

                {/* Compact Interactive Skill Nodes (Full Names Visible) */}
                <div className="mt-4 space-y-2">
                  {branch.skills.map((skill) => {
                    const isSelected = selectedSkillName === skill.name
                    return (
                      <button
                        key={skill.name}
                        onClick={() => {
                          sfx.tick()
                          setSelectedSkillName(skill.name)
                        }}
                        onMouseEnter={() => sfx.hover()}
                        className={`sticker-sm w-full rounded-xl p-2.5 text-left transition-all flex items-start justify-between gap-2 ${
                          isSelected
                            ? 'bg-[hsl(var(--paper-light))] ring-2 ring-[hsl(var(--ink))] shadow-md'
                            : 'bg-white hover:bg-[hsl(var(--paper-deep))]'
                        }`}
                      >
                        <div className="flex items-start gap-2.5 min-w-0">
                          <span
                            className={`mt-1 size-2 shrink-0 rounded-full transition-transform ${
                              isSelected ? 'scale-125 ring-2 ring-[hsl(var(--ink)/0.3)]' : ''
                            }`}
                            style={{ background: colors[branch.color] }}
                          />
                          <span className="font-display text-xs sm:text-[13px] font-bold leading-snug text-[hsl(var(--ink))]">
                            {skill.name}
                          </span>
                        </div>
                        <span
                          className={`font-mono2 text-[9px] font-extrabold shrink-0 mt-0.5 px-1.5 py-0.5 rounded transition-all ${
                            isSelected
                              ? 'bg-[hsl(var(--ink))] text-white'
                              : 'text-[hsl(var(--ink-soft))] bg-[hsl(var(--paper-deep))]'
                          }`}
                        >
                          {isSelected ? 'ACTIVE ◄' : '►'}
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Active Skill Inspector Console */}
        <AnimatePresence mode="wait">
          {currentSkill && (
            <motion.div
              key={currentSkill.name}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
              className="sticker mx-auto mt-8 max-w-6xl rounded-2xl bg-white p-5 sm:p-7"
              style={{
                boxShadow: `6px 6px 0 ${colors[currentBranch.color]}, 6px 6px 0 3px hsl(var(--ink))`,
              }}
            >
              {/* Inspector Header */}
              <div className="flex flex-col justify-between gap-2 border-b-2 border-[hsl(var(--ink))] pb-3.5 sm:flex-row sm:items-center">
                <div>
                  <div className="flex items-center gap-2 font-mono2 text-[10px] font-bold tracking-widest text-[hsl(var(--ink-soft))]">
                    <Terminal className="size-3 text-[hsl(var(--coral))]" />
                    <span>{currentBranch.name} // {currentBranch.statusBadge}</span>
                  </div>
                  <h3 className="mt-1 font-display text-2xl font-extrabold sm:text-3xl text-[hsl(var(--ink))]">
                    {currentSkill.name}
                  </h3>
                </div>

                <div className="flex items-center gap-1.5 self-start rounded-lg border border-[hsl(var(--ink)/0.15)] bg-[hsl(var(--paper))] px-3 py-1 font-mono2 text-[10px] font-bold sm:self-auto">
                  <Sparkles className="size-3.5 text-[hsl(var(--coral))]" />
                  <span>INSPECTING SYSTEM LOADOUT</span>
                </div>
              </div>

              {/* Skill Description */}
              <p className="mt-4 text-sm sm:text-base font-medium leading-relaxed text-[hsl(var(--ink))]">
                {currentSkill.desc}
              </p>

              {/* Concrete Implementation Highlights */}
              <div className="mt-4 border-t border-[hsl(var(--ink)/0.1)] pt-3.5">
                <div className="font-mono2 text-[10px] font-bold tracking-wider text-[hsl(var(--ink-soft))] mb-2">
                  ▸ CONCRETE IMPLEMENTATION HIGHLIGHTS:
                </div>
                <div className="flex flex-wrap gap-2">
                  {currentSkill.highlights.map((h, i) => (
                    <span
                      key={i}
                      className="rounded-lg border-2 border-[hsl(var(--ink))] bg-[hsl(var(--paper))] px-2.5 py-1 font-mono2 text-xs font-bold text-[hsl(var(--ink))]"
                    >
                      {h}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        <p className="mt-8 text-center font-mono2 text-xs text-[hsl(var(--ink-soft))]">
          * Click any of the 15 specialization nodes above to inspect its architecture & implementation highlights.
        </p>
      </div>
    </section>
  )
}
