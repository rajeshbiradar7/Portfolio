/* eslint-disable no-unused-vars */
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiDownload, FiExternalLink, FiFileText } from 'react-icons/fi'
import confetti from 'canvas-confetti'
import './ResumeModal.css'

export default function ResumeModal({ isOpen, onClose, showToast }) {
  if (!isOpen) return null

  const handleDownload = () => {
    confetti({ particleCount: 80, spread: 60, origin: { y: 0.7 } })
    showToast('Resume PDF downloaded successfully!', 'success')
  }

  return (
    <AnimatePresence>
      <div className="resume-backdrop" onClick={onClose}>
        <motion.div
          className="resume-modal"
          onClick={e => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.95, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.95, y: 30 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="resume-header">
            <div className="resume-title">
              <FiFileText size={18} className="resume-icon" />
              <span>Rajesh_Kumar_Software_Engineer_Resume.pdf</span>
            </div>
            <div className="resume-actions">
              <a
                href="/Resume.pdf"
                download="Rajesh_Kumar_Resume.pdf"
                className="btn btn-primary btn-sm"
                onClick={handleDownload}
              >
                <FiDownload size={15} /> Download PDF
              </a>
              <a
                href="/Resume.pdf"
                target="_blank"
                rel="noreferrer"
                className="btn btn-secondary btn-sm"
              >
                <FiExternalLink size={15} /> Open in New Tab
              </a>
              <button className="resume-close" onClick={onClose} aria-label="Close modal">
                <FiX size={20} />
              </button>
            </div>
          </div>

          <div className="resume-body">
            <iframe
              src="/Resume.pdf#toolbar=0"
              title="Rajesh Kumar Resume"
              className="resume-iframe"
            />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
