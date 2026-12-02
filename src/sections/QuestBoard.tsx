import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Hammer, CheckCircle2, Rocket, ExternalLink, Swords, Bug, Layers, Github, Sparkles } from 'lucide-react'
import { projects, type Project } from '../data/projects'
import { sfx } from '../lib/sfx'

const statusStyle: Record<Project['status'], string> = {
  'IN DEVELOPMENT': 'bg-[hsl(var(--teal))] text-[hsl(var(--ink))]',
  'COMPLETED': 'bg-[hsl(var(--mustard))] text-[hsl(var(--ink))]',
  'LAUNCHED (v1.0)': 'bg-[hsl(var(--coral))] text-white',
  'PLAYABLE SLICE': 'bg-[hsl(var(--teal))] text-[hsl(var(--ink))]',
}

function Tag({ children, className = '' }: { children: React.ReactNode; className?: string }) {
  return (
    <span className={`sticker-sm rounded-md px-2 py-0.5 font-mono2 text-[10px] font-bold tracking-wider ${className}`}>
      {children}
    </span>
  )
}

function ConstructionCover({ isModal = false }: { isModal?: boolean }) {
  return (
    <div className="relative size-full overflow-hidden bg-[hsl(228_45%_10%)] flex flex-col items-center justify-center text-center p-4 select-none">
      {/* Blueprint grid background */}
      <div
        className="pointer-events-none absolute inset-0 opacity-20"
        style={{
          backgroundImage: `linear-gradient(hsl(var(--teal)) 1px, transparent 1px), linear-gradient(90deg, hsl(var(--teal)) 1px, transparent 1px)`,
          backgroundSize: '24px 24px',
        }}
      />

      {/* Diagonal Hazard / Warning caution banner */}
      <div className="absolute -right-14 top-6 rotate-45 bg-[hsl(var(--mustard))] px-14 py-1 font-mono2 text-[9px] sm:text-[10px] font-extrabold text-[hsl(var(--ink))] shadow-md tracking-wider">
        ACTIVE R&D // WIP
      </div>

      {/* Center animated crafting badge */}
      <div className="relative z-10 flex flex-col items-center">
        <motion.div
          animate={{ rotate: [0, -8, 8, -8, 0], scale: [1, 1.05, 1] }}
          transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
          className={`sticker-sm grid place-items-center rounded-2xl bg-[hsl(var(--mustard))] text-[hsl(var(--ink))] shadow-lg ${
            isModal ? 'size-14 sm:size-16' : 'size-12 sm:size-14'
          }`}
        >
          <Hammer className={isModal ? 'size-7 sm:size-8' : 'size-6 sm:size-7'} />
        </motion.div>

        <div className={`mt-3 font-display font-extrabold tracking-wide text-white ${
          isModal ? 'text-lg sm:text-xl' : 'text-base sm:text-lg'
        }`}>
          CURRENTLY UNDER ACTIVE CONSTRUCTION
        </div>

        <p className="mt-1 max-w-sm font-mono2 text-[10px] sm:text-xs text-[hsl(var(--teal-glow))] leading-relaxed">
          Authoritative Netcode (NGO) · 3D Arena Shooter · Prototype Rolling Out Soon
        </p>

        <div className="mt-2.5 flex items-center gap-2">
          <span className="inline-block size-2 rounded-full bg-[hsl(var(--coral))] animate-ping" />
          <span className="rounded-md border border-[hsl(var(--teal)/0.4)] bg-[hsl(228_45%_16%)] px-2.5 py-0.5 font-mono2 text-[9px] font-bold text-[hsl(var(--teal-glow))]">
            ACTIVE SYSTEMS ENGINEERING
          </span>
        </div>
      </div>
    </div>
  )
}

function Card({ p, onOpen, big = false }: { p: Project; onOpen: (p: Project) => void; big?: boolean }) {
  return (
    <motion.button
      layout
      layoutId={`card-${p.id}`}
      onClick={() => {
        sfx.coin()
        onOpen(p)
      }}
      onMouseEnter={() => sfx.hover()}
      whileHover={{ y: -6, rotate: big ? 0.2 : -0.5 }}
      whileTap={{ scale: 0.98 }}
      className={`sticker group relative flex flex-col w-full overflow-hidden rounded-2xl bg-white p-0 m-0 text-left cursor-pointer ${
        big ? 'md:col-span-2 lg:col-span-2 ring-2 ring-[hsl(var(--coral))] shadow-xl' : ''
      }`}
    >
      <div className={`relative w-full overflow-hidden border-b-[3px] border-[hsl(var(--ink))] bg-[hsl(228_45%_10%)] ${big ? 'h-64 sm:h-80 md:h-96' : 'h-52 sm:h-56'}`}>
        {p.status === 'IN DEVELOPMENT' ? (
          <ConstructionCover />
        ) : (
          <img
            src={p.cover}
            alt={p.title}
            className="block size-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        )}
        {/* Status badges overlay spanning top-left and top-right */}
        <div className="pointer-events-none absolute inset-x-2.5 top-2.5 z-10 flex items-center justify-between">
          <div className="pointer-events-auto flex flex-wrap gap-1.5">
            <Tag className={`${statusStyle[p.status] || 'bg-[hsl(var(--mustard))] text-[hsl(var(--ink))]'} flex items-center gap-1`}>
              {p.status === 'IN DEVELOPMENT' ? (
                <Hammer className="size-3" />
              ) : p.status.includes('LAUNCHED') ? (
                <Rocket className="size-3" />
              ) : (
                <CheckCircle2 className="size-3" />
              )}
              {p.status}
            </Tag>
            <Tag className="bg-white text-[hsl(var(--ink))]">{p.questType}</Tag>
          </div>

          <span className="sticker-sm pointer-events-auto rounded-md bg-[hsl(var(--ink))] px-2 py-0.5 font-mono2 text-[9px] sm:text-[10px] font-extrabold tracking-wider text-[hsl(var(--paper))] shadow-sm">
            {p.category} LAB
          </span>
        </div>

        {/* Featured Main Quest Callout on Big Card */}
        {big && (
          <div className="pointer-events-none absolute bottom-3 right-3 z-10">
            <span className="sticker-sm rounded-lg bg-[hsl(var(--coral))] px-2.5 py-1 font-mono2 text-[10px] font-extrabold text-white shadow-md flex items-center gap-1.5">
              <Sparkles className="size-3" /> FEATURED MAIN QUEST
            </span>
          </div>
        )}

        {/* Holo Cartridge Shine */}
        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      </div>

      <div className={`p-4 ${big ? 'sm:p-6' : 'sm:p-5'}`}>
        <div className="flex items-start justify-between gap-2">
          <h3 className={`font-display font-extrabold leading-tight ${big ? 'text-2xl sm:text-3xl lg:text-4xl' : 'text-xl sm:text-2xl'}`}>
            {p.title}
          </h3>
          <span className="font-mono2 text-xs font-bold text-[hsl(var(--ink-soft))]">{p.year}</span>
        </div>
        <p className={`mt-1.5 font-medium leading-snug text-[hsl(var(--ink-soft))] ${big ? 'text-sm sm:text-base' : 'text-sm'}`}>
          {p.tagline}
        </p>

        <div className="mt-3 flex flex-wrap gap-1.5">
          <Tag className="bg-[hsl(var(--paper-deep))]">{p.engine}</Tag>
          <Tag className="bg-[hsl(var(--paper-deep))]">{p.genre}</Tag>
          <Tag className="bg-[hsl(var(--paper))]">{p.role}</Tag>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-[hsl(var(--ink)/0.15)] pt-3 font-mono2 text-[11px] font-bold text-[hsl(var(--coral))]">
          <span>INSPECT QUEST DATA</span>
          <span className="transition-transform group-hover:translate-x-1">►</span>
        </div>
      </div>
    </motion.button>
  )
}

function CaseStudy({ p, onClose }: { p: Project; onClose: () => void }) {
  const [isScrolled, setIsScrolled] = useState(false)
  const bodyRef = useRef<HTMLDivElement>(null)
  const suppressScrollCollapseRef = useRef(false)
  const suppressExpandUntilRef = useRef(0)
  const scrollResetTimerRef = useRef<number | null>(null)

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  useEffect(() => {
    const html = document.documentElement
    const body = document.body
    const prevHtmlOverflow = html.style.overflow
    const prevBodyOverflow = body.style.overflow
    const prevBodyPaddingRight = body.style.paddingRight
    const scrollbarWidth = window.innerWidth - html.clientWidth

    html.style.overflow = 'hidden'
    body.style.overflow = 'hidden'
    if (scrollbarWidth > 0) {
      body.style.paddingRight = `${scrollbarWidth}px`
    }

    return () => {
      html.style.overflow = prevHtmlOverflow
      body.style.overflow = prevBodyOverflow
      body.style.paddingRight = prevBodyPaddingRight
      if (scrollResetTimerRef.current) {
        window.clearTimeout(scrollResetTimerRef.current)
      }
    }
  }, [])

  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const top = e.currentTarget.scrollTop
    if (suppressScrollCollapseRef.current) {
      if (top <= 5) {
        suppressScrollCollapseRef.current = false
        if (scrollResetTimerRef.current) {
          window.clearTimeout(scrollResetTimerRef.current)
          scrollResetTimerRef.current = null
        }
      }
      return
    }

    if (top > 25) {
      if (!isScrolled) {
        suppressExpandUntilRef.current = Date.now() + 600
        setIsScrolled(true)
      }
    } else if (top <= 5 && Date.now() >= suppressExpandUntilRef.current) {
      if (isScrolled) setIsScrolled(false)
    }
  }

  const handleExpandCover = () => {
    if (!isScrolled) return
    sfx.tick()
    suppressScrollCollapseRef.current = true
    suppressExpandUntilRef.current = 0
    if (scrollResetTimerRef.current) {
      window.clearTimeout(scrollResetTimerRef.current)
    }
    scrollResetTimerRef.current = window.setTimeout(() => {
      suppressScrollCollapseRef.current = false
      scrollResetTimerRef.current = null
    }, 750)
    setIsScrolled(false)
    bodyRef.current?.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const isMain = p.questType === 'MAIN QUEST'

  return (
    <motion.div
      className="fixed inset-0 z-[80] grid place-items-center overflow-hidden overscroll-contain bg-[hsl(228_45%_8%/0.85)] p-4 sm:p-6 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        layoutId={`card-${p.id}`}
        onClick={(e) => e.stopPropagation()}
        className={`sticker-lg relative my-auto flex max-h-[92vh] w-full flex-col overflow-hidden rounded-2xl bg-[hsl(var(--paper))] transition-all duration-300 ${
          isMain ? 'max-w-6xl ring-2 ring-[hsl(var(--coral))]' : 'max-w-5xl'
        }`}
      >
        {/* Modal Cover Image Display with Smooth Collapse on Scroll */}
        <div
          onClick={handleExpandCover}
          className={`relative w-full shrink-0 overflow-hidden border-b-[3px] border-[hsl(var(--ink))] bg-[hsl(228_45%_10%)] flex items-center justify-center transition-all duration-500 ease-in-out select-none ${
            isScrolled ? 'cursor-pointer ' : ''
          }${
            isScrolled
              ? 'h-16 sm:h-20 md:h-24'
              : isMain
                ? 'h-[280px] sm:h-[380px] md:h-[440px]'
                : 'h-[240px] sm:h-[320px] md:h-[380px]'
          }`}
        >
          {p.status === 'IN DEVELOPMENT' ? (
            <ConstructionCover isModal />
          ) : (
            <>
              {/* Blurred ambient background so full image shines without awkward black borders */}
              <img
                src={p.cover}
                alt=""
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 size-full object-cover blur-2xl opacity-40 scale-110"
              />
              {/* Crisp, full, uncropped artwork */}
              <img
                src={p.cover}
                alt={p.title}
                className={`relative z-10 w-full object-contain transition-all duration-500 ${
                  isScrolled
                    ? 'max-h-16 sm:max-h-20 md:max-h-24'
                    : isMain
                      ? 'max-h-[280px] sm:max-h-[380px] md:max-h-[440px]'
                      : 'max-h-[240px] sm:max-h-[320px] md:max-h-[380px]'
                }`}
              />
            </>
          )}

          {/* Quick expand hint pill when collapsed */}
          {isScrolled && (
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation()
                handleExpandCover()
              }}
              aria-label="Scroll to top and expand cover artwork"
              className="absolute inset-0 z-20 flex items-center justify-center bg-[hsl(228_45%_8%/0.65)] hover:bg-[hsl(228_45%_8%/0.5)] transition-colors cursor-pointer"
            >
              <span className="sticker-sm rounded-full bg-[hsl(var(--coral))] px-3 py-1 font-mono2 text-[10px] font-extrabold text-white shadow-md flex items-center gap-1.5">
                ▲ CLICK TO EXPAND COVER ARTWORK
              </span>
            </button>
          )}

          {/* Close button in top-right */}
          <button
            onClick={(e) => {
              e.stopPropagation()
              sfx.tick()
              onClose()
            }}
            className="sticker-sm sticker-press absolute right-3.5 top-3.5 z-30 grid size-9 place-items-center rounded-lg bg-white text-[hsl(var(--ink))] hover:bg-[hsl(var(--paper-deep))] shadow-md"
            aria-label="close"
          >
            <X className="size-5" />
          </button>
        </div>

        {/* Modal Scrollable Body */}
        <div
          ref={bodyRef}
          onScroll={handleScroll}
          onWheel={() => {
            suppressScrollCollapseRef.current = false
          }}
          onTouchStart={() => {
            suppressScrollCollapseRef.current = false
          }}
          className="min-h-0 flex-1 overflow-y-auto overscroll-contain p-5 sm:p-8 transition-all duration-300"
        >
          {/* Badges bar cleanly positioned at top of body */}
          <div className="mb-3 flex flex-wrap items-center gap-2">
            <Tag className={`${statusStyle[p.status] || 'bg-[hsl(var(--mustard))] text-[hsl(var(--ink))]'} flex items-center gap-1 text-[11px]`}>
              {p.status === 'IN DEVELOPMENT' ? (
                <Hammer className="size-3.5" />
              ) : p.status.includes('LAUNCHED') ? (
                <Rocket className="size-3.5" />
              ) : (
                <CheckCircle2 className="size-3.5" />
              )}
              {p.status}
            </Tag>
            <Tag className="bg-white text-[hsl(var(--ink))] text-[11px]">{p.questType}</Tag>
            <Tag className="bg-[hsl(var(--ink))] text-[hsl(var(--paper))] text-[11px]">{p.genre}</Tag>
            <Tag className="bg-[hsl(var(--paper-deep))] text-[hsl(var(--ink))] text-[11px]">{p.category} LAB</Tag>
          </div>

          {/* Header Title & Subtitle */}
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[hsl(var(--ink))] pb-4">
            <div>
              <h3 className={`font-display font-extrabold transition-all duration-300 ${
                isScrolled
                  ? isMain ? 'text-4xl sm:text-6xl' : 'text-3xl sm:text-5xl'
                  : isMain ? 'text-3xl sm:text-5xl' : 'text-3xl sm:text-4xl'
              }`}>
                {p.title}
              </h3>
              <p className="mt-1 font-mono2 text-xs sm:text-sm font-bold text-[hsl(var(--coral))]">
                {p.genre} — ROLE: {p.role}
              </p>
            </div>
            <span className="rounded-lg bg-[hsl(var(--paper-deep))] px-3 py-1 font-mono2 text-xs sm:text-sm font-extrabold text-[hsl(var(--ink))]">
              {p.year} · {p.engine}
            </span>
          </div>

          {/* Overview Description with Dynamic Expansion */}
          <p className={`mt-5 font-medium leading-relaxed text-[hsl(var(--ink))] transition-all duration-300 ${
            isScrolled ? 'text-base sm:text-lg lg:text-xl' : 'text-sm sm:text-base'
          }`}>
            {p.description}
          </p>

          {/* Wide Balanced 2-Column Technical Matrix */}
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.3fr_1fr]">
            {/* Left Column: Systems I Engineered */}
            <div className="sticker-sm flex flex-col justify-between rounded-xl bg-white p-5 sm:p-6 shadow-sm">
              <div>
                <h4 className="mb-4 flex items-center gap-2 font-mono2 text-xs sm:text-sm font-extrabold tracking-widest text-[hsl(var(--coral))]">
                  <Swords className="size-4 sm:size-5" /> SYSTEMS I ENGINEERED
                </h4>
                <ul className={`space-y-3.5 font-medium text-[hsl(var(--ink))] transition-all duration-300 ${
                  isScrolled ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'
                }`}>
                  {p.built.map((b, i) => {
                    const colonIndex = b.indexOf(':')
                    if (colonIndex !== -1) {
                      const title = b.slice(0, colonIndex)
                      const rest = b.slice(colonIndex + 1)
                      return (
                        <li key={i} className="flex items-start gap-2.5">
                          <span className="mt-1 text-[hsl(var(--teal))] font-bold text-sm">▸</span>
                          <div className="leading-relaxed">
                            <strong className="font-extrabold text-[hsl(var(--ink))]">{title}:</strong>
                            <span className="text-[hsl(var(--ink))] opacity-90">{rest}</span>
                          </div>
                        </li>
                      )
                    }
                    return (
                      <li key={i} className="flex items-start gap-2.5">
                        <span className="mt-1 text-[hsl(var(--teal))] font-bold text-sm">▸</span>
                        <span className="leading-relaxed text-[hsl(var(--ink))]">{b}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>

            {/* Right Column: Challenge, Tech Matrix & Actions */}
            <div className="flex flex-col gap-5">
              {/* Technical Challenge Conquered */}
              <div className="sticker-sm rounded-xl bg-[hsl(var(--mustard)/0.25)] p-5">
                <h4 className="mb-2.5 flex items-center gap-1.5 font-mono2 text-xs sm:text-sm font-extrabold tracking-widest text-[hsl(var(--ink))]">
                  <Bug className="size-4 sm:size-5 text-[hsl(var(--coral))]" /> CHALLENGE / BUG SOLVED
                </h4>
                <p className={`font-medium leading-relaxed text-[hsl(var(--ink))] transition-all duration-300 ${
                  isScrolled ? 'text-sm sm:text-base' : 'text-xs sm:text-sm'
                }`}>
                  {p.challenge}
                </p>
              </div>

              {/* Holographic Tech Stack HUD */}
              <div className="holo scanlines rounded-xl p-5">
                <h4 className="mb-3 flex items-center gap-1.5 font-mono2 text-xs sm:text-sm font-bold tracking-widest">
                  <Layers className="size-4 text-[hsl(var(--teal-glow))]" /> TECH MATRIX & TOOLS
                </h4>
                <div className="flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded-md border border-[hsl(var(--teal)/0.6)] bg-[hsl(228_45%_14%)] px-2.5 py-1 font-mono2 text-xs sm:text-[13px] font-semibold text-[hsl(var(--teal-glow))]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-4 border-t border-[hsl(var(--teal)/0.25)] pt-3 font-mono2 text-xs sm:text-sm opacity-95 leading-relaxed">
                  <strong className="text-[hsl(var(--coral))] font-bold">OUTCOME:</strong> {p.outcome}
                </div>
              </div>

              {/* Action Links */}
              <div className="mt-2 flex flex-wrap gap-3">
                {p.link && p.link !== p.github && (
                  <a
                    href={p.link}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={() => sfx.hover()}
                    onClick={() => sfx.coin()}
                    className="sticker-sm sticker-hover sticker-press inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[hsl(var(--mustard))] px-5 py-3 font-mono2 text-xs sm:text-sm font-extrabold shadow-sm"
                  >
                    PLAY ON ITCH.IO <ExternalLink className="size-4" />
                  </a>
                )}
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={() => sfx.hover()}
                    onClick={() => sfx.tick()}
                    className="sticker-sm sticker-hover sticker-press inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-5 py-3 font-mono2 text-xs sm:text-sm font-extrabold hover:bg-[hsl(var(--paper-deep))] shadow-sm"
                  >
                    <Github className="size-4" /> VIEW GITHUB REPO ↗
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  )
}

export default function QuestBoard() {
  const [open, setOpen] = useState<Project | null>(null)
  const [filter, setFilter] = useState<'ALL' | 'MAIN' | '2D' | '3D'>('ALL')

  const mainCount = projects.filter((p) => p.questType === 'MAIN QUEST' || p.category === 'MAIN').length
  const count2D = projects.filter((p) => p.category === '2D').length
  const count3D = projects.filter((p) => p.category === '3D').length

  const filteredProjects = projects.filter((p) => {
    if (filter === 'ALL') return true
    if (filter === 'MAIN') return p.questType === 'MAIN QUEST' || p.category === 'MAIN'
    if (filter === '2D') return p.category === '2D'
    if (filter === '3D') return p.category === '3D'
    return true
  })

  return (
    <section id="quests" className="relative mx-auto max-w-6xl scroll-mt-24 px-5 py-24">
      {/* Header & Filter Controls */}
      <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
        <div>
          <div className="font-mono2 text-xs font-bold tracking-[0.35em] text-[hsl(var(--coral))]">
            // SELECT A DESTINATION
          </div>
          <h2 className="mt-2 font-display text-4xl font-extrabold sm:text-6xl">QUEST BOARD</h2>
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 font-mono2 text-xs font-bold">
          {(['ALL', 'MAIN', '2D', '3D'] as const).map((cat) => (
            <button
              key={cat}
              onClick={() => {
                sfx.tick()
                setFilter(cat)
              }}
              className={`sticker-sm rounded-lg px-3 py-1.5 transition-all ${
                filter === cat
                  ? 'bg-[hsl(var(--coral))] text-white'
                  : 'bg-white text-[hsl(var(--ink))] hover:bg-[hsl(var(--paper-deep))]'
              }`}
            >
              {cat === 'ALL' && `ALL QUESTS (${projects.length})`}
              {cat === 'MAIN' && (mainCount === 1 ? '⚔️ MAIN QUEST (1)' : `⚔️ MAIN QUESTS (${mainCount})`)}
              {cat === '2D' && `🛡️ 2D PROTOTYPES (${count2D})`}
              {cat === '3D' && `🚀 3D PROTOTYPES (${count3D})`}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Cartridges */}
      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((p) => {
          const isBig = p.questType === 'MAIN QUEST' && (filter === 'ALL' || filter === 'MAIN')
          return <Card key={p.id} p={p} onOpen={setOpen} big={isBig} />
        })}
      </motion.div>

      {/* Modal Inspector */}
      <AnimatePresence>{open && <CaseStudy p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}
