import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { DiJava } from 'react-icons/di'
import {
  SiPython,
  SiJavascript,
  SiTypescript,
  SiCplusplus,
  SiMysql,
  SiSqlite,
  SiPandas,
  SiNumpy,
  SiTensorflow,
  SiScikitlearn,
  SiGithub,
  SiReact,
  SiNextdotjs,
  SiNodedotjs,
  SiExpress,
  SiFastapi,
  SiTailwindcss,
  SiElectron,
  SiPrisma,
  SiDocker,
} from 'react-icons/si'
import { FiCode, FiCpu, FiDatabase, FiTool, FiLayers, FiShield } from 'react-icons/fi'
import SpotlightCard from './SpotlightCard'
import AnchorLink from './AnchorLink'
import './Skills.css'

const fadeUp = (delay = 0) => ({
  initial: { y: 22, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.52, delay, ease: [0.16, 1, 0.3, 1] },
})

export default function Skills() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section id="skills" className="skills section" ref={ref}>
      <div className="container">
        <div className="section-header">
          <motion.span className="section-label" {...fadeUp()} animate={inView ? fadeUp().animate : {}}>
            Technical Skills
          </motion.span>
          <motion.h2 className="section-title" {...fadeUp(0.06)} animate={inView ? fadeUp(0.06).animate : {}}>
            Skills &amp; Stack
            <AnchorLink id="skills" label="Skills" />
          </motion.h2>
          <motion.p className="section-subtitle" {...fadeUp(0.1)} animate={inView ? fadeUp(0.1).animate : {}}>
            Technologies used across banking software, ERPs, desktop apps, and ML projects.
          </motion.p>
        </div>

        <div className="bento-grid">
          <motion.div className="bento-span bento-lg" {...fadeUp(0.14)} animate={inView ? fadeUp(0.14).animate : {}}>
            <SpotlightCard className="bento-card">
              <div className="bento-header">
                <span className="bento-icon"><FiCode size={20} /></span>
                <h3 className="bento-title">Core Programming Languages</h3>
              </div>
              <p className="bento-desc">
                Production TypeScript &amp; JavaScript across full-stack apps, high-speed T-SQL in MSSQL, Python for APIs &amp; ML, plus Java/C/C++/C# foundations.
              </p>
              <div className="bento-skills-list">
                {[
                  { name: 'TypeScript', icon: <SiTypescript />, level: 'Full-Stack / APIs' },
                  { name: 'JavaScript (ES6+)', icon: <SiJavascript />, level: 'Web & Node.js' },
                  { name: 'SQL / T-SQL', icon: <FiDatabase />, level: 'MSSQL Tuning' },
                  { name: 'Python', icon: <SiPython />, level: 'FastAPI & ML' },
                  { name: 'Java', icon: <DiJava />, level: 'OOP & Backend' },
                  { name: 'C / C++ / C#', icon: <SiCplusplus />, level: 'Launcher & DSA' },
                ].map(s => (
                  <div key={s.name} className="bento-skill-pill">
                    <span className="pill-icon">{s.icon}</span>
                    <span className="pill-name">{s.name}</span>
                    <span className="pill-level">{s.level}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div className="bento-span bento-sm" {...fadeUp(0.18)} animate={inView ? fadeUp(0.18).animate : {}}>
            <SpotlightCard className="bento-card">
              <div className="bento-header">
                <span className="bento-icon"><FiCpu size={20} /></span>
                <h3 className="bento-title">Data &amp; ML</h3>
              </div>
              <div className="bento-skills-flex">
                {[
                  { name: 'Pandas', icon: <SiPandas /> },
                  { name: 'NumPy', icon: <SiNumpy /> },
                  { name: 'Scikit-learn', icon: <SiScikitlearn /> },
                  { name: 'TensorFlow', icon: <SiTensorflow /> },
                  { name: 'XGBoost', icon: <FiCpu /> },
                ].map(s => (
                  <div key={s.name} className="skill-chip">
                    <span className="skill-icon">{s.icon}</span>
                    <span className="skill-name">{s.name}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div className="bento-span bento-md" {...fadeUp(0.22)} animate={inView ? fadeUp(0.22).animate : {}}>
            <SpotlightCard className="bento-card">
              <div className="bento-header">
                <span className="bento-icon"><FiDatabase size={20} /></span>
                <h3 className="bento-title">Databases &amp; Query Tuning</h3>
              </div>
              <div className="bento-skills-flex">
                {[
                  { name: 'MSSQL / SSMS', icon: <FiDatabase /> },
                  { name: 'Covering Indexes', icon: <FiDatabase /> },
                  { name: 'Prisma ORM', icon: <SiPrisma /> },
                  { name: 'SQLAlchemy', icon: <SiPython /> },
                  { name: 'MySQL', icon: <SiMysql /> },
                  { name: 'SQLite', icon: <SiSqlite /> },
                ].map(s => (
                  <div key={s.name} className="skill-chip">
                    <span className="skill-icon">{s.icon}</span>
                    <span className="skill-name">{s.name}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div className="bento-span bento-md" {...fadeUp(0.26)} animate={inView ? fadeUp(0.26).animate : {}}>
            <SpotlightCard className="bento-card">
              <div className="bento-header">
                <span className="bento-icon"><FiLayers size={20} /></span>
                <h3 className="bento-title">Frontend &amp; Desktop</h3>
              </div>
              <div className="bento-skills-flex">
                {[
                  { name: 'React 19', icon: <SiReact /> },
                  { name: 'Next.js 14/15', icon: <SiNextdotjs /> },
                  { name: 'Tailwind CSS', icon: <SiTailwindcss /> },
                  { name: 'Electron', icon: <SiElectron /> },
                  { name: 'Vite', icon: <FiLayers /> },
                  { name: 'WebSockets', icon: <FiLayers /> },
                ].map(s => (
                  <div key={s.name} className="skill-chip">
                    <span className="skill-icon">{s.icon}</span>
                    <span className="skill-name">{s.name}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div className="bento-span bento-md" {...fadeUp(0.3)} animate={inView ? fadeUp(0.3).animate : {}}>
            <SpotlightCard className="bento-card">
              <div className="bento-header">
                <span className="bento-icon"><FiShield size={20} /></span>
                <h3 className="bento-title">Backend, APIs &amp; Security</h3>
              </div>
              <div className="bento-skills-flex">
                {[
                  { name: 'Node.js', icon: <SiNodedotjs /> },
                  { name: 'Express 5', icon: <SiExpress /> },
                  { name: 'FastAPI', icon: <SiFastapi /> },
                  { name: 'OpenAPI 3.0', icon: <FiShield /> },
                  { name: 'WebAuthn / MFA', icon: <FiShield /> },
                  { name: 'JWT / TOTP 2FA', icon: <FiShield /> },
                ].map(s => (
                  <div key={s.name} className="skill-chip">
                    <span className="skill-icon">{s.icon}</span>
                    <span className="skill-name">{s.name}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>

          <motion.div className="bento-span bento-md" {...fadeUp(0.34)} animate={inView ? fadeUp(0.34).animate : {}}>
            <SpotlightCard className="bento-card">
              <div className="bento-header">
                <span className="bento-icon"><FiTool size={20} /></span>
                <h3 className="bento-title">QA, Testing &amp; DevOps</h3>
              </div>
              <div className="bento-skills-flex">
                {[
                  { name: 'Functional & UAT', icon: <FiTool /> },
                  { name: 'SQL Reconciliation', icon: <FiDatabase /> },
                  { name: 'pytest & Node Test', icon: <FiTool /> },
                  { name: 'Git & GitHub', icon: <SiGithub /> },
                  { name: 'Docker', icon: <SiDocker /> },
                  { name: 'PM2 & CI/CD', icon: <FiTool /> },
                ].map(s => (
                  <div key={s.name} className="skill-chip">
                    <span className="skill-icon">{s.icon}</span>
                    <span className="skill-name">{s.name}</span>
                  </div>
                ))}
              </div>
            </SpotlightCard>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
