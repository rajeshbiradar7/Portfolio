import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  FiX,
  FiCheck,
  FiCpu,
  FiLayers,
  FiCode,
  FiActivity,
  FiLock,
  FiCopy,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi'
import './ProjectModal.css'

export default function ProjectModal({
  project,
  index = -1,
  total = 0,
  direction = 1,
  onPrev,
  onNext,
  onClose,
}) {
  const [copiedId, setCopiedId] = useState(null)

  useEffect(() => {
    if (!project) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = e => {
      if (e.key === 'Escape') onClose()
      else if (e.key === 'ArrowLeft' && onPrev) onPrev()
      else if (e.key === 'ArrowRight' && onNext) onNext()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKeyDown)
    }
  }, [project, onClose, onPrev, onNext])

  const handleCopy = () => {
    if (!project?.codeSnippet) return
    navigator.clipboard.writeText(project.codeSnippet.code)
    setCopiedId(project.id)
    setTimeout(() => setCopiedId(prev => (prev === project.id ? null : prev)), 2000)
  }

  const copied = Boolean(project && copiedId === project.id)
  const hasNav = total > 1 && onPrev && onNext

  return (
    <AnimatePresence>
      {project && (
        <motion.div
          className="proj-backdrop"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="proj-modal-heading"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <motion.div
            className="proj-modal"
            onClick={e => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 14 }}
            transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="proj-modal-header">
              <div className="proj-modal-head-copy">
                <span className="proj-modal-overline">
                  {project.period} · Architecture Case Study
                  {hasNav && ` · ${String(index + 1).padStart(2, '0')} / ${String(total).padStart(2, '0')}`}
                </span>
                <h2 id="proj-modal-heading" className="proj-modal-title">{project.title}</h2>
              </div>

              <div className="proj-modal-controls">
                {hasNav && (
                  <div className="proj-nav-group" role="group" aria-label="Browse case studies">
                    <button
                      type="button"
                      className="proj-nav-btn"
                      onClick={onPrev}
                      aria-label="Previous project (Left arrow)"
                      title="Previous (←)"
                    >
                      <FiChevronLeft size={18} />
                    </button>
                    <button
                      type="button"
                      className="proj-nav-btn"
                      onClick={onNext}
                      aria-label="Next project (Right arrow)"
                      title="Next (→)"
                    >
                      <FiChevronRight size={18} />
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  className="proj-modal-close"
                  onClick={onClose}
                  aria-label="Close case study modal"
                  autoFocus
                >
                  <FiX size={20} />
                </button>
              </div>
            </div>

            <div className="proj-modal-body-wrap">
              <AnimatePresence mode="wait" custom={direction}>
                <motion.div
                  key={project.id}
                  className="proj-modal-body"
                  initial={{ opacity: 0, x: direction > 0 ? 28 : -28 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: direction > 0 ? -24 : 24 }}
                  transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
                >
                  {project.metrics && (
                    <div className="proj-metrics-banner">
                      <div className="metrics-header">
                        <FiActivity className="metrics-icon" />
                        <span>System Highlights</span>
                      </div>
                      <div className="metrics-grid">
                        {project.metrics.map((m, i) => (
                          <div key={i} className="metric-box">
                            <span className="metric-val">{m.value}</span>
                            <span className="metric-lbl">{m.label}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}

                  <div className="proj-section">
                    <h3 className="proj-subtitle">
                      <FiLayers /> Architecture &amp; Overview
                    </h3>
                    <p className="proj-text">{project.fullDescription || project.description}</p>

                    {project.architectureFlow && (
                      <div className="arch-flow-box">
                        <span className="arch-title">System Pipeline</span>
                        <div className="arch-steps">
                          {project.architectureFlow.map((step, idx) => (
                            <div key={idx} className="arch-step">
                              <span className="step-num">0{idx + 1}</span>
                              <div className="step-info">
                                <strong>{step.name}</strong>
                                <p>{step.desc}</p>
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>

                  {project.challenges && (
                    <div className="proj-section">
                      <h3 className="proj-subtitle">
                        <FiCpu /> Technical Challenges &amp; Decisions
                      </h3>
                      <ul className="challenges-list">
                        {project.challenges.map((c, i) => (
                          <li key={i} className="challenge-item">
                            <FiCheck className="check-icon" />
                            <div>
                              <strong>{c.title}:</strong> {c.desc}
                            </div>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}

                  {project.codeSnippet && (
                    <div className="proj-section">
                      <h3 className="proj-subtitle">
                        <FiCode /> Implementation Pattern
                      </h3>
                      <div className="code-snippet-box">
                        <div className="code-header">
                          <span className="code-lang">{project.codeSnippet.language}</span>
                          <span className="code-file">{project.codeSnippet.filename}</span>
                          <button
                            type="button"
                            className="code-copy-btn"
                            onClick={handleCopy}
                            aria-label="Copy implementation snippet"
                          >
                            {copied ? (
                              <>
                                <FiCheck size={12} /> Copied
                              </>
                            ) : (
                              <>
                                <FiCopy size={12} /> Copy
                              </>
                            )}
                          </button>
                        </div>
                        <pre className="code-content">
                          <code>{project.codeSnippet.code}</code>
                        </pre>
                      </div>
                    </div>
                  )}

                  <div className="proj-section">
                    <h3 className="proj-subtitle">Tech Stack</h3>
                    <div className="proj-tech-tags">
                      {project.tech.map(t => (
                        <span key={t} className="proj-tech-tag">{t}</span>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="proj-modal-footer">
              <span className="private-repo-badge">
                <FiLock size={13} /> Source code is private / proprietary. Happy to walk through architecture live in an interview.
              </span>
              <div className="proj-footer-actions">
                {hasNav && (
                  <span className="proj-kbd-hint">
                    <kbd>←</kbd> <kbd>→</kbd> switch · <kbd>Esc</kbd> close
                  </span>
                )}
                <button type="button" className="btn btn-secondary btn-sm" onClick={onClose}>
                  Close
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
