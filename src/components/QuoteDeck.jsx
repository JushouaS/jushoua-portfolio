import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { RotateCw } from 'lucide-react'

const EASE = [0.16, 1, 0.3, 1]

const QUOTE_CARDS = [
  {
    id: 'systems',
    quote: 'Turning complex software and hardware problems into clean, testable systems.',
    author: '— Jushoua',
    line1: 'BS Computer Engineering',
    line2: 'USTP · Cagayan de Oro',
    background: 'linear-gradient(155deg, #C81426 0%, #7A0B17 56%, #240307 100%)',
    borderColor: 'rgba(255, 100, 114, 0.48)',
    shadow: '0 24px 60px rgba(225, 29, 46, 0.24)',
    quoteMarkColor: 'rgba(255, 255, 255, 0.35)',
    authorColor: '#FFFFFF',
    accentDot: '#FFFFFF',
  },
  {
    id: 'devsecops',
    quote:
      'Security belongs inside every pipeline from commit one—automated, observable, and repeatable.',
    author: '— Jushoua',
    line1: 'DevSecOps & AppSec',
    line2: 'Automated Gates · Drift Defense',
    background: 'linear-gradient(155deg, #1E1E25 0%, #101015 56%, #050507 100%)',
    borderColor: 'rgba(225, 29, 46, 0.58)',
    shadow: '0 24px 60px rgba(0, 0, 0, 0.72)',
    quoteMarkColor: 'rgba(225, 29, 46, 0.65)',
    authorColor: '#FF4D5E',
    accentDot: '#E11D2E',
  },
  {
    id: 'verification',
    quote:
      'Benchmarks beat assumptions—prove reliability with real trials, stress runs, and telemetry.',
    author: '— Jushoua',
    line1: 'Systems Verification',
    line2: 'Hardware · Backend · QA',
    background: 'linear-gradient(155deg, #570A1B 0%, #2C050E 58%, #0E0205 100%)',
    borderColor: 'rgba(251, 113, 133, 0.4)',
    shadow: '0 24px 60px rgba(136, 19, 55, 0.32)',
    quoteMarkColor: 'rgba(253, 164, 175, 0.4)',
    authorColor: '#FFE4E6',
    accentDot: '#FB7185',
  },
  {
    id: 'hardware',
    quote:
      'From bare-metal sensors to spatial databases, great engineering bridges physical and digital worlds.',
    author: '— Jushoua',
    line1: 'Co-Founder & COO',
    line2: 'Team ArcTech Solutions',
    background: 'linear-gradient(155deg, #2D1218 0%, #151218 54%, #09090D 100%)',
    borderColor: 'rgba(255, 255, 255, 0.24)',
    shadow: '0 24px 60px rgba(0, 0, 0, 0.78)',
    quoteMarkColor: 'rgba(225, 29, 46, 0.52)',
    authorColor: '#F4F4F5',
    accentDot: '#E11D2E',
  },
]

export default function QuoteDeck() {
  const [activeIndex, setActiveIndex] = useState(0)

  const cycleCard = () => {
    setActiveIndex((prev) => (prev + 1) % QUOTE_CARDS.length)
  }

  const orderedCards = [
    { card: QUOTE_CARDS[(activeIndex + 2) % QUOTE_CARDS.length], depth: 2 },
    { card: QUOTE_CARDS[(activeIndex + 1) % QUOTE_CARDS.length], depth: 1 },
    { card: QUOTE_CARDS[activeIndex], depth: 0 },
  ]

  return (
    <div className="relative mx-auto w-full max-w-[360px] pr-5 pb-6 lg:mx-0 lg:mt-[56px] lg:max-w-none">
      <div className="relative min-h-[455px] sm:min-h-[465px]">
        <AnimatePresence mode="popLayout" initial={false}>
          {orderedCards.map(({ card, depth }) => {
            const isFront = depth === 0
            return (
              <motion.button
                key={card.id}
                type="button"
                onClick={isFront ? cycleCard : undefined}
                disabled={!isFront}
                aria-label={
                  isFront
                    ? `Quote ${activeIndex + 1} of ${QUOTE_CARDS.length}. Click to view next quote.`
                    : undefined
                }
                aria-hidden={!isFront}
                tabIndex={isFront ? 0 : -1}
                initial={{
                  scale: 0.91,
                  x: 18,
                  y: 18,
                  rotate: 4,
                  opacity: 0,
                }}
                animate={{
                  scale: isFront ? 1 : depth === 1 ? 0.965 : 0.93,
                  x: isFront ? 0 : depth === 1 ? 9 : 17,
                  y: isFront ? 0 : depth === 1 ? 9 : 17,
                  rotate: isFront ? 0 : depth === 1 ? 1.8 : 3.6,
                  opacity: isFront ? 1 : depth === 1 ? 0.82 : 0.52,
                  zIndex: 30 - depth * 10,
                }}
                exit={{
                  x: 72,
                  y: -18,
                  rotate: 8,
                  scale: 0.95,
                  opacity: 0,
                  zIndex: 40,
                  transition: { duration: 0.34, ease: EASE },
                }}
                whileHover={isFront ? { y: -5, rotate: -0.6 } : undefined}
                whileTap={isFront ? { scale: 0.98 } : undefined}
                transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                className={`group absolute inset-0 flex w-full flex-col justify-between overflow-hidden rounded-2xl border p-7 text-left text-white select-none focus:outline-none ${
                  isFront ? 'cursor-pointer' : 'pointer-events-none'
                }`}
                style={{
                  background: card.background,
                  borderColor: card.borderColor,
                  boxShadow: isFront ? card.shadow : '0 12px 30px rgba(0, 0, 0, 0.55)',
                }}
              >
                <div
                  className="flex h-full w-full flex-col justify-between transition-opacity duration-200"
                  style={{ opacity: isFront ? 1 : 0 }}
                >
                  {/* Top row: Quote Mark + Subtle Cycle Cue */}
                  <div className="flex items-start justify-between">
                    <span
                      className="font-ios-display text-5xl leading-none"
                      style={{ color: card.quoteMarkColor }}
                    >
                      “
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-black/25 text-white/80 backdrop-blur-sm"
                    >
                      <RotateCw className="h-3.5 w-3.5 transition-transform duration-300 group-hover:rotate-90" />
                    </span>
                  </div>

                  {/* Quote Body */}
                  <div className="my-4">
                    <p className="font-ios-title text-[19px] leading-snug tracking-[-0.02em] text-white sm:text-[21px]">
                      {card.quote}
                    </p>
                    <p
                      className="mt-5 text-2xl font-semibold italic tracking-[-0.02em]"
                      style={{ color: card.authorColor }}
                    >
                      {card.author}
                    </p>
                  </div>

                  {/* Bottom Attribution + Deck Progress Dots */}
                  <div className="border-t border-white/20 pt-3.5">
                    <div className="font-mono-tech text-[11px] leading-relaxed tracking-[0.1em] text-white/90 uppercase">
                      <div>{card.line1}</div>
                      <div className="mt-0.5 text-white/60">{card.line2}</div>
                    </div>

                    <div className="mt-3 flex items-center gap-1.5" aria-hidden="true">
                      {QUOTE_CARDS.map((c, idx) => (
                        <span
                          key={c.id}
                          className="h-1.5 rounded-full transition-all duration-300"
                          style={{
                            width: idx === activeIndex ? '22px' : '7px',
                            backgroundColor:
                              idx === activeIndex ? card.accentDot : 'rgba(255,255,255,0.28)',
                          }}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </motion.button>
            )
          })}
        </AnimatePresence>
      </div>
    </div>
  )
}
