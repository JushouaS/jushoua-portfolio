import { useState } from 'react'
import { motion } from 'framer-motion'
import { ArrowUpRight, Check, Copy, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { PROFILE } from '../data/profile'

const EASE = [0.16, 1, 0.3, 1]

export default function ContactFooter({ onReplayIntro }) {
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
    } catch {
      const el = document.createElement('textarea')
      el.value = PROFILE.email
      el.setAttribute('readonly', '')
      el.style.position = 'absolute'
      el.style.left = '-9999px'
      document.body.appendChild(el)
      el.select()
      document.execCommand('copy')
      document.body.removeChild(el)
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2400)
  }

  return (
    <footer
      id="contact"
      className="relative border-t border-white/[0.1] bg-black/60 pt-20 pb-12 sm:pt-26"
    >
      <div className="container-wide">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.68, ease: EASE }}
          className="grid items-start gap-12 pb-16 lg:grid-cols-12 xl:gap-16"
        >
          {/* Left 4 Cols */}
          <div className="lg:col-span-4">
            <h2 className="font-ios-display text-4xl leading-[1.0] tracking-[-0.045em] text-white sm:text-6xl">
              Let&apos;s Work
              <span className="block text-[#E11D2E]">Together.</span>
            </h2>
            <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-[#B4B4BC] sm:text-base">
              Open to Computer Engineering OJT roles, cybersecurity automation, backend engineering,
              and embedded systems collaborations.
            </p>

            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#E11D2E] px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[#C41424]"
              >
                Send Mail
                <ArrowUpRight className="h-4 w-4 text-white" />
              </a>

              <button
                type="button"
                onClick={handleCopyEmail}
                className={`inline-flex items-center gap-2 rounded-full border px-6 py-3.5 text-sm font-semibold transition-colors focus:outline-none ${
                  copied
                    ? 'border-white bg-white text-black'
                    : 'border-white/20 bg-transparent text-white hover:border-white/50'
                }`}
              >
                {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4 text-[#E11D2E]" />}
                {copied ? 'Email Copied' : 'Copy Email'}
              </button>
            </div>
          </div>

          {/* Center 4 Cols */}
          <div className="space-y-5 lg:col-span-4 lg:pt-4">
            <div className="flex items-start gap-3.5 border-b border-white/[0.1] pb-4">
              <Mail className="mt-1 h-4 w-4 shrink-0 text-[#E11D2E]" />
              <div className="min-w-0 flex-1">
                <div className="font-mono-tech text-xs tracking-[0.12em] text-[#8E8E98] uppercase">
                  Email
                </div>
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="mt-1 block break-all text-sm font-medium text-white transition-colors hover:text-[#E11D2E] sm:text-base"
                >
                  {PROFILE.email}
                </a>
              </div>
            </div>

            <a
              href={PROFILE.github}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3.5 border-b border-white/[0.1] pb-4"
            >
              <Github className="mt-1 h-4 w-4 shrink-0 text-[#E11D2E]" />
              <div className="flex-1">
                <div className="font-mono-tech text-xs tracking-[0.12em] text-[#8E8E98] uppercase">
                  GitHub
                </div>
                <div className="mt-1 text-sm font-medium text-white transition-colors group-hover:text-[#E11D2E] sm:text-base">
                  github.com/JushouaS
                </div>
              </div>
              <ArrowUpRight className="mt-1 h-4 w-4 text-[#8E8E98] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E11D2E]" />
            </a>

            <a
              href={PROFILE.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-start gap-3.5 border-b border-white/[0.1] pb-4"
            >
              <Linkedin className="mt-1 h-4 w-4 shrink-0 text-[#E11D2E]" />
              <div className="flex-1">
                <div className="font-mono-tech text-xs tracking-[0.12em] text-[#8E8E98] uppercase">
                  LinkedIn
                </div>
                <div className="mt-1 text-sm font-medium text-white transition-colors group-hover:text-[#E11D2E] sm:text-base">
                  in/jushoua-oswald-santos-132213311
                </div>
              </div>
              <ArrowUpRight className="mt-1 h-4 w-4 text-[#8E8E98] transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#E11D2E]" />
            </a>

            <div className="flex items-start gap-3.5">
              <MapPin className="mt-1 h-4 w-4 shrink-0 text-[#E11D2E]" />
              <div>
                <div className="font-mono-tech text-xs tracking-[0.12em] text-[#8E8E98] uppercase">
                  Based In
                </div>
                <div className="mt-1 text-sm font-medium text-white sm:text-base">
                  {PROFILE.location}
                </div>
              </div>
            </div>
          </div>

          {/* Right 4 Cols: Resume Spotlight Card */}
          <div className="lg:col-span-4">
            <a
              href={PROFILE.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group relative flex min-h-[265px] flex-col justify-between overflow-hidden rounded-2xl border border-white/15 bg-[#060608] p-8 transition-colors hover:border-[#E11D2E]/70"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-12 -bottom-12 h-48 w-48 rounded-full bg-[#E11D2E]/20 blur-3xl transition-opacity duration-500"
              />

              <div className="flex items-center justify-between font-mono-tech text-xs tracking-[0.14em] text-[#8E8E98] uppercase">
                <span>Curriculum Vitae</span>
              </div>

              <div className="my-6">
                <div className="font-ios-display text-4xl leading-[0.98] tracking-[-0.04em] text-white sm:text-5xl">
                  Build It.
                  <span className="block text-[#E11D2E]">Ship Real.</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm font-medium text-[#C8C8D0] group-hover:text-white">
                  Open Resume Document
                </span>
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E11D2E] text-white transition-transform duration-300 group-hover:scale-105">
                  <ArrowUpRight className="h-5 w-5" />
                </span>
              </div>
            </a>
          </div>
        </motion.div>

        {/* Bottom Copyright */}
        <div className="flex flex-col items-start justify-between gap-4 border-t border-white/[0.1] pt-6 text-sm text-[#8E8E98] sm:flex-row sm:items-center">
          <div className="flex items-center gap-3">
            <span className="font-ios-display text-xl text-white">
              JS<span className="text-[#E11D2E]">.</span>
            </span>
            <span>© {new Date().getFullYear()} Jushoua Oswald G. Santos</span>
          </div>
          <div className="flex items-center gap-5">
            {onReplayIntro && (
              <button
                type="button"
                onClick={onReplayIntro}
                className="cursor-pointer font-medium text-[#8E8E98] transition-colors hover:text-white focus:outline-none"
              >
                Replay Intro
              </button>
            )}
            <a href="#top" className="font-medium text-[#C8C8D0] transition-colors hover:text-[#E11D2E]">
              Back to top ↑
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
