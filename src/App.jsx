import { useState, useEffect, useCallback } from 'react'
import { MotionConfig } from 'framer-motion'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import PerformanceLab from './components/PerformanceLab'
import Skills from './components/Skills'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CommandPalette from './components/CommandPalette'
import ResumeModal from './components/ResumeModal'
import BackToTop from './components/BackToTop'
import Toast from './components/Toast'
import './App.css'

function App() {
  const [cmdOpen, setCmdOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = useCallback((message, type = 'info') => {
    setToast({ message, type, id: Date.now() })
  }, [])

  useEffect(() => {
    if (!toast) return
    const timer = setTimeout(() => setToast(null), 3200)
    return () => clearTimeout(timer)
  }, [toast])

  useEffect(() => {
    const onKeyDown = e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdOpen(prev => !prev)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [])

  return (
    <MotionConfig reducedMotion="user">
      <div className="app">
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <div className="ambient-backdrop" aria-hidden="true" />
        <div className="scroll-progress-bar" aria-hidden="true" />

        <Navbar
          onOpenCommandPalette={() => setCmdOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
        />

        <main id="main-content">
          <Hero
            onOpenResume={() => setResumeOpen(true)}
            showToast={showToast}
          />
          <About />
          <PerformanceLab />
          <Skills />
          <Experience />
          <Projects />
          <Contact
            onOpenResume={() => setResumeOpen(true)}
            showToast={showToast}
          />
        </main>

        <Footer />
        <BackToTop />

        <CommandPalette
          isOpen={cmdOpen}
          onClose={() => setCmdOpen(false)}
          onOpenResume={() => setResumeOpen(true)}
          showToast={showToast}
        />

        <ResumeModal
          isOpen={resumeOpen}
          onClose={() => setResumeOpen(false)}
          showToast={showToast}
        />

        <Toast toast={toast} />
      </div>
    </MotionConfig>
  )
}

export default App
