import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import {
  SiArduino,
  SiC,
  SiDocker,
  SiEspressif,
  SiFastapi,
  SiFastify,
  SiFirebase,
  SiFlutter,
  SiGithubactions,
  SiJavascript,
  SiMicropython,
  SiOpenapiinitiative,
  SiOpencv,
  SiPostgresql,
  SiPython,
  SiRaspberrypi,
  SiReact,
  SiScikitlearn,
  SiSqlalchemy,
  SiTailscale,
  SiTailwindcss,
  SiTrivy,
  SiTypescript,
  SiVite,
  SiYolo,
} from 'react-icons/si'

function JsTsIcon({ className }) {
  return (
    <span className={`relative inline-flex items-center justify-center ${className}`}>
      <SiJavascript className="h-[15px] w-[15px] -translate-x-1 -translate-y-1 opacity-90" />
      <SiTypescript className="h-[15px] w-[15px] -ml-1.5 translate-x-0.5 translate-y-1" />
    </span>
  )
}

function SqlIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <ellipse cx="12" cy="5.5" rx="7.5" ry="3" />
      <path d="M4.5 5.5v13c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3v-13" />
      <path d="M4.5 10c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" />
      <path d="M4.5 14.5c0 1.66 3.36 3 7.5 3s7.5-1.34 7.5-3" />
    </svg>
  )
}

function AssemblyIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="6.5" y="6.5" width="11" height="11" rx="2" />
      <rect x="9.5" y="9.5" width="5" height="5" rx="0.75" fill="currentColor" fillOpacity="0.22" />
      <path d="M9.5 3v3.5M14.5 3v3.5M9.5 17.5V21M14.5 17.5V21M3 9.5h3.5M3 14.5h3.5M17.5 9.5H21M17.5 14.5H21" />
    </svg>
  )
}

function SemgrepIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" className={className} aria-hidden="true">
      <circle cx="7.2" cy="12" r="4.2" />
      <circle cx="12" cy="12" r="4.2" />
      <circle cx="16.8" cy="12" r="4.2" />
    </svg>
  )
}

function NucleiIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" className={className} aria-hidden="true">
      <ellipse cx="12" cy="12" rx="9" ry="4.2" transform="rotate(35 12 12)" />
      <ellipse cx="12" cy="12" rx="9" ry="4.2" transform="rotate(-35 12 12)" />
      <circle cx="12" cy="12" r="2.3" fill="currentColor" stroke="none" />
    </svg>
  )
}

function NmapIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <path d="M2.2 12s3.8-6.5 9.8-6.5S21.8 12 21.8 12s-3.8 6.5-9.8 6.5S2.2 12 2.2 12Z" />
      <circle cx="12" cy="12" r="3.6" />
      <circle cx="12" cy="12" r="1.2" fill="currentColor" stroke="none" />
      <path d="M12 5.5v2M12 16.5v2" />
    </svg>
  )
}

function CowrieIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <polygon points="12 2.8 19.8 7.3 19.8 16.7 12 21.2 4.2 16.7 4.2 7.3" />
      <path d="M8.8 10l2.6 2-2.6 2" />
      <path d="M12.6 14.2h3.2" />
    </svg>
  )
}

function PostGisIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="11.5" cy="12.5" r="7.5" />
      <path d="M4.3 12.5h14.4M11.5 5c2.1 2.1 3.2 4.7 3.2 7.5s-1.1 5.4-3.2 7.5M11.5 5C9.4 7.1 8.3 9.7 8.3 12.5s1.1 5.4 3.2 7.5" />
      <path d="M18.2 3.2c-1.8 0-3.2 1.4-3.2 3.2 0 2.4 3.2 5.6 3.2 5.6s3.2-3.2 3.2-5.6c0-1.8-1.4-3.2-3.2-3.2Z" fill="currentColor" fillOpacity="0.24" />
      <circle cx="18.2" cy="6.4" r="1" fill="currentColor" stroke="none" />
    </svg>
  )
}

function XgboostIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="5.2" r="2.2" />
      <circle cx="6.2" cy="13.5" r="2.1" />
      <circle cx="17.8" cy="13.5" r="2.1" />
      <circle cx="12" cy="19.2" r="1.8" fill="currentColor" fillOpacity="0.28" />
      <path d="M10.7 7L7.4 11.6M13.3 7l3.3 4.6M7.6 15.1l3 2.9M16.4 15.1l-3 2.9" />
    </svg>
  )
}

function TesseractIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.65" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
      <rect x="8" y="8" width="8" height="8" rx="1" />
      <path d="M3.5 3.5L8 8M20.5 3.5L16 8M3.5 20.5L8 16M20.5 20.5L16 16" />
    </svg>
  )
}

function PiPicoIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <rect x="6.5" y="3" width="11" height="18" rx="1.6" />
      <rect x="9.5" y="2.2" width="5" height="2.4" rx="0.6" fill="currentColor" fillOpacity="0.25" />
      <rect x="9.8" y="9.8" width="4.4" height="4.4" rx="0.6" fill="currentColor" fillOpacity="0.3" />
      <path d="M4.5 7h2M4.5 10.5h2M4.5 14h2M4.5 17.5h2M17.5 7h2M17.5 10.5h2M17.5 14h2M17.5 17.5h2" />
    </svg>
  )
}

function LoraIcon({ className }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" className={className} aria-hidden="true">
      <circle cx="12" cy="11.5" r="2" fill="currentColor" stroke="none" />
      <path d="M12 13.5v6.8M9.2 20.3h5.6" />
      <path d="M8.5 8a5 5 0 0 0 0 7M15.5 8a5 5 0 0 1 0 7" />
      <path d="M5.7 5.2a9 9 0 0 0 0 12.6M18.3 5.2a9 9 0 0 1 0 12.6" />
    </svg>
  )
}

export const SKILL_ICON_MAP = {
  // Languages
  Python: { Icon: SiPython, color: '#3B82F6' },
  C: { Icon: SiC, color: '#94A3B8' },
  MicroPython: { Icon: SiMicropython, color: '#F4F4F5' },
  'JavaScript/TypeScript': { Icon: JsTsIcon, color: '#38BDF8' },
  SQL: { Icon: SqlIcon, color: '#38BDF8' },
  'MIPS/x86 Assembly': { Icon: AssemblyIcon, color: '#F59E0B' },

  // Security & QA
  Semgrep: { Icon: SemgrepIcon, color: '#2BD2A2' },
  Trivy: { Icon: SiTrivy, color: '#38BDF8' },
  Nuclei: { Icon: NucleiIcon, color: '#C084FC' },
  Nmap: { Icon: NmapIcon, color: '#60A5FA' },
  Cowrie: { Icon: CowrieIcon, color: '#FBBF24' },
  Schemathesis: { Icon: SiOpenapiinitiative, color: '#84CC16' },
  'GitHub Actions CI/CD': { Icon: SiGithubactions, color: '#3B82F6' },

  // Backend & Data
  FastAPI: { Icon: SiFastapi, color: '#10B981' },
  'Fastify 5': { Icon: SiFastify, color: '#FFFFFF' },
  PostgreSQL: { Icon: SiPostgresql, color: '#60A5FA' },
  PostGIS: { Icon: PostGisIcon, color: '#38BDF8' },
  SQLAlchemy: { Icon: SiSqlalchemy, color: '#EF4444' },
  Firebase: { Icon: SiFirebase, color: '#FFCA28' },
  Docker: { Icon: SiDocker, color: '#2496ED' },
  Tailscale: { Icon: SiTailscale, color: '#F4F4F5' },

  // Frontend & Mobile
  React: { Icon: SiReact, color: '#61DAFB' },
  Vite: { Icon: SiVite, color: '#A78BFA' },
  'Tailwind CSS': { Icon: SiTailwindcss, color: '#06B6D4' },
  Flutter: { Icon: SiFlutter, color: '#38BDF8' },

  // AI & Embedded
  YOLO11: { Icon: SiYolo, color: '#60A5FA' },
  OpenCV: { Icon: SiOpencv, color: '#F43F5E' },
  'scikit-learn': { Icon: SiScikitlearn, color: '#F7931E' },
  XGBoost: { Icon: XgboostIcon, color: '#10B981' },
  'Tesseract OCR': { Icon: TesseractIcon, color: '#60A5FA' },
  'Raspberry Pi 4/5': { Icon: SiRaspberrypi, color: '#E11D48' },
  'ESP32 / ESP32-C3': { Icon: SiEspressif, color: '#EF4444' },
  'Pi Pico': { Icon: PiPicoIcon, color: '#FB7185' },
  Arduino: { Icon: SiArduino, color: '#00B5B8' },
  'LoRa (SX1262)': { Icon: LoraIcon, color: '#38BDF8' },
}

export function SkillLogoTile({ skill, index = 0 }) {
  const [hovered, setHovered] = useState(false)
  const meta = SKILL_ICON_MAP[skill] || { Icon: AssemblyIcon, color: '#E11D2E' }
  const IconComp = meta.Icon

  return (
    <motion.div
      initial={{ opacity: 0, y: 14, scale: 0.88 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.42,
        delay: Math.min(index * 0.035, 0.32),
        ease: [0.16, 1, 0.3, 1],
      }}
      className="relative inline-flex"
      style={{ zIndex: hovered ? 40 : 1 }}
    >
      <motion.button
        type="button"
        aria-label={skill}
        onMouseEnter={() => setHovered(true)}
        onMouseLeave={() => setHovered(false)}
        onFocus={() => setHovered(true)}
        onBlur={() => setHovered(false)}
        onClick={() => setHovered((prev) => !prev)}
        whileHover={{ y: -5, scale: 1.09 }}
        whileTap={{ scale: 0.96 }}
        transition={{ type: 'spring', stiffness: 420, damping: 22 }}
        className={`relative flex h-12 w-12 items-center justify-center rounded-xl border transition-colors duration-200 focus:outline-none sm:h-[52px] sm:w-[52px] ${
          hovered
            ? 'border-[#E11D2E] bg-[#121216] shadow-[0_10px_28px_rgba(225,29,46,0.32)]'
            : 'border-white/[0.13] bg-[#0A0A0D] hover:border-[#E11D2E]'
        }`}
      >
        {/* Soft inner radial brand tint on hover */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-xl transition-opacity duration-200"
          style={{
            opacity: hovered ? 0.22 : 0,
            background: `radial-gradient(circle at 50% 50%, ${meta.color}, transparent 72%)`,
          }}
        />

        <motion.span
          animate={{ scale: hovered ? 1.12 : 1 }}
          transition={{ type: 'spring', stiffness: 420, damping: 20 }}
          className="relative z-10 flex items-center justify-center transition-colors duration-200"
          style={{ color: hovered ? meta.color : '#E2E2EC' }}
        >
          <IconComp className="h-[22px] w-[22px] sm:h-6 sm:w-6" />
        </motion.span>
      </motion.button>

      {/* Animated Hover Name Tooltip */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            role="tooltip"
            initial={{ opacity: 0, y: 10, scale: 0.88 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 6, scale: 0.92 }}
            transition={{ type: 'spring', stiffness: 480, damping: 26 }}
            className="pointer-events-none absolute bottom-full left-1/2 z-50 mb-3 -translate-x-1/2 whitespace-nowrap rounded-lg border border-[#E11D2E]/80 bg-[#0C0C0F]/95 px-3 py-1.5 font-mono-tech text-xs font-semibold tracking-[0.04em] text-white shadow-[0_12px_30px_rgba(0,0,0,0.85)] backdrop-blur-md"
          >
            <span>{skill}</span>
            <span
              aria-hidden="true"
              className="absolute -bottom-[5px] left-1/2 h-2.5 w-2.5 -translate-x-1/2 rotate-45 border-r border-b border-[#E11D2E]/80 bg-[#0C0C0F]"
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}
