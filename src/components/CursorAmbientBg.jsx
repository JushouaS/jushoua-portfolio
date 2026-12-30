import { useEffect, useState } from 'react'
import { motion, useMotionTemplate, useMotionValue, useSpring } from 'framer-motion'

export default function CursorAmbientBg() {
  const [visible, setVisible] = useState(false)

  const rawX = useMotionValue(-400)
  const rawY = useMotionValue(-400)

  // Silky spring inertia so the background glow glides smoothly behind cursor movement
  const smoothX = useSpring(rawX, { stiffness: 85, damping: 22, mass: 0.6 })
  const smoothY = useSpring(rawY, { stiffness: 85, damping: 22, mass: 0.6 })

  // Dynamic dual-layer radial background shift + subtle cursor-illuminated micro-dot matrix
  const primaryGlow = useMotionTemplate`radial-gradient(640px circle at ${smoothX}px ${smoothY}px, rgba(225, 29, 46, 0.16) 0%, rgba(138, 12, 24, 0.07) 38%, rgba(0, 0, 0, 0) 72%)`
  const coreGlow = useMotionTemplate`radial-gradient(240px circle at ${smoothX}px ${smoothY}px, rgba(255, 68, 84, 0.11) 0%, rgba(0, 0, 0, 0) 70%)`
  const gridMask = useMotionTemplate`radial-gradient(360px circle at ${smoothX}px ${smoothY}px, rgba(0, 0, 0, 0.85) 0%, rgba(0, 0, 0, 0) 75%)`

  useEffect(() => {
    const onMove = (e) => {
      rawX.set(e.clientX)
      rawY.set(e.clientY)
      if (!visible) setVisible(true)
    }
    const onLeave = () => setVisible(false)

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseleave', onLeave)
    return () => {
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseleave', onLeave)
    }
  }, [rawX, rawY, visible])

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden transition-opacity duration-500"
      style={{ opacity: visible ? 1 : 0 }}
    >
      {/* Dynamic Crimson-Obsidian Ambient Shift */}
      <motion.div className="absolute inset-0" style={{ background: primaryGlow }} />
      {/* Tighter Warm-Crimson Inner Highlight */}
      <motion.div className="absolute inset-0" style={{ background: coreGlow }} />
      {/* Subtle Micro-Dot Grid revealed ONLY around cursor position */}
      <motion.div
        className="absolute inset-0"
        style={{
          backgroundImage:
            'radial-gradient(rgba(255, 255, 255, 0.16) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
          maskImage: gridMask,
          WebkitMaskImage: gridMask,
        }}
      />
    </div>
  )
}
