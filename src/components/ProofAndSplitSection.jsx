import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight } from 'lucide-react'
import { PROOF_HIGHLIGHTS } from '../data/profile'
import { PROJECTS } from '../data/projects'

const EASE = [0.16, 1, 0.3, 1]

const COMPARE_SCENES = [
  {
    id: 'cerebroil',
    label: 'CEREBROIL Thesis',
    caption:
      'Switch between the physical 3.0 m × 1.8 m experimental pen setup (Kinect v2, IR CCTV, DHT22/MQ-137) and the live Fastify 5 + React telemetry console.',
    views: [
      {
        id: 'left',
        label: '3D Physical Setup',
        img: '/images/cerebroil-setup-compare.jpg',
        fit: 'object-cover object-center',
      },
      {
        id: 'right',
        label: 'Live Telemetry UI',
        img: '/images/cerebroil-dashboard.png',
        fit: 'object-cover object-top',
      },
    ],
  },
  {
    id: 'security',
    label: 'Security Architecture',
    caption:
      'Switch between the automated multi-scanner DevSecOps gate concept and the live Nmap + TLS attack-surface drift monitoring dashboard.',
    views: [
      {
        id: 'left',
        label: '3D Gate Concept',
        img: '/images/devsecops-gate-compare.jpg',
        fit: 'object-cover object-center',
      },
      {
        id: 'right',
        label: 'Live Monitor UI',
        img: '/images/attack-surface-monitor.png',
        fit: 'object-cover object-top',
      },
    ],
  },
]

export default function ProofAndSplitSection({ onSelectProject }) {
  const [sceneIdx, setSceneIdx] = useState(0)
  const [activeViewIdx, setActiveViewIdx] = useState(0)

  const scene = COMPARE_SCENES[sceneIdx]

  const handleToggleImage = () => {
    setActiveViewIdx((prev) => (prev === 0 ? 1 : 0))
  }

  return (
    <section className="relative border-t border-white/[0.1] bg-black/50">
      {/* PART A: THE WORK. THE PROOF. */}
      <div className="container-wide py-16 sm:py-22">
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-14">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.65, ease: EASE }}
            className="lg:col-span-5"
          >
            <span className="font-mono-tech text-xs font-semibold tracking-[0.16em] text-[#E11D2E] uppercase sm:text-[13px]">
              Verified Benchmarks &amp; Milestones
            </span>
            <h2 className="mt-2 font-ios-display text-4xl leading-[1.02] tracking-[-0.045em] text-white sm:text-6xl">
              The Work.
              <span className="block text-[#E11D2E]">The Proof.</span>
            </h2>

            <div className="mt-8 flex items-baseline gap-3.5">
              <span className="font-ios-display text-7xl leading-none tracking-[-0.05em] text-white sm:text-8xl">
                100<span className="text-[#E11D2E]">%</span>
              </span>
              <span className="font-mono-tech text-sm font-medium text-[#C8C8D0]">
                MediStock DAR (78 / 78)
              </span>
            </div>

            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#B8B8C2] sm:text-base">
              Hardware reliability, deterministic security benchmarks, and production APIs verified
              through repeatable lab trials and real deployments.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.65, delay: 0.1, ease: EASE }}
            className="border-t border-white/[0.1] lg:col-span-7"
          >
            {PROOF_HIGHLIGHTS.map((row) => {
              const targetProject = row.projectId
                ? PROJECTS.find((p) => p.id === row.projectId)
                : null

              const handleRowClick = () => {
                if (targetProject) {
                  onSelectProject(targetProject)
                } else if (row.href) {
                  window.open(row.href, '_blank', 'noopener,noreferrer')
                }
              }

              return (
                <button
                  key={row.index}
                  type="button"
                  onClick={handleRowClick}
                  className="group grid w-full grid-cols-12 items-center gap-4 border-b border-white/[0.1] py-5 text-left transition-colors hover:bg-white/[0.03] focus:outline-none"
                >
                  <span className="col-span-2 font-mono-tech text-sm text-[#8E8E98] sm:col-span-1">
                    {row.index}
                  </span>

                  <div className="col-span-7 sm:col-span-8">
                    <div className="text-base font-semibold tracking-[-0.01em] text-white transition-colors group-hover:text-[#E11D2E] sm:text-lg">
                      {row.title}
                    </div>
                    <div className="mt-1 text-sm text-[#B4B4BC]">{row.detail}</div>
                  </div>

                  <div className="col-span-3 flex items-center justify-end gap-2 font-ios-title text-xl text-[#E11D2E] sm:text-2xl">
                    <span>{row.metric}</span>
                    <ArrowUpRight className="h-4 w-4 text-white/60 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E11D2E]" />
                  </div>
                </button>
              )
            })}
          </motion.div>
        </div>
      </div>

      {/* PART B: UNDER THE SURFACE — Click / Push to Switch Full Image View */}
      <div className="border-t border-white/[0.1] bg-[#040405]/70 py-16 sm:py-22">
        <div className="container-wide">
          <motion.div
            initial={{ opacity: 0, y: 32 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.7, ease: EASE }}
            className="grid items-center gap-10 lg:grid-cols-12 lg:gap-14"
          >
            <div className="lg:col-span-4">
              <span className="font-mono-tech text-xs font-semibold tracking-[0.16em] text-[#E11D2E] uppercase sm:text-[13px]">
                Under The Surface
              </span>
              <h2 className="mt-2 font-ios-display text-4xl leading-[1.02] tracking-[-0.045em] text-white sm:text-5xl xl:text-6xl">
                From Hardware.
                <span className="block text-[#E11D2E]">To Production.</span>
              </h2>
              <p className="mt-4 text-[15px] leading-relaxed text-[#C0C0C8] sm:text-base">
                {scene.caption}
              </p>

              {/* Scene Switcher Pills */}
              <div className="mt-7 flex flex-wrap gap-2.5">
                {COMPARE_SCENES.map((item, idx) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => {
                      setSceneIdx(idx)
                      setActiveViewIdx(0)
                    }}
                    className={`rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors ${
                      sceneIdx === idx
                        ? 'border-[#E11D2E] bg-[#E11D2E] text-white'
                        : 'border-white/20 bg-transparent text-[#B4B4BC] hover:border-white/50 hover:text-white'
                    }`}
                  >
                    {item.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="lg:col-span-8">
              {/* Clickable Push-to-Switch View Buttons */}
              <div className="mb-4 flex flex-wrap items-center justify-start gap-3">
                <div className="inline-flex rounded-full border border-white/15 bg-black/80 p-1">
                  {scene.views.map((view, idx) => {
                    const isActive = activeViewIdx === idx
                    return (
                      <button
                        key={view.id}
                        type="button"
                        aria-pressed={isActive}
                        onClick={() => setActiveViewIdx(idx)}
                        className={`relative rounded-full px-4 py-1.5 text-xs font-semibold transition-colors sm:text-sm ${
                          isActive ? 'text-white' : 'text-[#9898A2] hover:text-white'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="surface-view-pill"
                            transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                            className="absolute inset-0 z-0 rounded-full bg-[#E11D2E]"
                          />
                        )}
                        <span className="relative z-10">{view.label}</span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Interactive Push-to-Switch Stage — Simultaneous Cross-Morph (Zero Black Flash) */}
              <div
                onClick={handleToggleImage}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    handleToggleImage()
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Switch view between ${scene.views[0].label} and ${scene.views[1].label}`}
                className="group relative aspect-[16/10] w-full cursor-pointer overflow-hidden rounded-xl border border-white/15 bg-black transition-colors duration-500 hover:border-[#E11D2E]/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E11D2E]"
              >
                <AnimatePresence mode="sync" initial={false}>
                  <motion.div
                    key={scene.id}
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
                    className="absolute inset-0"
                  >
                    {scene.views.map((view, idx) => {
                      const isTop = idx === 1
                      const isActive = activeViewIdx === idx
                      return (
                        <motion.img
                          key={view.id}
                          src={view.img}
                          alt={view.label}
                          initial={false}
                          animate={{
                            opacity: isTop ? (isActive ? 1 : 0) : 1,
                            scale: isActive ? 1 : 1.035,
                            filter: isActive ? 'blur(0px)' : 'blur(5px)',
                          }}
                          transition={{
                            opacity: { duration: 0.68, ease: [0.22, 1, 0.36, 1] },
                            scale: { duration: 0.82, ease: [0.22, 1, 0.36, 1] },
                            filter: { duration: 0.64, ease: [0.22, 1, 0.36, 1] },
                          }}
                          style={{
                            zIndex: isTop ? 2 : 1,
                            pointerEvents: isActive ? 'auto' : 'none',
                            willChange: 'opacity, transform, filter',
                          }}
                          className={`absolute inset-0 h-full w-full ${view.fit}`}
                          draggable={false}
                        />
                      )
                    })}
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
