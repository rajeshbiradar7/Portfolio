import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiAward, FiBookOpen, FiCheckCircle, FiCompass, FiShield, FiTrendingUp, FiDatabase } from 'react-icons/fi'
import SpotlightCard from './SpotlightCard'
import AnchorLink from './AnchorLink'
import RBLogo from './RBLogo'
import './About.css'

const fadeUp = (delay = 0) => ({
  initial: { y: 22, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.55, delay, ease: [0.16, 1, 0.3, 1] },
})

const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    school: 'BLDEA Engineering College',
    place: 'Vijayapura, Karnataka',
    period: '2022 – 2024',
    detail: 'CGPA: 9.2 / 10.0',
    badge: 'Post Graduation',
  },
  {
    degree: 'Bachelor of Computer Applications (BCA)',
    school: 'Chetana B.B.A and B.C.A College',
    place: 'Vijayapura, Karnataka',
    period: '2019 – 2022',
    detail: 'Percentage: 86.0%',
    badge: 'Under Graduation',
  },
]

const certifications = [
  { title: 'Cyber Security and Privacy', issuer: 'NPTEL' },
  { title: 'Privacy and Security in Online Social Media', issuer: 'VTU MOOCs' },
  { title: 'Java Full Stack With Web Development', issuer: 'The Learn Hub' },
  { title: 'Industrial Application of Python AI/ML', issuer: 'Technologics' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="about" className="about section" ref={ref}>
      <div className="container">
        <div className="section-header">
          <motion.span className="section-label" {...fadeUp()} animate={inView ? fadeUp().animate : {}}>
            About
          </motion.span>
          <motion.h2 className="section-title" {...fadeUp(0.06)} animate={inView ? fadeUp(0.06).animate : {}}>
            Built on Reliability, Speed &amp; Real Production Work
            <AnchorLink id="about" label="About" />
          </motion.h2>
          <motion.p className="section-subtitle" {...fadeUp(0.1)} animate={inView ? fadeUp(0.1).animate : {}}>
            From cooperative banking systems and high-speed SQL Server tuning to full-stack business ERPs.
          </motion.p>
        </div>

        <div className="about-grid">
          <motion.div
            className="about-text"
            {...fadeUp(0.16)}
            animate={inView ? fadeUp(0.16).animate : {}}
          >
            <p className="about-lead">
              I build software where accuracy, speed, and security actually matter — financial ledgers, regulatory reports, POS billing engines, and real-time operational tools.
            </p>
            <p>
              Currently working full-time as a <strong>Software Developer / Tester at C.TECH SERVICES</strong> (since Feb 2026), I work across the full lifecycle: designing React/TypeScript &amp; Express/FastAPI architectures, tuning 400+ MSSQL queries down from minutes to milliseconds, automating Windows workstation packaging, and running thorough functional, regression, SQL reconciliation, and bank UAT validation.
            </p>

            <div className="about-education">
              <h3 className="about-subheading">
                <FiBookOpen className="subheading-icon" /> Academic Qualifications
              </h3>
              <div className="education-cards">
                {education.map(ed => (
                  <SpotlightCard key={ed.degree} className="edu-card">
                    <div className="edu-header">
                      <span className="edu-badge">{ed.badge}</span>
                      <span className="edu-period">{ed.period}</span>
                    </div>
                    <h4 className="edu-degree">{ed.degree}</h4>
                    <span className="edu-school">{ed.school} — {ed.place}</span>
                    <span className="edu-score">{ed.detail}</span>
                  </SpotlightCard>
                ))}
              </div>
            </div>

            <div className="about-certs">
              <h3 className="about-subheading">
                <FiAward className="subheading-icon" /> Certifications
              </h3>
              <div className="cert-grid">
                {certifications.map(c => (
                  <SpotlightCard key={c.title} className="cert-card">
                    <FiShield className="cert-icon" />
                    <div>
                      <h4 className="cert-title">{c.title}</h4>
                      <span className="cert-issuer">{c.issuer}</span>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </motion.div>

          <motion.div
            className="about-visual-side"
            {...fadeUp(0.22)}
            animate={inView ? fadeUp(0.22).animate : {}}
          >
            <SpotlightCard className="visual-card" tilt>
              <div className="avatar-box">
                <RBLogo size="lg" />
                <span className="avatar-status">Developer / Tester</span>
              </div>
              <div className="visual-info">
                <h3 className="visual-name">Rajesh Kumar</h3>
                <span className="visual-location">C.TECH SERVICES · Vijayapura, KA</span>

                <div className="visual-highlights">
                  <div className="v-hl">
                    <FiDatabase className="v-icon" />
                    <span>400+ MSSQL Queries &amp; Index Tuning</span>
                  </div>
                  <div className="v-hl">
                    <FiCheckCircle className="v-icon" />
                    <span>Core Banking &amp; MIS Engineering</span>
                  </div>
                  <div className="v-hl">
                    <FiTrendingUp className="v-icon" />
                    <span>Full-Stack ERP &amp; POS Systems</span>
                  </div>
                  <div className="v-hl">
                    <FiCompass className="v-icon" />
                    <span>End-to-End QA, UAT &amp; Security</span>
                  </div>
                </div>
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
