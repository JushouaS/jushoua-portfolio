import { useEffect, useState } from 'react'
import { AnimatePresence, motion, useScroll, useSpring } from 'framer-motion'
import { ArrowUpRight, Menu, X } from 'lucide-react'
import { NAV_LINKS, PROFILE } from '../data/profile'

export default function Navbar() {
  const [activeSection, setActiveSection] = useState('')
  const [mobileOpen, setMobileOpen] = useState(false)

  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, { stiffness: 200, damping: 30, restDelta: 0.001 })

  useEffect(() => {
    const ids = NAV_LINKS.map((l) => l.href.replace('#', ''))
    const els = ids.map((id) => document.getElementById(id)).filter(Boolean)
    if (!els.length) return

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(`#${entry.target.id}`)
          }
        })
      },
      { rootMargin: '-28% 0px -58% 0px', threshold: 0.02 }
    )

    els.forEach((el) => observer.observe(el))
    const onScrollTop = () => {
      if (window.scrollY < 180) setActiveSection('')
    }
    window.addEventListener('scroll', onScrollTop, { passive: true })
    return () => {
      observer.disconnect()
      window.removeEventListener('scroll', onScrollTop)
    }
  }, [])

  return (
    <header className="fixed top-0 right-0 left-0 z-50 border-b border-white/[0.1] bg-black/88 backdrop-blur-md">
      <nav
        aria-label="Primary navigation"
        className="container-wide flex h-16 items-center justify-between"
      >
        {/* Brand Mark Only (Jushoua Santos text removed per request) */}
        <a href="#top" className="flex items-center focus:outline-none">
          <span className="font-ios-display text-2xl leading-none tracking-[-0.05em] text-white">
            JS<span className="text-[#E11D2E]">.</span>
          </span>
        </a>

        {/* Center Section Links */}
        <div className="hidden items-center gap-9 md:flex">
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.href
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 text-sm font-medium tracking-[-0.01em] transition-colors ${
                  isActive ? 'text-white' : 'text-[#B4B4BC] hover:text-white'
                }`}
              >
                {link.label}
                {isActive && (
                  <motion.span
                    layoutId="nav-crimson-bar"
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute right-0 -bottom-[20px] left-0 h-[2px] bg-[#E11D2E]"
                  />
                )}
              </a>
            )
          })}
        </div>

        {/* Right Resume CTA */}
        <div className="flex items-center gap-3">
          <a
            href={PROFILE.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden items-center gap-1.5 rounded-full border border-white/20 px-4.5 py-2 text-sm font-semibold tracking-[-0.01em] text-white transition-colors hover:border-[#E11D2E] hover:bg-[#E11D2E] sm:inline-flex"
          >
            Resume
            <ArrowUpRight className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((v) => !v)}
            aria-expanded={mobileOpen}
            aria-label="Toggle navigation menu"
            className="inline-flex h-9 w-9 items-center justify-center text-white md:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </nav>

      {/* Scroll Progress Hairline Bar */}
      <motion.div
        aria-hidden="true"
        style={{ scaleX, transformOrigin: '0%' }}
        className="pointer-events-none absolute right-0 bottom-0 left-0 h-[2px] bg-[#E11D2E]"
      />

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-white/10 bg-black md:hidden"
          >
            <div className="flex flex-col px-6 py-4">
              {NAV_LINKS.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="flex items-center justify-between border-b border-white/[0.08] py-4 text-base font-medium text-white"
                >
                  <span>{link.label}</span>
                  <span className="font-mono-tech text-xs text-[#E11D2E]">0{idx + 1}</span>
                </a>
              ))}
              <a
                href={PROFILE.resumeUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() => setMobileOpen(false)}
                className="mt-4 inline-flex items-center justify-center gap-2 rounded-full bg-[#E11D2E] px-5 py-3.5 text-sm font-semibold text-white"
              >
                Open Resume PDF
                <ArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
