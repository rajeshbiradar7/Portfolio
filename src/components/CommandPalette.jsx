import { useState, useEffect, useRef, useMemo, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiSearch,
  FiUser,
  FiCode,
  FiBriefcase,
  FiFolder,
  FiMail,
  FiFileText,
  FiDownload,
  FiCopy,
  FiSun,
  FiMoon,
  FiGithub,
  FiLinkedin,
  FiDatabase,
  FiX,
} from 'react-icons/fi'
import { useTheme } from '../ThemeContext'
import './CommandPalette.css'

export default function CommandPalette({ isOpen, onClose, onOpenResume, showToast }) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const { theme, toggleTheme } = useTheme()
  const inputRef = useRef(null)

  useEffect(() => {
    if (!isOpen) return
    const prevFocus = document.activeElement
    const timer = setTimeout(() => inputRef.current?.focus(), 30)
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      clearTimeout(timer)
      document.body.style.overflow = prevOverflow
      if (prevFocus instanceof HTMLElement) prevFocus.focus()
    }
  }, [isOpen])

  const handleClose = useCallback(() => {
    setQuery('')
    setSelectedIndex(0)
    onClose()
  }, [onClose])

  const jump = useCallback(
    id => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
      handleClose()
    },
    [handleClose]
  )

  const commands = useMemo(
    () => [
      { category: 'Navigate', id: 'nav-about', title: 'About & Education', icon: <FiUser size={15} />, action: () => jump('about') },
      { category: 'Navigate', id: 'nav-lab', title: 'SQL & Architecture Patterns', icon: <FiDatabase size={15} />, action: () => jump('performance-lab') },
      { category: 'Navigate', id: 'nav-skills', title: 'Skills & Stack', icon: <FiCode size={15} />, action: () => jump('skills') },
      { category: 'Navigate', id: 'nav-exp', title: 'Work Experience', icon: <FiBriefcase size={15} />, action: () => jump('experience') },
      { category: 'Navigate', id: 'nav-proj', title: 'Projects & Case Studies', icon: <FiFolder size={15} />, action: () => jump('projects') },
      { category: 'Navigate', id: 'nav-contact', title: 'Contact', icon: <FiMail size={15} />, action: () => jump('contact') },
      {
        category: 'Resume',
        id: 'resume-preview',
        title: 'Preview Resume PDF',
        icon: <FiFileText size={15} />,
        action: () => {
          handleClose()
          onOpenResume()
        },
      },
      {
        category: 'Resume',
        id: 'resume-download',
        title: 'Download Resume PDF',
        icon: <FiDownload size={15} />,
        action: () => {
          const a = document.createElement('a')
          a.href = '/Resume.pdf'
          a.download = 'Rajesh_Kumar_Resume.pdf'
          a.click()
          showToast('Downloading resume PDF...', 'success')
          handleClose()
        },
      },
      {
        category: 'Actions',
        id: 'copy-email',
        title: 'Copy Email (rajeshbiradar8@gmail.com)',
        icon: <FiCopy size={15} />,
        action: () => {
          navigator.clipboard.writeText('rajeshbiradar8@gmail.com')
          showToast('Email copied: rajeshbiradar8@gmail.com', 'success')
          handleClose()
        },
      },
      {
        category: 'Actions',
        id: 'copy-phone',
        title: 'Copy Phone (+91 78928 91012)',
        icon: <FiCopy size={15} />,
        action: () => {
          navigator.clipboard.writeText('+917892891012')
          showToast('Phone copied: +91 78928 91012', 'success')
          handleClose()
        },
      },
      {
        category: 'Actions',
        id: 'toggle-theme',
        title: `Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Theme`,
        icon: theme === 'dark' ? <FiSun size={15} /> : <FiMoon size={15} />,
        action: () => {
          toggleTheme()
          handleClose()
        },
      },
      {
        category: 'Links',
        id: 'open-github',
        title: 'Open GitHub (@rajeshbiradar7)',
        icon: <FiGithub size={15} />,
        action: () => {
          window.open('https://github.com/rajeshbiradar7', '_blank', 'noreferrer')
          handleClose()
        },
      },
      {
        category: 'Links',
        id: 'open-linkedin',
        title: 'Open LinkedIn',
        icon: <FiLinkedin size={15} />,
        action: () => {
          window.open('https://linkedin.com/in/rajeshbiradar', '_blank', 'noreferrer')
          handleClose()
        },
      },
    ],
    [theme, jump, handleClose, onOpenResume, showToast, toggleTheme]
  )

  const filtered = commands.filter(
    cmd =>
      cmd.title.toLowerCase().includes(query.toLowerCase()) ||
      cmd.category.toLowerCase().includes(query.toLowerCase())
  )

  const activeIdx = filtered.length === 0 ? 0 : Math.min(selectedIndex, filtered.length - 1)

  const handleKeyDown = e => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex(prev => (prev + 1) % (filtered.length || 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex(prev => (prev - 1 + (filtered.length || 1)) % (filtered.length || 1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (filtered[activeIdx]) filtered[activeIdx].action()
    } else if (e.key === 'Escape') {
      e.preventDefault()
      handleClose()
    }
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="cmd-backdrop"
          onClick={handleClose}
          role="dialog"
          aria-modal="true"
          aria-label="Quick navigation"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.16 }}
        >
          <motion.div
            className="cmd-modal"
            onClick={e => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.96, y: -14 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: -10 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="cmd-search-bar">
              <FiSearch className="cmd-search-icon" size={16} />
              <input
                ref={inputRef}
                type="text"
                className="cmd-input"
                placeholder="Jump to a section or action..."
                value={query}
                onChange={e => {
                  setQuery(e.target.value)
                  setSelectedIndex(0)
                }}
                onKeyDown={handleKeyDown}
                aria-label="Filter navigation commands"
              />
              <button type="button" className="cmd-close-btn" onClick={handleClose} aria-label="Close quick jump">
                <FiX size={16} />
              </button>
            </div>

            <div className="cmd-results" role="listbox" aria-label="Commands">
              {filtered.length === 0 ? (
                <div className="cmd-empty">No matching actions.</div>
              ) : (
                filtered.map((cmd, idx) => (
                  <button
                    type="button"
                    key={cmd.id}
                    role="option"
                    aria-selected={idx === activeIdx}
                    className={`cmd-item ${idx === activeIdx ? 'selected' : ''}`}
                    onClick={cmd.action}
                    onMouseEnter={() => setSelectedIndex(idx)}
                  >
                    <span className="cmd-item-icon">{cmd.icon}</span>
                    <span className="cmd-item-title">{cmd.title}</span>
                    <span className="cmd-item-cat">{cmd.category}</span>
                  </button>
                ))
              )}
            </div>

            <div className="cmd-footer">
              <span><kbd>↑</kbd> <kbd>↓</kbd> navigate</span>
              <span><kbd>↵</kbd> select</span>
              <span><kbd>Esc</kbd> close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
