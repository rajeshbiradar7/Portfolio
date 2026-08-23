/* eslint-disable no-unused-vars */
import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FiTerminal, FiX, FiMinimize2, FiMaximize2 } from 'react-icons/fi'
import confetti from 'canvas-confetti'
import './TerminalModal.css'

export default function TerminalModal({ isOpen, onClose, showToast }) {
  const [history, setHistory] = useState([
    { text: 'Rajesh Kumar SWE Terminal v2.5.0 [Google/Meta Tier]', type: 'system' },
    { text: 'Type "help" for available commands or "sudo hire" to initiate contact.', type: 'info' },
  ])
  const [input, setInput] = useState('')
  const [cmdHistory, setCmdHistory] = useState([])
  const [historyIndex, setHistoryIndex] = useState(-1)
  const terminalEndRef = useRef(null)
  const inputRef = useRef(null)

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen])

  useEffect(() => {
    terminalEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [history])

  const handleCommand = e => {
    if (e.key === 'Enter') {
      const rawCmd = input.trim()
      if (!rawCmd) return

      const newHistory = [...history, { text: `rajesh@swe-portfolio:~$ ${rawCmd}`, type: 'user' }]
      setCmdHistory(prev => [...prev, rawCmd])
      setHistoryIndex(-1)
      setInput('')

      const command = rawCmd.toLowerCase()

      switch (command) {
        case 'help':
          newHistory.push({
            text: `Available CLI Commands:
  - help        : Show this command list
  - about       : Brief engineering summary & education
  - skills      : Technical skills breakdown & DSA
  - projects    : High-impact system & ML projects
  - experience  : Full-stack & ML internships
  - metrics     : Quantified engineering highlights
  - cat resume  : Print résumé summary
  - contact     : Display contact links & phone
  - sudo hire   : Trigger hiring protocol 🎉
  - clear       : Clear terminal window`,
            type: 'output',
          })
          break

        case 'about':
          newHistory.push({
            text: `Rajesh Kumar — Software Engineer & Applied ML Developer
MCA Graduate @ BLDEA Engineering College (CGPA 9.2/10)
BCA Graduate @ Chetana College (86%)
Focus: Full-Stack Web Architecture, Distributed Systems & Machine Learning Pipelines.`,
            type: 'output',
          })
          break

        case 'skills':
          newHistory.push({
            text: `Technical Stack & Core Engineering:
  Languages    : Java, Python, C, C++, JavaScript, SQL
  ML & Data    : TensorFlow, Scikit-Learn, XGBoost, Pandas, NumPy
  Web & APIs   : React, Node.js, Express, RESTful APIs, HTML5/CSS3
  Databases    : MySQL, SQLite, PostgreSQL
  CS Core      : Data Structures & Algorithms, OS, DBMS, Computer Networks`,
            type: 'output',
          })
          break

        case 'projects':
          newHistory.push({
            text: `Selected Engineering Projects:
1. Clinical CBC Anemia Classifier (ML)
   - Built XGBoost/SVM model achieving 96.4% F1-score on CBC blood metrics.
2. Smart IoT Precision Irrigation System (Embedded C)
   - Closed-loop microcontroller sensor logic for automated water pump control.
3. Calculator, Weather App & Responsive Front-End Apps (JavaScript)
   - Async JSON APIs, dynamic DOM manipulation, and responsive design system.`,
            type: 'output',
          })
          break

        case 'experience':
          newHistory.push({
            text: `Professional Experience:
1. Full Stack Web Developer Intern @ The Learn Hub (Oct 2023 - Nov 2023)
   - Built responsive UI components with HTML/CSS/JS and Java SQL backends.
2. Python AI/ML Intern @ Technologics (Aug 2023 - Sep 2023)
   - Developed ML preprocessing pipelines with Pandas, Scikit-learn & TensorFlow.`,
            type: 'output',
          })
          break

        case 'metrics':
          newHistory.push({
            text: `Engineering Metrics:
  [✔] MCA CGPA         : 9.2 / 10.0
  [✔] ML Classifier    : 96.4% F1-score evaluation accuracy
  [✔] DSA Mastery      : 500+ algorithmic problems solved
  [✔] Work Experience  : 2 Technical Internships (Full Stack & ML)`,
            type: 'output',
          })
          break

        case 'cat resume':
          newHistory.push({
            text: `=== RAJESH KUMAR — RÉSUMÉ OVERVIEW ===
Degree     : Master of Computer Applications (MCA), 9.2 CGPA
Role       : Software Engineer / Full Stack / Machine Learning
Location   : Vijayapura, Karnataka, India
Email      : rajeshbiradar8@gmail.com
Phone      : +91 78928 91012
GitHub     : https://github.com/rajeshbiradar7
LinkedIn   : https://linkedin.com/in/rajeshbiradar`,
            type: 'output',
          })
          break

        case 'contact':
          newHistory.push({
            text: `Contact Info:
  Email    : rajeshbiradar8@gmail.com
  Phone    : +91 78928 91012
  LinkedIn : https://linkedin.com/in/rajeshbiradar
  GitHub   : https://github.com/rajeshbiradar7`,
            type: 'output',
          })
          break

        case 'sudo hire':
          confetti({
            particleCount: 120,
            spread: 70,
            origin: { y: 0.6 },
          })
          newHistory.push({
            text: `🚀 PERMISSION GRANTED! Initiating hiring flow...
Thank you for considering Rajesh for your engineering team!
Email: rajeshbiradar8@gmail.com | Phone: +91 78928 91012`,
            type: 'success',
          })
          showToast('Hiring protocol initiated! Confetti launched 🎉', 'success')
          break

        case 'clear':
          setHistory([])
          return

        default:
          newHistory.push({
            text: `zsh: command not found: ${rawCmd}. Type "help" for available commands.`,
            type: 'error',
          })
          break
      }

      setHistory(newHistory)
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (cmdHistory.length > 0 && historyIndex < cmdHistory.length - 1) {
        const nextIdx = historyIndex + 1
        setHistoryIndex(nextIdx)
        setInput(cmdHistory[cmdHistory.length - 1 - nextIdx])
      }
    } else if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (historyIndex > 0) {
        const nextIdx = historyIndex - 1
        setHistoryIndex(nextIdx)
        setInput(cmdHistory[cmdHistory.length - 1 - nextIdx])
      } else if (historyIndex === 0) {
        setHistoryIndex(-1)
        setInput('')
      }
    }
  }

  if (!isOpen) return null

  return (
    <AnimatePresence>
      <div className="terminal-backdrop" onClick={onClose}>
        <motion.div
          className="terminal-window"
          onClick={e => e.stopPropagation()}
          initial={{ opacity: 0, scale: 0.9, y: 30 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 30 }}
          transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="terminal-header">
            <div className="terminal-dots">
              <span className="dot dot-red" onClick={onClose} />
              <span className="dot dot-yellow" />
              <span className="dot dot-green" />
            </div>
            <div className="terminal-title">
              <FiTerminal size={14} />
              <span>rajesh@swe-portfolio: ~ (zsh)</span>
            </div>
            <button className="terminal-close" onClick={onClose} aria-label="Close terminal">
              <FiX size={16} />
            </button>
          </div>

          <div className="terminal-body" onClick={() => inputRef.current?.focus()}>
            {history.map((item, idx) => (
              <div key={idx} className={`terminal-line ${item.type}`}>
                <pre>{item.text}</pre>
              </div>
            ))}
            <div className="terminal-prompt-line">
              <span className="prompt-label">rajesh@swe-portfolio:~$</span>
              <input
                ref={inputRef}
                type="text"
                className="terminal-input"
                value={input}
                onChange={e => setInput(e.target.value)}
                onKeyDown={handleCommand}
                autoFocus
              />
            </div>
            <div ref={terminalEndRef} />
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  )
}
