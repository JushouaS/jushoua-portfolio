import { useEffect, useRef, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'

const REVEAL_EASE = [0.16, 1, 0.3, 1]
const SHUTTER_EASE = [0.76, 0, 0.24, 1]

const FILM_CUTS = [
  { id: 'systems', word: 'SYSTEMS', style: 'solid-white', index: '01' },
  { id: 'security', word: 'SECURITY', style: 'solid-crimson', index: '02' },
  { id: 'hardware', word: 'HARDWARE', style: 'outline-white', index: '03' },
]

const SHUTTER_PANELS = [0, 1, 2, 3, 4]

const CUT_DURATION_MS = 215
const LOCKUP_START_MS = CUT_DURATION_MS * FILM_CUTS.length // 645ms
const EXIT_START_MS = 1280 // 645ms cuts + 635ms name lockup -> ~1.9s with 5-panel shutter peel

function CornerCross({ className = '' }) {
  return (
    <span
      aria-hidden="true"
      className={`pointer-events-none relative inline-block h-3.5 w-3.5 ${className}`}
    >
      <span className="absolute top-1/2 left-0 h-px w-full -translate-y-1/2 bg-current" />
      <span className="absolute top-0 left-1/2 h-full w-px -translate-x-1/2 bg-current" />
    </span>
  )
}

export default function IntroSequence({ active, runId, onDismiss, onExited }) {
  // beat: 0 = SYSTEMS, 1 = SECURITY, 2 = HARDWARE, 3 = NAME LOCKUP
  const [beat, setBeat] = useState(0)
  const dismissedRef = useRef(false)

  useEffect(() => {
    if (!active) return
    dismissedRef.current = false
    setBeat(0)
    const mountedAt = performance.now()

    const triggerDismiss = () => {
      if (dismissedRef.current) return
      dismissedRef.current = true
      onDismiss()
    }

    const t1 = window.setTimeout(() => setBeat(1), CUT_DURATION_MS)
    const t2 = window.setTimeout(() => setBeat(2), CUT_DURATION_MS * 2)
    const t3 = window.setTimeout(() => setBeat(3), LOCKUP_START_MS)
    const tExit = window.setTimeout(triggerDismiss, EXIT_START_MS)

    const onKeyDown = (e) => {
      if (e.key === 'Escape' || e.key === 'Enter' || e.key === ' ' || e.code === 'Space') {
        e.preventDefault()
        triggerDismiss()
      }
    }

    const onScrollIntent = () => {
      if (performance.now() - mountedAt < 160) return
      triggerDismiss()
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('wheel', onScrollIntent, { passive: true })
    window.addEventListener('touchmove', onScrollIntent, { passive: true })

    return () => {
      window.clearTimeout(t1)
      window.clearTimeout(t2)
      window.clearTimeout(t3)
      window.clearTimeout(tExit)
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('wheel', onScrollIntent)
      window.removeEventListener('touchmove', onScrollIntent)
    }
  }, [active, runId, onDismiss])

  const handleImmediateSkip = () => {
    if (dismissedRef.current) return
    dismissedRef.current = true
    onDismiss()
  }

  const activeCut = beat < FILM_CUTS.length ? FILM_CUTS[beat] : null

  return (
    <AnimatePresence onExitComplete={onExited}>
      {active && (
        <motion.div
          key={`intro-shutter-${runId}`}
          role="dialog"
          aria-modal="true"
          aria-label="Portfolio introduction"
          onClick={handleImmediateSkip}
          initial={{ opacity: 1 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 1, transition: { duration: 0.66 } }}
          className="fixed inset-0 z-50 cursor-pointer overflow-hidden text-white select-none"
        >
          {/* LAYER 1: 5 Staggered Vertical Louver Shutter Blinds */}
          <div aria-hidden="true" className="pointer-events-none absolute inset-0 grid grid-cols-5">
            {SHUTTER_PANELS.map((idx) => (
              <motion.div
                key={idx}
                initial={{ y: '0%' }}
                animate={{ y: '0%' }}
                exit={{
                  y: '-104%',
                  transition: {
                    duration: 0.46,
                    delay: idx * 0.048,
                    ease: SHUTTER_EASE,
                  },
                }}
                style={{ willChange: 'transform' }}
                className={`relative h-full w-full bg-black ${
                  idx < SHUTTER_PANELS.length - 1 ? 'border-r border-white/[0.06]' : ''
                }`}
              >
                {/* Razor-thin crimson trailing blade edge visible as each louver slices upward */}
                <span className="absolute right-0 bottom-0 left-0 h-[2px] bg-[#E11D2E]" />
              </motion.div>
            ))}
          </div>

          {/* LAYER 2: Architectural Frame Chrome + Registration Crosshairs */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.2, ease: SHUTTER_EASE } }}
            transition={{ duration: 0.28, ease: REVEAL_EASE }}
            className="pointer-events-none absolute inset-0 z-20 flex flex-col justify-between p-5 sm:p-9"
          >
            {/* Top Registration Rail */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CornerCross className="text-[#E11D2E]" />
                <span className="font-ios-display text-xl tracking-[-0.05em] text-white sm:text-2xl">
                  JS<span className="text-[#E11D2E]">.</span>
                </span>
              </div>

              <div className="flex items-center gap-3">
                <span className="hidden font-mono-tech text-[11px] tracking-[0.18em] text-white/40 uppercase sm:inline">
                  08.45°N · 124.63°E
                </span>
                <CornerCross className="text-white/35" />
              </div>
            </div>

            {/* Bottom Registration Rail */}
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <CornerCross className="text-white/35" />
                <span className="font-mono-tech text-[11px] tracking-[0.18em] text-white/45 uppercase">
                  {activeCut ? `${activeCut.index} / 03` : 'READY'}
                </span>
              </div>

              <div className="pointer-events-auto flex items-center gap-3">
                <button
                  type="button"
                  onClick={(e) => {
                    e.stopPropagation()
                    handleImmediateSkip()
                  }}
                  className="cursor-pointer font-mono-tech text-[11px] tracking-[0.18em] text-white/50 uppercase transition-colors hover:text-white focus:text-white focus:outline-none"
                >
                  Skip
                </button>
                <CornerCross className="text-[#E11D2E]" />
              </div>
            </div>
          </motion.div>

          {/* LAYER 3: Centerpiece — Monumental Film Cuts -> Framed Editorial Name Lockup */}
          <motion.div
            exit={{
              y: -26,
              opacity: 0,
              transition: { duration: 0.22, ease: SHUTTER_EASE },
            }}
            className="relative z-10 flex h-full w-full items-center justify-center px-5 sm:px-10"
          >
            {activeCut ? (
              <motion.div
                key={activeCut.id}
                initial={{ scale: 1.07, opacity: 0.45 }}
                animate={{ scale: 1, opacity: 1 }}
                transition={{ duration: 0.16, ease: REVEAL_EASE }}
                className="relative flex w-full flex-col items-center justify-center text-center"
              >
                {/* Thin horizontal registration axis line during the wireframe cut */}
                {activeCut.style === 'outline-white' && (
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute top-1/2 right-0 left-0 h-px -translate-y-1/2 bg-[#E11D2E]/65"
                  />
                )}

                <span
                  className={`relative font-ios-display text-[15vw] leading-none tracking-[-0.06em] uppercase sm:text-[13vw] md:text-[12.5vw] ${
                    activeCut.style === 'solid-white'
                      ? 'text-white'
                      : activeCut.style === 'solid-crimson'
                        ? 'text-[#E11D2E]'
                        : 'text-transparent'
                  }`}
                  style={
                    activeCut.style === 'outline-white'
                      ? {
                          WebkitTextStroke: '2px rgba(255, 255, 255, 0.92)',
                        }
                      : undefined
                  }
                >
                  {activeCut.word}
                </span>
              </motion.div>
            ) : (
              <motion.div
                key="identity-lockup"
                initial={{ opacity: 0, scale: 0.98 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.28, ease: REVEAL_EASE }}
                className="relative w-full max-w-4xl px-5 py-8 sm:px-10 sm:py-11"
              >
                {/* Architectural Corner Crop Brackets */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-[#E11D2E]"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-white/30"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 border-b-2 border-l-2 border-white/30"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-0 bottom-0 h-4 w-4 border-r-2 border-b-2 border-[#E11D2E]"
                />

                {/* Masked Editorial Reveal of Full Name */}
                <div className="overflow-hidden pb-1">
                  <motion.p
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.34, ease: REVEAL_EASE }}
                    className="font-ios-display text-[22px] leading-[1.06] tracking-[-0.045em] text-white sm:text-5xl md:text-[56px]"
                  >
                    JUSHOUA OSWALD G. SANTOS
                  </motion.p>
                </div>

                {/* Crimson Slash Rule Sweep */}
                <div className="my-4 h-[2px] w-full overflow-hidden bg-white/[0.12] sm:my-5">
                  <motion.div
                    initial={{ scaleX: 0 }}
                    animate={{ scaleX: 1 }}
                    transition={{ duration: 0.44, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
                    style={{ transformOrigin: 'left center' }}
                    className="h-full w-full bg-[#E11D2E]"
                  />
                </div>

                {/* Monospace Subtitle & Active Spec Tag */}
                <div className="flex flex-wrap items-center justify-between gap-2 overflow-hidden">
                  <motion.p
                    initial={{ y: '110%', opacity: 0 }}
                    animate={{ y: '0%', opacity: 1 }}
                    transition={{ duration: 0.32, delay: 0.08, ease: REVEAL_EASE }}
                    className="font-mono-tech text-[11px] font-medium tracking-[0.18em] text-[#B8B8C2] uppercase sm:text-xs"
                  >
                    BS COMPUTER ENGINEERING{' '}
                    <span className="text-[#E11D2E]" aria-hidden="true">
                      //
                    </span>{' '}
                    CAGAYAN DE ORO
                  </motion.p>

                  <motion.span
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 0.28, delay: 0.16, ease: REVEAL_EASE }}
                    className="font-mono-tech text-[10px] tracking-[0.2em] text-[#E11D2E] uppercase sm:text-[11px]"
                  >
                    PORTFOLIO
                  </motion.span>
                </div>
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
