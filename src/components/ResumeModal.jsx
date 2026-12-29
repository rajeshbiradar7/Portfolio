import { useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiX, FiDownload, FiExternalLink, FiFileText } from 'react-icons/fi'
import './ResumeModal.css'

const RESUME_URL = '/Resume.pdf'

export default function ResumeModal({ isOpen, onClose, showToast }) {
  useEffect(() => {
    if (!isOpen) return
    const prevFocus = document.activeElement
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = e => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = prevOverflow
      document.removeEventListener('keydown', onKey)
      if (prevFocus instanceof HTMLElement) prevFocus.focus()
    }
  }, [isOpen, onClose])

  const handleDownload = () => {
    showToast('Resume PDF downloaded!', 'success')
  }

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="resume-backdrop"
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-labelledby="resume-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
        >
          <motion.div
            className="resume-modal"
            onClick={e => e.stopPropagation()}
            initial={{ opacity: 0, scale: 0.96, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 14 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="resume-header">
              <div className="resume-title" id="resume-modal-title">
                <FiFileText size={18} className="resume-icon" />
                <span>Rajesh_Kumar_Resume.pdf</span>
              </div>
              <div className="resume-actions">
                <a
                  href={RESUME_URL}
                  download="Rajesh_Kumar_Resume.pdf"
                  className="btn btn-primary btn-sm resume-action-desktop"
                  onClick={handleDownload}
                >
                  <FiDownload size={15} /> Download PDF
                </a>
                <a
                  href={RESUME_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="btn btn-secondary btn-sm resume-action-desktop"
                >
                  <FiExternalLink size={15} /> Open Tab
                </a>
                <button
                  type="button"
                  className="resume-close"
                  onClick={onClose}
                  aria-label="Close resume preview"
                  autoFocus
                >
                  <FiX size={20} />
                </button>
              </div>
            </div>

            <div className="resume-body">
              <object
                data={RESUME_URL}
                type="application/pdf"
                className="resume-iframe"
                aria-label="Rajesh Kumar Resume PDF"
              >
                <div className="resume-inline-fallback">
                  <FiFileText size={36} className="resume-icon" />
                  <p className="resume-mobile-title">Rajesh_Kumar_Resume.pdf</p>
                  <p className="resume-mobile-note">
                    Your browser could not display this PDF inline. Open or download it directly below.
                  </p>
                  <div className="resume-mobile-btns">
                    <a
                      href={RESUME_URL}
                      download="Rajesh_Kumar_Resume.pdf"
                      className="btn btn-primary"
                      onClick={handleDownload}
                    >
                      <FiDownload size={16} /> Download PDF
                    </a>
                    <a
                      href={RESUME_URL}
                      target="_blank"
                      rel="noreferrer"
                      className="btn btn-secondary"
                    >
                      <FiExternalLink size={16} /> Open in New Tab
                    </a>
                  </div>
                </div>
              </object>

              <div className="resume-mobile-fallback">
                <FiFileText size={36} className="resume-icon" />
                <p className="resume-mobile-title">Rajesh_Kumar_Resume.pdf</p>
                <p className="resume-mobile-note">
                  Embedded PDF previews vary on mobile browsers. Open or download the file for the sharpest view.
                </p>
                <div className="resume-mobile-btns">
                  <a
                    href={RESUME_URL}
                    download="Rajesh_Kumar_Resume.pdf"
                    className="btn btn-primary"
                    onClick={handleDownload}
                  >
                    <FiDownload size={16} /> Download PDF
                  </a>
                  <a
                    href={RESUME_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="btn btn-secondary"
                  >
                    <FiExternalLink size={16} /> Open in New Tab
                  </a>
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
