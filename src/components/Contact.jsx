import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import {
  FiMail,
  FiLinkedin,
  FiPhone,
  FiMapPin,
  FiCheck,
  FiArrowUpRight,
  FiFileText,
  FiUserPlus,
  FiMessageCircle,
} from 'react-icons/fi'
import SpotlightCard from './SpotlightCard'
import AnchorLink from './AnchorLink'
import './Contact.css'

const fadeUp = (delay = 0) => ({
  initial: { y: 24, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] },
})

export default function Contact({ onOpenResume, showToast }) {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [copiedPhone, setCopiedPhone] = useState(false)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('rajeshbiradar8@gmail.com')
    setCopiedEmail(true)
    showToast('Email copied: rajeshbiradar8@gmail.com', 'success')
    setTimeout(() => setCopiedEmail(false), 3000)
  }

  const handleCopyPhone = () => {
    navigator.clipboard.writeText('+917892891012')
    setCopiedPhone(true)
    showToast('Phone number copied: +91 78928 91012', 'success')
    setTimeout(() => setCopiedPhone(false), 3000)
  }

  return (
    <section id="contact" className="contact section" ref={ref}>
      <div className="container">
        <div className="contact-inner">
          <motion.span className="section-label contact-label" {...fadeUp()} animate={inView ? fadeUp().animate : {}}>
            Contact
          </motion.span>

          <motion.h2 className="contact-heading section-title" {...fadeUp(0.08)} animate={inView ? fadeUp(0.08).animate : {}}>
            Get in Touch
            <AnchorLink id="contact" label="Contact" />
          </motion.h2>

          <motion.p className="contact-text" {...fadeUp(0.14)} animate={inView ? fadeUp(0.14).animate : {}}>
            Currently working as a Software Developer / Tester at C.TECH SERVICES and open to full-time SWE, Full-Stack, Backend/MSSQL, and QA Engineering opportunities.
          </motion.p>

          <motion.div className="contact-cards-grid" {...fadeUp(0.2)} animate={inView ? fadeUp(0.2).animate : {}}>
            <SpotlightCard className="contact-card" onClick={handleCopyEmail}>
              <div className="contact-card-icon">
                <FiMail size={22} />
              </div>
              <div className="contact-card-info">
                <span className="contact-card-label">Direct Email</span>
                <span className="contact-card-value">rajeshbiradar8@gmail.com</span>
              </div>
              <button type="button" className="contact-card-btn">
                {copiedEmail ? <FiCheck size={16} className="text-green" /> : 'Copy'}
              </button>
            </SpotlightCard>

            <SpotlightCard className="contact-card" onClick={handleCopyPhone}>
              <div className="contact-card-icon">
                <FiPhone size={22} />
              </div>
              <div className="contact-card-info">
                <span className="contact-card-label">Phone &amp; WhatsApp</span>
                <span className="contact-card-value">+91 78928 91012</span>
              </div>
              <button type="button" className="contact-card-btn">
                {copiedPhone ? <FiCheck size={16} className="text-green" /> : 'Copy'}
              </button>
            </SpotlightCard>

            <SpotlightCard className="contact-card static">
              <div className="contact-card-icon">
                <FiMapPin size={22} />
              </div>
              <div className="contact-card-info">
                <span className="contact-card-label">Location</span>
                <span className="contact-card-value">Vijayapura, Karnataka, India</span>
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div className="contact-actions" {...fadeUp(0.26)} animate={inView ? fadeUp(0.26).animate : {}}>
            <a
              href="mailto:rajeshbiradar8@gmail.com?subject=Software%20Engineering%20Opportunity"
              className="btn btn-primary contact-btn"
            >
              <FiMail size={17} /> Send Email
            </a>
            <a
              href="https://wa.me/917892891012"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary contact-btn"
            >
              <FiMessageCircle size={16} /> WhatsApp
            </a>
            <button type="button" className="btn btn-secondary contact-btn" onClick={onOpenResume}>
              <FiFileText size={16} /> View Resume PDF
            </button>
            <a
              href="/rajesh-kumar.vcf"
              download="Rajesh_Kumar.vcf"
              className="btn btn-secondary contact-btn"
              onClick={() => showToast('Contact card (vCard) downloaded!', 'success')}
            >
              <FiUserPlus size={16} /> Save Contact
            </a>
            <a
              href="https://linkedin.com/in/rajeshbiradar"
              target="_blank"
              rel="noreferrer"
              className="btn btn-secondary contact-btn"
            >
              <FiLinkedin size={16} /> LinkedIn <FiArrowUpRight size={15} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
