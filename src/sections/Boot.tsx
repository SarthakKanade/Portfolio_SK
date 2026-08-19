import { useEffect, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { sfx } from '../lib/sfx'
import { Terminal } from 'lucide-react'

const BOOT_KEY = 'overworld-booted-v2'

export default function Boot({ children }: { children: React.ReactNode }) {
  const [entered, setEntered] = useState(
    () => sessionStorage.getItem(BOOT_KEY) === '1' || new URLSearchParams(location.search).has('skipboot')
  )
  const [leaving, setLeaving] = useState(false)

  const enter = () => {
    if (leaving) return
    sfx.start()
    setLeaving(true)
    sessionStorage.setItem(BOOT_KEY, '1')
    setTimeout(() => setEntered(true), 600)
  }

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Enter' || e.key === ' ') enter()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [leaving])

  return (
    <>
      <AnimatePresence>
        {!entered && (
          <motion.div
            className="fixed inset-0 z-[100] flex cursor-pointer select-none flex-col items-center justify-center holo scanlines"
            onClick={enter}
            exit={{ opacity: 0, scale: 1.05 }}
            transition={{ duration: 0.45, ease: 'easeInOut' }}
          >
            <motion.div
              animate={leaving ? { y: -30, opacity: 0 } : {}}
              className="flex flex-col items-center gap-5 px-6 text-center"
            >
              <div className="flex items-center gap-2 rounded-full border border-[hsl(var(--teal)/0.4)] bg-[hsl(228_45%_12%)] px-3 py-1 font-mono2 text-[10px] tracking-[0.3em] text-[hsl(var(--teal-glow))]">
                <Terminal className="size-3" /> OVERWORLD.EXE // BIOS v2.0
              </div>

              <h1 className="font-display text-4xl font-extrabold leading-tight text-white sm:text-6xl">
                SARTHAK<span className="text-[hsl(var(--coral))]">.</span>KANADE
              </h1>

              <div className="font-mono2 text-xs sm:text-sm tracking-wider text-[hsl(var(--teal-glow))] opacity-90">
                GAMEPLAY PROGRAMMER // SYSTEMS BUILDER
              </div>

              <div className="press-start mt-6 rounded-xl border-2 border-[hsl(var(--teal))] bg-[hsl(228_45%_16%)] px-6 py-3 font-mono2 text-sm font-bold tracking-[0.25em] text-[hsl(var(--mustard))] shadow-[0_0_20px_hsl(var(--teal)/0.4)]">
                ▸ PRESS START TO SPAWN ◂
              </div>

              <div className="font-mono2 text-[11px] text-[hsl(var(--paper)/0.5)]">
                [ Click anywhere or press Space / Enter ]
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
      {children}
    </>
  )
}
