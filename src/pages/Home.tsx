import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Nav from '../sections/Nav'
import Hero from '../sections/Hero'
import QuestBoard from '../sections/QuestBoard'
import SkillTree from '../sections/SkillTree'
import QuestLog from '../sections/QuestLog'
import CharacterSheet from '../sections/CharacterSheet'
import Contact from '../sections/Contact'
import { contactLinks } from '../data/projects'
import { sfx } from '../lib/sfx'
import { Sparkles, Trophy, X } from 'lucide-react'

export default function Home() {
  const [showEasterEgg, setShowEasterEgg] = useState(false)

  // Konami Code Easter Egg
  useEffect(() => {
    const code = [
      'ArrowUp',
      'ArrowUp',
      'ArrowDown',
      'ArrowDown',
      'ArrowLeft',
      'ArrowRight',
      'ArrowLeft',
      'ArrowRight',
      'b',
      'a',
    ]
    let index = 0

    const handleKeyDown = (e: KeyboardEvent) => {
      const key = e.key.toLowerCase() === 'b' || e.key.toLowerCase() === 'a' ? e.key.toLowerCase() : e.key
      if (key === code[index]) {
        index++
        if (index === code.length) {
          sfx.levelUp()
          setShowEasterEgg(true)
          index = 0
        }
      } else {
        index = 0
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  return (
    <div className="grain relative min-h-screen">
      <Nav />
      <main>
        <Hero />
        <QuestBoard />
        <SkillTree />
        <QuestLog />
        <CharacterSheet />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="border-t-[3px] border-[hsl(var(--ink))] bg-[hsl(var(--ink))] px-5 py-8 text-center text-[hsl(var(--paper))]">
        <div className="mx-auto mb-4 flex flex-wrap justify-center gap-4 font-mono2 text-xs font-bold">
          {contactLinks.map((link) => (
            <a
              key={link.label}
              href={link.value}
              target={link.value.startsWith('http') ? '_blank' : undefined}
              rel="noreferrer"
              onMouseEnter={() => sfx.hover()}
              onClick={() => sfx.tick()}
              className="text-[hsl(var(--teal-glow))] transition-colors hover:text-[hsl(var(--coral))] hover:underline"
            >
              ▸ {link.label.toUpperCase()} {link.badge ? `[${link.badge}]` : ''}
            </a>
          ))}
        </div>
        <p className="font-mono2 text-xs font-bold tracking-widest text-[hsl(var(--mustard))]">
          © 2026 SARTHAK KANADE · NO GAME ENGINES WERE HARMED IN THE RENDERING OF THIS SITE
        </p>
        <p className="mt-2 font-mono2 text-[11px] tracking-wider text-[hsl(var(--paper)/0.6)]">
          BUILT WITH REACT 19 + FRAMER MOTION · 60 FPS GUARANTEE · TRY KONAMI CODE (↑ ↑ ↓ ↓ ← → ← → B A)
        </p>
      </footer>

      {/* Konami Code Secret Modal */}
      <AnimatePresence>
        {showEasterEgg && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[120] grid place-items-center bg-[hsl(228_45%_8%/0.85)] p-4 backdrop-blur-sm"
            onClick={() => setShowEasterEgg(false)}
          >
            <motion.div
              initial={{ scale: 0.8, y: 30 }}
              animate={{ scale: 1, y: 0 }}
              exit={{ scale: 0.8, y: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="sticker-lg relative max-w-md rounded-2xl bg-[hsl(var(--paper))] p-6 text-center"
            >
              <button
                onClick={() => setShowEasterEgg(false)}
                className="sticker-sm absolute right-3 top-3 grid size-8 place-items-center rounded-lg bg-white"
              >
                <X className="size-4" />
              </button>
              <div className="mx-auto grid size-16 place-items-center rounded-full bg-[hsl(var(--mustard))] border-2 border-[hsl(var(--ink))]">
                <Trophy className="size-8 text-[hsl(var(--ink))]" />
              </div>
              <h3 className="mt-4 font-display text-2xl font-extrabold text-[hsl(var(--ink))]">
                CHEAT CODE UNLOCKED!
              </h3>
              <p className="mt-2 font-mono2 text-xs font-semibold text-[hsl(var(--coral))]">
                +9999 GAMER CREDIBILITY GAINED
              </p>
              <p className="mt-3 text-xs font-medium leading-relaxed text-[hsl(var(--ink-soft))]">
                You discovered Sarthak's secret cheat code! As a reward, your game ideas receive +50% critical hit chance. Let's build something epic together!
              </p>
              <a
                href="#contact"
                onClick={() => {
                  sfx.coin()
                  setShowEasterEgg(false)
                }}
                className="sticker-sm sticker-hover sticker-press mt-5 inline-flex items-center gap-1.5 rounded-xl bg-[hsl(var(--coral))] px-5 py-2.5 font-mono2 text-xs font-bold text-white"
              >
                <Sparkles className="size-3.5" /> CLAIM QUEST REWARD
              </a>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  )
}
