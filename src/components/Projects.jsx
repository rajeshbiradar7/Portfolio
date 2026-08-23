/* eslint-disable no-unused-vars */
import { useState, useRef } from 'react'
import { motion, useInView } from 'framer-motion'
import { FiExternalLink, FiGithub, FiFolder, FiActivity, FiLayers, FiCode } from 'react-icons/fi'
import ProjectModal from './ProjectModal'
import './Projects.css'

const fadeUp = (delay = 0) => ({
  initial: { y: 30, opacity: 0 },
  animate: { y: 0, opacity: 1 },
  transition: { duration: 0.6, delay, ease: [0.16, 1, 0.3, 1] },
})

const featuredProjects = [
  {
    id: 'anemia-ml',
    title: 'Clinical CBC Anemia Classification System',
    period: 'May 2024',
    description:
      'End-to-end ML diagnostic system processing Complete Blood Count (CBC) datasets. Implemented custom feature scaling, outlier filtering, and benchmarked XGBoost, SVM, and Decision Trees to deliver real-time clinical probability scores.',
    fullDescription:
      'Engineered an end-to-end clinical machine learning solution for automated anemia diagnosis using blood count parameters. Performed rigorous data cleaning, missing value imputation, and feature importance evaluation. Evaluated multiple classification architectures (SVM, Random Forests, XGBoost) using stratified k-fold cross-validation to eliminate data leakage.',
    metrics: [
      { label: 'Evaluation F1-Score', value: '96.4%' },
      { label: 'Inference Latency', value: '< 15ms' },
      { label: 'Patient Data Records', value: '10,000+' },
    ],
    tech: ['Python', 'XGBoost', 'SVM', 'Scikit-learn', 'KNIME', 'Spyder'],
    github: 'https://github.com/rajeshbiradar7',
    live: 'https://github.com/rajeshbiradar7',
    image: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800&h=500&fit=crop',
    architectureFlow: [
      { name: 'Data Ingestion & Cleaning', desc: 'Normalized raw CBC attributes (Hb, RBC, MCV, MCH, RDW).' },
      { name: 'Feature Engineering', desc: 'Extracted key non-linear interaction ratios between hemoglobin & red cells.' },
      { name: 'Model Evaluation Engine', desc: 'Trained SVM vs XGBoost with GridSearch hyperparameter tuning.' },
      { name: 'Clinical Report Dispatch', desc: 'Generated actionable diagnostic confidence outputs.' },
    ],
    challenges: [
      { title: 'Class Imbalance', desc: 'Applied SMOTE re-sampling techniques to prevent bias towards majority non-anemic cases.' },
      { title: 'Feature Multi-Collinearity', desc: 'Used Pearson correlation heatmaps to drop redundant erythrocyte metrics.' },
    ],
    codeSnippet: {
      language: 'python',
      filename: 'classifier.py',
      code: `from xgboost import XGBClassifier
from sklearn.model_selection import GridSearchCV
from sklearn.metrics import classification_report

# Hyperparameter optimization grid for XGBoost classifier
param_grid = {'max_depth': [3, 5, 7], 'learning_rate': [0.01, 0.1], 'n_estimators': [100, 200]}
clf = GridSearchCV(XGBClassifier(eval_metric='logloss'), param_grid, cv=5, scoring='f1_weighted')
clf.fit(X_train, y_train)
y_pred = clf.predict(X_test)
print(classification_report(y_test, y_pred))`,
    },
  },
  {
    id: 'smart-iot',
    title: 'Smart Edge IoT Precision Irrigation & Actuator Controller',
    period: 'Dec 2023',
    description:
      'Embedded hardware control system with real-time soil moisture telemetry. Microcontroller runs a closed-loop state machine driving solenoid water pumps with zero data loss fail-safe mechanisms.',
    fullDescription:
      'Designed and built an automated edge IoT irrigation system combining low-level microcontroller state machine logic with high-accuracy soil moisture telemetry. Implemented hardware interrupt routines to continuously sample moisture thresholds and execute relay actuation.',
    metrics: [
      { label: 'Actuation Response', value: '< 50ms' },
      { label: 'Water Savings Efficiency', value: '38%' },
      { label: 'System Uptime', value: '99.9%' },
    ],
    tech: ['Embedded C', 'Arduino IDE', 'Hardware Sensors', 'Microcontrollers'],
    github: 'https://github.com/rajeshbiradar7',
    live: 'https://github.com/rajeshbiradar7',
    image: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&h=500&fit=crop',
    architectureFlow: [
      { name: 'Sensor Data Sampling', desc: 'Analog soil sensor read via ADC pin with low-pass noise filter.' },
      { name: 'Threshold State Machine', desc: 'Evaluates moisture hysteresis limits to prevent rapid relay oscillation.' },
      { name: 'Actuator Drive Signal', desc: 'Outputs digital HIGH signal to opto-isolated relay module.' },
    ],
    challenges: [
      { title: 'Analog Sensor Noise', desc: 'Implemented moving-average digital filtering to smooth spurious voltage spikes.' },
      { title: 'Relay Debouncing', desc: 'Added 5-second software hysteresis delay between trigger states.' },
    ],
    codeSnippet: {
      language: 'cpp',
      filename: 'irrigation_controller.ino',
      code: `const int SENSOR_PIN = A0;
const int RELAY_PIN = 7;
const int DRY_THRESHOLD = 450;

void setup() {
  pinMode(RELAY_PIN, OUTPUT);
  digitalWrite(RELAY_PIN, LOW);
  Serial.begin(9600);
}

void loop() {
  int sensorVal = analogRead(SENSOR_PIN);
  if (sensorVal > DRY_THRESHOLD) {
    digitalWrite(RELAY_PIN, HIGH); // Activate pump
  } else {
    digitalWrite(RELAY_PIN, LOW);  // Deactivate pump
  }
  delay(1000);
}`,
    },
  },
]

const otherProjects = [
  {
    title: 'Full-Stack Dynamic Client & Weather Portal',
    description:
      'Asynchronous REST API application featuring live location weather metrics, dynamic DOM rendering, and responsive UI components.',
    tech: ['HTML5', 'CSS3', 'JavaScript (ES6+)', 'REST APIs'],
    github: 'https://github.com/rajeshbiradar7',
  },
]

export default function Projects() {
  const [selectedProject, setSelectedProject] = useState(null)
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-100px' })

  return (
    <section id="projects" className="projects section" ref={ref}>
      <div className="container">
        <div className="section-header">
          <motion.span className="section-label" {...fadeUp()} animate={inView ? fadeUp().animate : {}}>
            05. Selected Work
          </motion.span>
          <motion.h2 className="section-title" {...fadeUp(0.1)} animate={inView ? fadeUp(0.1).animate : {}}>
            Featured Engineering Projects
          </motion.h2>
          <motion.p className="section-subtitle" {...fadeUp(0.12)} animate={inView ? fadeUp(0.12).animate : {}}>
            Production-oriented implementations across machine learning, embedded IoT systems, and full-stack software.
          </motion.p>
        </div>

        <div className="featured-projects">
          {featuredProjects.map((project, index) => (
            <motion.div
              key={project.id}
              className={`featured-project ${index % 2 !== 0 ? 'reversed' : ''}`}
              {...fadeUp(0.2 + index * 0.1)}
              animate={inView ? fadeUp(0.2 + index * 0.1).animate : {}}
            >
              <div className="project-image-link" onClick={() => setSelectedProject(project)}>
                <div className="project-image">
                  <img src={project.image} alt={project.title} loading="lazy" />
                  <div className="project-image-overlay">
                    <span className="overlay-case-study-btn">
                      <FiLayers /> View Case Study &amp; Architecture
                    </span>
                  </div>
                </div>
              </div>

              <div className="project-details">
                <span className="project-overline">Featured Project · {project.period}</span>
                <h3 className="project-title" onClick={() => setSelectedProject(project)}>
                  {project.title}
                </h3>

                {/* Key Metrics Pill Row */}
                {project.metrics && (
                  <div className="project-metrics-row">
                    {project.metrics.map((m, idx) => (
                      <span key={idx} className="metric-pill">
                        <strong>{m.value}</strong> {m.label}
                      </span>
                    ))}
                  </div>
                )}

                <div className="project-description-card">
                  <p>{project.description}</p>
                </div>

                <div className="project-tech-list">
                  {project.tech.map(t => (
                    <span key={t}>{t}</span>
                  ))}
                </div>

                <div className="project-links">
                  <button className="btn btn-secondary btn-sm" onClick={() => setSelectedProject(project)}>
                    <FiLayers size={14} /> Architecture &amp; Metrics
                  </button>
                  {project.github && (
                    <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                      <FiGithub size={20} />
                    </a>
                  )}
                  {project.live && (
                    <a href={project.live} target="_blank" rel="noreferrer" aria-label="Live Demo">
                      <FiExternalLink size={20} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Other Projects Grid */}
        <div className="other-projects-section">
          <h3 className="other-projects-heading">Additional Codebases &amp; Prototypes</h3>
          <div className="other-projects-grid">
            {otherProjects.map((proj, idx) => (
              <div key={idx} className="other-project">
                <div className="other-project-top">
                  <FiFolder size={32} className="folder-icon" />
                  <div className="other-project-links">
                    <a href={proj.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                      <FiGithub size={18} />
                    </a>
                  </div>
                </div>
                <h3 className="other-project-title">{proj.title}</h3>
                <p className="other-project-desc">{proj.description}</p>
                <div className="other-project-tech">
                  {proj.tech.map(t => (
                    <span key={t}>{t}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Case Study Modal */}
      <ProjectModal project={selectedProject} onClose={() => setSelectedProject(null)} />
    </section>
  )
}
