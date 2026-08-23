/* eslint-disable no-unused-vars */
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiGithub, FiLinkedin, FiArrowDown, FiFileText, FiTerminal, FiMail, FiCheck, FiCpu, FiCode, FiActivity } from 'react-icons/fi'
import confetti from 'canvas-confetti'
import './Hero.css'

const roles = [
  'Software Engineer (Full Stack & ML)',
  'Applied Machine Learning Specialist',
  'Systems & Algorithms Engineer',
  'MCA Tech Graduate (CGPA 9.2)',
]

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.1, delayChildren: 0.2 } },
}

const fadeUp = {
  hidden: { y: 30, opacity: 0 },
  visible: { y: 0, opacity: 1, transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] } },
}

export default function Hero({ onOpenTerminal, onOpenResume, showToast }) {
  const [roleIndex, setRoleIndex] = useState(0)
  const [copiedEmail, setCopiedEmail] = useState(false)
  const canvasRef = useRef(null)

  useEffect(() => {
    const timer = setInterval(() => setRoleIndex(prev => (prev + 1) % roles.length), 3200)
    return () => clearInterval(timer)
  }, [])

  // Canvas particle background effect
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    let animationFrameId

    let width = (canvas.width = window.innerWidth)
    let height = (canvas.height = window.innerHeight)

    const handleResize = () => {
      width = canvas.width = window.innerWidth
      height = canvas.height = window.innerHeight
    }
    window.addEventListener('resize', handleResize)

    const particles = Array.from({ length: 45 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      radius: Math.random() * 1.8 + 0.8,
    }))

    const render = () => {
      ctx.clearRect(0, 0, width, height)

      ctx.fillStyle = 'rgba(59, 130, 246, 0.25)'
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.08)'

      for (let i = 0; i < particles.length; i++) {
        const p = particles[i]
        p.x += p.vx
        p.y += p.vy

        if (p.x < 0 || p.x > width) p.vx *= -1
        if (p.y < 0 || p.y > height) p.vy *= -1

        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        ctx.fill()

        for (let j = i + 1; j < particles.length; j++) {
          const p2 = particles[j]
          const dx = p.x - p2.x
          const dy = p.y - p2.y
          const dist = Math.sqrt(dx * dx + dy * dy)

          if (dist < 120) {
            ctx.beginPath()
            ctx.moveTo(p.x, p.y)
            ctx.lineTo(p2.x, p2.y)
            ctx.stroke()
          }
        }
      }

      animationFrameId = requestAnimationFrame(render)
    }

    render()

    return () => {
      window.removeEventListener('resize', handleResize)
      cancelAnimationFrame(animationFrameId)
    }
  }, [])

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('rajeshbiradar8@gmail.com')
    setCopiedEmail(true)
    confetti({ particleCount: 40, spread: 50, origin: { y: 0.6 } })
    showToast('Email copied to clipboard! (rajeshbiradar8@gmail.com)', 'success')
    setTimeout(() => setCopiedEmail(false), 3000)
  }

  return (
    <section id="home" className="hero">
      <canvas ref={canvasRef} className="hero-canvas" />
      <div className="hero-grid" aria-hidden="true" />
      <div className="hero-glow hero-glow-1" aria-hidden="true" />
      <div className="hero-glow hero-glow-2" aria-hidden="true" />

      <motion.div
        className="hero-content container"
        variants={container}
        initial="hidden"
        animate="visible"
      >
        <motion.div className="hero-badge-group" variants={fadeUp}>
          <div className="hero-badge">
            <span className="badge-pulse" />
            <span>Available for Full-Time SWE Roles · Open to Relocation</span>
          </div>
          <span className="hero-badge-tag">FAANG-Ready</span>
        </motion.div>

        <motion.p className="hero-greeting" variants={fadeUp}>
          Hello — I&apos;m
        </motion.p>

        <motion.h1 className="hero-name" variants={fadeUp}>
          Rajesh Kumar.
        </motion.h1>

        <motion.h2 className="hero-headline" variants={fadeUp}>
          I build scalable <span className="text-gradient">full-stack software</span> &amp; applied ML systems.
        </motion.h2>

        <motion.div className="hero-role" variants={fadeUp}>
          <span className="hero-role-prefix" aria-hidden="true">
            Role:
          </span>
          <AnimatePresence mode="wait">
            <motion.span
              key={roleIndex}
              className="role-text"
              initial={{ y: 16, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: -16, opacity: 0 }}
              transition={{ duration: 0.3 }}
            >
              {roles[roleIndex]}
            </motion.span>
          </AnimatePresence>
          <span className="cursor-blink" aria-hidden="true" />
        </motion.div>

        <motion.p className="hero-description" variants={fadeUp}>
          MCA Graduate (CGPA 9.2) with strong computer science fundamentals: engineering responsive web
          architectures, Java &amp; Python REST backends, and ML prediction pipelines. Passionate about algorithms,
          data structures, system design, and shipping high-performance software.
        </motion.p>

        {/* Quantified Impact Counters Bar */}
        <motion.div className="hero-metrics-bar" variants={fadeUp}>
          <div className="hero-metric-item">
            <span className="metric-number">9.2 / 10</span>
            <span className="metric-label">MCA CGPA (Top Tier)</span>
          </div>
          <div className="metric-divider" />
          <div className="hero-metric-item">
            <span className="metric-number">500+</span>
            <span className="metric-label">DSA Problems Solved</span>
          </div>
          <div className="metric-divider" />
          <div className="hero-metric-item">
            <span className="metric-number">96.4%</span>
            <span className="metric-label">ML Model F1-Score</span>
          </div>
          <div className="metric-divider" />
          <div className="hero-metric-item">
            <span className="metric-number">2 Internships</span>
            <span className="metric-label">Full-Stack &amp; AI/ML</span>
          </div>
        </motion.div>

        <motion.div className="hero-cta" variants={fadeUp}>
          <a href="#projects" className="btn btn-primary">
            <FiCode size={18} />
            View Selected Work
          </a>
          <button className="btn btn-terminal" onClick={onOpenTerminal}>
            <FiTerminal size={17} />
            CLI Terminal <kbd>⌘K</kbd>
          </button>
          <button className="btn btn-secondary" onClick={onOpenResume}>
            <FiFileText size={16} />
            View Résumé PDF
          </button>
        </motion.div>

        <motion.div className="hero-socials" variants={fadeUp}>
          <a
            href="https://github.com/rajeshbiradar7"
            target="_blank"
            rel="noreferrer"
            className="social-link"
            aria-label="GitHub"
          >
            <FiGithub size={20} />
          </a>
          <a
            href="https://linkedin.com/in/rajeshbiradar"
            target="_blank"
            rel="noreferrer"
            className="social-link"
            aria-label="LinkedIn"
          >
            <FiLinkedin size={20} />
          </a>
          <button
            className="social-link email-copy-btn"
            onClick={handleCopyEmail}
            aria-label="Copy Email"
            title="Copy Email"
          >
            {copiedEmail ? <FiCheck size={18} className="text-green" /> : <FiMail size={20} />}
          </button>
          <span className="social-line" aria-hidden="true" />
        </motion.div>
      </motion.div>

      <motion.a
        href="#about"
        className="scroll-indicator"
        aria-label="Scroll to about section"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 2 }}
      >
        <FiArrowDown size={20} />
      </motion.a>
    </section>
  )
}
