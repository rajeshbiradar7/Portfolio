/* eslint-disable no-unused-vars */
import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { DiJava, DiVisualstudio } from 'react-icons/di'
import {
  SiPython,
  SiJavascript,
  SiC,
  SiCplusplus,
  SiMysql,
  SiSqlite,
  SiPandas,
  SiNumpy,
  SiPlotly,
  SiTensorflow,
  SiScikitlearn,
  SiBootstrap,
  SiSpyderide,
  SiJupyter,
  SiEclipseide,
  SiGit,
  SiGithub,
  SiReact,
  SiNodedotjs,
} from 'react-icons/si'
import { FiCode, FiCpu, FiDatabase, FiTool, FiCheckCircle } from 'react-icons/fi'
import './Skills.css'

const fadeUp = (delay = 0) => ({
  initial: { y: 30, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
})

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="skills" className="skills section" ref={ref}>
      <div className="container">
        <div className="section-header">
          <motion.span className="section-label" {...fadeUp()} animate={inView ? fadeUp().animate : {}}>
            02. Technical Architecture
          </motion.span>
          <motion.h2 className="section-title" {...fadeUp(0.1)} animate={inView ? fadeUp(0.1).animate : {}}>
            Bento Grid Skills & Stack Matrix
          </motion.h2>
          <motion.p className="section-subtitle" {...fadeUp(0.15)} animate={inView ? fadeUp(0.15).animate : {}}>
            Languages, frameworks, database systems, and devops tooling used to construct production-ready code.
          </motion.p>
        </div>

        {/* Bento Grid */}
        <div className="bento-grid">
          {/* Card 1: Core Languages (Large Card) */}
          <motion.div
            className="bento-card bento-lg"
            {...fadeUp(0.2)}
            animate={inView ? fadeUp(0.2).animate : {}}
          >
            <div className="bento-header">
              <FiCode className="bento-icon" />
              <div>
                <h3 className="bento-title">Core Programming Languages</h3>
                <span className="bento-tag">Strong CS Foundation</span>
              </div>
            </div>
            <p className="bento-desc">
              Strong typing in Java/C++, rapid algorithmic prototyping in Python, and async event-driven execution in JavaScript.
            </p>
            <div className="bento-skills-list">
              {[
                { name: 'Python', icon: <SiPython />, level: 'Advanced / ML' },
                { name: 'Java', icon: <DiJava />, level: 'OOP / Enterprise' },
                { name: 'C / C++', icon: <SiCplusplus />, level: 'Low-Level / DSA' },
                { name: 'JavaScript', icon: <SiJavascript />, level: 'Full Stack Web' },
                { name: 'SQL', icon: <SiMysql />, level: 'Relational Schemas' },
              ].map(s => (
                <div key={s.name} className="bento-skill-pill">
                  <span className="pill-icon">{s.icon}</span>
                  <span className="pill-name">{s.name}</span>
                  <span className="pill-level">{s.level}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 2: ML & Data Science (Medium Card) */}
          <motion.div
            className="bento-card bento-md"
            {...fadeUp(0.28)}
            animate={inView ? fadeUp(0.28).animate : {}}
          >
            <div className="bento-header">
              <FiCpu className="bento-icon" />
              <div>
                <h3 className="bento-title">Applied ML & Data Engineering</h3>
                <span className="bento-tag">Statistical Models</span>
              </div>
            </div>
            <div className="bento-skills-flex">
              {[
                { name: 'TensorFlow', icon: <SiTensorflow /> },
                { name: 'Scikit-learn', icon: <SiScikitlearn /> },
                { name: 'XGBoost', icon: <SiScikitlearn /> },
                { name: 'Pandas', icon: <SiPandas /> },
                { name: 'NumPy', icon: <SiNumpy /> },
                { name: 'Matplotlib', icon: <SiPlotly /> },
              ].map(s => (
                <div key={s.name} className="skill-chip">
                  <span className="skill-icon">{s.icon}</span>
                  <span className="skill-name">{s.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 3: Enterprise Databases */}
          <motion.div
            className="bento-card bento-sm"
            {...fadeUp(0.35)}
            animate={inView ? fadeUp(0.35).animate : {}}
          >
            <div className="bento-header">
              <FiDatabase className="bento-icon" />
              <div>
                <h3 className="bento-title">Databases & Persistence</h3>
                <span className="bento-tag">ACID Transactions</span>
              </div>
            </div>
            <div className="bento-skills-flex">
              {[
                { name: 'MySQL', icon: <SiMysql /> },
                { name: 'SQLite', icon: <SiSqlite /> },
              ].map(s => (
                <div key={s.name} className="skill-chip">
                  <span className="skill-icon">{s.icon}</span>
                  <span className="skill-name">{s.name}</span>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Card 4: Tooling & Workflow */}
          <motion.div
            className="bento-card bento-md"
            {...fadeUp(0.42)}
            animate={inView ? fadeUp(0.42).animate : {}}
          >
            <div className="bento-header">
              <FiTool className="bento-icon" />
              <div>
                <h3 className="bento-title">DevOps, Tooling & IDEs</h3>
                <span className="bento-tag">CI/CD & Versioning</span>
              </div>
            </div>
            <div className="bento-skills-flex">
              {[
                { name: 'Git & GitHub', icon: <SiGithub /> },
                { name: 'VS Code', icon: <DiVisualstudio /> },
                { name: 'Spyder IDE', icon: <SiSpyderide /> },
                { name: 'Jupyter', icon: <SiJupyter /> },
                { name: 'Eclipse', icon: <SiEclipseide /> },
              ].map(s => (
                <div key={s.name} className="skill-chip">
                  <span className="skill-icon">{s.icon}</span>
                  <span className="skill-name">{s.name}</span>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
