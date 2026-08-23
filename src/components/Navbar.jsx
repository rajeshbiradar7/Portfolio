/* eslint-disable no-unused-vars */
import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiSun, FiMoon, FiMenu, FiX, FiTerminal, FiSearch } from 'react-icons/fi'
import { useTheme } from '../ThemeContext'
import './Navbar.css'

const navLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Core CS', href: '#cs-fundamentals' },
  { label: 'Experience', href: '#experience' },
  { label: 'Projects', href: '#projects' },
  { label: 'Contact', href: '#contact' },
]

export default function Navbar({ onOpenCommandPalette, onOpenTerminal, onOpenResume }) {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('')
  const { theme, toggleTheme } = useTheme()

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40)
      const sections = navLinks.map(l => l.href.slice(1))
      for (let i = sections.length - 1; i >= 0; i--) {
        const el = document.getElementById(sections[i])
        if (el && el.getBoundingClientRect().top <= 200) {
          setActiveSection(`#${sections[i]}`)
          return
        }
      }
      setActiveSection('')
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? 'hidden' : ''
    return () => { document.body.style.overflow = '' }
  }, [mobileOpen])

  return (
    <motion.nav
      className={`navbar ${scrolled ? 'scrolled' : ''}`}
      initial={{ y: -80, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
    >
      <div className="navbar-inner container">
        <a href="#home" className="nav-logo">
          <span className="logo-bracket">&lt;</span>RB<span className="logo-bracket">/&gt;</span>
          <span className="nav-version">v2.5</span>
        </a>

        <div className="nav-links">
          {navLinks.map(link => (
            <a
              key={link.href}
              href={link.href}
              className={`nav-link ${activeSection === link.href ? 'active' : ''}`}
            >
              {link.label}
            </a>
          ))}
        </div>

        <div className="navbar-actions">
          {/* Cmd+K Command Palette Trigger */}
          <button
            className="cmd-trigger-btn"
            onClick={onOpenCommandPalette}
            title="Search & Commands (⌘K)"
          >
            <FiSearch size={15} />
            <span>Search</span>
            <kbd>⌘K</kbd>
          </button>

          {/* Terminal Quick Button */}
          <button
            className="terminal-quick-btn"
            onClick={onOpenTerminal}
            title="Launch Terminal"
          >
            <FiTerminal size={17} />
          </button>

          {/* Theme Toggle */}
          <button
            className="theme-toggle"
            onClick={toggleTheme}
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} mode`}
          >
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={theme}
                initial={{ y: -12, opacity: 0, rotate: -90 }}
                animate={{ y: 0, opacity: 1, rotate: 0 }}
                exit={{ y: 12, opacity: 0, rotate: 90 }}
                transition={{ duration: 0.15 }}
                style={{ display: 'flex' }}
              >
                {theme === 'dark' ? <FiSun size={18} /> : <FiMoon size={18} />}
              </motion.span>
            </AnimatePresence>
          </button>

          <button onClick={onOpenResume} className="btn btn-primary nav-cta">
            Résumé
          </button>

          <button
            className="mobile-toggle"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? <FiX size={22} /> : <FiMenu size={22} />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            className="mobile-menu"
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.2 }}
          >
            <div className="mobile-menu-inner">
              {navLinks.map((link, i) => (
                <motion.a
                  key={link.href}
                  href={link.href}
                  className={`mobile-link ${activeSection === link.href ? 'active' : ''}`}
                  onClick={() => setMobileOpen(false)}
                  initial={{ opacity: 0, x: -16 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.04 }}
                >
                  <span className="mobile-link-num">0{i + 1}.</span>
                  {link.label}
                </motion.a>
              ))}
              <div className="mobile-actions">
                <button
                  className="btn btn-secondary mobile-btn"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenTerminal()
                  }}
                >
                  <FiTerminal size={16} /> Open CLI Terminal
                </button>
                <button
                  className="btn btn-primary mobile-cta"
                  onClick={() => {
                    setMobileOpen(false)
                    onOpenResume()
                  }}
                >
                  Résumé PDF
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}
