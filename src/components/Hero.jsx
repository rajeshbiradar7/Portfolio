import { useState, useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import {
  FiGithub,
  FiLinkedin,
  FiFileText,
  FiMail,
  FiCheck,
  FiArrowRight,
  FiDownload,
  FiShield,
  FiDatabase,
  FiLayers,
  FiCheckCircle,
  FiPause,
  FiPlay,
} from 'react-icons/fi'
import SpotlightCard from './SpotlightCard'
import CountUp from './CountUp'
import AmbientNetwork from './AmbientNetwork'
import './Hero.css'

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.065, delayChildren: 0.06 } },
}

const fadeUp = {
  hidden: { y: 22, opacity: 0 },
  visible: {
    y: 0,
    opacity: 1,
    transition: { duration: 0.58, ease: [0.16, 1, 0.3, 1] },
  },
}

const systemLayers = [
  {
    id: 'banking',
    icon: <FiShield size={18} />,
    title: 'Core Banking & MIS',
    detail: 'WebATBank · Bank MIS · Double-Entry Ledgers',
    stack: ['React 19', 'TypeScript', 'Express 5'],
    accent: 'layer-blue',
  },
  {
    id: 'mssql',
    icon: <FiDatabase size={18} />,
    title: 'MSSQL Data Engine',
    detail: '400+ Queries Tuned · Covering Indexes · UPDLOCK',
    stack: ['T-SQL', 'min → ms', 'ACID'],
    accent: 'layer-cyan',
  },
  {
    id: 'erps',
    icon: <FiLayers size={18} />,
    title: 'Commercial ERPs & POS',
    detail: 'Fuel · Automotive · Jewellery · Café · Kiosk',
    stack: ['FastAPI', 'Electron', 'Prisma'],
    accent: 'layer-violet',
  },
  {
    id: 'security',
    icon: <FiCheckCircle size={18} />,
    title: 'QA, UAT & Security',
    detail: 'SQL Recon · WebAuthn / MFA · Node-Lock EXE',
    stack: ['pytest', 'DPAPI', 'C# Launcher'],
    accent: 'layer-emerald',
  },
]

const headlineWords = [
  { text: 'Building', gradient: false },
  { text: 'banking', gradient: true },
  { text: 'systems,', gradient: true },
  { text: 'full-stack', gradient: false },
  { text: 'ERPs,', gradient: false },
  { text: 'and', gradient: false },
  { text: 'fast', gradient: false },
  { text: 'MSSQL', gradient: true },
  { text: 'backends.', gradient: false },
]

export default function Hero({ onOpenResume, showToast }) {
  const [copiedEmail, setCopiedEmail] = useState(false)
  const [activeLayer, setActiveLayer] = useState('banking')
  const [ambientPaused, setAmbientPaused] = useState(() =>
    typeof window !== 'undefined' && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
  )
  const sectionRef = useRef(null)

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ['start start', 'end start'],
  })

  const visualY = useTransform(scrollYProgress, [0, 1], [0, 56])
  const copyY = useTransform(scrollYProgress, [0, 1], [0, 24])
  const heroOpacity = useTransform(scrollYProgress, [0, 0.9], [1, 0.25])

  const handleCopyEmail = () => {
    navigator.clipboard.writeText('rajeshbiradar8@gmail.com')
    setCopiedEmail(true)
    showToast('Email copied: rajeshbiradar8@gmail.com', 'success')
    setTimeout(() => setCopiedEmail(false), 3000)
  }

  return (
    <section id="home" className="hero" ref={sectionRef}>
      <AmbientNetwork paused={ambientPaused} />
      <motion.div className="hero-grid-layout container" style={{ opacity: heroOpacity }}>
        <motion.div
          className="hero-content"
          variants={container}
          initial="hidden"
          animate="visible"
          style={{ y: copyY }}
        >
          <motion.div className="hero-role-pill" variants={fadeUp}>
            <span>Software Developer / Tester · C.TECH SERVICES</span>
          </motion.div>

          <motion.h1 className="hero-name" variants={fadeUp}>
            Rajesh Kumar
          </motion.h1>

          <motion.h2 className="hero-headline" variants={fadeUp}>
            {headlineWords.map((word, idx) => (
              <motion.span
                key={word.text + idx}
                className={`hero-word ${word.gradient ? 'text-gradient' : ''}`}
                initial={{ opacity: 0, y: 18, filter: 'blur(6px)' }}
                animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
                transition={{
                  duration: 0.52,
                  delay: 0.16 + idx * 0.045,
                  ease: [0.16, 1, 0.3, 1],
                }}
              >
                {word.text}{' '}
              </motion.span>
            ))}
          </motion.h2>

          <motion.p className="hero-description" variants={fadeUp}>
            MCA graduate (9.2 CGPA) shipping production core banking workstations
            (<strong>WebATBank</strong> &amp; <strong>Bank MIS</strong>) and commercial ERPs.
            Specialized in turning minute-long MSSQL queries into millisecond seeks, ACID financial
            integrity, and end-to-end functional, regression, and UAT testing.
          </motion.p>

          <motion.div className="hero-cta" variants={fadeUp}>
            <a href="#projects" className="btn btn-primary">
              View Projects
              <FiArrowRight size={16} />
            </a>
            <button type="button" className="btn btn-secondary" onClick={onOpenResume}>
              <FiFileText size={16} />
              View Resume
            </button>
            <a
              href="/Resume.pdf"
              download="Rajesh_Kumar_Resume.pdf"
              className="btn btn-ghost"
              onClick={() => showToast('Downloading resume PDF...', 'success')}
            >
              <FiDownload size={15} />
              PDF
            </a>
          </motion.div>

          <motion.div className="hero-socials" variants={fadeUp}>
            <a
              href="https://github.com/rajeshbiradar7"
              target="_blank"
              rel="noreferrer"
              className="social-link"
              aria-label="GitHub"
            >
              <FiGithub size={18} />
            </a>
            <a
              href="https://linkedin.com/in/rajeshbiradar"
              target="_blank"
              rel="noreferrer"
              className="social-link"
              aria-label="LinkedIn"
            >
              <FiLinkedin size={18} />
            </a>
            <button
              type="button"
              className="social-link"
              onClick={handleCopyEmail}
              aria-label="Copy Email Address"
              title="Copy rajeshbiradar8@gmail.com"
            >
              {copiedEmail ? <FiCheck size={17} className="text-green" /> : <FiMail size={18} />}
            </button>
            <span className="social-line" aria-hidden="true" />
            <span className="social-location">Vijayapura, Karnataka, India</span>
          </motion.div>
        </motion.div>

        <motion.div
          className="hero-visual-col"
          initial={{ opacity: 0, y: 26, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.72, delay: 0.22, ease: [0.16, 1, 0.3, 1] }}
          style={{ y: visualY }}
        >
          <SpotlightCard className="systems-card" tilt>
            <div className="systems-card-head">
              <div>
                <span className="systems-card-eyebrow">Production Stack</span>
                <h3 className="systems-card-title">Systems Architecture Overview</h3>
              </div>
              <button
                type="button"
                className="flow-toggle-btn"
                onClick={() => setAmbientPaused(p => !p)}
                aria-label={ambientPaused ? 'Play background and flow animations' : 'Pause background and flow animations'}
                title={ambientPaused ? 'Play animations' : 'Pause animations'}
              >
                {ambientPaused ? <FiPlay size={13} /> : <FiPause size={13} />}
              </button>
            </div>

            <div className={`systems-stack ${ambientPaused ? 'paused' : ''}`}>
              <div className="systems-spine" aria-hidden="true">
                <span className="systems-spine-pulse" />
              </div>

              {systemLayers.map((layer, index) => {
                const isSelected = activeLayer === layer.id
                return (
                  <motion.button
                    type="button"
                    key={layer.id}
                    className={`system-node ${layer.accent} ${isSelected ? 'active' : ''}`}
                    onMouseEnter={() => setActiveLayer(layer.id)}
                    onFocus={() => setActiveLayer(layer.id)}
                    onClick={() => setActiveLayer(layer.id)}
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.3 + index * 0.08,
                      ease: [0.16, 1, 0.3, 1],
                    }}
                  >
                    <span className="system-node-icon">{layer.icon}</span>
                    <div className="system-node-copy">
                      <span className="system-node-title">{layer.title}</span>
                      <span className="system-node-detail">{layer.detail}</span>
                      <div className="system-node-tags">
                        {layer.stack.map(tag => (
                          <span key={tag} className="system-node-tag">{tag}</span>
                        ))}
                      </div>
                    </div>
                  </motion.button>
                )
              })}
            </div>
          </SpotlightCard>
        </motion.div>
      </motion.div>

      <motion.div
        className="container hero-metrics-wrap"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.55, delay: 0.48, ease: [0.16, 1, 0.3, 1] }}
      >
        <SpotlightCard className="hero-metrics-bar">
          <div className="hero-metric-item">
            <span className="metric-number">
              <CountUp to={400} suffix="+" />
            </span>
            <span className="metric-label">MSSQL Queries Tuned</span>
          </div>
          <div className="metric-divider" aria-hidden="true" />
          <div className="hero-metric-item">
            <span className="metric-number">min → ms</span>
            <span className="metric-label">Ledger Query Speedup</span>
          </div>
          <div className="metric-divider" aria-hidden="true" />
          <div className="hero-metric-item">
            <span className="metric-number">
              <CountUp to={10} suffix="+" delay={520} />
            </span>
            <span className="metric-label">Web &amp; Desktop Apps</span>
          </div>
          <div className="metric-divider" aria-hidden="true" />
          <div className="hero-metric-item">
            <span className="metric-number">
              <CountUp to={9.2} decimals={1} suffix=" / 10" delay={620} />
            </span>
            <span className="metric-label">MCA CGPA</span>
          </div>
        </SpotlightCard>
      </motion.div>
    </section>
  )
}
