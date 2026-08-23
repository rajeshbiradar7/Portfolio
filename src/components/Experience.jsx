/* eslint-disable no-unused-vars */
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiBriefcase, FiMapPin, FiCalendar, FiCheckCircle } from 'react-icons/fi'
import './Experience.css'

const fadeUp = (delay = 0) => ({
  initial: { y: 30, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
})

const experiences = [
  {
    role: 'Full Stack Web Developer Intern',
    company: 'The Learn Hub',
    location: 'Vijayapura, Karnataka',
    period: 'Oct 2023 — Nov 2023',
    type: 'Internship',
    description: [
      'Architected and delivered 10+ responsive front-end web pages using HTML5, CSS3, Bootstrap, and JavaScript ES6+ — maintaining clean component structure.',
      'Developed server-side API integration workflows in Core & Advanced Java connected to MySQL databases for structured data manipulation.',
      'Optimized SQL relational queries and schema operations, improving page load efficiency across cross-browser environments.',
    ],
    highlights: ['10+ Web Pages Shipped', 'Java & SQL Backend Integration', 'Responsive Design'],
    tech: ['Java', 'JavaScript', 'HTML5', 'CSS3', 'Bootstrap', 'MySQL', 'SQL'],
  },
  {
    role: 'Python AI/ML Intern',
    company: 'Technologics',
    location: 'Bengaluru, Karnataka',
    period: 'Aug 2023 — Sep 2023',
    type: 'Internship',
    description: [
      'Engineered automated data preprocessing and feature scaling pipelines in Python, Pandas, and Scikit-learn for high-dimensional datasets.',
      'Trained and validated deep neural network classification models in TensorFlow, achieving robust generalization metrics across validation split.',
      'Documented reproducible Jupyter analysis work and feature selection experiments for team model deployment.',
    ],
    highlights: ['Preprocessing Pipeline Automation', 'TensorFlow Deep Learning', 'Scikit-Learn Evaluation'],
    tech: ['Python', 'TensorFlow', 'Scikit-Learn', 'Pandas', 'NumPy', 'Jupyter'],
  },
]

export default function Experience() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="experience" className="experience section" ref={ref}>
      <div className="container">
        <div className="section-header">
          <motion.span className="section-label" {...fadeUp()} animate={inView ? fadeUp().animate : {}}>
            04. Professional Timeline
          </motion.span>
          <motion.h2 className="section-title" {...fadeUp(0.1)} animate={inView ? fadeUp(0.1).animate : {}}>
            Engineering Experience
          </motion.h2>
          <motion.p className="section-subtitle" {...fadeUp(0.12)} animate={inView ? fadeUp(0.12).animate : {}}>
            Internships focused on web architecture, backend APIs, data pipelines, and machine learning models.
          </motion.p>
        </div>

        <div className="experience-list">
          {experiences.map((exp, i) => (
            <motion.div
              key={exp.role + exp.company}
              className="experience-card"
              {...fadeUp(0.2 + i * 0.1)}
              animate={inView ? fadeUp(0.2 + i * 0.1).animate : {}}
            >
              <div className="exp-timeline">
                <div className="exp-dot" />
                {i < experiences.length - 1 && <div className="exp-line" />}
              </div>

              <div className="exp-content">
                <div className="exp-header">
                  <div>
                    <h3 className="exp-role">{exp.role}</h3>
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

                {/* Highlights Pill Row */}
                <div className="exp-highlights-row">
                  {exp.highlights.map((hl, j) => (
                    <span key={j} className="exp-hl-pill">
                      <FiCheckCircle size={12} /> {hl}
                    </span>
                  ))}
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
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
