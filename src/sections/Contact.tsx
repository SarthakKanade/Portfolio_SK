import { useEffect, useRef, useState } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import { Mail, Github, Linkedin, MessageSquare, Send, FileText, ExternalLink } from 'lucide-react'
import Mascot from '../components/Mascot'
import { contactLinks, npcDialogOptions } from '../data/projects'
import { sfx } from '../lib/sfx'

const icons: Record<string, React.ReactNode> = {
  Resume: <FileText className="size-4 text-[hsl(var(--coral))]" />,
  Email: <Mail className="size-4 text-[hsl(var(--mustard))]" />,
  LinkedIn: <Linkedin className="size-4 text-[hsl(var(--teal))]" />,
  GitHub: <Github className="size-4 text-white" />,
}

const INTRO_LINE = 'A wild SARTHAK appeared! He looks hirable and ready to build games. What will you do?'

export default function Contact() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [typedChars, setTypedChars] = useState(0)
  const [selectedDialog, setSelectedDialog] = useState<string | null>(null)

  useEffect(() => {
    if (!inView) return
    let i = 0
    const t = setInterval(() => {
      i++
      setTypedChars(i)
      if (i % 5 === 0) sfx.dialogue()
      if (i >= INTRO_LINE.length) clearInterval(t)
    }, 22)
    return () => clearInterval(t)
  }, [inView])

  const activeOption = npcDialogOptions.find((o) => o.id === selectedDialog)

  return (
    <section id="contact" ref={ref} className="relative mx-auto max-w-4xl scroll-mt-24 px-5 py-24">
      {/* Header */}
      <div className="mb-10 text-center">
        <div className="font-mono2 text-xs font-bold tracking-[0.35em] text-[hsl(var(--coral))]">
          // FINAL BOSS: THE INBOX
        </div>
        <h2 className="mt-2 font-display text-4xl font-extrabold sm:text-6xl">NPC ENCOUNTER</h2>
        <p className="mt-2 text-sm font-medium text-[hsl(var(--ink-soft))]">
          Initiate dialogue tree or select a direct transmission channel below.
        </p>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '-100px' }}
        className="relative"
      >
        {/* Mascot companion positioned cleanly to the side without chatbox */}
        <div className="pointer-events-none absolute -top-20 -right-12 sm:-right-24 md:-right-36 lg:-right-48 xl:-right-56 z-20 hidden md:block">
          <div className="pointer-events-auto scale-90 lg:scale-100">
            <Mascot showDialogue={false} />
          </div>
        </div>

        {/* Holo Tactical Battle / Dialogue Box */}
        <div className="holo scanlines rounded-2xl p-6 sm:p-10">
          <div className="mb-2 flex items-center justify-between border-b border-[hsl(var(--teal)/0.3)] pb-2 font-mono2 text-xs tracking-widest opacity-80">
            <span>!! BATTLE TURN: 01 // ENCOUNTER ACTIVE !!</span>
            <span className="text-[hsl(var(--mustard))]">HP: 100% · READY</span>
          </div>

          {/* Typewriter Prompt */}
          <p className="caret min-h-14 font-mono2 text-base leading-relaxed text-[hsl(var(--teal-glow))] sm:text-xl">
            {INTRO_LINE.slice(0, typedChars)}
          </p>

          {/* Interactive Dialogue Choices */}
          <div className="mt-6 border-t border-[hsl(var(--teal)/0.25)] pt-4">
            <div className="flex items-center justify-between font-mono2 text-xs font-bold tracking-wider text-[hsl(var(--mustard))]">
              <span>▸ SELECT DIALOGUE PROMPT ({npcDialogOptions.length} OPTIONS):</span>
              <span className="text-[10px] text-[hsl(var(--teal-glow)/0.7)]">CLICK TO CHOOSE</span>
            </div>

            <div className="mt-3 grid gap-2 sm:grid-cols-2">
              {npcDialogOptions.map((opt) => (
                <button
                  key={opt.id}
                  onClick={() => {
                    sfx.dialogue()
                    setSelectedDialog(opt.id)
                  }}
                  className={`rounded-xl border p-3 text-left font-mono2 text-xs transition-all ${
                    selectedDialog === opt.id
                      ? 'border-[hsl(var(--teal))] bg-[hsl(228_45%_20%)] text-white shadow-md ring-1 ring-[hsl(var(--teal))]'
                      : 'border-[hsl(var(--teal)/0.3)] bg-[hsl(228_45%_10%)] text-[hsl(var(--teal-glow))] hover:border-[hsl(var(--teal))] hover:bg-[hsl(228_45%_14%)]'
                  }`}
                >
                  <span className="font-bold">{opt.choice}</span>
                </button>
              ))}
            </div>

            {/* Active Dialogue Response Box */}
            <AnimatePresence>
              {activeOption && (
                <motion.div
                  initial={{ opacity: 0, height: 0, y: -10 }}
                  animate={{ opacity: 1, height: 'auto', y: 0 }}
                  exit={{ opacity: 0, height: 0, y: -10 }}
                  transition={{ duration: 0.25 }}
                  className="mt-5 rounded-xl border-2 border-[hsl(var(--coral))] bg-[hsl(228_45%_14%)] p-5 text-left font-mono2 shadow-lg"
                >
                  <div className="flex items-center gap-2 text-xs font-bold text-[hsl(var(--coral))]">
                    <MessageSquare className="size-3.5" /> SARTHAK REPLIES:
                  </div>
                  <p className="mt-2 text-sm text-[hsl(var(--paper))] leading-relaxed sm:text-base">
                    {activeOption.response}
                  </p>

                  {/* Dialogue Action Buttons */}
                  <div className="mt-4 flex flex-wrap items-center gap-3 border-t border-[hsl(var(--coral)/0.3)] pt-3">
                    <a
                      href={activeOption.actionHref}
                      target={activeOption.actionHref.startsWith('http') ? '_blank' : undefined}
                      rel="noreferrer"
                      onClick={() => sfx.coin()}
                      className="sticker-sm sticker-hover sticker-press inline-flex items-center gap-2 rounded-lg bg-[hsl(var(--coral))] px-4 py-2 text-xs font-bold text-white shadow-md"
                    >
                      <Send className="size-3.5" /> {activeOption.actionText}
                    </a>

                    {activeOption.secondaryActionText && activeOption.secondaryActionHref && (
                      <a
                        href={activeOption.secondaryActionHref}
                        target={activeOption.secondaryActionHref.startsWith('http') ? '_blank' : undefined}
                        rel="noreferrer"
                        onClick={() => sfx.tick()}
                        className="sticker-sm sticker-hover sticker-press inline-flex items-center gap-2 rounded-lg border border-[hsl(var(--teal)/0.5)] bg-[hsl(228_45%_20%)] px-3.5 py-2 text-xs font-bold text-[hsl(var(--teal-glow))] hover:border-[hsl(var(--teal))] hover:bg-[hsl(228_45%_25%)]"
                      >
                        <ExternalLink className="size-3.5 text-[hsl(var(--mustard))]" />
                        {activeOption.secondaryActionText}
                      </a>
                    )}
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Action Command Links / Direct Channels */}
          <div className="mt-8 border-t border-[hsl(var(--teal)/0.25)] pt-6">
            <div className="mb-3 font-mono2 text-xs font-bold tracking-wider text-[hsl(var(--paper))]">
              ▸ DIRECT CHANNELS & RESUME TRANSMITTERS:
            </div>
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {contactLinks.map((link, i) => (
                <motion.a
                  key={link.label}
                  href={link.value}
                  target={link.value.startsWith('http') ? '_blank' : undefined}
                  rel="noreferrer"
                  onMouseEnter={() => sfx.hover()}
                  onClick={() => sfx.coin()}
                  initial={{ opacity: 0, x: -16 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + i * 0.08 }}
                  className="group flex min-w-0 flex-col justify-between overflow-hidden rounded-xl border-2 border-[hsl(var(--teal)/0.5)] bg-[hsl(228_45%_12%)] p-3 sm:p-3.5 font-mono2 text-xs font-bold text-[hsl(var(--teal-glow))] transition-all hover:border-[hsl(var(--coral))] hover:bg-[hsl(228_45%_18%)] hover:shadow-lg"
                >
                  <div className="flex flex-wrap items-center justify-between gap-1.5">
                    <div className="flex min-w-0 items-center gap-1.5">
                      <span className="grid size-6 shrink-0 place-items-center rounded-lg bg-[hsl(228_45%_20%)]">
                        {icons[link.label]}
                      </span>
                      <span className="truncate text-xs sm:text-[13px] tracking-normal text-white">
                        {link.label.toUpperCase()}
                      </span>
                    </div>
                    {link.badge && (
                      <span className="shrink-0 rounded bg-[hsl(228_45%_22%)] px-1.5 py-0.5 text-[8.5px] font-bold tracking-normal text-[hsl(var(--mustard))] border border-[hsl(var(--mustard)/0.3)]">
                        {link.badge}
                      </span>
                    )}
                  </div>
                  <span className="mt-2 text-[10px] font-normal leading-tight text-[hsl(var(--teal-glow)/0.75)]">
                    {link.desc}
                  </span>
                  <div className="mt-3 flex items-center justify-between gap-1 border-t border-[hsl(var(--teal)/0.2)] pt-2 text-[10px] text-[hsl(var(--mustard))]">
                    <span className="whitespace-nowrap">CONNECT ↗</span>
                    <span className="whitespace-nowrap opacity-0 transition-opacity group-hover:opacity-100 text-[hsl(var(--coral))] font-bold">
                      ◂ ACTIVE
                    </span>
                  </div>
                </motion.a>
              ))}
            </div>
          </div>
        </div>
      </motion.div>
    </section>
  )
}

