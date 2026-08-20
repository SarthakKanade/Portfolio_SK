import { useRef } from 'react'
import { motion, useMotionValue, useSpring, useTransform, useScroll } from 'framer-motion'
import { MapPin, Sparkles, Terminal, FileCode, Cpu, FileText } from 'lucide-react'
import Mascot from '../components/Mascot'
import PhotoFrame from '../components/PhotoFrame'
import heroMap from '../assets/art/hero-map.jpg'
import photoFormal from '../assets/art/photo-formal.jpeg'
import { RESUME_LINK } from '../data/projects'
import { sfx } from '../lib/sfx'

const TICKER = 'GAMEPLAY PROGRAMMING ✦ UNITY & C# ✦ 2D & 3D PROTOTYPES ✦ MECHANICS & GAME FEEL ✦ BUILDING PROJECTS ✦ PASSIONATE GAME DEV ✦ '

export default function Hero() {
  const ref = useRef<HTMLElement>(null)
  const mx = useMotionValue(0)
  const my = useMotionValue(0)
  const sx = useSpring(mx, { stiffness: 50, damping: 18 })
  const sy = useSpring(my, { stiffness: 50, damping: 18 })
  const mapX = useTransform(sx, [-1, 1], [20, -20])
  const mapY = useTransform(sy, [-1, 1], [14, -14])

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const fade = useTransform(scrollYProgress, [0, 0.75], [1, 0])
  const rise = useTransform(scrollYProgress, [0, 0.75], [0, -80])

  const onMove = (e: React.MouseEvent) => {
    if (!ref.current) return
    const r = ref.current.getBoundingClientRect()
    mx.set(((e.clientX - r.left) / r.width) * 2 - 1)
    my.set(((e.clientY - r.top) / r.height) * 2 - 1)
  }

  return (
    <section id="top" ref={ref} onMouseMove={onMove} className="relative flex min-h-svh flex-col overflow-hidden">
      {/* Overworld Map Background with Parallax */}
      <motion.div style={{ x: mapX, y: mapY }} className="absolute inset-0 -m-8">
        <img src={heroMap} alt="Overworld Map" className="size-full object-cover" draggable={false} />
      </motion.div>
      <div className="absolute inset-0 bg-gradient-to-b from-[hsl(228_45%_10%/0.55)] via-[hsl(228_45%_10%/0.15)] to-[hsl(var(--paper))]" />

      {/* Main Hero Card Content */}
      <motion.div
        style={{ opacity: fade, y: rise }}
        className="relative z-10 mx-auto flex w-full max-w-6xl flex-1 flex-col justify-center px-5 pt-28 pb-16 sm:pt-32"
      >
        <div className="flex flex-col items-center gap-8 lg:flex-row lg:items-center lg:justify-between">
          {/* Main Hero Card */}
          <motion.div
            initial={{ opacity: 0, y: 40, rotate: -1 }}
            animate={{ opacity: 1, y: 0, rotate: -0.5 }}
            transition={{ delay: 0.15, type: 'spring', bounce: 0.4 }}
            className="sticker w-full max-w-2xl rounded-2xl bg-[hsl(var(--paper))] p-6 sm:p-9"
          >
            {/* Header: Badges & Name + Developer Photo Frame */}
            <div className="flex flex-col-reverse gap-4 sm:flex-row sm:items-start sm:justify-between">
              <div className="flex-1">
                {/* Status Badges */}
                <div className="mb-4 flex flex-wrap items-center gap-2 font-mono2 text-[11px] font-bold tracking-wider">
                  <span className="sticker-sm flex items-center gap-1.5 rounded-lg bg-[hsl(var(--teal))] px-2.5 py-1 text-[hsl(var(--ink))]">
                    <Cpu className="size-3.5" /> GAME DEVELOPER
                  </span>
                  <span className="sticker-sm flex items-center gap-1 rounded-lg bg-[hsl(var(--mustard))] px-2.5 py-1 text-[hsl(var(--ink))]">
                    <Sparkles className="size-3.5" /> OPEN FOR WORK & PROJECTS
                  </span>
                  <span className="sticker-sm flex items-center gap-1 rounded-lg bg-white px-2.5 py-1 text-[hsl(var(--ink))]">
                    <MapPin className="size-3.5 text-[hsl(var(--coral))]" /> SPAWN POINT
                  </span>
                </div>

                <h1 className="font-display text-5xl font-extrabold leading-[0.92] tracking-tight sm:text-7xl">
                  SARTHAK<br />
                  <span className="text-[hsl(var(--coral))]">KANADE</span>
                </h1>
              </div>

              {/* Developer Photo Frame */}
              <div className="self-center sm:self-start shrink-0 pt-1 sm:pt-0">
                <PhotoFrame src={photoFormal} />
              </div>
            </div>

            <p className="mt-4 max-w-lg text-base font-semibold leading-relaxed text-[hsl(var(--ink-soft))] sm:text-lg">
              Game developer who loves making games and building gameplay prototypes in my free time. Passionate about Unity, C# scripting, and creating responsive, fun-to-play mechanics.
            </p>

            {/* Quick HUD Mini-Stats */}
            <div className="mt-5 grid grid-cols-2 gap-2 sm:grid-cols-3 font-mono2 text-[11px]">
              <div className="rounded-lg border-2 border-[hsl(var(--ink))] bg-white px-3 py-1.5">
                <span className="text-[hsl(var(--ink-soft))] text-[10px] block">PRIMARY ENGINE</span>
                <span className="font-bold text-[hsl(var(--ink))]">Unity / C#</span>
              </div>
              <div className="rounded-lg border-2 border-[hsl(var(--ink))] bg-white px-3 py-1.5">
                <span className="text-[hsl(var(--ink-soft))] text-[10px] block">MAIN FOCUS</span>
                <span className="font-bold text-[hsl(var(--coral))]">Gameplay & Mechanics</span>
              </div>
              <div className="col-span-2 sm:col-span-1 rounded-lg border-2 border-[hsl(var(--ink))] bg-white px-3 py-1.5">
                <span className="text-[hsl(var(--ink-soft))] text-[10px] block">PASSION</span>
                <span className="font-bold text-[hsl(var(--teal))]">Building & Learning</span>
              </div>
            </div>

            {/* Action CTAs */}
            <div className="mt-6 flex flex-wrap gap-3">
              <a
                href="#quests"
                onMouseEnter={() => sfx.hover()}
                onClick={() => sfx.coin()}
                className="sticker sticker-sm sticker-hover sticker-press flex items-center gap-2 rounded-xl bg-[hsl(var(--coral))] px-5 py-3 font-mono2 text-xs sm:text-sm font-bold tracking-wider text-white"
              >
                <Sparkles className="size-4" /> EXPLORE QUEST BOARD
              </a>
              <a
                href={RESUME_LINK}
                target="_blank"
                rel="noreferrer"
                onMouseEnter={() => sfx.hover()}
                onClick={() => sfx.coin()}
                className="sticker-sm sticker-hover sticker-press flex items-center gap-2 rounded-xl bg-[hsl(var(--mustard))] px-4 py-3 font-mono2 text-xs sm:text-sm font-bold tracking-wider text-[hsl(var(--ink))]"
              >
                <FileText className="size-4 text-[hsl(var(--ink))]" /> RESUME [DRIVE] ↗
              </a>
              <a
                href="#skills"
                onMouseEnter={() => sfx.hover()}
                onClick={() => sfx.tick()}
                className="sticker-sm sticker-hover sticker-press flex items-center gap-2 rounded-xl bg-white px-4 py-3 font-mono2 text-xs sm:text-sm font-bold tracking-wider"
              >
                <FileCode className="size-4 text-[hsl(var(--teal))]" /> TECH LOADOUT →
              </a>
              <a
                href="#contact"
                onMouseEnter={() => sfx.hover()}
                onClick={() => sfx.tick()}
                className="sticker-sm sticker-hover sticker-press flex items-center gap-2 rounded-xl bg-[hsl(var(--paper-deep))] px-4 py-3 font-mono2 text-xs sm:text-sm font-bold tracking-wider text-[hsl(var(--ink))]"
              >
                <Terminal className="size-4 text-[hsl(var(--coral))]" /> TALK TO NPC →
              </a>
            </div>
          </motion.div>

          {/* Interactive Character Avatar (Positioned comfortably towards center) */}
          <motion.div
            initial={{ opacity: 0, scale: 0.6 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4, type: 'spring', bounce: 0.5 }}
            className="flex shrink-0 items-center justify-center pt-4 lg:pt-0 lg:pr-8"
          >
            <Mascot />
          </motion.div>
        </div>
      </motion.div>

      {/* Infinite Game Dev Ticker Tape */}
      <div className="relative z-10 overflow-hidden border-y-[3px] border-[hsl(var(--ink))] bg-[hsl(var(--ink))] py-2.5">
        <div className="marquee flex w-max whitespace-nowrap font-mono2 text-xs font-bold tracking-[0.25em] text-[hsl(var(--mustard))]">
          <span>{TICKER.repeat(4)}</span>
          <span>{TICKER.repeat(4)}</span>
        </div>
      </div>
    </section>
  )
}
