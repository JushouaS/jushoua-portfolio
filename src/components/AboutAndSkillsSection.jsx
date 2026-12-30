import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { ENGINEERING_PROCESS, PROFILE, SKILL_GROUPS } from '../data/profile'
import MatrixBioReveal from './MatrixBioReveal'
import QuoteDeck from './QuoteDeck'
import { SkillLogoTile } from './SkillIcons'

const EASE = [0.16, 1, 0.3, 1]

export default function AboutAndSkillsSection() {
  const aboutRef = useRef(null)
  const isAboutInView = useInView(aboutRef, { once: true, amount: 0.45 })
  const { scrollYProgress: aboutProgress } = useScroll({
    target: aboutRef,
    offset: ['start end', 'end start'],
  })
  const headlineY = useTransform(aboutProgress, [0, 1], [16, -16])

  return (
    <section id="skills" className="relative border-t border-white/[0.1] bg-black/55 py-18 sm:py-24">
      <div className="container-wide">
        {/* TOP 3-COLUMN TECHNICAL SKILLS & ENGINEERING METHOD + INTERACTIVE QUOTE DECK */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.68, ease: EASE }}
          className="grid items-start gap-12 lg:grid-cols-12 xl:gap-14"
        >
          {/* LEFT (5 cols): Technical Skills — Animated Logo Tiles with Hover Name Reveal, ZERO percentage bars */}
          <div className="overflow-visible lg:col-span-5">
            <div className="flex items-end justify-between border-b border-white/12 pb-4">
              <h2 className="font-ios-title text-3xl tracking-[-0.035em] text-white sm:text-4xl">
                Technical <span className="text-[#E11D2E]">Skills</span>
              </h2>
            </div>

            <div className="mt-6 space-y-6 overflow-visible">
              {SKILL_GROUPS.map((group) => (
                <div key={group.id} className="overflow-visible">
                  <div className="font-mono-tech text-xs font-semibold tracking-[0.16em] text-[#E11D2E] uppercase">
                    {group.title}
                  </div>
                  <div className="mt-3 flex flex-wrap gap-2.5 overflow-visible">
                    {group.skills.map((skill, idx) => (
                      <SkillLogoTile key={skill} skill={skill} index={idx} />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* CENTER (4 cols): Numbered Engineering Method (01–04) */}
          <div className="lg:col-span-4">
            <div className="flex items-end justify-between border-b border-white/12 pb-4">
              <h3 className="font-ios-title text-3xl tracking-[-0.035em] text-white sm:text-4xl">
                From Spec <span className="text-[#E11D2E]">To Release</span>
              </h3>
            </div>

            <div className="mt-3 divide-y divide-white/[0.1]">
              {ENGINEERING_PROCESS.map((item) => (
                <div key={item.step} className="grid grid-cols-12 gap-3 py-5">
                  <span className="col-span-2 font-ios-display text-3xl leading-none text-[#E11D2E]">
                    {item.step}
                  </span>
                  <div className="col-span-10">
                    <h4 className="text-sm font-bold tracking-[0.03em] text-white uppercase">
                      {item.title}
                    </h4>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#B4B4BC]">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* RIGHT (3 cols): Interactive Clickable Palette-Shifting Quote Deck */}
          <div className="lg:col-span-3">
            <QuoteDeck />
          </div>
        </motion.div>

        {/* BOTTOM ABOUT ME SPLIT — Centered Sculptural Headline + Matrix Decode Bio */}
        <div
          id="about"
          ref={aboutRef}
          className="mt-20 scroll-mt-24 grid items-center gap-10 border-t border-white/[0.1] pt-16 lg:grid-cols-12 lg:gap-14"
        >
          <motion.div style={{ y: headlineY }} className="lg:col-span-5 lg:pr-4">
            <h2 className="font-ios-display text-4xl leading-[1.02] tracking-[-0.045em] text-white sm:text-5xl xl:text-6xl">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '105%', opacity: 0, filter: 'blur(6px)' }}
                  animate={
                    isAboutInView
                      ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                      : { y: '105%', opacity: 0, filter: 'blur(6px)' }
                  }
                  transition={{ duration: 0.78, ease: EASE }}
                  className="block"
                >
                  Not Just Code.
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  initial={{ y: '105%', opacity: 0, filter: 'blur(6px)' }}
                  animate={
                    isAboutInView
                      ? { y: '0%', opacity: 1, filter: 'blur(0px)' }
                      : { y: '105%', opacity: 0, filter: 'blur(6px)' }
                  }
                  transition={{ duration: 0.82, delay: 0.14, ease: EASE }}
                  className="block text-[#E11D2E]"
                >
                  Systems That Ship.
                </motion.span>
              </span>
            </h2>

            <motion.div
              initial={{ scaleX: 0, opacity: 0 }}
              animate={isAboutInView ? { scaleX: 1, opacity: 1 } : { scaleX: 0, opacity: 0 }}
              transition={{ duration: 0.7, delay: 0.32, ease: EASE }}
              style={{ transformOrigin: 'left center' }}
              className="mt-5 h-[2px] w-20 bg-[#E11D2E]"
            />
          </motion.div>

          <div className="border-l-2 border-[#E11D2E] pl-6 lg:col-span-7 lg:pl-8">
            <MatrixBioReveal text={PROFILE.bio} />
          </div>
        </div>
      </div>
    </section>
  )
}
