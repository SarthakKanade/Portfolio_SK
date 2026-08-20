import { useEffect, useState } from 'react'
import { Volume2, VolumeX, Gamepad2, FileText } from 'lucide-react'
import { RESUME_LINK } from '../data/projects'
import { sfx } from '../lib/sfx'

const links = [
  { href: '#quests', label: 'QUESTS' },
  { href: '#skills', label: 'LOADOUT' },
  { href: '#log', label: 'CAMPAIGN' },
  { href: '#character', label: 'CHARACTER' },
  { href: '#contact', label: 'CONTACT' },
]

export default function Nav() {
  const [sound, setSound] = useState(sfx.enabled)
  const [activeSection, setActiveSection] = useState('')

  useEffect(() => sfx.subscribe(setSound), [])

  useEffect(() => {
    const handleScroll = () => {
      const sections = links.map((l) => l.href.substring(1))
      const scrollY = window.scrollY + 200
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.offsetTop <= scrollY) {
          setActiveSection(sections[i])
          break
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <header className="fixed inset-x-0 top-0 z-50 px-3 pt-3 sm:px-5">
      <nav className="sticker mx-auto flex max-w-6xl items-center justify-between gap-3 rounded-xl bg-[hsl(var(--paper))] px-3.5 py-2 sm:px-4 sm:py-2.5">
        {/* Brand Monogram */}
        <a
          href="#top"
          onMouseEnter={() => sfx.tick()}
          onClick={() => sfx.start()}
          className="flex items-center gap-2"
        >
          <span className="grid size-8 place-items-center rounded-lg border-2 border-[hsl(var(--ink))] bg-[hsl(var(--coral))] shadow-[2px_2px_0_hsl(var(--ink))]">
            <Gamepad2 className="size-4 text-[hsl(var(--ink))]" strokeWidth={2.5} />
          </span>
          <div className="font-mono2 text-xs sm:text-sm font-extrabold tracking-wider">
            SARTHAK<span className="text-[hsl(var(--coral))]">://</span>OVERWORLD
          </div>
        </a>

        {/* Teleport / Fast Travel Links */}
        <div className="hidden items-center gap-1 md:flex">
          {links.map((l) => {
            const isActive = activeSection === l.href.substring(1)
            return (
              <a
                key={l.href}
                href={l.href}
                onMouseEnter={() => sfx.hover()}
                onClick={() => sfx.tick()}
                className={`sticker-press rounded-lg px-2.5 py-1.5 font-mono2 text-xs font-bold tracking-wider transition-all ${
                  isActive
                    ? 'bg-[hsl(var(--coral))] text-white shadow-[2px_2px_0_hsl(var(--ink))]'
                    : 'text-[hsl(var(--ink))] hover:bg-[hsl(var(--mustard))]'
                }`}
              >
                {l.label}
              </a>
            )
          })}
        </div>

        {/* Right Actions: Direct Resume Link + Audio Toggle */}
        <div className="flex items-center gap-2">
          <a
            href={RESUME_LINK}
            target="_blank"
            rel="noreferrer"
            onMouseEnter={() => sfx.hover()}
            onClick={() => sfx.coin()}
            className="sticker-sm sticker-press flex items-center gap-1.5 rounded-lg bg-[hsl(var(--mustard))] px-2.5 py-1.5 font-mono2 text-xs font-bold text-[hsl(var(--ink))] transition-all hover:bg-[hsl(var(--mustard-dark,var(--coral)))] hover:text-white"
          >
            <FileText className="size-3.5" />
            <span>RESUME ↗</span>
          </a>

          <button
            onClick={() => {
              const newState = sfx.toggle()
              setSound(newState)
            }}
            aria-label="toggle 8-bit sound effects"
            className={`sticker-sm sticker-press flex items-center gap-1.5 rounded-lg px-2.5 py-1.5 font-mono2 text-xs font-bold transition-all ${
              sound ? 'bg-[hsl(var(--teal))] text-[hsl(var(--ink))]' : 'bg-white text-[hsl(var(--ink-soft))]'
            }`}
          >
            {sound ? <Volume2 className="size-3.5" /> : <VolumeX className="size-3.5" />}
            <span className="hidden sm:inline">SFX {sound ? 'ON' : 'OFF'}</span>
          </button>
        </div>
      </nav>
    </header>
  )
}
