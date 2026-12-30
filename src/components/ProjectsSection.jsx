import { useMemo, useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { ArrowUpRight, Github } from 'lucide-react'
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects'
import { CORE_STACK_STRIP } from '../data/profile'

const EASE = [0.16, 1, 0.3, 1]

export default function ProjectsSection({ onSelectProject }) {
  const [activeCategory, setActiveCategory] = useState('All')

  const counts = useMemo(() => {
    const map = { All: PROJECTS.length }
    for (const p of PROJECTS) {
      map[p.category] = (map[p.category] || 0) + 1
    }
    return map
  }, [])

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS
    return PROJECTS.filter((p) => p.category === activeCategory)
  }, [activeCategory])

  return (
    <section
      id="projects"
      className="relative border-t border-white/[0.1] bg-black/55 pt-20 pb-10 sm:pt-24 sm:pb-12"
    >
      <div className="container-wide">
        {/* Clean Uncluttered Section Header (01 / Selected Work removed) */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.65, ease: EASE }}
        >
          <h2 className="font-ios-display text-4xl leading-[1.02] tracking-[-0.045em] text-white sm:text-6xl">
            Systems That <span className="text-[#E11D2E]">Ship.</span>
          </h2>
        </motion.div>

        {/* Category Filter Bar + Live Count neatly aligned right alongside tabs */}
        <div className="mt-8 flex flex-col justify-between gap-4 border-b border-white/[0.1] pb-4 xl:flex-row xl:items-center">
          <div
            role="tablist"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-x-8 gap-y-3"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = activeCategory === category
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`relative pb-2 text-sm font-semibold tracking-[-0.01em] transition-colors focus:outline-none sm:text-[15px] ${
                    active ? 'text-white' : 'text-[#8E8E96] hover:text-white'
                  }`}
                >
                  <span className="inline-flex items-baseline gap-1.5">
                    <span>{category}</span>
                    <sup
                      className={`font-mono-tech text-[11px] ${
                        active ? 'text-[#E11D2E]' : 'opacity-70'
                      }`}
                    >
                      {String(counts[category] || 0).padStart(2, '0')}
                    </sup>
                  </span>
                  {active && (
                    <motion.span
                      layoutId="showcase-filter-bar"
                      transition={{ duration: 0.28, ease: EASE }}
                      className="absolute right-0 -bottom-0.5 left-0 h-[2px] bg-[#E11D2E]"
                    />
                  )}
                </button>
              )
            })}
          </div>

          <div className="text-xs font-medium text-[#9898A2] sm:text-[13px]">
            Showing <span className="font-semibold text-white">{filteredProjects.length}</span> of{' '}
            {PROJECTS.length} projects · Select any frame to inspect
          </div>
        </div>

        {/* Maximized Full-Width Cinema Grid */}
        <div className="mt-10 grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.article
                key={project.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.97, transition: { duration: 0.16 } }}
                transition={{ duration: 0.36, ease: EASE }}
                onClick={() => onSelectProject(project)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault()
                    onSelectProject(project)
                  }
                }}
                role="button"
                tabIndex={0}
                aria-label={`Inspect project ${project.title}`}
                className="group cursor-pointer focus:outline-none"
              >
                {/* Full-Bleed Cinema Frame */}
                <div className="relative aspect-[16/10] w-full overflow-hidden rounded-xl border border-white/[0.1] bg-[#050506] transition-colors duration-300 group-hover:border-[#E11D2E]/70">
                  <img
                    src={project.image}
                    alt={`${project.title} visual`}
                    loading="lazy"
                    className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.035]"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-black/25" />

                  <span className="absolute top-3 left-3 rounded-full bg-black/80 px-3 py-1 font-mono-tech text-[11px] font-medium tracking-[0.08em] text-white uppercase backdrop-blur-sm">
                    {project.category}
                  </span>

                  <span className="absolute top-3 right-3 rounded-full bg-black/70 px-2.5 py-0.5 font-mono-tech text-[11px] text-white/85">
                    {project.period}
                  </span>

                  <span className="absolute right-3 bottom-3 inline-flex items-center gap-1 rounded-full bg-[#E11D2E] px-3.5 py-1.5 text-xs font-semibold text-white opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    Inspect
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>

                {/* Below-Frame Editorial Index & Title */}
                <div className="mt-4 flex items-start gap-3.5">
                  <span className="font-ios-display text-3xl leading-none text-[#E11D2E]">
                    {project.index}
                  </span>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-start justify-between gap-2">
                      <h3 className="truncate font-ios-title text-xl tracking-[-0.025em] text-white transition-colors group-hover:text-[#E11D2E]">
                        {project.title}
                      </h3>
                      {project.repo && (
                        <a
                          href={project.repo}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`${project.title} GitHub repository`}
                          onClick={(e) => e.stopPropagation()}
                          className="mt-1 shrink-0 text-[#A1A1AA] transition-colors hover:text-white"
                        >
                          <Github className="h-4 w-4" />
                        </a>
                      )}
                    </div>

                    <p className="mt-1 line-clamp-1 text-sm text-[#B8B8C2]">
                      {project.subtitle}
                    </p>

                    <div className="mt-2 font-mono-tech text-xs tracking-[0.06em] text-[#8E8E98] uppercase">
                      {project.featuredTags.slice(0, 3).join('  ·  ')}
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </div>

        {/* Bottom Core Stack Strip — Centered Heading (Security · Backend · Embedded removed) */}
        <div className="mt-14 border-t border-white/[0.1] pt-6">
          <div className="mb-3 text-center text-xs font-semibold tracking-[0.14em] text-[#9898A2] uppercase">
            Core Engineering Stack
          </div>
          <div className="overflow-hidden py-1">
            <div className="animate-marquee-strip flex items-center gap-12">
              {[...CORE_STACK_STRIP, ...CORE_STACK_STRIP].map((tech, idx) => (
                <span
                  key={`${tech}-${idx}`}
                  className="font-ios-title text-xl tracking-[-0.02em] text-white/40 transition-colors hover:text-white"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
