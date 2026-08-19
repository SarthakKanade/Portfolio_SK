import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { X, Hammer, CheckCircle2, ExternalLink, Swords, Bug, Layers, Github } from 'lucide-react'
import { projects, type Project } from '../data/projects'
import { sfx } from '../lib/sfx'

const statusStyle: Record<Project['status'], string> = {
  'IN DEVELOPMENT': 'bg-[hsl(var(--teal))] text-[hsl(var(--ink))]',
  'COMPLETED': 'bg-[hsl(var(--mustard))] text-[hsl(var(--ink))]',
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
      whileHover={{ y: -6, rotate: big ? 0.3 : -0.5 }}
      whileTap={{ scale: 0.98 }}
      className={`sticker group relative flex flex-col w-full overflow-hidden rounded-2xl bg-white p-0 m-0 text-left cursor-pointer ${
        big ? 'md:col-span-2 md:row-span-1' : ''
      }`}
    >
      <div className={`relative w-full overflow-hidden border-b-[3px] border-[hsl(var(--ink))] bg-[hsl(var(--ink))] ${big ? 'h-56 sm:h-72' : 'h-48'}`}>
        {p.status === 'IN DEVELOPMENT' ? (
          <ConstructionCover />
        ) : (
          <img
            src={p.cover}
            alt={p.title}
            className="block size-full object-cover object-top sm:object-[center_25%] transition-transform duration-500 group-hover:scale-105"
            loading="lazy"
          />
        )}
        {/* Status badges overlay spanning top-left and top-right */}
        <div className="pointer-events-none absolute inset-x-2.5 top-2.5 z-10 flex items-center justify-between">
          <div className="pointer-events-auto flex flex-wrap gap-1.5">
            <Tag className={`${statusStyle[p.status]} flex items-center gap-1`}>
              {p.status === 'IN DEVELOPMENT' ? <Hammer className="size-3" /> : <CheckCircle2 className="size-3" />}
              {p.status}
            </Tag>
            <Tag className="bg-white text-[hsl(var(--ink))]">{p.questType}</Tag>
          </div>

          <span className="sticker-sm pointer-events-auto rounded-md bg-[hsl(var(--ink))] px-2 py-0.5 font-mono2 text-[9px] sm:text-[10px] font-extrabold tracking-wider text-[hsl(var(--paper))] shadow-sm">
            {p.category} LAB
          </span>
        </div>

        {/* Holo Cartridge Shine */}
        <div className="pointer-events-none absolute inset-0 -translate-x-full bg-gradient-to-r from-transparent via-white/35 to-transparent transition-transform duration-700 group-hover:translate-x-full" />
      </div>

      <div className="p-4 sm:p-5">
        <div className="flex items-start justify-between gap-2">
          <h3 className="font-display text-xl font-extrabold leading-tight sm:text-2xl">{p.title}</h3>
          <span className="font-mono2 text-xs font-bold text-[hsl(var(--ink-soft))]">{p.year}</span>
        </div>
        <p className="mt-1.5 text-sm font-medium leading-snug text-[hsl(var(--ink-soft))]">{p.tagline}</p>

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
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <motion.div
      className="fixed inset-0 z-[80] grid place-items-center overflow-y-auto bg-[hsl(228_45%_8%/0.85)] p-4 sm:p-6 backdrop-blur-sm"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
    >
      <motion.div
        layoutId={`card-${p.id}`}
        onClick={(e) => e.stopPropagation()}
        className="sticker-lg relative my-auto flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl bg-[hsl(var(--paper))]"
      >
        {/* Modal Cover Banner */}
        <div className="relative h-48 shrink-0 overflow-hidden border-b-[3px] border-[hsl(var(--ink))] sm:h-64 md:h-72">
          {p.status === 'IN DEVELOPMENT' ? (
            <ConstructionCover isModal />
          ) : (
            <img src={p.cover} alt={p.title} className="size-full object-cover object-[center_35%]" />
          )}
          <button
            onClick={() => {
              sfx.tick()
              onClose()
            }}
            className="sticker-sm sticker-press absolute right-3.5 top-3.5 z-20 grid size-9 place-items-center rounded-lg bg-white"
            aria-label="close"
          >
            <X className="size-5" />
          </button>
          <div className="absolute bottom-3 left-3 z-10 flex flex-wrap gap-2">
            <Tag className={statusStyle[p.status]}>{p.status}</Tag>
            <Tag className="bg-white">{p.questType}</Tag>
            <Tag className="bg-[hsl(var(--ink))] text-[hsl(var(--paper))]">{p.genre}</Tag>
          </div>
        </div>

        {/* Modal Scrollable Body */}
        <div className="overflow-y-auto p-5 sm:p-8">
          {/* Header Title & Subtitle */}
          <div className="flex flex-wrap items-baseline justify-between gap-2 border-b-2 border-[hsl(var(--ink))] pb-4">
            <div>
              <h3 className="font-display text-3xl font-extrabold sm:text-4xl">{p.title}</h3>
              <p className="mt-1 font-mono2 text-xs font-bold text-[hsl(var(--coral))]">
                {p.genre} — ROLE: {p.role}
              </p>
            </div>
            <span className="rounded-lg bg-[hsl(var(--paper-deep))] px-3 py-1 font-mono2 text-xs font-extrabold text-[hsl(var(--ink))]">
              {p.year} · {p.engine}
            </span>
          </div>

          <p className="mt-4 text-sm sm:text-base font-medium leading-relaxed text-[hsl(var(--ink))]">{p.description}</p>

          {/* Wide Balanced 2-Column Technical Matrix */}
          <div className="mt-6 grid gap-6 lg:grid-cols-[1.2fr_1fr]">
            {/* Left Column: Systems I Engineered */}
            <div className="sticker-sm flex flex-col justify-between rounded-xl bg-white p-5">
              <div>
                <h4 className="mb-3 flex items-center gap-2 font-mono2 text-xs font-bold tracking-widest text-[hsl(var(--coral))]">
                  <Swords className="size-4" /> SYSTEMS I ENGINEERED
                </h4>
                <ul className="space-y-3 text-xs sm:text-sm font-medium text-[hsl(var(--ink))]">
                  {p.built.map((b, i) => {
                    const colonIndex = b.indexOf(':')
                    if (colonIndex !== -1) {
                      const title = b.slice(0, colonIndex)
                      const rest = b.slice(colonIndex + 1)
                      return (
                        <li key={i} className="flex items-start gap-2">
                          <span className="mt-0.5 text-[hsl(var(--teal))] font-bold">▸</span>
                          <div className="leading-relaxed">
                            <strong className="font-bold text-[hsl(var(--ink))]">{title}:</strong>
                            <span className="text-[hsl(var(--ink-soft))]">{rest}</span>
                          </div>
                        </li>
                      )
                    }
                    return (
                      <li key={i} className="flex items-start gap-2">
                        <span className="mt-0.5 text-[hsl(var(--teal))] font-bold">▸</span>
                        <span className="leading-relaxed">{b}</span>
                      </li>
                    )
                  })}
                </ul>
              </div>
            </div>

            {/* Right Column: Challenge, Tech Matrix & Actions */}
            <div className="flex flex-col gap-4">
              {/* Technical Challenge Conquered */}
              <div className="sticker-sm rounded-xl bg-[hsl(var(--mustard)/0.25)] p-4">
                <h4 className="mb-2 flex items-center gap-1.5 font-mono2 text-xs font-bold tracking-widest text-[hsl(var(--ink))]">
                  <Bug className="size-4 text-[hsl(var(--coral))]" /> CHALLENGE / BUG SOLVED
                </h4>
                <p className="text-xs sm:text-sm font-medium leading-relaxed text-[hsl(var(--ink))]">{p.challenge}</p>
              </div>

              {/* Holographic Tech Stack HUD */}
              <div className="holo scanlines rounded-xl p-4">
                <h4 className="mb-2.5 flex items-center gap-1.5 font-mono2 text-xs font-bold tracking-widest">
                  <Layers className="size-3.5" /> TECH MATRIX & TOOLS
                </h4>
                <div className="flex flex-wrap gap-1.5">
                  {p.tech.map((t) => (
                    <span
                      key={t}
                      className="rounded border border-[hsl(var(--teal)/0.6)] bg-[hsl(228_45%_14%)] px-2 py-0.5 font-mono2 text-[11px]"
                    >
                      {t}
                    </span>
                  ))}
                </div>
                <div className="mt-3 border-t border-[hsl(var(--teal)/0.25)] pt-2 font-mono2 text-[11px] opacity-90 leading-snug">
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
                    className="sticker-sm sticker-hover sticker-press inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-[hsl(var(--mustard))] px-4 py-2.5 font-mono2 text-xs font-bold"
                  >
                    PLAY PLAYABLE DEMO <ExternalLink className="size-3.5" />
                  </a>
                )}
                {p.github && (
                  <a
                    href={p.github}
                    target="_blank"
                    rel="noreferrer"
                    onMouseEnter={() => sfx.hover()}
                    onClick={() => sfx.tick()}
                    className="sticker-sm sticker-hover sticker-press inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-white px-4 py-2.5 font-mono2 text-xs font-bold hover:bg-[hsl(var(--paper-deep))]"
                  >
                    <Github className="size-3.5" /> VIEW SOURCE REPOSITORY (GITHUB) ↗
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

  const filteredProjects = projects.filter((p) => {
    if (filter === 'ALL') return true
    if (filter === 'MAIN') return p.category === 'MAIN'
    if (filter === '2D') return p.category === '2D'
    if (filter === '3D') return p.category === '3D'
    return true
  })

  const wipProject = projects.find((p) => p.status === 'IN DEVELOPMENT')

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
              {cat === 'MAIN' && '⚔️ MAIN QUEST (1)'}
              {cat === '2D' && '🛡️ 2D PROTOTYPES (2)'}
              {cat === '3D' && '🚀 3D PROTOTYPES (2)'}
            </button>
          ))}
        </div>
      </div>

      {/* Grid of Cartridges */}
      <motion.div layout className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {filteredProjects.map((p) => {
          const isBig = p.id === wipProject?.id && filter === 'ALL'
          return <Card key={p.id} p={p} onOpen={setOpen} big={isBig} />
        })}
      </motion.div>

      {/* Modal Inspector */}
      <AnimatePresence>{open && <CaseStudy p={open} onClose={() => setOpen(null)} />}</AnimatePresence>
    </section>
  )
}
