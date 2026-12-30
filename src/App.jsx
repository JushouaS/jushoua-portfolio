import { useCallback, useEffect, useRef, useState } from 'react'
import Lenis from 'lenis'
import CursorAmbientBg from './components/CursorAmbientBg'
import IntroSequence from './components/IntroSequence'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import ProjectsSection from './components/ProjectsSection'
import ProofAndSplitSection from './components/ProofAndSplitSection'
import AboutAndSkillsSection from './components/AboutAndSkillsSection'
import ExperienceSection from './components/ExperienceSection'
import ContactFooter from './components/ContactFooter'
import ProjectModal from './components/ProjectModal'

function shouldPlayInitialIntro() {
  if (typeof window === 'undefined') return false
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return false
  try {
    return window.sessionStorage.getItem('intro_seen') !== '1'
  } catch {
    return true
  }
}

export default function App() {
  const [selectedProject, setSelectedProject] = useState(null)
  const [introActive, setIntroActive] = useState(shouldPlayInitialIntro)
  const [introBlocking, setIntroBlocking] = useState(shouldPlayInitialIntro)
  const [introRunId, setIntroRunId] = useState(1)
  const lenisRef = useRef(null)

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const lenis = new Lenis({
      duration: 1.0,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: true,
    })
    lenisRef.current = lenis

    let rafId = 0
    function raf(time) {
      lenis.raf(time)
      rafId = requestAnimationFrame(raf)
    }
    rafId = requestAnimationFrame(raf)

    return () => {
      cancelAnimationFrame(rafId)
      lenis.destroy()
      lenisRef.current = null
    }
  }, [])

  // Coordinate Lenis smooth scroll with modal and intro overlay
  useEffect(() => {
    if (!lenisRef.current) return
    if (selectedProject || introBlocking) {
      lenisRef.current.stop()
    } else {
      lenisRef.current.start()
    }
  }, [selectedProject, introBlocking])

  // Lock body scroll only while intro overlay is active/exiting; always restore cleanly
  useEffect(() => {
    if (!introBlocking) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      document.body.style.overflow = prevOverflow
    }
  }, [introBlocking])

  const handleDismissIntro = useCallback(() => {
    try {
      window.sessionStorage.setItem('intro_seen', '1')
    } catch {
      // Ignore restricted sessionStorage environments
    }
    setIntroActive(false)
  }, [])

  const handleIntroExited = useCallback(() => {
    setIntroBlocking(false)
  }, [])

  const handleReplayIntro = useCallback(() => {
    try {
      window.sessionStorage.removeItem('intro_seen')
    } catch {
      // Ignore restricted sessionStorage environments
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      window.scrollTo({ top: 0, behavior: 'auto' })
      return
    }
    if (lenisRef.current) {
      lenisRef.current.scrollTo(0, { immediate: true })
    } else {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
    setIntroRunId((n) => n + 1)
    setIntroBlocking(true)
    setIntroActive(true)
  }, [])

  return (
    <div className="relative min-h-screen bg-black text-white">
      <CursorAmbientBg />
      <IntroSequence
        active={introActive}
        runId={introRunId}
        onDismiss={handleDismissIntro}
        onExited={handleIntroExited}
      />
      <div className="relative z-10">
        <Navbar />
        <main>
          <Hero />
          <ProjectsSection onSelectProject={setSelectedProject} />
          <ProofAndSplitSection onSelectProject={setSelectedProject} />
          <ExperienceSection onSelectProject={setSelectedProject} />
          <AboutAndSkillsSection />
        </main>
        <ContactFooter onReplayIntro={handleReplayIntro} />
      </div>
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </div>
  )
}
