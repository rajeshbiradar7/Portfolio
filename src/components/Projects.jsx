import { useState, useRef, useCallback, useMemo } from 'react'
import { motion, useInView, AnimatePresence, useScroll, useTransform } from 'framer-motion'
import {
  FiFolder,
  FiLayers,
  FiLock,
  FiShield,
  FiDatabase,
  FiCpu,
  FiPrinter,
  FiTruck,
  FiTrendingUp,
  FiActivity,
  FiCheckCircle,
  FiGithub,
} from 'react-icons/fi'
import ProjectModal from './ProjectModal'
import SpotlightCard from './SpotlightCard'
import AnchorLink from './AnchorLink'
import './Projects.css'

const categories = ['All', 'Banking & FinTech', 'Enterprise ERPs', 'POS & Desktop', 'Data & ML']

const featuredProjects = [
  {
    id: 'webatbank-cbs',
    category: 'Banking & FinTech',
    title: 'WebATBank — Core Banking System Workstation',
    period: '2026 · C.TECH SERVICES',
    theme: 'theme-blue',
    icon: <FiShield size={28} />,
    previewTag: 'CORE BANKING · CBS',
    previewStats: [
      { k: 'Architecture', v: 'Branch Kiosk' },
      { k: 'Precision', v: 'BigInt Paise' },
      { k: 'Security', v: 'Node-Lock' },
    ],
    previewModules: ['Double-Entry Ledger', 'Loans & Deposits', 'NEFT / Clearing', 'NPA & Compliance'],
    description:
      'Modernized cooperative Core Banking System (CBS) branch workstation with double-entry ledger transfers, sorted-lock concurrency control, idempotency keys, hardware node-lock licensing, and 45+ operational banking API modules.',
    fullDescription:
      'Engineered and tested WebATBank — replacing legacy teller bottlenecks with a React 19, TypeScript, Express 5, and MSSQL branch workstation compiled into a single native C# kiosk executable. Enforces exact BigInt paise arithmetic, deterministic row lock ordering to eliminate deadlocks, and hardware silicon license verification.',
    metrics: [
      { label: 'API Modules', value: '45+' },
      { label: 'SQL Tuning', value: '400+ Queries' },
      { label: 'Transfer Locks', value: '0 Deadlocks' },
    ],
    tech: ['React 19', 'TypeScript', 'Express 5', 'MSSQL', 'C# Launcher', 'HMAC-SHA256', 'WebAuthn'],
    architectureFlow: [
      { name: 'Hardware Node-Lock Gate', desc: 'Reads CPU, motherboard, disk & chassis IDs; validates HMAC-SHA256 license before startup.' },
      { name: 'Kiosk UI & Auth Shield', desc: 'Isolated Chromium app window with DevTools disabled, JWT/bcrypt sessions, and RBAC.' },
      { name: 'Double-Entry Ledger Engine', desc: 'Sorted UPDLOCK/HOLDLOCK acquisitions, idempotency checks, and balanced BigInt paise legs.' },
      { name: 'MSSQL Reporting & EOD', desc: 'Indexed ledger queries serving deposits, loans, clearing, NPA, GL, and statutory reports.' },
    ],
    challenges: [
      { title: 'Concurrent Transfer Deadlocks', desc: 'Solved A↔B race conditions by sorting target account numbers lexicographically before acquiring locks.' },
      { title: 'Floating-Point Money Drift', desc: 'Executed all financial calculations in integer BigInt paise units rather than JS floats.' },
      { title: 'Unauthorized Terminal Copies', desc: 'Bound executable startup to physical workstation hardware tokens with instant exit on mismatch.' },
    ],
    codeSnippet: {
      language: 'typescript',
      filename: 'ledger_concurrency_pattern.ts',
      code: `// Concurrency stress test pattern (10-way alternating A <-> B)
const tasks = Array.from({ length: 10 }, (_, i) => {
  const [src, dst] = i % 2 === 0 ? [acctA, acctB] : [acctB, acctA];
  return ledger.executeTransfer({
    idempotencyKey: \`STRESS-\${timestamp}-\${i}\`,
    legs: [
      { account: src, direction: 'DEBIT', amountPaise: 10000n },
      { account: dst, direction: 'CREDIT', amountPaise: 10000n },
    ],
  });
});
const results = await Promise.all(tasks); // Zero deadlocks, balanced ledger`,
    },
  },
  {
    id: 'bank-mis',
    category: 'Banking & FinTech',
    title: 'Bank MIS — Regulatory, GL & Forecasting Platform',
    period: '2026 · C.TECH SERVICES',
    theme: 'theme-indigo',
    icon: <FiDatabase size={28} />,
    previewTag: 'MANAGEMENT INFO SYSTEM',
    previewStats: [
      { k: 'Query Speed', v: 'min → ms' },
      { k: 'Auth', v: 'WebAuthn/MFA' },
      { k: 'Config', v: 'DPAPI Vault' },
    ],
    previewModules: ['Regulatory Returns', 'GL Reconciliation', 'Early Warning NPA', 'Health Diagnostics'],
    description:
      'Windows-packaged Management Information System for banks featuring regulatory return preparation reconciled to the general ledger, early-warning NPA & trend forecasting, WebAuthn/MFA device binding, and DPAPI-encrypted configs.',
    fullDescription:
      'Built and validated a security-first executive MIS platform backed by Express and MSSQL with a React + Vite frontend. Includes OpenAPI 3.0 endpoint inventory, privacy-safe health diagnostics with zero outbound telemetry, automated smoke tests, and a 436-line covering nonclustered index script.',
    metrics: [
      { label: 'Query Speedup', value: 'min → ms' },
      { label: 'Auth Security', value: 'WebAuthn + MFA' },
      { label: 'API Docs', value: 'OpenAPI 3.0' },
    ],
    tech: ['React', 'Vite', 'Node.js', 'Express', 'MSSQL', 'WebAuthn', 'DPAPI', 'CI / Smoke Tests'],
    architectureFlow: [
      { name: 'DPAPI Provisioned Runtime', desc: 'Zero secrets shipped in builds; credentials entered once and sealed per Windows machine.' },
      { name: 'Board & Ops Auth Separation', desc: 'JWT + WebAuthn/MFA device bind for board users; separate IP-allowlisted admin panel.' },
      { name: 'Reconciled Return Engine', desc: 'Computes regulatory returns, flags variances against GL, and surfaces early-warning slippage.' },
      { name: 'Tuned MSSQL Layer', desc: 'Covering nonclustered indexes with INCLUDE columns & UTC-safe SQL Date normalization.' },
    ],
    challenges: [
      { title: 'Slow Period-Range Ledger Queries', desc: 'Designed covering indexes with INCLUDE columns and FILLFACTOR=90 to eliminate key lookups.' },
      { title: 'Timezone Date-Shift Bugs', desc: 'Centralized all SQL Date bindings through a dedicated helper preventing 1-day shifts east of UTC.' },
      { title: 'Offline Bank Security', desc: 'Bundled all fonts locally and added external-request scanning checks in CI.' },
    ],
    codeSnippet: {
      language: 'sql',
      filename: 'covering_index_pattern.sql',
      code: `IF NOT EXISTS (
  SELECT 1 FROM sys.indexes
  WHERE name = 'IX_LEDGER_period_scan' AND object_id = OBJECT_ID('ledger_txns')
)
CREATE NONCLUSTERED INDEX [IX_LEDGER_period_scan]
ON [dbo].[ledger_txns] ([txn_date], [bank_code], [account_no], [gl_code])
INCLUDE ([balance], [amount], [cr_dr], [branch_code], [voucher_no])
WITH (FILLFACTOR = 90, SORT_IN_TEMPDB = ON);`,
    },
  },
  {
    id: 'fuel-erp',
    category: 'Enterprise ERPs',
    title: 'Enterprise Fuel Station ERP & Automation Suite',
    period: '2026',
    theme: 'theme-cyan',
    icon: <FiTrendingUp size={28} />,
    previewTag: 'PETROLEUM RETAIL ERP',
    previewStats: [
      { k: 'Modules', v: 'F1–F10 POS' },
      { k: 'Databases', v: 'MSSQL + Prisma' },
      { k: 'Packaging', v: 'Web + Electron' },
    ],
    previewModules: ['Shift Settlement', 'Tank Dip Calibration', 'Fleet Credit Khata', 'DSR & Accounting'],
    description:
      'Production-grade multi-branch fuel station ERP supporting shift handover settlements, daily fuel rate revisions, underground tank dip-to-volume calibration, dispenser meter tracking, fleet credit khata, GST/DSR accounting, and WhatsApp alerts.',
    fullDescription:
      'Engineered an end-to-end petroleum retail management platform tailored for high-throughput station operations. Combines fast keyboard-driven billing (F1–F10), 80mm thermal receipts, dual-database architecture (MSSQL + Prisma SQLite), RBAC across 6 roles, and automated backups.',
    metrics: [
      { label: 'Core Modules', value: '10 Stations' },
      { label: 'Access Control', value: '6 RBAC Roles' },
      { label: 'Runtime', value: 'Web + Electron' },
    ],
    tech: ['React', 'Node.js', 'Express', 'MSSQL', 'Prisma', 'Electron', 'PDFKit', 'Zod'],
    architectureFlow: [
      { name: 'Shift & Dispenser Capture', desc: 'Tracks opening/closing electronic & mechanical totalizers with cash denomination audits.' },
      { name: 'Tank Dip & Decanting', desc: 'Dip-to-volume conversion, density at 15°C, water-dip checks, and loss reconciliation.' },
      { name: 'Fleet Credit & Billing', desc: 'Commercial vehicle credit limits, aging buckets, and cash/UPI/credit fast billing.' },
      { name: 'Double-Entry Accounting', desc: 'Auto-posts Daily Sales Register (DSR), Trial Balance, Profit & Loss, and Balance Sheet.' },
    ],
    challenges: [
      { title: 'Complex Evaporation & Loss Math', desc: 'Modeled permissible fuel evaporation reconciliation directly alongside tanker decanting logs.' },
      { title: 'Counter Speed Under Rush', desc: 'Built full F1–F10 keyboard navigation so cashiers operate without touching a mouse.' },
    ],
    codeSnippet: {
      language: 'text',
      filename: 'station_modules.txt',
      code: `F1: Shift Settlement & Note Denomination  |  F6: Fast Cash/UPI/Credit Memo
F2: Daily 06:00 AM Fuel Rate Revisions   |  F7: DSR, Trial Balance & P&L
F3: Fleet Credit Khata & Aging Analysis  |  F8: Supplier Purchase Ledgers
F4: Underground Tank Dip & Decanting     |  F9: RBAC Staff & Operators
F5: Dual-Nozzle Dispensers & Tests       |  F10: Thermal Hardware & Backups`,
    },
  },
  {
    id: 'moto-erp',
    category: 'Enterprise ERPs',
    title: 'Automotive Showroom, POS & Workshop ERP',
    period: '2026',
    theme: 'theme-violet',
    icon: <FiTruck size={28} />,
    previewTag: 'AUTOMOTIVE ERP',
    previewStats: [
      { k: 'Backend', v: 'FastAPI + SQLA' },
      { k: 'Security', v: 'TOTP 2FA' },
      { k: 'QA', v: 'pytest Suite' },
    ],
    previewModules: ['VIN Inventory', 'Workshop Service', 'GST Billing', 'Customer Garage'],
    description:
      'Full-stack vehicle showroom, accessories counter POS, workshop service, purchasing, GST billing, and customer garage platform backed by MSSQL with TOTP 2FA, least-privilege DB logins, and concurrency-tested VIN allocation.',
    fullDescription:
      'Built with Python FastAPI, SQLAlchemy 2.0 + pyodbc, React 19, TypeScript, and Three.js lazy-loaded 3D preview. Includes separate migration and app MSSQL logins, CSRF & brute-force lockout protection, Excel/PDF exports, and automated pytest enterprise tests.',
    metrics: [
      { label: 'Auth', value: 'RFC 6238 2FA' },
      { label: 'DB Security', value: 'Least-Privilege' },
      { label: 'Double-Sell', value: 'UPDLOCK Guard' },
    ],
    tech: ['Python', 'FastAPI', 'SQLAlchemy', 'MSSQL', 'React 19', 'TypeScript', 'Docker', 'pytest'],
    architectureFlow: [
      { name: 'Security & RBAC Layer', desc: 'bcrypt cost-12 hashing, CSRF enforcement, brute-force lockouts, and TOTP 2FA.' },
      { name: 'Least-Privilege SQL Layer', desc: 'Runtime app login restricted to DML/EXECUTE only; separate migrator login for DDL.' },
      { name: 'Concurrency-Safe VIN Sales', desc: 'Transactional UPDLOCK/HOLDLOCK guards guarantee zero double-selling under load.' },
      { name: 'PDF & Excel Reporting', desc: 'Server-side ReportLab invoices and OpenPyXL operational exports.' },
    ],
    challenges: [
      { title: 'Concurrent VIN Double-Booking', desc: 'Enforced transactional row locks and verified with automated concurrent pytest cases.' },
      { title: 'Zero-Trust Database Access', desc: 'Eliminated sa-level connections by provisioning dedicated least-privilege SQL Server roles.' },
    ],
    codeSnippet: {
      language: 'python',
      filename: 'test_security_scope.py',
      code: `# Automated pytest checks covering enterprise invariants:
# - Generic login errors & brute-force lockout + admin unlock
# - CSRF token enforcement & single-use password reset tokens
# - RFC 6238 TOTP 2FA enrollment and login verification
# - Customer ownership isolation & RBAC permission denials
# - Concurrent VIN double-sell protection (UPDLOCK, HOLDLOCK)`,
    },
  },
  {
    id: 'print-kiosk',
    category: 'POS & Desktop',
    title: 'Self-Service Print, Scan & UPI Payment Kiosk',
    period: '2026',
    theme: 'theme-emerald',
    icon: <FiPrinter size={28} />,
    previewTag: 'DESKTOP KIOSK · UPI',
    previewStats: [
      { k: 'Installer', v: 'Windows NSIS' },
      { k: 'Payments', v: 'QR / UPI Verify' },
      { k: 'Media', v: 'PDF + Sharp' },
    ],
    previewModules: ['PDF Manipulation', 'QR / UPI Checkout', 'Print Job Queue', 'Excel/PDF Reports'],
    description:
      'Self-service Windows Electron desktop platform for scanning, photocopying, and printing management with integrated QR/UPI payments, automated PDF processing, image optimization, Helmet security hardening, and Excel/PDF accounting.',
    fullDescription:
      'Architected a full-stack Electron + React + TypeScript + Express + MSSQL kiosk system packaged via electron-builder into an NSIS Windows installer. Processes documents via pdf-lib, PDFKit, Sharp, and jsQR with automated test checks.',
    metrics: [
      { label: 'Packaging', value: 'Electron NSIS' },
      { label: 'Document Engine', value: 'pdf-lib + Sharp' },
      { label: 'Security', value: 'Helmet + JWT' },
    ],
    tech: ['Electron', 'React', 'TypeScript', 'Express', 'MSSQL', 'PDFKit', 'QR / UPI', 'Tailwind CSS'],
    architectureFlow: [
      { name: 'Document Upload & Preview', desc: 'Secure file ingestion with Multer, Sharp image processing, and pdf-lib page counting.' },
      { name: 'QR / UPI Billing Gate', desc: 'Computes exact print pricing and generates dynamic QR codes with payment verification.' },
      { name: 'Job Queue & Fulfillment', desc: 'Dispatches approved print/scan tasks with role-based operator dashboards.' },
      { name: 'Reporting & Installer', desc: 'Exports revenue sheets via ExcelJS/PDFKit; distributed as Windows NSIS setup.' },
    ],
    challenges: [
      { title: 'Native Binary Bundling', desc: 'Configured esbuild externals carefully for sharp, pdfkit, and Electron main process builds.' },
      { title: 'Tamper-Resistant Pricing', desc: 'Recomputed page counts and pricing server-side rather than trusting client form totals.' },
    ],
    codeSnippet: {
      language: 'text',
      filename: 'build_pipeline.txt',
      code: `npm run build:client   -> Vite optimized React 18 SPA
npm run build:server   -> TypeScript compiled Express API (dist-server)
npm run build:electron -> esbuild CJS bundle with native externals
npm run dist:win       -> electron-builder --win nsis installer`,
    },
  },
  {
    id: 'jewellery-erp',
    category: 'Enterprise ERPs',
    title: 'Jewellery Retail ERP & Statutory Compliance Suite',
    period: '2026',
    theme: 'theme-amber',
    icon: <FiCheckCircle size={28} />,
    previewTag: 'JEWELLERY ERP · POS',
    previewStats: [
      { k: 'Precision', v: '0.001g Weight' },
      { k: 'Compliance', v: 'BIS HUID / PAN' },
      { k: 'Tax', v: 'GST HSN 7113' },
    ],
    previewModules: ['Daily Bullion Rates', 'BIS HUID Validation', 'Old Gold Exchange', 'Immutable Audit'],
    description:
      'Industrial-grade LAN multi-counter Jewellery ERP & POS featuring milligram-precision (0.001g) inventory, 4C diamond tracking, daily bullion rates, BIS 6-char HUID validation, Section 269ST PAN enforcement, and GST HSN 7113 invoicing.',
    fullDescription:
      'Built with Python FastAPI, WebSockets, React 19, Tailwind CSS, and Microsoft SQL Server. Enforces statutory Indian tax and hallmarking rules at both UI and database levels, alongside old-gold exchange testing vouchers and immutable price-edit audit logs.',
    metrics: [
      { label: 'Weight Accuracy', value: '0.001g' },
      { label: 'Compliance', value: 'Sec 269ST / BIS' },
      { label: 'Backend', value: 'FastAPI + WS' },
    ],
    tech: ['Python', 'FastAPI', 'WebSockets', 'React 19', 'Tailwind CSS', 'MSSQL'],
    architectureFlow: [
      { name: 'Bullion & Inventory Core', desc: 'Tracks gross/stone/net weights to 0.001g, HSN 7113 categories, and 4C diamond certs.' },
      { name: 'Statutory Rule Engine', desc: 'Blocks cash sales ≥ ₹2L without PAN (Sec. 269ST) and validates 6-char BIS HUID codes.' },
      { name: 'Old-Gold Exchange & POS', desc: 'Applies melting loss deductions, frozen sale-time rates, and multi-mode split payments.' },
      { name: 'Audit & GSTR-1 Ledger', desc: 'Generates sequential GST invoices and immutable modification audit trails.' },
    ],
    challenges: [
      { title: 'Strict Statutory Enforcement', desc: 'Duplicated PAN and HUID constraints at the database layer so APIs cannot bypass compliance.' },
      { title: 'Multi-Counter Rate Sync', desc: 'Broadcast daily bullion rate updates across LAN counters with WebSockets.' },
    ],
    codeSnippet: {
      language: 'text',
      filename: 'compliance_rules.txt',
      code: `Rule 1 (Sec 269ST / Rule 114B): Cash invoice >= INR 2,00,000 requires PAN
Rule 2 (GST HSN 7113 @ 3%):     Intra-state 1.5% CGST + 1.5% SGST | Inter 3% IGST
Rule 3 (BIS Hallmarking):       Strict 6-char alphanumeric HUID validation
Rule 4 (Weight Integrity):      Net Gold Weight = Gross Weight - Stone Weight (0.001g)`,
    },
  },
]

const otherProjects = [
  {
    category: 'POS & Desktop',
    title: 'Restaurant POS, KDS & Mobile Ordering',
    description:
      'High-speed billing, live Kitchen Display System (KDS), smartphone Wi-Fi waiter ordering, WebSocket sync, 80mm thermal receipts, PM2 daemon management, and silent Windows auto-boot.',
    tech: ['Node.js', 'Express', 'MSSQL', 'WebSockets', 'PM2'],
    privateSource: true,
  },
  {
    category: 'POS & Desktop',
    title: 'Café Management System & BOM Inventory',
    description:
      'Rush-hour POS with drink modifiers, 86/out-of-stock locks, color-coded KDS timers, interactive floor plans, gram-accurate BOM stock depletion, wastage tracking, and daily Z-reports.',
    tech: ['React', 'Vite', 'Express', 'MSSQL', 'ESC/POS'],
    privateSource: true,
  },
  {
    category: 'Enterprise ERPs',
    title: 'Salon & Barbershop Booking & POS',
    description:
      'Multi-chair schedule calendar, walk-in booking, express POS checkout, client technical haircut cards, staff commission engine, and concurrency locking with Prisma + MSSQL.',
    tech: ['Next.js 14', 'TypeScript', 'Prisma', 'MSSQL', 'Tailwind'],
    privateSource: true,
  },
  {
    category: 'Enterprise ERPs',
    title: 'School Management System',
    description:
      'Full-stack school administration platform built with Next.js 15, React 19, Prisma ORM, and SQLite covering core academic and operational workflows.',
    tech: ['Next.js 15', 'React 19', 'TypeScript', 'Prisma', 'SQLite'],
    privateSource: true,
  },
  {
    category: 'POS & Desktop',
    title: 'GST Billing & AMC Desktop Suite',
    description:
      'Windows-packaged invoicing, quotations, party ledgers, and AMC contract management app with MSSQL persistence and silent background launcher.',
    tech: ['React', 'Express', 'MSSQL', 'Windows EXE'],
    privateSource: true,
  },
  {
    category: 'Data & ML',
    title: 'Customer Churn Analysis',
    description:
      'Analyzed 7,043 telecom customer records (Mar–Apr 2025), engineered tenure/contract features, built 11 visual insights, and identified key early-tenure churn drivers.',
    tech: ['Python', 'Pandas', 'Matplotlib', 'Seaborn'],
  },
  {
    category: 'Data & ML',
    title: 'Anemia Classification Using ML',
    description:
      'Compared Decision Trees, SVM, and XGBoost on Complete Blood Count (CBC) datasets (May 2024) with preprocessing, feature engineering, and model evaluation.',
    tech: ['Python', 'XGBoost', 'SVM', 'KNIME'],
    github: 'https://github.com/rajeshbiradar7/Anemia-Data-Analysis',
  },
  {
    category: 'Data & ML',
    title: 'Smart Gardening System (IoT)',
    description:
      'Automated microcontroller irrigation controller (Dec 2023) monitoring soil moisture levels and actuating water pumps via relay thresholds.',
    tech: ['Embedded C', 'Arduino IDE', 'IoT Sensors'],
  },
]

function FeaturedProjectRow({ project, index, onSelect }) {
  const rowRef = useRef(null)
  const { scrollYProgress } = useScroll({
    target: rowRef,
    offset: ['start end', 'end start'],
  })
  const previewY = useTransform(scrollYProgress, [0, 1], [18, -18])
  const detailsY = useTransform(scrollYProgress, [0, 1], [-12, 12])

  return (
    <motion.article
      ref={rowRef}
      layout
      className={`featured-project ${index % 2 !== 0 ? 'reversed' : ''}`}
      initial={{ opacity: 0, y: 24 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -12 }}
      transition={{ duration: 0.35 }}
    >
      <motion.div className="featured-preview-col" style={{ y: previewY }}>
        <SpotlightCard
          as="button"
          type="button"
          tilt
          className={`project-preview-card ${project.theme}`}
          onClick={() => onSelect(project)}
          aria-label={`Open architecture case study for ${project.title}`}
        >
          <div className="preview-top">
            <span className="preview-tag">{project.previewTag}</span>
          </div>

          <div className="preview-center">
            <div className="preview-icon-wrap">{project.icon}</div>
            <div className="preview-modules">
              {project.previewModules.map(mod => (
                <span key={mod} className="preview-mod-chip">
                  {mod}
                </span>
              ))}
            </div>
          </div>

          <div className="preview-stats-bar">
            {project.previewStats.map(st => (
              <div key={st.k} className="preview-stat">
                <span className="preview-stat-v">{st.v}</span>
                <span className="preview-stat-k">{st.k}</span>
              </div>
            ))}
          </div>

          <div className="preview-hover-cta">
            <FiLayers size={15} /> Open Architecture &amp; Case Study
          </div>
        </SpotlightCard>
      </motion.div>

      <motion.div className="project-details" style={{ y: detailsY }}>
        <div className="project-meta-line">
          <span className="project-overline">{project.category} · {project.period}</span>
        </div>
        <h3 className="project-title" onClick={() => onSelect(project)}>
          {project.title}
        </h3>

        <div className="project-metrics-row">
          {project.metrics.map((m, idx) => (
            <span key={idx} className="metric-pill">
              <strong>{m.value}</strong> {m.label}
            </span>
          ))}
        </div>

        <div className="project-description-card">
          <p>{project.description}</p>
        </div>

        <div className="project-tech-list">
          {project.tech.map(t => (
            <span key={t}>{t}</span>
          ))}
        </div>

        <div className="project-links">
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => onSelect(project)}
          >
            <FiLayers size={14} /> Architecture &amp; Code
          </button>
          <span className="private-repo-badge">
            <FiLock size={13} /> Private Source
          </span>
        </div>
      </motion.div>
    </motion.article>
  )
}

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [selectedProjectId, setSelectedProjectId] = useState(null)
  const [navDirection, setNavDirection] = useState(1)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  const filteredFeatured = useMemo(
    () =>
      selectedCategory === 'All'
        ? featuredProjects
        : featuredProjects.filter(p => p.category === selectedCategory),
    [selectedCategory]
  )

  const filteredOther =
    selectedCategory === 'All'
      ? otherProjects
      : otherProjects.filter(p => p.category === selectedCategory)

  const modalPool = useMemo(
    () => (filteredFeatured.length > 0 ? filteredFeatured : featuredProjects),
    [filteredFeatured]
  )
  const selectedIndex = selectedProjectId
    ? modalPool.findIndex(p => p.id === selectedProjectId)
    : -1
  const selectedProject = selectedIndex >= 0 ? modalPool[selectedIndex] : null

  const handleSelectProject = useCallback(project => {
    setNavDirection(1)
    setSelectedProjectId(project.id)
  }, [])

  const handlePrevProject = useCallback(() => {
    if (modalPool.length <= 1 || selectedIndex < 0) return
    setNavDirection(-1)
    const nextIdx = (selectedIndex - 1 + modalPool.length) % modalPool.length
    setSelectedProjectId(modalPool[nextIdx].id)
  }, [modalPool, selectedIndex])

  const handleNextProject = useCallback(() => {
    if (modalPool.length <= 1 || selectedIndex < 0) return
    setNavDirection(1)
    const nextIdx = (selectedIndex + 1) % modalPool.length
    setSelectedProjectId(modalPool[nextIdx].id)
  }, [modalPool, selectedIndex])

  const handleCloseModal = useCallback(() => {
    setSelectedProjectId(null)
  }, [])

  return (
    <section id="projects" className="projects section" ref={ref}>
      <div className="container">
        <div className="section-header">
          <motion.span
            className="section-label"
            initial={{ y: 20, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.5 }}
          >
            Projects
          </motion.span>
          <motion.h2
            className="section-title"
            initial={{ y: 20, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.08 }}
          >
            Production Software &amp; Case Studies
            <AnchorLink id="projects" label="Projects" />
          </motion.h2>
          <motion.p
            className="section-subtitle"
            initial={{ y: 20, opacity: 0 }}
            animate={inView ? { y: 0, opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.14 }}
          >
            Banking platforms, ERPs, desktop POS apps, and ML projects. Client and business names are omitted for confidentiality.
          </motion.p>
        </div>

        <div className="project-filters" role="tablist" aria-label="Filter projects by category">
          {categories.map(cat => {
            const isSelected = selectedCategory === cat
            return (
              <button
                type="button"
                key={cat}
                role="tab"
                aria-selected={isSelected}
                className={`filter-pill ${isSelected ? 'active' : ''}`}
                onClick={() => setSelectedCategory(cat)}
              >
                {isSelected && (
                  <motion.span
                    layoutId="project-filter-pill"
                    className="filter-pill-bg"
                    transition={{ type: 'spring', stiffness: 420, damping: 34 }}
                  />
                )}
                <span className="filter-pill-label">{cat}</span>
              </button>
            )
          })}
        </div>

        {filteredFeatured.length > 0 && (
          <div className="featured-projects">
            <AnimatePresence mode="popLayout">
              {filteredFeatured.map((project, index) => (
                <FeaturedProjectRow
                  key={project.id}
                  project={project}
                  index={index}
                  onSelect={handleSelectProject}
                />
              ))}
            </AnimatePresence>
          </div>
        )}

        {filteredOther.length > 0 && (
          <div className="other-projects-section">
            <h3 className="other-projects-heading">
              <FiActivity size={18} /> Additional Production &amp; Academic Systems
            </h3>
            <div className="other-projects-grid">
              {filteredOther.map(proj => (
                <SpotlightCard as="article" key={proj.title} className="other-project">
                  <div className="other-project-top">
                    <FiFolder size={24} className="folder-icon" />
                    <div className="other-project-meta">
                      <span className="other-cat-badge">{proj.category}</span>
                      {proj.github && (
                        <a
                          href={proj.github}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`View ${proj.title} source code on GitHub`}
                          title="View repo on GitHub"
                          className="other-gh-link"
                        >
                          <FiGithub size={16} />
                        </a>
                      )}
                      {proj.privateSource && (
                        <span className="other-lock" title="Private / Commercial Source">
                          <FiLock size={14} />
                        </span>
                      )}
                    </div>
                  </div>
                  <h4 className="other-project-title">{proj.title}</h4>
                  <p className="other-project-desc">{proj.description}</p>
                  <div className="other-project-tech">
                    {proj.tech.map(t => (
                      <span key={t}>{t}</span>
                    ))}
                  </div>
                </SpotlightCard>
              ))}
            </div>
          </div>
        )}
      </div>

      <ProjectModal
        project={selectedProject}
        index={selectedIndex}
        total={modalPool.length}
        direction={navDirection}
        onPrev={handlePrevProject}
        onNext={handleNextProject}
        onClose={handleCloseModal}
      />
    </section>
  )
}
