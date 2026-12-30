import { useRef, useState } from 'react'
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
} from 'framer-motion'
import { ArrowRight, Download, Github, Mail, MapPin } from 'lucide-react'
import { PROFILE } from '../data/profile'

const EASE = [0.16, 1, 0.3, 1]
const LENS_RADIUS = 128

export default function Hero() {
  const sectionRef = useRef(null)
  const portraitRef = useRef(null)
  const [lensActive, setLensActive] = useState(false)

  // Scroll-linked parallax transition as user scrolls out of the Hero
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })
  const wordmarkY = useTransform(scrollYProgress, [0, 1], [0, -90])
  const wordmarkOpacity = useTransform(scrollYProgress, [0, 0.85], [1, 0.15])
  const portraitScrollY = useTransform(scrollYProgress, [0, 1], [0, 48])

  // Subtle mouse parallax on hero portrait
  const rawX = useMotionValue(0)
  const rawY = useMotionValue(0)
  const portraitX = useSpring(rawX, { stiffness: 120, damping: 24 })
  const portraitY = useSpring(rawY, { stiffness: 120, damping: 24 })

  // Localized cursor-following feathered mask (no scope circle!)
  const lensXRaw = useMotionValue(240)
  const lensYRaw = useMotionValue(175)
  const lensRadiusRaw = useMotionValue(0)

  const lensX = useSpring(lensXRaw, { stiffness: 440, damping: 36 })
  const lensY = useSpring(lensYRaw, { stiffness: 440, damping: 36 })
  const lensRadius = useSpring(lensRadiusRaw, { stiffness: 260, damping: 28 })

  const hoverMask = useMotionTemplate`radial-gradient(circle ${lensRadius}px at ${lensX}px ${lensY}px, rgba(0,0,0,1) 52%, rgba(0,0,0,0) 100%)`

  const handleSectionMouseMove = (e) => {
    const rect = e.currentTarget.getBoundingClientRect()
    const nx = (e.clientX - rect.left) / rect.width - 0.5
    const ny = (e.clientY - rect.top) / rect.height - 0.5
    rawX.set(nx * 12)
    rawY.set(ny * 7)
  }

  const handleSectionMouseLeave = () => {
    rawX.set(0)
    rawY.set(0)
  }

  const handlePortraitMove = (e) => {
    const rect = portraitRef.current?.getBoundingClientRect()
    if (!rect) return
    lensXRaw.set(e.clientX - rect.left)
    lensYRaw.set(e.clientY - rect.top)
    if (!lensActive) {
      setLensActive(true)
      lensRadiusRaw.set(LENS_RADIUS)
    }
  }

  const handlePortraitEnter = (e) => {
    const rect = portraitRef.current?.getBoundingClientRect()
    if (rect) {
      lensXRaw.jump(e.clientX - rect.left)
      lensYRaw.jump(e.clientY - rect.top)
    }
    setLensActive(true)
    lensRadiusRaw.set(LENS_RADIUS)
  }

  const handlePortraitLeave = () => {
    setLensActive(false)
    lensRadiusRaw.set(0)
  }

  const handlePortraitTap = () => {
    const rect = portraitRef.current?.getBoundingClientRect()
    if (!rect) return
    if (lensActive) {
      setLensActive(false)
      lensRadiusRaw.set(0)
    } else {
      lensXRaw.set(rect.width * 0.5)
      lensYRaw.set(rect.height * 0.3)
      setLensActive(true)
      lensRadiusRaw.set(Math.min(LENS_RADIUS, rect.width * 0.28))
    }
  }

  return (
    <section
      id="top"
      ref={sectionRef}
      onMouseMove={handleSectionMouseMove}
      onMouseLeave={handleSectionMouseLeave}
      className="relative min-h-[96vh] overflow-hidden bg-transparent pt-16"
    >
      {/* Subtle Crimson Stage Aura strictly behind center portrait */}
      <div className="cinema-vignette pointer-events-none absolute inset-0" />

      {/* Main Full-Bleed Centerpiece Stage */}
      <div className="container-wide relative flex min-h-[calc(96vh-64px)] flex-col justify-between pt-8 pb-6 lg:pt-10">
        {/* LAYER 1 (BACK): Giant Full-Bleed Crimson "PORTFOLIO" Wordmark w/ Scroll Parallax */}
        <motion.div
          aria-hidden="true"
          style={{ y: wordmarkY, opacity: wordmarkOpacity }}
          className="pointer-events-none absolute inset-x-0 top-6 z-0 flex justify-center overflow-hidden select-none sm:top-8 lg:top-6"
        >
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.1, ease: EASE }}
            className="font-ios-display text-[17.5vw] leading-[0.86] font-black tracking-[-0.055em] text-[#CE1727] uppercase sm:text-[16.8vw] lg:text-[15.2vw] xl:text-[244px]"
            style={{
              WebkitMaskImage:
                'linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0.38) 86%, rgba(0,0,0,0) 100%)',
              maskImage:
                'linear-gradient(to bottom, rgba(0,0,0,1) 50%, rgba(0,0,0,0.38) 86%, rgba(0,0,0,0) 100%)',
            }}
          >
            PORTFOLIO
          </motion.div>
        </motion.div>

        {/* LAYER 2 (INTERACTIVE FOREGROUND): Formal Portrait Cutout + Seamless Feathered Hover Mask */}
        <motion.div
          style={{ y: portraitScrollY }}
          className="relative z-10 mx-auto mt-2 flex w-full justify-center lg:pointer-events-none lg:absolute lg:inset-x-0 lg:bottom-4 lg:mt-0"
        >
          <motion.div
            ref={portraitRef}
            initial={{ opacity: 0, y: 28, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            transition={{ duration: 0.85, delay: 0.2, ease: EASE }}
            style={{ x: portraitX, y: portraitY }}
            onMouseEnter={handlePortraitEnter}
            onMouseMove={handlePortraitMove}
            onMouseLeave={handlePortraitLeave}
            onClick={handlePortraitTap}
            role="button"
            tabIndex={0}
            aria-label="Move cursor across portrait to inspect localized cyber-engineer reveal"
            aria-pressed={lensActive}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault()
                handlePortraitTap()
              }
            }}
            className="pointer-events-auto relative w-[310px] cursor-default select-none sm:w-[400px] lg:w-[475px] xl:w-[540px] focus:outline-none"
          >
            <img
              src={PROFILE.portraitCutout}
              alt="Jushoua Oswald G. Santos formal studio portrait"
              className="block h-auto w-full object-contain drop-shadow-[0_24px_60px_rgba(0,0,0,0.95)]"
              loading="eager"
              draggable={false}
            />

            <motion.img
              src={PROFILE.portraitHoverCutout}
              alt="Jushoua Oswald G. Santos localized cyber-engineer lens view"
              style={{
                maskImage: hoverMask,
                WebkitMaskImage: hoverMask,
              }}
              className="pointer-events-none absolute inset-0 block h-full w-full object-contain"
              loading="eager"
              draggable={false}
            />

            <div className="pointer-events-none absolute right-0 bottom-0 left-0 h-28 bg-gradient-to-t from-black via-black/75 to-transparent" />
          </motion.div>
        </motion.div>

        {/* LAYER 3 (LOWERED FOREGROUND OVERLAY GRID): Left Identity + CTAs | Center Portrait | Right Clean Metrics */}
        <div className="pointer-events-none relative z-20 mt-6 grid items-end gap-10 lg:mt-auto lg:grid-cols-12 lg:pt-48 lg:pb-2">
          {/* Far-Left Identity & Pitch Column — positioned lower cleanly below PORTFOLIO wordmark */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.28, ease: EASE }}
            className="pointer-events-auto lg:col-span-4"
          >
            <p className="text-xl font-medium tracking-[-0.02em] text-[#C8C8D0] sm:text-2xl">
              Hello, I&apos;m
            </p>
            <h1 className="mt-1 font-ios-display text-6xl leading-[0.94] font-extrabold tracking-[-0.048em] text-white sm:text-7xl xl:text-[82px]">
              Jushoua<span className="text-[#E11D2E]">.</span>
            </h1>
            <p className="mt-3 text-base font-semibold tracking-[-0.01em] text-white sm:text-lg">
              {PROFILE.name}
            </p>
            <p className="mt-1 text-sm font-medium tracking-[-0.01em] text-[#E11D2E] sm:text-[15px]">
              {PROFILE.headline}
            </p>

            <p className="mt-4 max-w-lg text-[15px] leading-[1.65] text-[#C8C8D0] sm:text-base lg:text-[17px]">
              {PROFILE.pitch}
            </p>

            {/* Primary CTAs + Bigger GitHub & Email Logos with Tactile Crimson Hover */}
            <div className="mt-7 flex flex-wrap items-center gap-3.5">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-[#E11D2E] px-7 py-3.5 text-sm font-semibold tracking-[-0.01em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#C41424] hover:shadow-[0_10px_28px_rgba(225,29,46,0.35)]"
              >
                View Projects
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
              </a>

              <a
                href={PROFILE.resumeUrl}
                download="Jushoua_Oswald_Santos_CV.pdf"
                className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-black/85 px-6 py-3.5 text-sm font-semibold tracking-[-0.01em] text-white transition-all duration-300 hover:-translate-y-0.5 hover:border-white/55 hover:bg-white/10"
              >
                <Download className="h-4 w-4 text-[#E11D2E]" />
                Download CV
              </a>

              <div className="flex items-center gap-3">
                <a
                  href={PROFILE.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  className="group inline-flex h-13 w-13 items-center justify-center rounded-full border border-white/25 bg-black/85 text-white transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:border-[#E11D2E] hover:bg-[#E11D2E] hover:text-white hover:shadow-[0_0_26px_rgba(225,29,46,0.55)]"
                >
                  <Github className="h-6 w-6 transition-transform duration-300 group-hover:rotate-[-6deg] group-hover:scale-110" />
                </a>
                <a
                  href={`mailto:${PROFILE.email}`}
                  aria-label="Email Jushoua"
                  className="group inline-flex h-13 w-13 items-center justify-center rounded-full border border-white/25 bg-black/85 text-white transition-all duration-300 ease-out hover:-translate-y-1 hover:scale-110 hover:border-[#E11D2E] hover:bg-[#E11D2E] hover:text-white hover:shadow-[0_0_26px_rgba(225,29,46,0.55)]"
                >
                  <Mail className="h-6 w-6 transition-transform duration-300 group-hover:rotate-[6deg] group-hover:scale-110" />
                </a>
              </div>
            </div>

            <div className="mt-5 flex items-center gap-2 text-sm font-medium text-[#B4B4BC]">
              <MapPin className="h-4 w-4 text-[#E11D2E]" />
              {PROFILE.location}
            </div>
          </motion.div>

          {/* Wide Open Center Stage */}
          <div className="hidden lg:col-span-5 lg:block" />

          {/* Far-Right Clean Metric Stack (no trailing dots on 15 / 05, View Resume PDF removed) */}
          <motion.div
            initial={{ opacity: 0, x: 16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.65, delay: 0.36, ease: EASE }}
            className="pointer-events-auto grid grid-cols-3 gap-4 border-t border-white/12 pt-5 lg:col-span-3 lg:flex lg:flex-col lg:items-end lg:gap-7 lg:border-t-0 lg:pt-0 lg:pb-2 lg:text-right"
          >
            <div>
              <div className="font-ios-display text-5xl leading-none text-[#E11D2E] sm:text-6xl">
                15
              </div>
              <div className="mt-1.5 text-xs font-medium text-[#B4B4BC] sm:text-[13px]">
                Built Systems
              </div>
            </div>

            <div>
              <div className="font-ios-display text-5xl leading-none text-[#E11D2E] sm:text-6xl">
                05
              </div>
              <div className="mt-1.5 text-xs font-medium text-[#B4B4BC] sm:text-[13px]">
                Security Pipelines
              </div>
            </div>

            <div>
              <div className="font-ios-display text-5xl leading-none text-[#E11D2E] sm:text-6xl">
                100<span className="text-3xl text-white">%</span>
              </div>
              <div className="mt-1.5 text-xs font-medium text-[#B4B4BC] sm:text-[13px]">
                MediStock DAR
              </div>
            </div>
          </motion.div>
        </div>

        {/* Bottom Micro-Bar — Explore Work Centered! */}
        <div className="relative z-20 mt-6 grid grid-cols-1 items-center gap-3 border-t border-white/[0.1] pt-4 text-xs font-medium text-[#A1A1AA] sm:grid-cols-3 sm:text-[13px]">
          <div className="hidden sm:block" />

          <div className="flex justify-center">
            <a
              href="#projects"
              className="group inline-flex items-center gap-2.5 text-white transition-colors hover:text-[#E11D2E]"
            >
              <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[#E11D2E] text-[9px] text-[#E11D2E] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#E11D2E] group-hover:text-white">
                ▶
              </span>
              <span className="font-semibold tracking-[0.01em]">Explore Work</span>
            </a>
          </div>

          <div className="text-center sm:text-right">ArcTech COO · 2025 — 2026</div>
        </div>
      </div>
    </section>
  )
}
