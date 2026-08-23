/* eslint-disable no-unused-vars */
import { motion, AnimatePresence } from 'framer-motion'
import { FiCheckCircle, FiInfo, FiAlertCircle } from 'react-icons/fi'
import './Toast.css'

export default function Toast({ toast }) {
  if (!toast) return null

  const icons = {
    success: <FiCheckCircle className="toast-icon success" />,
    info: <FiInfo className="toast-icon info" />,
    warning: <FiAlertCircle className="toast-icon warning" />,
  }

  return (
    <AnimatePresence>
      <motion.div
        className="toast-container"
        initial={{ opacity: 0, y: 50, scale: 0.9 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: 20, scale: 0.9 }}
        transition={{ duration: 0.2 }}
      >
        <div className={`toast-card ${toast.type || 'info'}`}>
          {icons[toast.type] || icons.info}
          <span className="toast-message">{toast.message}</span>
        </div>
      </motion.div>
    </AnimatePresence>
  )
}
