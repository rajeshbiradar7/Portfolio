/* eslint-disable no-unused-vars */
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiAward, FiBookOpen, FiCheckCircle, FiCompass, FiShield, FiTrendingUp } from 'react-icons/fi'
import './About.css'

const fadeUp = (delay = 0) => ({
  initial: { y: 30, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
})

const education = [
  {
    degree: 'Master of Computer Applications (MCA)',
    school: 'BLDEA Engineering College',
    place: 'Vijayapura, Karnataka',
    period: '2023 – 2024',
    detail: 'CGPA: 9.2 / 10.0 (Distinction)',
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
  { title: 'Cyber Security and Privacy', issuer: 'NPTEL (IIT Standard)' },
  { title: 'Privacy and Security in Online Social Media', issuer: 'VTU Moocs' },
  { title: 'Java Full Stack With Web Development', issuer: 'The Learn Hub' },
  { title: 'Industrial Application Of Python AI ML', issuer: 'Technologics' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="about" className="about section" ref={ref}>
      <div className="container">
        <div className="section-header">
          <motion.span className="section-label" {...fadeUp()} animate={inView ? fadeUp().animate : {}}>
            01. Background & Credentials
          </motion.span>
          <motion.h2 className="section-title" {...fadeUp(0.1)} animate={inView ? fadeUp(0.1).animate : {}}>
            About & Academic Engineering
          </motion.h2>
          <motion.p className="section-subtitle" {...fadeUp(0.12)} animate={inView ? fadeUp(0.12).animate : {}}>
            Computer science fundamentals, software engineering methodology, and continuous learning.
          </motion.p>
        </div>

        <div className="about-grid">
          <motion.div
            className="about-text"
            {...fadeUp(0.2)}
            animate={inView ? fadeUp(0.2).animate : {}}
          >
            <p className="about-lead">
              I approach software engineering with a systems mindset: define exact specifications, break complex problems into decoupled components, and write maintainable, tested code.
            </p>
            <p>
              My expertise spans the modern stack — from building responsive React interfaces and Java/Node REST microservices to designing statistical ML pipelines in Python. I place high emphasis on data structures, Big-O algorithm efficiency, database normalization, and secure networking.
            </p>

            {/* Education Highlight Cards */}
            <div className="about-education">
              <h3 className="about-subheading">
                <FiBookOpen className="subheading-icon" /> Academic Qualifications
              </h3>
              <div className="education-cards">
                {education.map(ed => (
                  <div key={ed.degree} className="edu-card">
                    <div className="edu-header">
                      <span className="edu-badge">{ed.badge}</span>
                      <span className="edu-period">{ed.period}</span>
                    </div>
                    <h4 className="edu-degree">{ed.degree}</h4>
                    <span className="edu-school">{ed.school} — {ed.place}</span>
                    <span className="edu-score">{ed.detail}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Industry Certifications */}
            <div className="about-certs">
              <h3 className="about-subheading">
                <FiAward className="subheading-icon" /> Credentials & Certifications
              </h3>
              <div className="cert-grid">
                {certifications.map(c => (
                  <div key={c.title} className="cert-card">
                    <FiShield className="cert-icon" />
                    <div>
                      <h4 className="cert-title">{c.title}</h4>
                      <span className="cert-issuer">{c.issuer}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Right Visual Card */}
          <motion.div
            className="about-visual-side"
            {...fadeUp(0.3)}
            animate={inView ? fadeUp(0.3).animate : {}}
          >
            <div className="visual-card">
              <div className="avatar-box">
                <span className="avatar-initials">RB</span>
                <span className="avatar-status">Software Engineer</span>
              </div>
              <div className="visual-info">
                <h3 className="visual-name">Rajesh Kumar</h3>
                <span className="visual-location">Vijayapura, Karnataka, India</span>

                <div className="visual-highlights">
                  <div className="v-hl">
                    <FiCheckCircle className="v-icon" />
                    <span>Focus on Clean Code &amp; Principles</span>
                  </div>
                  <div className="v-hl">
                    <FiTrendingUp className="v-icon" />
                    <span>Applied ML &amp; Statistical Models</span>
                  </div>
                  <div className="v-hl">
                    <FiCompass className="v-icon" />
                    <span>Algorithms &amp; Data Structures</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
