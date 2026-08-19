import { useState } from 'react'
import { motion } from 'framer-motion'
import { Star, Zap, CheckCircle } from 'lucide-react'
import { skillBranches, type SkillItem } from '../data/projects'
import { sfx } from '../lib/sfx'

const colors = {
  coral: 'hsl(var(--coral))',
  teal: 'hsl(var(--teal))',
  mustard: 'hsl(var(--mustard))',
}

function Pips({ lvl, maxLvl, color }: { lvl: number; maxLvl: number; color: keyof typeof colors }) {
  return (
    <div className="flex gap-1.5">
      {Array.from({ length: maxLvl }).map((_, i) => (
        <span
          key={i}
          className="size-3 rotate-45 border-[1.5px] border-[hsl(var(--ink))] transition-transform duration-200"
          style={{
            background: i < lvl ? colors[color] : 'white',
            transform: i < lvl ? 'rotate(45deg) scale(1)' : 'rotate(45deg) scale(0.85)',
          }}
        />
      ))}
    </div>
  )
}

function SkillCard({
  skill,
  branchColor,
  isSelected,
  onSelect,
}: {
  skill: SkillItem
  branchColor: keyof typeof colors
  isSelected: boolean
  onSelect: () => void
}) {
  return (
    <motion.div
      whileHover={{ y: -3 }}
      onClick={() => {
        sfx.tick()
        onSelect()
      }}
      className={`sticker-sm cursor-pointer rounded-xl bg-white p-3.5 transition-all ${
        isSelected ? 'ring-2 ring-[hsl(var(--ink))] shadow-lg bg-[hsl(var(--paper-light))]' : ''
      }`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="font-display text-sm font-bold text-[hsl(var(--ink))]">{skill.name}</span>
        <Pips lvl={skill.lvl} maxLvl={skill.maxLvl} color={branchColor} />
      </div>

      <p className="mt-1.5 text-xs font-medium text-[hsl(var(--ink-soft))]">{skill.desc}</p>

      {/* Concrete highlights */}
      <div className="mt-2.5 flex flex-wrap gap-1">
        {skill.highlights.map((h, i) => (
          <span
            key={i}
            className="rounded border border-[hsl(var(--ink)/0.15)] bg-[hsl(var(--paper))] px-1.5 py-0.5 font-mono2 text-[9px] font-semibold text-[hsl(var(--ink))]"
          >
            {h}
          </span>
        ))}
      </div>
    </motion.div>
  )
}

export default function SkillTree() {
  const [activeSkill, setActiveSkill] = useState<string | null>(null)
  const [xp, setXp] = useState(1420)

  const boostXp = () => {
    sfx.coin()
    setXp((x) => x + 50)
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
          <p className="mt-3 max-w-lg text-sm font-medium text-[hsl(var(--ink-soft))]">
            Focused gameplay systems & engine architecture. Click any ability card to inspect concrete implementation highlights.
          </p>

          {/* Interactive XP Widget */}
          <button
            onClick={boostXp}
            className="sticker-sm sticker-hover sticker-press mt-4 flex items-center gap-2 rounded-full bg-white px-4 py-1.5 font-mono2 text-xs font-bold text-[hsl(var(--ink))]"
          >
            <Zap className="size-3.5 fill-[hsl(var(--mustard))] text-[hsl(var(--mustard))]" />
            <span>DEV XP: {xp} PTS</span>
            <span className="text-[hsl(var(--coral))] font-bold">+50</span>
          </button>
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
            <Star className="size-5 fill-[hsl(var(--mustard))] text-[hsl(var(--mustard))]" />
            <div>
              <span className="font-display text-lg font-extrabold tracking-wide sm:text-xl">
                CLASS: GAMEPLAY & SYSTEMS PROGRAMMER
              </span>
              <span className="ml-2 font-mono2 text-[10px] text-[hsl(var(--teal))]">LVL.22 ACTIVE</span>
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

        {/* 3 Skill Branches */}
        <div className="mx-auto mt-8 grid max-w-6xl gap-6 md:mt-0 md:grid-cols-3">
          {skillBranches.map((branch, bi) => (
            <motion.div
              key={branch.name}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: bi * 0.12, type: 'spring', bounce: 0.3 }}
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
                    {branch.type === 'CORE' ? 'MASTERED' : 'TRAINING'}
                  </span>
                </div>

                <h3 className="mt-2 font-display text-lg font-extrabold" style={{ color: colors[branch.color] }}>
                  {branch.name}
                </h3>
                <p className="mt-1 text-xs font-medium text-[hsl(var(--ink-soft))] leading-snug">{branch.summary}</p>

                {/* Ability Cards within this branch */}
                <div className="mt-4 space-y-3">
                  {branch.skills.map((s) => (
                    <SkillCard
                      key={s.name}
                      skill={s}
                      branchColor={branch.color}
                      isSelected={activeSkill === s.name}
                      onSelect={() => setActiveSkill(activeSkill === s.name ? null : s.name)}
                    />
                  ))}
                </div>
              </div>

              {/* Branch Footer Note */}
              <div className="mt-4 border-t border-[hsl(var(--ink)/0.15)] pt-2.5 font-mono2 text-[10px] text-[hsl(var(--ink-soft))] flex items-center gap-1.5">
                <CheckCircle className="size-3 text-[hsl(var(--teal))]" />
                <span>Verified in playable game prototypes & builds</span>
              </div>
            </motion.div>
          ))}
        </div>

        <p className="mt-10 text-center font-mono2 text-xs text-[hsl(var(--ink-soft))]">
          * Focused on core engineering depth rather than shallow keyword stuffing.
        </p>
      </div>
    </section>
  )
}
