/* eslint-disable no-unused-vars */
import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiMail, FiLinkedin, FiPhone, FiMapPin, FiCheck, FiArrowUpRight, FiTerminal } from 'react-icons/fi'
import confetti from 'canvas-confetti'
import './Contact.css'

const fadeUp = (delay = 0) => ({
  initial: { y: 30, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
})

export default function Contact({ onOpenTerminal, showToast }) {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('rajeshbiradar8@gmail.com')
    setCopiedEmail(true)
    confetti({ particleCount: 50, spread: 60, origin: { y: 0.7 } })
    showToast('Email copied to clipboard! (rajeshbiradar8@gmail.com)', 'success')
    setTimeout(() => setCopiedEmail(false), 3000)
  }

  const handleCopyPhone = () => {
    navigator.clipboard.writeText('+917892891012')
    setCopiedPhone(true)
    showToast('Phone number copied to clipboard! (+91 78928 91012)', 'success')
    setTimeout(() => setCopiedPhone(false), 3000)
  }

  return (
    <section id="contact" className="contact section" ref={ref}>
      <div className="container">
        <div className="contact-inner">
          <motion.span className="section-label contact-label" {...fadeUp()} animate={inView ? fadeUp().animate : {}}>
            06. Connect &amp; Collaborate
          </motion.span>

          <motion.h2 className="contact-heading" {...fadeUp(0.1)} animate={inView ? fadeUp(0.1).animate : {}}>
            Let&apos;s Build Exceptional Software Together
          </motion.h2>

          <motion.p className="contact-text" {...fadeUp(0.2)} animate={inView ? fadeUp(0.2).animate : {}}>
            I&apos;m actively seeking full-time Software Engineer (SWE), Full-Stack, and Machine Learning roles.
            Whether you&apos;re building scalable backends, user-focused web platforms, or data pipelines — I&apos;m ready to contribute from day one.
          </motion.p>

          <motion.div className="contact-cards-grid" {...fadeUp(0.28)} animate={inView ? fadeUp(0.28).animate : {}}>
            {/* Email Card */}
            <div className="contact-card" onClick={handleCopyEmail}>
              <div className="contact-card-icon">
                <FiMail size={22} />
              </div>
              <div className="contact-card-info">
                <span className="contact-card-label">Direct Email</span>
                <span className="contact-card-value">rajeshbiradar8@gmail.com</span>
              </div>
              <button className="contact-card-btn">
                {copiedEmail ? <FiCheck size={16} className="text-green" /> : 'Copy'}
              </button>
            </div>

            {/* Phone Card */}
            <div className="contact-card" onClick={handleCopyPhone}>
              <div className="contact-card-icon">
                <FiPhone size={22} />
              </div>
              <div className="contact-card-info">
                <span className="contact-card-label">Phone &amp; WhatsApp</span>
                <span className="contact-card-value">+91 78928 91012</span>
              </div>
              <button className="contact-card-btn">
                {copiedPhone ? <FiCheck size={16} className="text-green" /> : 'Copy'}
              </button>
            </div>

            {/* Location Card */}
            <div className="contact-card static">
              <div className="contact-card-icon">
                <FiMapPin size={22} />
              </div>
              <div className="contact-card-info">
                <span className="contact-card-label">Current Location</span>
                <span className="contact-card-value">Vijayapura, KA, India (Open to Relocation)</span>
              </div>
            </div>
          </motion.div>

          <motion.div className="contact-actions" {...fadeUp(0.35)} animate={inView ? fadeUp(0.35).animate : {}}>
            <a href="mailto:rajeshbiradar8@gmail.com" className="btn btn-primary contact-btn">
              <FiMail size={18} /> Send Direct Email
            </a>
            <a
              href="https://linkedin.com/in/rajeshbiradar"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary contact-btn"
            >
              <FiLinkedin size={18} /> LinkedIn Profile <FiArrowUpRight size={16} />
            </a>
            <button className="btn btn-terminal" onClick={onOpenTerminal}>
              <FiTerminal size={17} /> CLI Hire Protocol
            </button>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
