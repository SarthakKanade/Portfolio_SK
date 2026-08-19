import { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import subjectImg from '../assets/art/subject.png'
import { sfx } from '../lib/sfx'

const DIALOGUES = [
  "Hi! I'm Mini SK — your tour guide around Sarthak's portfolio!",
  "Sarthak loves building game mechanics and fun prototypes in Unity!",
  "Scroll down to check out playable projects and source repos!",
  "Sarthak's favorite part of gamedev: making controls feel snappy and responsive!",
  "Try the SFX toggle in the top bar for 8-bit sound effects! 🔊",
  "Always experimenting with new game ideas and learning in his free time!",
  "Click me if you want to chat more!",
]

export default function Mascot({
  className = '',
  showDialogue = true,
}: {
  className?: string
  showDialogue?: boolean
}) {
  const [lineIndex, setLineIndex] = useState(0)
  const [showBubble, setShowBubble] = useState(true)
  const [waving, setWaving] = useState(false)

  useEffect(() => {
    if (!showDialogue) return
    const t = setInterval(() => {
      setShowBubble(false)
      setTimeout(() => {
        setLineIndex((prev) => (prev + 1) % DIALOGUES.length)
        setShowBubble(true)
      }, 350)
    }, 5500)
    return () => clearInterval(t)
  }, [showDialogue])

  const handleMascotClick = () => {
    sfx.coin()
    setWaving(true)
    if (showDialogue) {
      setShowBubble(false)
      setTimeout(() => {
        setLineIndex((prev) => (prev + 1) % DIALOGUES.length)
        setShowBubble(true)
        setTimeout(() => setWaving(false), 800)
      }, 200)
    } else {
      setTimeout(() => setWaving(false), 800)
    }
  }

  return (
    <div className={`pointer-events-auto relative flex flex-col items-center ${className}`}>
      {/* Speech Bubble with Mini SK Badge */}
      {showDialogue && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: showBubble ? 1 : 0, y: showBubble ? 0 : 10 }}
          transition={{ duration: 0.25 }}
          className="sticker-sm absolute -top-20 left-1/2 -translate-x-1/2 w-52 sm:w-60 rounded-xl bg-white px-3 py-2 font-mono2 text-[11px] font-bold leading-snug text-[hsl(var(--ink))] shadow-md text-center z-20"
        >
          <div className="mb-0.5 flex items-center justify-center gap-1">
            <span className="rounded bg-[hsl(var(--mustard))] px-1.5 py-0.5 text-[9px] font-extrabold text-[hsl(var(--ink))]">
              MINI SK
            </span>
            <span className="text-[9px] text-[hsl(var(--ink-soft))]">GUIDE AVATAR</span>
          </div>
          <div>{DIALOGUES[lineIndex]}</div>
          <span className="absolute -bottom-[9px] left-1/2 -translate-x-1/2 size-4 rotate-45 border-b-[2.5px] border-r-[2.5px] border-[hsl(var(--ink))] bg-white" />
        </motion.div>
      )}

      {/* Mini SK Character Sprite */}
      <motion.img
        src={subjectImg}
        alt="Mini SK Avatar Guide"
        className="float-anim w-36 cursor-pointer drop-shadow-[4px_6px_0_rgba(22,27,46,0.9)] sm:w-44 md:w-52 lg:w-60 transition-transform select-none object-contain"
        onClick={handleMascotClick}
        onMouseEnter={() => {
          sfx.hover()
          setWaving(true)
        }}
        onMouseLeave={() => setWaving(false)}
        animate={waving ? { rotate: [0, -5, 5, -5, 0], scale: 1.05 } : { rotate: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        whileTap={{ scale: 0.94, rotate: -3 }}
        draggable={false}
      />
    </div>
  )
}
