import { useRef, useState } from 'react'
import { motion } from 'framer-motion'
import { Camera, Sparkles, User, RotateCcw } from 'lucide-react'
import { sfx } from '../lib/sfx'

interface PhotoFrameProps {
  /** Optional static image URL or import path */
  src?: string
  alt?: string
  className?: string
  label?: string
  caption?: string
  subcaption?: string
  allowUpload?: boolean
}

const STORAGE_KEY = 'sarthak_portfolio_hero_photo'

export default function PhotoFrame({
  src,
  alt = 'Sarthak Kanade - Game Developer',
  className = '',
  label = 'PLAYER 1',
  caption = 'SARTHAK KANADE',
  subcaption = 'GAMEPLAY PROGRAMMER',
  allowUpload = false,
}: PhotoFrameProps) {
  const [uploadedPhoto, setUploadedPhoto] = useState<string | null>(() => {
    if (!allowUpload || src) return null
    try {
      return localStorage.getItem(STORAGE_KEY)
    } catch {
      return null
    }
  })
  const [isHovered, setIsHovered] = useState(false)
  const fileInputRef = useRef<HTMLInputElement>(null)

  const photoSrc = src || uploadedPhoto

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (!file) return

    const reader = new FileReader()
    reader.onload = (event) => {
      const result = event.target?.result as string
      if (result) {
        setUploadedPhoto(result)
        try {
          localStorage.setItem(STORAGE_KEY, result)
        } catch {
          // localStorage quota catch
        }
        sfx.levelUp()
      }
    }
    reader.readAsDataURL(file)
  }

  const handleReset = (e: React.MouseEvent) => {
    e.stopPropagation()
    setUploadedPhoto(null)
    localStorage.removeItem(STORAGE_KEY)
    sfx.tick()
    if (fileInputRef.current) fileInputRef.current.value = ''
  }

  const triggerUpload = () => {
    if (!allowUpload) return
    sfx.coin()
    fileInputRef.current?.click()
  }

  return (
    <div className={`relative inline-block select-none ${className}`}>
      {/* Hidden File Input for instant photo upload / preview */}
      {allowUpload && (
        <input
          ref={fileInputRef}
          type="file"
          accept="image/*"
          className="hidden"
          onChange={handleFileChange}
        />
      )}

      {/* Polaroid Sticker Frame */}
      <motion.div
        whileHover={{ scale: 1.03, rotate: 0 }}
        whileTap={allowUpload ? { scale: 0.98 } : undefined}
        onMouseEnter={() => {
          setIsHovered(true)
          sfx.hover()
        }}
        onMouseLeave={() => setIsHovered(false)}
        onClick={allowUpload ? triggerUpload : undefined}
        className={`group relative ${allowUpload ? 'cursor-pointer' : ''} rounded-2xl border-[3px] border-[hsl(var(--ink))] bg-white p-2.5 pb-3 shadow-[5px_5px_0_hsl(var(--ink))] transition-transform duration-200 sm:p-3 sm:pb-3.5 rotate-2`}
      >
        {/* Top Tape Sticker / Header Badge */}
        <div className="absolute -top-3 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1 rounded-md border-2 border-[hsl(var(--ink))] bg-[hsl(var(--mustard))] px-2 py-0.5 font-mono2 text-[9px] sm:text-[10px] font-extrabold uppercase tracking-wider text-[hsl(var(--ink))] shadow-[2px_2px_0_hsl(var(--ink))] whitespace-nowrap">
          <Sparkles className="size-2.5 sm:size-3 text-[hsl(var(--ink))]" />
          <span>{label}</span>
        </div>

        {/* Photo Viewport Container */}
        <div className="relative aspect-square w-28 sm:w-32 md:w-36 overflow-hidden rounded-xl border-2 border-[hsl(var(--ink))] bg-[hsl(var(--paper-deep))]">
          {photoSrc ? (
            <img
              src={photoSrc}
              alt={alt}
              className="size-full object-cover object-center transition-transform duration-300 group-hover:scale-105"
            />
          ) : (
            /* Default Game Dev Avatar Placeholder */
            <div className="flex size-full flex-col items-center justify-center bg-gradient-to-b from-[hsl(var(--paper-deep))] to-[hsl(var(--paper))] p-2 text-center text-[hsl(var(--ink))]">
              <div className="relative mb-1.5 grid size-12 place-items-center rounded-full border-2 border-[hsl(var(--ink))] bg-[hsl(var(--mustard))] shadow-[2px_2px_0_hsl(var(--ink))]">
                <User className="size-7 text-[hsl(var(--ink))]" />
                <span className="absolute -bottom-0.5 -right-0.5 size-3 rounded-full border border-[hsl(var(--ink))] bg-[hsl(var(--teal))]" />
              </div>
              <span className="font-mono2 text-[9px] sm:text-[10px] font-bold text-[hsl(var(--ink))]">
                YOUR PHOTO
              </span>
              <span className="font-mono2 text-[8px] text-[hsl(var(--coral))] font-semibold">
                Click to add
              </span>
            </div>
          )}

          {/* Interactive Hover Overlay */}
          {allowUpload && (
            <div
              className={`absolute inset-0 z-10 flex flex-col items-center justify-center bg-[hsl(var(--ink)/0.75)] p-2 text-center text-white backdrop-blur-[2px] transition-opacity duration-200 ${
                isHovered ? 'opacity-100' : 'opacity-0'
              }`}
            >
              <Camera className="size-5 mb-1 text-[hsl(var(--mustard))] animate-bounce" />
              <span className="font-mono2 text-[9px] font-bold tracking-wider uppercase text-white">
                {photoSrc ? 'Change Photo' : 'Upload Photo'}
              </span>
              <span className="font-mono2 text-[7px] text-[hsl(var(--paper))] opacity-80 mt-0.5">
                PNG, JPG, WEBP
              </span>
            </div>
          )}

          {/* Scanline Texture Overlay */}
          <div className="pointer-events-none absolute inset-0 bg-[repeating-linear-gradient(0deg,rgba(0,0,0,0.03)_0px,rgba(0,0,0,0.03)_1px,transparent_1px,transparent_3px)]" />
        </div>

        {/* Polaroid Lower Caption / Dev Tag */}
        <div className="mt-2 text-center">
          <div className="flex items-center justify-center gap-1 font-mono2 text-[10px] sm:text-[11px] font-extrabold text-[hsl(var(--ink))]">
            <span className="size-2 rounded-full bg-[hsl(var(--leaf))] animate-pulse" />
            <span className="truncate max-w-[130px]">{caption}</span>
          </div>
          {subcaption && (
            <div className="font-mono2 text-[8px] sm:text-[9px] font-bold text-[hsl(var(--coral))] tracking-tight mt-0.5">
              {subcaption}
            </div>
          )}
        </div>

        {/* Reset / Clear Button (Visible if custom photo was uploaded) */}
        {photoSrc && photoSrc !== src && allowUpload && (
          <button
            type="button"
            onClick={handleReset}
            title="Reset to default"
            className="absolute -bottom-2 -right-2 z-20 flex size-6 items-center justify-center rounded-full border-2 border-[hsl(var(--ink))] bg-[hsl(var(--coral))] text-white shadow-[2px_2px_0_hsl(var(--ink))] hover:scale-110 active:scale-95 transition-transform"
          >
            <RotateCcw className="size-3" />
          </button>
        )}
      </motion.div>
    </div>
  )
}
