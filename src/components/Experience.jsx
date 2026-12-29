import { useRef } from 'react'
import { motion, useInView, useScroll, useTransform } from 'framer-motion'
import { FiMapPin, FiCalendar } from 'react-icons/fi'
import SpotlightCard from './SpotlightCard'
import AnchorLink from './AnchorLink'
import './Experience.css'

const fadeUp = (delay = 0) => ({
  initial: { y: 24, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] },
})

const experiences = [
  {
    role: 'Software Developer / Tester',
    company: 'C.TECH SERVICES',
    location: 'Vijayapura, Karnataka',
    period: 'Feb 9, 2026 — Present',
    type: 'Full-Time',
    current: true,
    description: [
      'Engineered and maintained WebATBank, a modern Core Banking System (CBS) branch workstation built with React 19, TypeScript, Express, and MSSQL — featuring double-entry ledger transfers with sorted-lock concurrency control, idempotency keys, and BigInt paise precision.',
      'Developed and validated the Bank MIS Application (React, Vite, Express, MSSQL) supporting regulatory return preparation, GL reconciliation, early-warning NPA trend forecasting, WebAuthn/MFA device binding, remote health diagnostics, and DPAPI-protected Windows .exe packaging.',
      'Authored and tuned 400+ MSSQL queries and covering nonclustered indexes (INCLUDE columns, FILLFACTOR=90, SORT_IN_TEMPDB), slashing minute-long ledger and report queries down to milliseconds.',
      'Executed complete end-to-end QA across WebATBank and MIS: manual/functional, regression, API/smoke, concurrency stress testing, SQL data reconciliation, and UAT sign-offs with banks.',
      'Built native C# kiosk launcher and HMAC-SHA256 hardware node-lock licensing (workstation.lic) to block unauthorized copies and DevTools tampering across branch terminals.',
    ],
    tech: ['React 19', 'TypeScript', 'Node.js', 'Express 5', 'MSSQL', 'C# Launcher', 'WebAuthn/MFA', 'QA / UAT'],
  },
  {
    role: 'Full Stack Web Developer Intern',
    company: 'The Learn Hub',
    location: 'Vijayapura, Karnataka',
    period: 'Oct 2023 — Nov 2023',
    type: 'Internship',
    description: [
      'Built and deployed responsive front-end web pages using HTML5, CSS3, Bootstrap, and JavaScript.',
      'Integrated SQL databases for backend operations and implemented dynamic server-side features using Core and Advanced Java.',
    ],
    tech: ['Java', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'SQL'],
  },
  {
    role: 'Python AI/ML Intern',
    company: 'Technologics',
    location: 'Bengaluru, Karnataka',
    period: 'Aug 2023 — Sep 2023',
    type: 'Internship',
    description: [
      'Implemented data preprocessing pipelines and machine learning models using Python, Pandas, and Scikit-learn.',
      'Trained and evaluated classification models using TensorFlow across structured validation datasets.',
    ],
    tech: ['Python', 'TensorFlow', 'Scikit-Learn', 'Pandas', 'NumPy', 'Jupyter'],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const listRef = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const { scrollYProgress } = useScroll({
    target: listRef,
    offset: ['start 75%', 'end 65%'],
  })

  const spineScale = useTransform(scrollYProgress, [0, 1], [0, 1])

  return (
    <section id="experience" className="experience section" ref={ref}>
      <div className="container">
        <div className="section-header">
          <motion.span className="section-label" {...fadeUp()} animate={inView ? fadeUp().animate : {}}>
            Experience
          </motion.span>
          <motion.h2 className="section-title" {...fadeUp(0.06)} animate={inView ? fadeUp(0.06).animate : {}}>
            Work Experience
            <AnchorLink id="experience" label="Experience" />
          </motion.h2>
          <motion.p className="section-subtitle" {...fadeUp(0.1)} animate={inView ? fadeUp(0.1).animate : {}}>
            Full-time banking software engineering, SQL Server performance tuning, QA/UAT testing, and prior technical internships.
          </motion.p>
        </div>

        <div className="experience-timeline-wrap" ref={listRef}>
          <div className="timeline-track" aria-hidden="true">
            <motion.div className="timeline-progress" style={{ scaleY: spineScale }} />
          </div>

          <div className="experience-list">
            {experiences.map((exp, i) => (
              <motion.div
                key={exp.role + exp.company}
                className={`experience-card ${exp.current ? 'is-current' : ''}`}
                {...fadeUp(0.14 + i * 0.08)}
                animate={inView ? fadeUp(0.14 + i * 0.08).animate : {}}
              >
                <div className="exp-dot-col" aria-hidden="true">
                  <div className={`exp-dot ${exp.current ? 'current' : ''}`} />
                </div>

                <SpotlightCard className="exp-content">
                  <div className="exp-header">
                    <div>
                      <div className="exp-title-row">
                        <h3 className="exp-role">{exp.role}</h3>
                        {exp.current && <span className="exp-current-badge">Current</span>}
                      </div>
                      <div className="exp-meta-row">
                        <span className="exp-company">@ {exp.company}</span>
                        <span className="exp-type-badge">{exp.type}</span>
                        <span className="exp-location">
                          <FiMapPin size={12} /> {exp.location}
                        </span>
                      </div>
                    </div>
                    <span className="exp-period">
                      <FiCalendar size={13} /> {exp.period}
                    </span>
                  </div>

                  <ul className="exp-details">
                    {exp.description.map((item, j) => (
                      <li key={j}>{item}</li>
                    ))}
                  </ul>

                  <div className="exp-tech">
                    {exp.tech.map(t => (
                      <span key={t} className="exp-tag">{t}</span>
                    ))}
                  </div>
                </SpotlightCard>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
