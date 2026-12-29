import { useState, useRef } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'
import {
  FiZap,
  FiShield,
  FiDatabase,
  FiCheckCircle,
  FiAlertTriangle,
  FiCopy,
  FiCheck,
  FiArrowRight,
} from 'react-icons/fi'
import SpotlightCard from './SpotlightCard'
import AnchorLink from './AnchorLink'
import './PerformanceLab.css'

const tabs = [
  {
    id: 'indexing',
    label: 'MSSQL Index Tuning',
    icon: <FiDatabase size={16} />,
    title: 'Replacing Full Table Scans with Covering Indexes',
    summary:
      'Replaced unindexed scans on high-volume banking ledger tables with composite covering nonclustered indexes using INCLUDE columns, FILLFACTOR=90, and SORT_IN_TEMPDB.',
    flow: [
      {
        label: 'Ledger Query',
        meta: 'Account + Period',
        detail: 'Filters by account_no, gl_code, and date range ordered descending by txn_date & voucher_no.',
      },
      {
        label: 'B-Tree Seek',
        meta: 'Key Columns',
        detail: 'Jumps directly to matching rows in the nonclustered index instead of scanning years of ledger pages.',
      },
      {
        label: 'INCLUDE Leaf',
        meta: '0 Key Lookups',
        detail: 'Reads balance, branch_code, amount, and cr_dr_flag right from the index leaf without touching the base table.',
      },
      {
        label: 'Branch Result',
        meta: 'min → ms',
        detail: 'Returns sorted ledger pages cleanly while FILLFACTOR=90 leaves headroom for ongoing branch inserts.',
      },
    ],
    problem: {
      heading: 'Before (Problem)',
      points: [
        'Full table scans over multi-year ledger rows for balance and period queries',
        'Heavy key lookups causing excessive logical I/O and tempdb pressure',
        'Blocking contention during concurrent branch report generation',
      ],
    },
    solution: {
      heading: 'After (Solution)',
      points: [
        'Direct B-Tree seek on (account_no, gl_code, txn_date DESC, voucher_no DESC)',
        'Eliminated key lookups via INCLUDE (amount, balance, branch_code, entry_type)',
        'FILLFACTOR = 90 keeps headroom for ongoing branch inserts',
      ],
    },
    snippetLabel: 'covering_index.sql',
    code: `CREATE NONCLUSTERED INDEX [IX_LEDGER_account_balance]
ON [dbo].[ledger_transactions] (
    [account_no], [gl_code], [txn_date] DESC, [voucher_no] DESC
)
INCLUDE (
    [balance], [branch_code], [amount], [cr_dr_flag]
)
WITH (FILLFACTOR = 90, SORT_IN_TEMPDB = ON);`,
  },
  {
    id: 'concurrency',
    label: 'Double-Entry Locking',
    icon: <FiZap size={16} />,
    title: 'Deadlock-Free Transfers & Exact Integer Math',
    summary:
      'Prevented deadlocks and rounding bugs in WebATBank transfers using sorted account row locking, idempotency keys, and BigInt paise arithmetic instead of floating-point numbers.',
    flow: [
      {
        label: 'Sort Accounts',
        meta: 'Deterministic Order',
        detail: 'Lexicographically sorts unique account numbers so A→B and B→A acquire locks in identical order.',
      },
      {
        label: 'Row Locks',
        meta: 'UPDLOCK · HOLDLOCK',
        detail: 'Serializes access per account row inside the transaction window to stop concurrent race conditions.',
      },
      {
        label: 'Idempotency',
        meta: 'Retry Safe',
        detail: 'Rejects duplicate voucher keys when flaky branch links retry a transfer request.',
      },
      {
        label: 'BigInt Commit',
        meta: 'Debit === Credit',
        detail: 'Verifies balanced journal legs in exact integer paise before committing to MSSQL.',
      },
    ],
    problem: {
      heading: 'Before (Risk)',
      points: [
        'Simultaneous A→B and B→A transfers acquire row locks in opposite orders',
        'IEEE-754 floating point introduces sub-paise rounding drift',
        'Network retries risk double-posting financial vouchers',
      ],
    },
    solution: {
      heading: 'After (Solution)',
      points: [
        'Account locks sorted lexicographically before every transaction leg',
        'All monetary calculations executed in integer BigInt paise units',
        'Unique idempotency keys allow safe retries across unstable branch links',
      ],
    },
    snippetLabel: 'sorted_lock_transfer.ts',
    code: `const orderedAccounts = [...new Set(legs.map(l => l.accountNo))].sort();
await tx.acquireRowLocks(orderedAccounts, 'UPDLOCK, HOLDLOCK');
await tx.assertIdempotencyKey(request.idempotencyKey);

const debitSum = legs.filter(l => l.type === 'DEBIT').reduce((s, l) => s + l.paise, 0n);
const creditSum = legs.filter(l => l.type === 'CREDIT').reduce((s, l) => s + l.paise, 0n);
if (debitSum !== creditSum) throw new Error('UNBALANCED_JOURNAL');`,
  },
  {
    id: 'security',
    label: 'Workstation Security',
    icon: <FiShield size={16} />,
    title: 'Hardware Node-Lock, MFA & DPAPI Settings',
    summary:
      'Hardened desktop and browser banking workstations against unauthorized copying, credential leaks, and DevTools tampering — with no plaintext secrets inside packaged builds.',
    flow: [
      {
        label: 'Hardware ID',
        meta: 'SHA-256 Hash',
        detail: 'Reads CPU, motherboard, disk serial, and UUID registers to fingerprint the approved branch PC.',
      },
      {
        label: 'License Gate',
        meta: 'HMAC-SHA256',
        detail: 'Validates workstation.lic before booting the local API; exits immediately on mismatch.',
      },
      {
        label: 'DPAPI Vault',
        meta: 'OS-Sealed Config',
        detail: 'Loads MSSQL credentials encrypted per Windows machine instead of plaintext .env files.',
      },
      {
        label: 'WebAuthn MFA',
        meta: 'Device Bound',
        detail: 'Enforces hardware-backed multi-factor authentication on board and admin sessions.',
      },
    ],
    problem: {
      heading: 'Before (Exposure)',
      points: [
        'Packaged .env files expose database credentials inside client folders',
        'Software copies can run freely on unauthorized external machines',
        'Single-factor password login vulnerable on shared branch terminals',
      ],
    },
    solution: {
      heading: 'After (Solution)',
      points: [
        'SHA-256 hardware fingerprint + HMAC-SHA256 license check at startup',
        'DPAPI-encrypted per-machine config + WebAuthn/MFA device binding',
        'Compiled C# kiosk launcher disables DevTools and hides source maps',
      ],
    },
    snippetLabel: 'license_verify_flow.txt',
    code: `1. Read hardware identifiers (CPU ID, Board Serial, Disk Serial, UUID)
2. Compute salted SHA-256 identity token -> workstation ID
3. Verify workstation.lic signature via HMAC-SHA256 before booting API
4. Load MSSQL credentials from Windows DPAPI store (SYSTEM / Admins only)
5. Enforce WebAuthn / MFA device binding on board & admin sessions`,
  },
]

export default function PerformanceLab() {
  const [activeId, setActiveId] = useState('indexing')
  const [activeStepMap, setActiveStepMap] = useState({})
  const [copiedId, setCopiedId] = useState(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const active = tabs.find(t => t.id === activeId) || tabs[0]
  const activeStepIdx = activeStepMap[active.id] ?? 0
  const activeStep = active.flow[activeStepIdx] || active.flow[0]

  const handleCopy = () => {
    navigator.clipboard.writeText(active.code)
    setCopiedId(active.id)
    setTimeout(() => setCopiedId(prev => (prev === active.id ? null : prev)), 2000)
  }

  return (
    <section id="performance-lab" className="perf-lab section" ref={ref}>
      <div className="container">
        <div className="section-header">
          <motion.span
            className="section-label"
            initial={{ y: 20, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.48 }}
          >
            SQL &amp; Architecture
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ y: 20, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.48, delay: 0.06 }}
          >
            Engineering Patterns from Production
            <AnchorLink id="performance-lab" label="SQL and Architecture" />
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ y: 20, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.48, delay: 0.1 }}
          >
            Real indexing, concurrency, and security patterns used in my banking work. Click any stage in the pipeline below to inspect how it works.
          </motion.p>
        </div>

        <motion.div
          className="lab-shell"
          initial={{ y: 26, opacity: 0 }}
          animate={inView ? { y: 0, opacity: 1 } : {}}
          transition={{ duration: 0.52, delay: 0.14, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="lab-tabs" role="tablist" aria-label="Architecture and SQL topics">
            {tabs.map(tab => {
              const isSelected = activeId === tab.id
              return (
                <button
                  type="button"
                  key={tab.id}
                  role="tab"
                  aria-selected={isSelected}
                  className={`lab-tab ${isSelected ? 'active' : ''}`}
                  onClick={() => setActiveId(tab.id)}
                >
                  {isSelected && (
                    <motion.span
                      layoutId="lab-tab-indicator"
                      className="lab-tab-indicator"
                      transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                    />
                  )}
                  <span className="lab-tab-content">
                    {tab.icon}
                    <span>{tab.label}</span>
                  </span>
                </button>
              )
            })}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={active.id}
              className="lab-body"
              initial={{ opacity: 0, y: 12, filter: 'blur(4px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(4px)' }}
              transition={{ duration: 0.24, ease: [0.16, 1, 0.3, 1] }}
            >
              <div className="lab-top-row">
                <h3 className="lab-title">{active.title}</h3>
                <p className="lab-summary">{active.summary}</p>
              </div>

              <div className="lab-flow-wrap">
                <div className="lab-flow-track" role="group" aria-label="Interactive execution flow">
                  <div className="lab-flow-rail" aria-hidden="true">
                    <span className="lab-flow-pulse" />
                  </div>

                  {active.flow.map((node, idx) => {
                    const selected = idx === activeStepIdx
                    return (
                      <div key={node.label} className="lab-flow-item">
                        <button
                          type="button"
                          className={`lab-flow-node ${selected ? 'active' : ''}`}
                          onClick={() => setActiveStepMap(prev => ({ ...prev, [active.id]: idx }))}
                          aria-pressed={selected}
                        >
                          <span className="flow-step-idx">0{idx + 1}</span>
                          <span className="flow-step-label">{node.label}</span>
                          <span className="flow-step-meta">{node.meta}</span>
                        </button>
                        {idx < active.flow.length - 1 && (
                          <FiArrowRight className="flow-arrow" size={14} aria-hidden="true" />
                        )}
                      </div>
                    )
                  })}
                </div>

                <AnimatePresence mode="wait">
                  <motion.p
                    key={`${active.id}-${activeStepIdx}`}
                    className="lab-flow-detail"
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.18 }}
                  >
                    <strong>
                      Step 0{activeStepIdx + 1} — {activeStep.label}:
                    </strong>{' '}
                    {activeStep.detail}
                  </motion.p>
                </AnimatePresence>
              </div>

              <div className="lab-grid">
                <SpotlightCard className="lab-compare-card">
                  <div className="lab-points">
                    <div className="lab-points-title">{active.problem.heading}</div>
                    <ul>
                      {active.problem.points.map((pt, idx) => (
                        <li key={idx} className="pt-warn">
                          <FiAlertTriangle size={14} />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="lab-points lab-points-divider">
                    <div className="lab-points-title">{active.solution.heading}</div>
                    <ul>
                      {active.solution.points.map((pt, idx) => (
                        <li key={idx} className="pt-good">
                          <FiCheckCircle size={14} />
                          <span>{pt}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </SpotlightCard>

                <div className="lab-code-card">
                  <div className="lab-code-header">
                    <span className="lab-filename">{active.snippetLabel}</span>
                    <button
                      type="button"
                      className="lab-copy-btn"
                      onClick={handleCopy}
                      aria-label={`Copy ${active.snippetLabel}`}
                    >
                      {copiedId === active.id ? (
                        <>
                          <FiCheck size={13} /> Copied
                        </>
                      ) : (
                        <>
                          <FiCopy size={13} /> Copy
                        </>
                      )}
                    </button>
                  </div>
                  <pre className="lab-code-pre">
                    <code>{active.code}</code>
                  </pre>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
