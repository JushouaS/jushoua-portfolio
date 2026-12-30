import { useEffect, useRef, useState } from 'react'
import { useInView, useReducedMotion } from 'framer-motion'

const RAIN_GLYPHS =
  '01アイウエオカキクケコサシスセソタチツテトナニヌネノ#$%<>/{}[]0123456789ABCDEF'

const SCRAMBLE_GLYPHS = '01#$%<>/[]{}*+=~0123456789ABCDEF'

function randomRainGlyph() {
  return RAIN_GLYPHS[Math.floor(Math.random() * RAIN_GLYPHS.length)]
}

function randomScrambleGlyph() {
  return SCRAMBLE_GLYPHS[Math.floor(Math.random() * SCRAMBLE_GLYPHS.length)]
}

function scrambleSlice(str) {
  let out = ''
  for (let i = 0; i < str.length; i++) {
    const ch = str[i]
    if (ch === ' ' || ch === '\n' || ch === '.' || ch === ',' || ch === '—') {
      out += ch
    } else {
      out += randomScrambleGlyph()
    }
  }
  return out
}

export default function MatrixBioReveal({ text }) {
  const containerRef = useRef(null)
  const canvasRef = useRef(null)
  const startedRef = useRef(false)
  const prefersReducedMotion = useReducedMotion()
  const isInView = useInView(containerRef, { once: true, amount: 0.45 })

  const [isDone, setIsDone] = useState(Boolean(prefersReducedMotion))
  const [frameState, setFrameState] = useState({
    locked: '',
    edge: '',
    tail: '',
    rainOpacity: 0,
  })

  useEffect(() => {
    if (prefersReducedMotion) {
      setIsDone(true)
      return
    }
    if (!isInView || startedRef.current) return
    startedRef.current = true

    const PREAMBLE_MS = 650
    const DECODE_MS = 1550
    const TOTAL_MS = PREAMBLE_MS + DECODE_MS
    const EDGE_WIDTH = 24
    const startTime = performance.now()

    let rafId = 0
    let lastGlyphTick = 0

    // Prepare lightweight Matrix digital rain canvas
    const canvas = canvasRef.current
    const container = containerRef.current
    let ctx = null
    let drops = []
    const fontSize = 14
    let cols = 0
    let canvasW = 600
    let canvasH = 240

    if (canvas && container) {
      const rect = container.getBoundingClientRect()
      const dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvasW = Math.max(200, Math.ceil(rect.width))
      canvasH = Math.max(120, Math.ceil(rect.height))
      canvas.width = canvasW * dpr
      canvas.height = canvasH * dpr
      canvas.style.width = `${canvasW}px`
      canvas.style.height = `${canvasH}px`
      ctx = canvas.getContext('2d')
      if (ctx) {
        ctx.scale(dpr, dpr)
        cols = Math.max(14, Math.floor(canvasW / fontSize))
        drops = Array.from({ length: cols }, () => Math.random() * 6 - 3)
      }
    }

    const drawRain = (alphaFactor) => {
      if (!ctx) return
      ctx.fillStyle = 'rgba(0, 0, 0, 0.24)'
      ctx.fillRect(0, 0, canvasW, canvasH)
      ctx.font = `600 ${fontSize}px ui-monospace, SFMono-Regular, Menlo, Monaco, Consolas, monospace`

      for (let i = 0; i < cols; i++) {
        const y = drops[i] * fontSize
        if (y > 0 && y < canvasH + fontSize) {
          ctx.fillStyle =
            Math.random() > 0.72
              ? `rgba(255, 255, 255, ${0.88 * alphaFactor})`
              : `rgba(225, 29, 46, ${0.95 * alphaFactor})`
          ctx.fillText(randomRainGlyph(), i * fontSize, y)

          if (y - fontSize > 0) {
            ctx.fillStyle = `rgba(185, 28, 44, ${0.48 * alphaFactor})`
            ctx.fillText(randomRainGlyph(), i * fontSize, y - fontSize)
          }
          if (y - fontSize * 2 > 0) {
            ctx.fillStyle = `rgba(127, 29, 29, ${0.26 * alphaFactor})`
            ctx.fillText(randomRainGlyph(), i * fontSize, y - fontSize * 2)
          }
        }
        drops[i] += 0.72 + (i % 3) * 0.24
        if (drops[i] * fontSize > canvasH && Math.random() > 0.92) {
          drops[i] = 0
        }
      }
    }

    const tick = (now) => {
      const elapsed = now - startTime

      if (elapsed >= TOTAL_MS) {
        if (ctx) ctx.clearRect(0, 0, canvasW, canvasH)
        setIsDone(true)
        return
      }

      const decodeElapsed = Math.max(0, elapsed - PREAMBLE_MS)
      const rawT = Math.min(1, decodeElapsed / DECODE_MS)
      const easedT = 1 - Math.pow(1 - rawT, 2.05)
      const revealedCount = Math.floor(easedT * text.length)
      const edgeEnd = Math.min(text.length, revealedCount + EDGE_WIDTH)

      const rainOpacity =
        elapsed < PREAMBLE_MS
          ? Math.min(1, 0.35 + (elapsed / PREAMBLE_MS) * 0.65)
          : Math.max(0, 1 - Math.pow(rawT, 1.3))

      if (now - lastGlyphTick >= 34) {
        lastGlyphTick = now
        if (rainOpacity > 0.02) {
          drawRain(Math.max(0.22, rainOpacity))
        }

        const edge =
          elapsed < PREAMBLE_MS
            ? scrambleSlice(text.slice(0, Math.min(text.length, 40)))
            : scrambleSlice(text.slice(revealedCount, edgeEnd))

        const tailStart = elapsed < PREAMBLE_MS ? 40 : edgeEnd
        const tailEnd =
          elapsed < PREAMBLE_MS
            ? Math.min(text.length, Math.floor((0.25 + (elapsed / PREAMBLE_MS) * 0.75) * text.length))
            : text.length

        setFrameState({
          locked: elapsed < PREAMBLE_MS ? '' : text.slice(0, revealedCount),
          edge,
          tail: scrambleSlice(text.slice(tailStart, tailEnd)),
          rainOpacity,
        })
      }

      rafId = requestAnimationFrame(tick)
    }

    rafId = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(rafId)
  }, [isInView, prefersReducedMotion, text])

  return (
    <div ref={containerRef} className="relative overflow-hidden">
      {/* Invisible exact-text spacer locks final height so zero layout jump occurs */}
      <p
        aria-hidden="true"
        className="invisible select-none text-base leading-[1.82] sm:text-[17px] lg:text-lg"
      >
        {text}
      </p>

      {/* Matrix Digital Rain Canvas (fades away cleanly as text resolves) */}
      {!isDone && (
        <canvas
          ref={canvasRef}
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
          style={{ opacity: frameState.rainOpacity * 0.85 }}
        />
      )}

      {/* Active Layer: Matrix Scramble Decode -> Final Verbatim Bio */}
      <div className="absolute inset-0 z-20">
        {isDone ? (
          <p className="text-base leading-[1.82] text-[#D8D8E0] sm:text-[17px] lg:text-lg">
            {text}
          </p>
        ) : (
          <p
            aria-label={text}
            className="text-base leading-[1.82] text-[#D8D8E0] sm:text-[17px] lg:text-lg"
          >
            <span>{frameState.locked}</span>
            {frameState.edge && (
              <span className="font-mono-tech text-[0.94em] font-semibold text-[#FF3B4E] drop-shadow-[0_0_8px_rgba(225,29,46,0.8)]">
                {frameState.edge}
              </span>
            )}
            {frameState.tail && (
              <span className="font-mono-tech text-[0.92em] text-[#E11D2E]/35">
                {frameState.tail}
              </span>
            )}
          </p>
        )}
      </div>
    </div>
  )
}
