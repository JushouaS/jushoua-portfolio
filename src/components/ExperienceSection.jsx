import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Minus, Plus } from 'lucide-react'
import { EXPERIENCE_TIMELINE } from '../data/profile'
import { PROJECTS } from '../data/projects'

const EASE = [0.16, 1, 0.3, 1]
const ARCTECH_IDS = ['cropwise', 'orocle', 'chismesh', 'brownie']

export default function ExperienceSection({ onSelectProject }) {
  const [openId, setOpenId] = useState(EXPERIENCE_TIMELINE[0].id)

  const arctechVentures = ARCTECH_IDS.map((id) => PROJECTS.find((p) => p.id === id)).filter(Boolean)

  return (
    <section
      id="experience"
      className="relative border-t border-white/[0.1] bg-[#040405]/65 py-18 sm:py-24"
    >
      <div className="container-wide">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE }}
          className="flex flex-col justify-between gap-4 pb-10 sm:flex-row sm:items-end"
        >
          <div>
            <h2 className="font-ios-display text-4xl leading-[1.02] tracking-[-0.045em] text-white sm:text-6xl">
              Experience &amp; <span className="text-[#E11D2E]">Education.</span>
            </h2>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.65, delay: 0.08, ease: EASE }}
          className="grid items-start gap-12 lg:grid-cols-12 xl:gap-16"
        >
          {/* Left 8 Cols: Expandable Journey List */}
          <div className="border-t border-white/[0.1] lg:col-span-8">
            {EXPERIENCE_TIMELINE.map((entry) => {
              const isOpen = openId === entry.id
              return (
                <div key={entry.id} className="border-b border-white/[0.1]">
                  <button
                    type="button"
                    onClick={() => setOpenId(isOpen ? null : entry.id)}
                    aria-expanded={isOpen}
                    className="group grid w-full grid-cols-12 items-start gap-4 py-7 text-left focus:outline-none sm:items-center"
                  >
                    <span className="col-span-12 font-mono-tech text-xs font-semibold tracking-[0.12em] text-[#E11D2E] uppercase sm:col-span-3 sm:text-[13px]">
                      {entry.period}
                    </span>

                    <div className="col-span-10 sm:col-span-8">
                      <h3 className="font-ios-title text-xl tracking-[-0.02em] text-white transition-colors group-hover:text-[#E11D2E] sm:text-2xl">
                        {entry.role}
                      </h3>
                      <p className="mt-1 text-sm text-[#B4B4BC] sm:text-[15px]">
                        {entry.organization} · {entry.location}
                      </p>
                    </div>

                    <span className="col-span-2 flex justify-end text-[#B4B4BC] transition-colors group-hover:text-white sm:col-span-1">
                      {isOpen ? (
                        <Minus className="h-5 w-5 text-[#E11D2E]" />
                      ) : (
                        <Plus className="h-5 w-5" />
                      )}
                    </span>
                  </button>

                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        key="details"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: 'auto', opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.32, ease: EASE }}
                        className="overflow-hidden"
                      >
                        <div className="grid grid-cols-12 pb-7">
                          <div className="hidden sm:col-span-3 sm:block" />
                          <div className="col-span-12 space-y-3.5 sm:col-span-9">
                            <p className="text-[15px] leading-relaxed text-[#D4D4DC] sm:text-base">
                              {entry.summary}
                            </p>
                            <ul className="space-y-2.5 text-sm leading-relaxed text-[#B8B8C2] sm:text-[15px]">
                              {entry.highlights.map((hl) => (
                                <li key={hl} className="flex items-start gap-2.5">
                                  <span className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#E11D2E]" />
                                  <span>{hl}</span>
                                </li>
                              ))}
                            </ul>
                            {entry.repo && (
                              <div className="pt-1">
                                <a
                                  href={entry.repo}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="inline-flex items-center gap-1.5 font-mono-tech text-xs font-semibold tracking-[0.1em] text-[#E11D2E] uppercase hover:underline"
                                >
                                  View Remediation Repository
                                  <ArrowUpRight className="h-4 w-4" />
                                </a>
                              </div>
                            )}
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              )
            })}
          </div>

          {/* Right 4 Cols: Team ArcTech Solutions Ventures Sidebar */}
          <aside className="rounded-2xl border border-white/[0.12] bg-black p-7 lg:col-span-4">
            <span className="font-mono-tech text-xs tracking-[0.14em] text-[#8E8E98] uppercase">
              Student Startup Incubation
            </span>
            <h3 className="mt-1.5 font-ios-display text-3xl tracking-[-0.04em] text-white sm:text-4xl">
              Team <span className="text-[#E11D2E]">ArcTech.</span>
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-[#B4B4BC]">
              Ventures &amp; civic engineering concepts coordinated as Co-Founder &amp; COO:
            </p>

            <div className="mt-5 divide-y divide-white/[0.1] border-t border-white/[0.1]">
              {arctechVentures.map((v) => (
                <button
                  key={v.id}
                  type="button"
                  onClick={() => onSelectProject(v)}
                  className="group flex w-full items-center justify-between py-4 text-left transition-colors"
                >
                  <div>
                    <div className="text-base font-semibold text-white transition-colors group-hover:text-[#E11D2E]">
                      {v.title}
                    </div>
                    <div className="mt-0.5 font-mono-tech text-xs tracking-[0.06em] text-[#8E8E98] uppercase">
                      {v.period} · {v.featuredTags.slice(0, 2).join(' / ')}
                    </div>
                  </div>
                  <ArrowUpRight className="h-4 w-4 text-[#8E8E98] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E11D2E]" />
                </button>
              ))}
            </div>
          </aside>
        </motion.div>
      </div>
    </section>
  )
}
