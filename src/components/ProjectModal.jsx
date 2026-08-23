/* eslint-disable no-unused-vars */
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiGithub, FiExternalLink, FiCheck, FiCpu, FiLayers, FiCode, FiActivity } from 'react-icons/fi'
import './ProjectModal.css'

export default function ProjectModal({ project, onClose }) {
  if (!project) return null

  return (
    <AnimatePresence>
      <div className="proj-backdrop" onClick={onClose}>
        <motion.div
          className="proj-modal"
          onClick={e => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="proj-modal-header">
            <div>
              <span className="proj-modal-overline">{project.period} · System Architecture Case Study</span>
              <h2 className="proj-modal-title">{project.title}</h2>
            </div>
            <button className="proj-modal-close" onClick={onClose} aria-label="Close modal">
              <FiX size={20} />
            </button>
          </div>

          <div className="proj-modal-body">
            {/* Impact Metrics Banner */}
            {project.metrics && (
              <div className="proj-metrics-banner">
                <div className="metrics-header">
                  <FiActivity className="metrics-icon" />
                  <span>Key Engineering Performance Metrics</span>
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

            {/* Architecture Overview */}
            <div className="proj-section">
              <h3 className="proj-subtitle">
                <FiLayers /> System Architecture & Overview
              </h3>
              <p className="proj-text">{project.fullDescription || project.description}</p>

              {project.architectureFlow && (
                <div className="arch-flow-box">
                  <span className="arch-title">Data & Control Pipeline Architecture:</span>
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

            {/* Technical Challenges & Engineering Trade-offs */}
            {project.challenges && (
              <div className="proj-section">
                <h3 className="proj-subtitle">
                  <FiCpu /> Technical Challenges & Engineering Decisions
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

            {/* Code Snippet Highlight */}
            {project.codeSnippet && (
              <div className="proj-section">
                <h3 className="proj-subtitle">
                  <FiCode /> Key Code Implementation
                </h3>
                <div className="code-snippet-box">
                  <div className="code-header">
                    <span className="code-lang">{project.codeSnippet.language}</span>
                    <span className="code-file">{project.codeSnippet.filename}</span>
                  </div>
                  <pre className="code-content">
                    <code>{project.codeSnippet.code}</code>
                  </pre>
                </div>
              </div>
            )}

            {/* Technologies Used */}
            <div className="proj-section">
              <h3 className="proj-subtitle">Tech Stack & Tools</h3>
              <div className="proj-tech-tags">
                {project.tech.map(t => (
                  <span key={t} className="proj-tech-tag">{t}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="proj-modal-footer">
            <div className="footer-links">
              {project.github && (
                <a href={project.github} target="_blank" rel="noreferrer" className="btn btn-secondary">
                  <FiGithub size={16} /> View Code Base
                </a>
              )}
              {project.live && (
                <a href={project.live} target="_blank" rel="noreferrer" className="btn btn-primary">
                  <FiExternalLink size={16} /> Live Demo / Repository
                </a>
              )}
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
