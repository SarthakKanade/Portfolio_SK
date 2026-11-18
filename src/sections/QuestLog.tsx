import { motion } from 'framer-motion'
import { Flag, Scroll, Award, Sparkles } from 'lucide-react'
import { campaignLog } from '../data/projects'

const tagBg: Record<string, string> = {
  teal: 'bg-[hsl(var(--teal))] text-[hsl(var(--ink))]',
  coral: 'bg-[hsl(var(--coral))] text-white',
  mustard: 'bg-[hsl(var(--mustard))] text-[hsl(var(--ink))]',
}

export default function QuestLog() {
  return (
    <section id="log" className="mx-auto max-w-4xl scroll-mt-24 px-5 py-24">
      {/* Header */}
      <div className="mb-12">
        <div className="font-mono2 text-xs font-bold tracking-[0.35em] text-[hsl(var(--coral))]">
          // CHRONICLES OF GROWTH
        </div>
        <h2 className="mt-2 font-display text-4xl font-extrabold sm:text-6xl">CAMPAIGN LOG</h2>
        <p className="mt-2 max-w-lg text-sm font-medium text-[hsl(var(--ink-soft))]">
          An authentic development journey: from first C# scripts in Guardian's Oath to autonomic systems in CTRL+HEART and authoritative multiplayer Netcode in Shootopia.
        </p>
      </div>

      {/* Campaign Timeline Nodes */}
      <div className="relative ml-4 border-l-[3px] border-dashed border-[hsl(var(--ink))] pl-8 sm:ml-8 sm:pl-12">
        {campaignLog.map((quest, i) => {
          const isFinal = i === campaignLog.length - 1
          return (
            <motion.div
              key={quest.title}
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: '-60px' }}
              transition={{ delay: i * 0.08 }}
              className="relative mb-8 last:mb-0"
            >
              {/* Milestone Pin Icon */}
              <span
                className={`absolute -left-[46px] top-1 grid size-8 -translate-x-px place-items-center rounded-full border-[3px] border-[hsl(var(--ink))] sm:-left-[62px] ${
                  isFinal ? 'bg-[hsl(var(--coral))] text-white' : 'bg-[hsl(var(--mustard))] text-[hsl(var(--ink))]'
                }`}
              >
                {isFinal ? <Sparkles className="size-4" /> : <Flag className="size-3.5" />}
              </span>

              {/* Milestone Card */}
              <div
                className={`sticker sticker-hover rounded-xl p-4 sm:p-6 ${
                  isFinal ? 'bg-[hsl(var(--paper-light))] ring-2 ring-[hsl(var(--coral))]' : 'bg-white'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono2 text-xs font-bold tracking-wider text-[hsl(var(--ink-soft))]">
                    {quest.chapter}
                  </span>
                  <span
                    className={`sticker-sm rounded-md px-2 py-0.5 font-mono2 text-[10px] font-bold tracking-wider ${
                      tagBg[quest.tagColor]
                    }`}
                  >
                    {quest.tag}
                  </span>
                </div>

                <h3 className="mt-2 flex items-center gap-2 font-display text-xl font-extrabold text-[hsl(var(--ink))]">
                  <Scroll className="size-4 shrink-0 text-[hsl(var(--coral))]" /> {quest.title}
                </h3>

                <p className="mt-2 text-xs sm:text-sm font-medium leading-relaxed text-[hsl(var(--ink-soft))]">
                  {quest.desc}
                </p>

                {/* Core Architectural Milestone */}
                <div className="mt-3.5 flex items-center gap-1.5 rounded-lg border border-[hsl(var(--ink)/0.12)] bg-[hsl(var(--paper))] px-3 py-1.5 font-mono2 text-[11px] font-bold text-[hsl(var(--ink))]">
                  <Award className="size-3.5 text-[hsl(var(--coral))]" />
                  <span>CORE MILESTONE: {quest.statBoost}</span>
                </div>
              </div>
            </motion.div>
          )
        })}
      </div>
    </section>
  )
}
