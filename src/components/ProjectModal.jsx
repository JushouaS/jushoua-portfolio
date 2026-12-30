import { useEffect, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, ChevronLeft, ChevronRight, X } from 'lucide-react'

const EASE = [0.16, 1, 0.3, 1]

export default function ProjectModal({ project, onClose }) {
  const [slideIndex, setSlideIndex] = useState(0)

  useEffect(() => {
    setSlideIndex(0)
  }, [project?.id])

  useEffect(() => {
    if (!project) return
    const handleKey = (e) => {
      if (e.key === 'Escape') {
        onClose()
      } else if (e.key === 'ArrowRight' && project.gallery?.length > 1) {
        setSlideIndex((i) => (i + 1) % project.gallery.length)
      } else if (e.key === 'ArrowLeft' && project.gallery?.length > 1) {
        setSlideIndex((i) => (i - 1 + project.gallery.length) % project.gallery.length)
      }
    }
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [project, onClose])

  const gallery = project?.gallery?.length
    ? project.gallery
    : project
      ? [{ src: project.image, caption: project.subtitle }]
      : []

  const currentSlide = gallery[slideIndex] || gallery[0]

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          key="project-drawer-backdrop"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex justify-end bg-black/85 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-labelledby="modal-project-title"
        >
          <motion.div
            key={project.id}
            initial={{ x: '100%' }}
            animate={{ x: '0%' }}
            exit={{ x: '100%' }}
            transition={{ duration: 0.4, ease: EASE }}
            onClick={(e) => e.stopPropagation()}
            className="flex h-full w-full max-w-3xl flex-col overflow-hidden border-l border-white/15 bg-black text-white"
          >
            {/* Header Bar */}
            <div className="flex items-center justify-between border-b border-white/12 px-6 py-4 sm:px-8">
              <div className="flex items-center gap-3 font-mono-tech text-xs tracking-[0.12em] uppercase">
                <span className="font-semibold text-[#E11D2E]">{project.index}</span>
                <span className="text-white/25">/</span>
                <span className="text-[#C8C8D0]">{project.category}</span>
                <span className="hidden text-white/25 sm:inline">/</span>
                <span className="hidden text-[#8E8E98] sm:inline">{project.period}</span>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Close project details"
                className="inline-flex items-center gap-2 font-mono-tech text-xs tracking-[0.12em] text-[#C8C8D0] uppercase transition-colors hover:text-white"
              >
                <span>ESC</span>
                <X className="h-4 w-4" />
              </button>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-6 py-7 sm:px-9 sm:py-9">
              <div className="font-mono-tech text-xs font-semibold tracking-[0.14em] text-[#E11D2E] uppercase">
                {project.role}
              </div>

              <h3
                id="modal-project-title"
                className="mt-2 font-ios-display text-3xl leading-[1.04] tracking-[-0.04em] text-white sm:text-5xl"
              >
                {project.title}
              </h3>

              <p className="mt-2 text-base text-[#B4B4BC] sm:text-lg">{project.subtitle}</p>

              {/* Visual / Gallery Stage */}
              {currentSlide && (
                <div className="mt-7">
                  <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/12 bg-[#050506]">
                    <img
                      src={currentSlide.src}
                      alt={currentSlide.caption || project.title}
                      className="h-full w-full object-contain bg-[#050506]"
                    />
                  </div>

                  <div className="mt-3 flex items-center justify-between gap-4">
                    <p className="font-mono-tech text-xs text-[#B4B4BC]">{currentSlide.caption}</p>

                    {gallery.length > 1 && (
                      <div className="flex shrink-0 items-center gap-2.5 font-mono-tech text-xs">
                        <button
                          type="button"
                          onClick={() =>
                            setSlideIndex((i) => (i - 1 + gallery.length) % gallery.length)
                          }
                          aria-label="Previous screenshot"
                          className="rounded-full border border-white/20 p-2 text-white transition-colors hover:border-[#E11D2E] hover:bg-[#E11D2E]"
                        >
                          <ChevronLeft className="h-4 w-4" />
                        </button>
                        <span className="text-[#C8C8D0]">
                          0{slideIndex + 1} / 0{gallery.length}
                        </span>
                        <button
                          type="button"
                          onClick={() => setSlideIndex((i) => (i + 1) % gallery.length)}
                          aria-label="Next screenshot"
                          className="rounded-full border border-white/20 p-2 text-white transition-colors hover:border-[#E11D2E] hover:bg-[#E11D2E]"
                        >
                          <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Verified Metrics Hairline Grid */}
              {project.metrics?.length > 0 && (
                <div className="mt-8 grid grid-cols-2 border-y border-white/12 sm:grid-cols-4">
                  {project.metrics.map((metric, idx) => (
                    <div
                      key={metric.label}
                      className={`py-4 pr-3 ${idx > 0 ? 'sm:border-l sm:border-white/12 sm:pl-4' : ''}`}
                    >
                      <div className="font-mono-tech text-[11px] tracking-[0.1em] text-[#8E8E98] uppercase">
                        {metric.label}
                      </div>
                      <div className="mt-1 font-mono-tech text-sm font-semibold text-white">
                        {metric.value}
                      </div>
                    </div>
                  ))}
                </div>
              )}

              {/* Description */}
              <div className="mt-8">
                <h4 className="font-mono-tech text-xs font-semibold tracking-[0.16em] text-[#E11D2E] uppercase">
                  Architecture &amp; Scope
                </h4>
                <p className="mt-3 text-[15px] leading-[1.8] text-[#D4D4DC] sm:text-base">
                  {project.description}
                </p>
              </div>

              {/* Verified Highlights */}
              {project.highlights?.length > 0 && (
                <div className="mt-8">
                  <h4 className="font-mono-tech text-xs font-semibold tracking-[0.16em] text-[#E11D2E] uppercase">
                    Verified Highlights
                  </h4>
                  <ul className="mt-4 space-y-3.5">
                    {project.highlights.map((hl, idx) => (
                      <li
                        key={hl}
                        className="grid grid-cols-12 gap-3 border-b border-white/[0.1] pb-3.5 text-[15px] leading-relaxed text-[#F2F2F7]"
                      >
                        <span className="col-span-1 font-mono-tech text-xs font-semibold text-[#E11D2E]">
                          0{idx + 1}
                        </span>
                        <span className="col-span-11">{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Complete Tech Stack */}
              <div className="mt-8">
                <h4 className="font-mono-tech text-xs font-semibold tracking-[0.14em] text-[#8E8E98] uppercase">
                  Technologies Used
                </h4>
                <div className="mt-3 flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-white/15 bg-[#09090B] px-3.5 py-1.5 font-mono-tech text-xs text-[#F2F2F7]"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Footer */}
            <div className="flex items-center justify-between gap-4 border-t border-white/12 px-6 py-4 sm:px-9">
              {project.repo ? (
                <a
                  href={project.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-[#E11D2E] px-6 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[#C41424]"
                >
                  View GitHub Repository
                  <ArrowUpRight className="h-4 w-4" />
                </a>
              ) : (
                <span className="font-mono-tech text-xs tracking-[0.1em] text-[#8E8E98] uppercase">
                  Hardware &amp; Venture Case Study
                </span>
              )}

              <button
                type="button"
                onClick={onClose}
                className="rounded-full border border-white/20 px-5 py-2 text-sm font-medium text-[#D4D4DC] transition-colors hover:border-white/50 hover:text-white"
              >
                Close
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
