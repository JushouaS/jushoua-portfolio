export const PROFILE = {
  brandMark: 'JS.',
  name: 'Jushoua Oswald G. Santos',
  heroDisplay: 'JUSHOUA.',
  statusPill: 'Open to OJT & Entry-Level Engineering Roles',
  headline: 'BS Computer Engineering • Cybersecurity Automation, Full-Stack & IoT Systems',
  pitch:
    'I build automated security pipelines, reliable backend APIs, and practical embedded systems—turning complex problems into clean, testable software and hardware.',
  bio: "I'm Jushoua Oswald G. Santos, a fourth-year BS Computer Engineering student at the University of Science and Technology of Southern Philippines (USTP) in Cagayan de Oro City. I build practical software and hardware systems across automated cybersecurity, full-stack engineering, and IoT integration—from CI/CD security gates and network drift monitors to embedded prototypes and relational data pipelines using Python, FastAPI, PostgreSQL, Docker, and React. Outside coursework, I serve as Co-Founder and COO of ArcTech Solutions, where our team is developing CropWise as part of our student startup incubation program, combining systems design, clear communication, and hands-on execution to turn ideas into working tools.",
  email: 'santos.jushouaoswaldsantos22@gmail.com',
  github: 'https://github.com/JushouaS',
  linkedin: 'https://www.linkedin.com/in/jushoua-oswald-santos-132213311',
  location: 'Cagayan de Oro City, Philippines',
  resumeUrl: '/resume.pdf',
  portraitCutout: '/images/jushoua-cutout.png',
  portraitHoverCutout: '/images/jushoua-cutout-hover.png',
  portraitFull: '/images/jushoua-portrait.jpg',
}

export const NAV_LINKS = [
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Skills', href: '#skills' },
  { label: 'About', href: '#about' },
  { label: 'Contact', href: '#contact' },
]

export const CORE_STACK_STRIP = [
  'FASTAPI',
  'POSTGRESQL',
  'POSTGIS',
  'SEMGREP',
  'TRIVY',
  'NUCLEI',
  'NMAP',
  'COWRIE',
  'DOCKER',
  'REACT',
  'ESP32',
  'RASPBERRY PI',
  'LORA SX1262',
  'OPENCV',
  'SCIKIT-LEARN',
  'FASTIFY 5',
  'FLUTTER',
]

export const PROOF_HIGHLIGHTS = [
  {
    index: '01',
    title: 'MediStock Validation Suite',
    detail: '100% DAR (78/78), 98.46% NRR, 96% SAR, 98.15% OFP, 87.0 SUS & 48h Crash-Free',
    metric: '100% DAR',
    projectId: 'medistock',
  },
  {
    index: '02',
    title: 'Log Triage Throughput Benchmark',
    detail: 'Deterministic rules + scikit-learn Isolation Forest across auth.log, Nginx & JSON',
    metric: '100K LINES',
    projectId: 'log-triage-tool',
  },
  {
    index: '03',
    title: 'Security Audit & Remediation PR',
    detail: 'Collaborative full-stack SAST/DAST audit of ecommerce_site_vulnerable',
    metric: 'DEC 2026',
    projectId: null,
    href: 'https://github.com/JushouaS/ecommerce_site_vulnerable-remediation',
  },
  {
    index: '04',
    title: 'Robothon 2026 CpE Challenge — chisMESH',
    detail: 'Off-grid AES-128 self-healing LoRa SX1262 flood mesh with 72h LiFePO4 backup',
    metric: '72H BACKUP',
    projectId: 'chismesh',
  },
  {
    index: '05',
    title: 'Student Startup Incubation — CropWise',
    detail: 'Co-Founder & COO, Team ArcTech Solutions · 7-in-1 Solar Soil & Offline AI',
    metric: 'ARCTECH',
    projectId: 'cropwise',
  },
]

export const ENGINEERING_PROCESS = [
  {
    step: '01',
    title: 'THREAT & SYSTEM MODEL',
    desc: 'Map real failure modes, attack surfaces, hardware budgets, and constraints before writing a single line.',
  },
  {
    step: '02',
    title: 'AUTOMATE & INSTRUMENT',
    desc: 'Wire CI/CD security gates, relational/spatial schemas, and deterministic sensor loops for observability.',
  },
  {
    step: '03',
    title: 'BENCHMARK & STRESS-TEST',
    desc: 'Verify against reproducible metrics—78/78 dispense trials, 48h stability runs, and 100k-line log suites.',
  },
  {
    step: '04',
    title: 'SHIP CLEAN INTERFACES',
    desc: 'Deliver clear dashboards, actionable alerts, and documentation teams can actually operate.',
  },
]

export const EXPERIENCE_TIMELINE = [
  {
    id: 'arctech-coo',
    period: 'PRESENT · INCUBATION',
    role: 'Co-Founder & Chief Operating Officer (COO)',
    organization: 'ArcTech Solutions',
    location: 'Cagayan de Oro City, Philippines',
    summary:
      'Participating in the student startup incubation program; leading operations, strategy, and product coordination across CropWise, OROCLE, chisMESH, and Brownie.',
    highlights: [
      'Directs operations, execution roadmaps, and stakeholder communication for CropWise under the student startup incubation program.',
      'Coordinates hardware/software engineering alignment across Team ArcTech Solutions ventures (CropWise, OROCLE, chisMESH, Brownie).',
    ],
  },
  {
    id: 'security-audit',
    period: 'DEC 2026',
    role: 'Security Audit & Remediation',
    organization: 'ecommerce_site_vulnerable',
    location: 'Collaborative AppSec PR',
    summary:
      'Collaborative full-stack SAST/DAST audit and remediation PR using Semgrep, Nuclei, and Nmap.',
    highlights: [
      'Partnered in a 2-person full-stack security audit combining Semgrep SAST, Nuclei, and Nmap DAST across the web application.',
      'Implemented targeted security fixes and submitted remediation Pull Request #5 on GitHub.',
    ],
    repo: 'https://github.com/JushouaS/ecommerce_site_vulnerable-remediation',
  },
  {
    id: 'ustp-education',
    period: 'EXPECTED 2027',
    role: 'BS Computer Engineering',
    organization: 'University of Science and Technology of Southern Philippines (USTP)',
    location: 'Cagayan de Oro City, Philippines',
    summary:
      'Fourth-year BS Computer Engineering student specializing in cybersecurity automation, backend systems, computer vision, and embedded IoT.',
    highlights: [
      'Undergraduate Thesis (CEREBROIL): Hybrid 3D Kinect v2 depth weight estimation & 2D CNN behavior classification on Raspberry Pi 4.',
      'Hands-on engineering across microprocessors, relational/PostGIS databases, networks, and full-stack software.',
    ],
  },
]

export const SKILL_GROUPS = [
  {
    id: 'languages',
    title: 'Languages',
    skills: ['Python', 'C', 'MicroPython', 'JavaScript/TypeScript', 'SQL', 'MIPS/x86 Assembly'],
  },
  {
    id: 'security',
    title: 'Security & QA',
    skills: [
      'Semgrep',
      'Trivy',
      'Nuclei',
      'Nmap',
      'Cowrie',
      'Schemathesis',
      'GitHub Actions CI/CD',
    ],
  },
  {
    id: 'backend',
    title: 'Backend & Data',
    skills: [
      'FastAPI',
      'Fastify 5',
      'PostgreSQL',
      'PostGIS',
      'SQLAlchemy',
      'Firebase',
      'Docker',
      'Tailscale',
    ],
  },
  {
    id: 'frontend',
    title: 'Frontend & Mobile',
    skills: ['React', 'Vite', 'Tailwind CSS', 'Flutter'],
  },
  {
    id: 'ai-embedded',
    title: 'AI & Embedded',
    skills: [
      'YOLO11',
      'OpenCV',
      'scikit-learn',
      'XGBoost',
      'Tesseract OCR',
      'Raspberry Pi 4/5',
      'ESP32 / ESP32-C3',
      'Pi Pico',
      'Arduino',
      'LoRa (SX1262)',
    ],
  },
]
