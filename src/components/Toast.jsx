import { motion, AnimatePresence } from 'framer-motion'
import { FiCheckCircle, FiInfo, FiAlertCircle } from 'react-icons/fi'
import './Toast.css'

const icons = {
  success: <FiCheckCircle className="toast-icon success" />,
  info: <FiInfo className="toast-icon info" />,
  warning: <FiAlertCircle className="toast-icon warning" />,
}

export default function Toast({ toast }) {
  return (
    <AnimatePresence>
      {toast && (
        <motion.div
          key={toast.id}
          className="toast-container"
          role="status"
          aria-live="polite"
          initial={{ opacity: 0, y: 28, scale: 0.94 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.95 }}
          transition={{ type: 'spring', stiffness: 420, damping: 32 }}
        >
          <div className={`toast-card ${toast.type || 'info'}`}>
            {icons[toast.type] || icons.info}
            <span className="toast-message">{toast.message}</span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}
