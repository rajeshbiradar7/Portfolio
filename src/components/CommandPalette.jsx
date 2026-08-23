/* eslint-disable no-unused-vars */
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiSearch,
  FiUser,
  FiCode,
  FiBriefcase,
  FiFolder,
  FiMail,
  FiTerminal,
  FiFileText,
  FiCopy,
  FiSun,
  FiMoon,
  FiGithub,
  FiLinkedin,
  FiCpu,
  FiX,
} from 'react-icons/fi'
import { useTheme } from '../ThemeContext'
import './CommandPalette.css'

export default function CommandPalette({ isOpen, onClose, onOpenTerminal, onOpenResume, showToast }) {
  const [query, setQuery] = useState('')
  const [selectedIndex, setSelectedIndex] = useState(0)
  const { theme, toggleTheme } = useTheme()
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      const timer = setTimeout(() => inputRef.current?.focus(), 50)
      return () => clearTimeout(timer)
    }
  }, [isOpen])

  const commands = [
    {
      category: 'Navigation',
      id: 'nav-about',
      title: 'Go to About',
      icon: <FiUser />,
      action: () => {
        document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' })
        onClose()
      },
    },
    {
      category: 'Navigation',
      id: 'nav-skills',
      title: 'Go to Skills & Architecture',
      icon: <FiCode />,
      action: () => {
        document.getElementById('skills')?.scrollIntoView({ behavior: 'smooth' })
        onClose()
      },
    },
    {
      category: 'Navigation',
      id: 'nav-cs',
      title: 'Go to CS Fundamentals & DSA',
      icon: <FiCpu />,
      action: () => {
        document.getElementById('cs-fundamentals')?.scrollIntoView({ behavior: 'smooth' })
        onClose()
      },
    },
    {
      category: 'Navigation',
      id: 'nav-experience',
      title: 'Go to Experience',
      icon: <FiBriefcase />,
      action: () => {
        document.getElementById('experience')?.scrollIntoView({ behavior: 'smooth' })
        onClose()
      },
    },
    {
      category: 'Navigation',
      id: 'nav-projects',
      title: 'Go to Selected Projects',
      icon: <FiFolder />,
      action: () => {
        document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' })
        onClose()
      },
    },
    {
      category: 'Navigation',
      id: 'nav-contact',
      title: 'Go to Contact',
      icon: <FiMail />,
      action: () => {
        document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
        onClose()
      },
    },
    {
      category: 'Developer Tools',
      id: 'tool-terminal',
      title: 'Launch Interactive CLI Terminal (rb@portfolio:~$)',
      icon: <FiTerminal />,
      action: () => {
        onClose()
        onOpenTerminal()
      },
    },
    {
      category: 'Developer Tools',
      id: 'tool-resume-view',
      title: 'View Résumé (PDF Modal)',
      icon: <FiFileText />,
      action: () => {
        onClose()
        onOpenResume()
      },
    },
    {
      category: 'Quick Actions',
      id: 'action-copy-email',
      title: 'Copy Email to Clipboard (rajeshbiradar8@gmail.com)',
      icon: <FiCopy />,
      action: () => {
        navigator.clipboard.writeText('rajeshbiradar8@gmail.com')
        showToast('Email copied to clipboard!', 'success')
        onClose()
      },
    },
    {
      category: 'Quick Actions',
      id: 'action-toggle-theme',
      title: `Toggle Theme (Switch to ${theme === 'dark' ? 'Light' : 'Dark'} Mode)`,
      icon: theme === 'dark' ? <FiSun /> : <FiMoon />,
      action: () => {
        toggleTheme()
        onClose()
      },
    },
    {
      category: 'Social Links',
      id: 'social-github',
      title: 'Open GitHub Profile (@rajeshbiradar7)',
      icon: <FiGithub />,
      action: () => {
        window.open('https://github.com/rajeshbiradar7', '_blank')
        onClose()
      },
    },
    {
      category: 'Social Links',
      id: 'social-linkedin',
      title: 'Open LinkedIn Profile',
      icon: <FiLinkedin />,
      action: () => {
        window.open('https://linkedin.com/in/rajeshbiradar', '_blank')
        onClose()
      },
    },
  ]

  const filteredCommands = commands.filter(cmd =>
    cmd.title.toLowerCase().includes(query.toLowerCase()) ||
    cmd.category.toLowerCase().includes(query.toLowerCase())
  )

  const handleKeyDown = e => {
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      setSelectedIndex(prev => (prev + 1) % (filteredCommands.length || 1))
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      setSelectedIndex(prev => (prev - 1 + filteredCommands.length) % (filteredCommands.length || 1))
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (filteredCommands[selectedIndex]) {
        filteredCommands[selectedIndex].action()
      }
    } else if (e.key === 'Escape') {
      onClose()
    }
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <div className="cmd-backdrop" onClick={onClose}>
        <motion.div
          className="cmd-modal"
          onClick={e => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.95, y: -20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: -20 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="cmd-search-bar">
            <FiSearch className="cmd-search-icon" />
            <input
              ref={inputRef}
              type="text"
              className="cmd-input"
              placeholder="Type a command or search section..."
              value={query}
              onChange={e => {
                setQuery(e.target.value)
                setSelectedIndex(0)
              }}
              onKeyDown={handleKeyDown}
            />
            <button className="cmd-close-btn" onClick={onClose} aria-label="Close command palette">
              <FiX size={18} />
            </button>
          </div>

          <div className="cmd-results">
            {filteredCommands.length === 0 ? (
              <div className="cmd-empty">No matching commands found.</div>
            ) : (
              filteredCommands.map((cmd, idx) => (
                <div
                  key={cmd.id}
                  className={`cmd-item ${idx === selectedIndex ? 'selected' : ''}`}
                  onClick={cmd.action}
                  onMouseEnter={() => setSelectedIndex(idx)}
                >
                  <span className="cmd-item-icon">{cmd.icon}</span>
                  <span className="cmd-item-title">{cmd.title}</span>
                  <span className="cmd-item-cat">{cmd.category}</span>
                </div>
              ))
            )}
          </div>

          <div className="cmd-footer">
            <span><kbd>↑</kbd> <kbd>↓</kbd> to navigate</span>
            <span><kbd>↵</kbd> to select</span>
            <span><kbd>ESC</kbd> to exit</span>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
