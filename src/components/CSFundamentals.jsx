/* eslint-disable no-unused-vars */
import { useRef, useState } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiCpu, FiGitBranch, FiDatabase, FiServer, FiCheckCircle } from 'react-icons/fi'
import './CSFundamentals.css'

const fadeUp = (delay = 0) => ({
  initial: { y: 30, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
})

const csDomains = [
  {
    icon: <FiGitBranch size={24} />,
    title: 'Data Structures & Algorithms',
    stats: '500+ Solved · O(1) to O(N log N) Optimization',
    description: 'Disciplined approach to memory efficiency and computational complexity.',
    skills: [
      { name: 'Arrays & Dynamic Strings', complexity: 'O(1) Access' },
      { name: 'Hash Maps & Sets', complexity: 'O(1) Avg Search' },
      { name: 'Binary Search & Two Pointers', complexity: 'O(log N)' },
      { name: 'Trees & Graph Traversal (DFS/BFS)', complexity: 'O(V + E)' },
      { name: 'Dynamic Programming & Recursion', complexity: 'Optimal Substructure' },
      { name: 'Heaps & Priority Queues', complexity: 'O(log N) Insert/Pop' },
    ],
  },
  {
    icon: <FiDatabase size={24} />,
    title: 'Database & Data Systems',
    stats: 'Relational Schemas · SQL Query Tuning',
    description: 'Schema normalization, indexing, transaction ACID properties, and relational design.',
    skills: [
      { name: 'MySQL & SQLite Design', complexity: 'ACID Compliant' },
      { name: 'B-Tree & Hash Indexing', complexity: 'O(log N) Lookup' },
      { name: 'Complex Joins & Aggregations', complexity: 'Query Optimization' },
      { name: 'ORMs & Raw SQL Execution', complexity: 'Parameterized Queries' },
    ],
  },
  {
    icon: <FiServer size={24} />,
    title: 'System Architecture & APIs',
    stats: 'RESTful Protocols · Clean Architecture',
    description: 'Modular design, client-server separation, status code conventions, and API hygiene.',
    skills: [
      { name: 'RESTful API Endpoint Design', complexity: 'JSON / HTTP Specs' },
      { name: 'State Management & Async Data', complexity: 'Non-blocking I/O' },
      { name: 'MVC & Layered System Pattern', complexity: 'Separation of Concerns' },
      { name: 'Version Control (Git/GitHub)', complexity: 'Branch & PR Workflows' },
    ],
  },
  {
    icon: <FiCpu size={24} />,
    title: 'OS & Low-Level Fundamentals',
    stats: 'Memory Management · Hardware Interfacing',
    description: 'Understanding execution stack, heap allocation, threads vs processes, and low-level C logic.',
    skills: [
      { name: 'Process & Thread Management', complexity: 'Concurrency Basics' },
      { name: 'Memory Allocation (Pointers/Stack/Heap)', complexity: 'Resource Control' },
      { name: 'Embedded C & Hardware Registers', complexity: 'Interrupt Handling' },
      { name: 'SOLID Code Principles & Testing', complexity: 'Maintainable CS' },
    ],
  },
]

export default function CSFundamentals() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })
  const [activeTab, setActiveTab] = useState(0)

  return (
    <section id="cs-fundamentals" className="cs-fundamentals section" ref={ref}>
      <div className="container">
        <div className="section-header">
          <motion.span className="section-label" {...fadeUp()} animate={inView ? fadeUp().animate : {}}>
            03. Core CS Engineering
          </motion.span>
          <motion.h2 className="section-title" {...fadeUp(0.1)} animate={inView ? fadeUp(0.1).animate : {}}>
            CS Fundamentals & Algorithmic Depth
          </motion.h2>
          <motion.p className="section-subtitle" {...fadeUp(0.12)} animate={inView ? fadeUp(0.12).animate : {}}>
            A solid grounding in Computer Science theory, data structures, space-time complexity analysis,
            and software system architecture.
          </motion.p>
        </div>

        {/* Tab Navigation */}
        <div className="cs-tabs-nav">
          {csDomains.map((domain, idx) => (
            <button
              key={domain.title}
              className={`cs-tab-btn ${activeTab === idx ? 'active' : ''}`}
              onClick={() => setActiveTab(idx)}
            >
              {domain.icon}
              <span>{domain.title}</span>
            </button>
          ))}
        </div>

        {/* Active Domain Spotlight Card */}
        <motion.div
          className="cs-spotlight-card"
          key={activeTab}
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3 }}
        >
          <div className="cs-spotlight-header">
            <div className="cs-spotlight-icon-box">
              {csDomains[activeTab].icon}
            </div>
            <div>
              <h3 className="cs-spotlight-title">{csDomains[activeTab].title}</h3>
              <span className="cs-spotlight-stats">{csDomains[activeTab].stats}</span>
            </div>
          </div>

          <p className="cs-spotlight-desc">{csDomains[activeTab].description}</p>

          <div className="cs-skills-grid">
            {csDomains[activeTab].skills.map(s => (
              <div key={s.name} className="cs-skill-item">
                <FiCheckCircle className="cs-check" />
                <div className="cs-skill-info">
                  <span className="cs-skill-name">{s.name}</span>
                  <span className="cs-skill-badge">{s.complexity}</span>
                </div>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}
