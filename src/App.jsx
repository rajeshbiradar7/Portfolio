import { useState, useEffect } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import About from './components/About'
import Skills from './components/Skills'
import CSFundamentals from './components/CSFundamentals'
import Experience from './components/Experience'
import Projects from './components/Projects'
import Contact from './components/Contact'
import Footer from './components/Footer'
import CommandPalette from './components/CommandPalette'
import TerminalModal from './components/TerminalModal'
import ResumeModal from './components/ResumeModal'
import Toast from './components/Toast'
import './App.css'

gsap.registerPlugin(ScrollTrigger)

function App() {
  const [cmdOpen, setCmdOpen] = useState(false)
  const [terminalOpen, setTerminalOpen] = useState(false)
  const [resumeOpen, setResumeOpen] = useState(false)
  const [toast, setToast] = useState(null)

  const showToast = (message, type = 'info') => {
    setToast({ message, type })
    setTimeout(() => setToast(null), 3500)
  }

  // Global shortcut (Cmd+K / Ctrl+K)
  useEffect(() => {
    const handleKeyDown = e => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault()
        setCmdOpen(prev => !prev)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [])

  useEffect(() => {
    const sections = document.querySelectorAll('.section')
    sections.forEach(section => {
      ScrollTrigger.create({
        trigger: section,
        start: 'top 85%',
        onEnter: () => section.classList.add('visible'),
      })
    })
    return () => ScrollTrigger.getAll().forEach(t => t.kill())
  }, [])

  return (
    <div className="app">
      <div className="grain-overlay" aria-hidden="true" />

      <Navbar
        onOpenCommandPalette={() => setCmdOpen(true)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
      />

      <main>
        <Hero
          onOpenTerminal={() => setTerminalOpen(true)}
          onOpenResume={() => setResumeOpen(true)}
          showToast={showToast}
        />
        <About />
        <Skills />
        <CSFundamentals />
        <Experience />
        <Projects />
        <Contact
          onOpenTerminal={() => setTerminalOpen(true)}
          showToast={showToast}
        />
      </main>

      <Footer />

      {/* Interactive Modals */}
      <CommandPalette
        isOpen={cmdOpen}
        onClose={() => setCmdOpen(false)}
        onOpenTerminal={() => setTerminalOpen(true)}
        onOpenResume={() => setResumeOpen(true)}
        showToast={showToast}
      />

      <TerminalModal
        isOpen={terminalOpen}
        onClose={() => setTerminalOpen(false)}
        showToast={showToast}
      />

      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
        showToast={showToast}
      />

      {/* Toast Feedback */}
      <Toast toast={toast} />
    </div>
  )
}

export default App
