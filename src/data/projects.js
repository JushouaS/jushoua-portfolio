export const PROJECT_CATEGORIES = [
  'All',
  'Cybersecurity & Automation',
  'Full-Stack & AI',
  'IoT & Hardware',
  'Civic & Startup',
]

export const PROJECTS = [
  // ── Cybersecurity & Automation (5) ─────────────────────────────
  {
    id: 'devsecops-gate-tracker',
    index: '01',
    title: 'devsecops-gate-tracker',
    subtitle: 'CI/CD Security Gate & Vulnerability Tracker',
    category: 'Cybersecurity & Automation',
    period: '2026',
    role: 'Security & Full-Stack Engineer',
    visualType: '3D Concept Render',
    summary:
      'Automated DevSecOps CI/CD security gate (Semgrep, Trivy, Nuclei) with PR reporting and a FastAPI + PostgreSQL + React vulnerability tracker.',
    description:
      'End-to-end automated CI/CD security gating pipeline uniting Semgrep (SAST), Trivy (container & secrets), and Nuclei (DAST) inside GitHub Actions. Normalizes and fingerprints findings, posts structured pull-request security summaries, and syncs vulnerability lifecycles into a FastAPI + PostgreSQL + React tracker dashboard.',
    image: '/images/devsecops-gate-tracker.jpg',
    gallery: [
      {
        src: '/images/devsecops-gate-tracker.jpg',
        caption: '3D architectural concept representing multi-stage CI/CD security gating',
      },
    ],
    repo: 'https://github.com/JushouaS/devsecops-gate-tracker',
    tags: ['GitHub Actions', 'Semgrep', 'Trivy', 'Nuclei', 'FastAPI', 'PostgreSQL', 'React'],
    featuredTags: ['Semgrep', 'Trivy', 'FastAPI'],
    metrics: [
      { label: 'Scanners', value: 'SAST + CVE + DAST' },
      { label: 'PR Gate', value: 'Automated Report' },
      { label: 'Persistence', value: 'PostgreSQL JSONB' },
    ],
    highlights: [
      'Orchestrates Semgrep, Trivy, and Nuclei automatically on every Pull Request and push via GitHub Actions.',
      'Fingerprints and deduplicates findings across runs, automatically marking remediated vulnerabilities as resolved.',
      'Ingests scan telemetry via authenticated FastAPI endpoints into PostgreSQL and visualizes trends in React.',
    ],
  },
  {
    id: 'attack-surface-monitor',
    index: '02',
    title: 'attack-surface-monitor',
    subtitle: 'Continuous Exposure & Drift Detection',
    category: 'Cybersecurity & Automation',
    period: '2026',
    role: 'Security Automation Engineer',
    visualType: 'Live Interface',
    summary:
      'Automated attack-surface monitoring and drift detection service with scheduled Nmap + TLS expiry scans, PostgreSQL snapshot diffing, and Discord/Telegram webhook alerts.',
    description:
      'Scheduled external/lab exposure monitoring service that executes automated Nmap port scans and TLS certificate expiry checks, persists structured snapshots in PostgreSQL, diffs every new scan against baseline state to flag unexpected port or service drift, and dispatches instant Discord and Telegram webhook alerts.',
    image: '/images/attack-surface-monitor.png',
    gallery: [
      {
        src: '/images/attack-surface-monitor.png',
        caption: 'Actual dashboard screenshot showing monitored targets, open ports, and drift timeline',
      },
    ],
    repo: 'https://github.com/JushouaS/attack-surface-monitor',
    tags: ['Python', 'Nmap', 'PostgreSQL', 'FastAPI', 'Docker', 'Webhooks'],
    featuredTags: ['Python', 'Nmap', 'PostgreSQL'],
    metrics: [
      { label: 'Diff Engine', value: 'Snapshot Drift' },
      { label: 'Alerting', value: 'Discord / Telegram' },
      { label: 'Probes', value: 'Nmap + TLS Expiry' },
    ],
    highlights: [
      'Runs scheduled Nmap service/port enumeration and TLS certificate expiration monitoring across isolated targets.',
      'Compares consecutive PostgreSQL snapshots to detect newly exposed ports, service banner changes, and expiring certificates.',
      'Ships real-time severity-tagged alerts to Discord and Telegram webhooks alongside a containerized FastAPI dashboard.',
    ],
  },
  {
    id: 'openapi-qa-tester',
    index: '03',
    title: 'openapi-qa-tester',
    subtitle: 'OpenAPI Contract & Authorization Regression',
    category: 'Cybersecurity & Automation',
    period: '2026',
    role: 'AppSec & QA Engineer',
    visualType: 'CI Report Capture',
    summary:
      'Defensive OpenAPI contract and authorization regression tester (schema validation, unauthenticated checks, cross-user isolation, role enforcement) with Markdown/HTML CI reports.',
    description:
      'Automated API security and contract verification framework combining Schemathesis and pytest to validate OpenAPI schemas while systematically testing unauthenticated endpoint rejection, cross-user tenant isolation (IDOR prevention), and RBAC role enforcement—generating readable Markdown and HTML reports in GitHub Actions.',
    image: '/images/openapi-qa-tester.png',
    gallery: [
      {
        src: '/images/openapi-qa-tester.png',
        caption: 'Actual generated HTML/Markdown CI security & contract verification report',
      },
    ],
    repo: 'https://github.com/JushouaS/openapi-qa-tester',
    tags: ['OpenAPI', 'Schemathesis', 'pytest', 'FastAPI', 'GitHub Actions'],
    featuredTags: ['OpenAPI', 'Schemathesis', 'pytest'],
    metrics: [
      { label: 'Auth Suite', value: 'IDOR & RBAC' },
      { label: 'Contract', value: 'OpenAPI Schema' },
      { label: 'CI Output', value: 'Markdown & HTML' },
    ],
    highlights: [
      'Automates OpenAPI schema conformance and stateful fuzzing via Schemathesis against FastAPI services.',
      'Verifies unauthenticated access blocks, cross-user resource isolation, and role-based permission boundaries.',
      'Produces deterministic Markdown and HTML audit reports directly in GitHub Actions CI workflows.',
    ],
  },
  {
    id: 'log-triage-tool',
    index: '04',
    title: 'log-triage-tool',
    subtitle: 'Multi-Format Log Parser & Anomaly Scoring',
    category: 'Cybersecurity & Automation',
    period: '2026',
    role: 'Detection & SOC Engineer',
    visualType: 'Triage Report',
    summary:
      'Multi-format server log parser (auth.log, Nginx, JSON) combining deterministic security rules and scikit-learn Isolation Forest anomaly scoring with reproducible 100k-line throughput benchmarking.',
    description:
      'High-throughput SOC triage utility built to normalize heterogeneous auth.log, Nginx access logs, and structured JSON logs into a unified event pipeline. Pairs deterministic brute-force/scanner detection rules with scikit-learn Isolation Forest anomaly scoring and a reproducible 100,000-line throughput benchmark suite.',
    image: '/images/log-triage-tool.png',
    gallery: [
      {
        src: '/images/log-triage-tool.png',
        caption: 'Actual log triage analytical report with deterministic findings, anomaly scores, and benchmark',
      },
    ],
    repo: 'https://github.com/JushouaS/log-triage-tool',
    tags: ['Python', 'scikit-learn', 'FastAPI', 'SOC', 'Automation'],
    featuredTags: ['Python', 'scikit-learn', 'SOC'],
    metrics: [
      { label: 'Benchmark', value: '100k-Line Suite' },
      { label: 'Inputs', value: 'auth.log / Nginx / JSON' },
      { label: 'Detection', value: 'Rules + IsoForest' },
    ],
    highlights: [
      'Parses and normalizes auth.log, Nginx, and structured JSON logs into a consistent security event schema.',
      'Combines fast deterministic signatures with scikit-learn Isolation Forest unsupervised anomaly scoring.',
      'Includes a reproducible 100k-line throughput benchmark and FastAPI reporting interface for rapid triage.',
    ],
  },
  {
    id: 'honeypot-telemetry-dashboard',
    index: '05',
    title: 'honeypot-telemetry-dashboard',
    subtitle: 'Cowrie SSH Honeypot Pipeline & Threat Briefs',
    category: 'Cybersecurity & Automation',
    period: '2026',
    role: 'Blue Team & Full-Stack Engineer',
    visualType: 'Live Interface',
    summary:
      'Isolated Cowrie SSH honeypot telemetry pipeline (PostgreSQL + FastAPI + React) with a safe local lab simulator and automated threat report generator.',
    description:
      'Containerized Blue Team telemetry architecture capturing SSH/Telnet intrusion attempts from an isolated Cowrie honeypot into PostgreSQL. Includes a safe local lab traffic simulator for reproducible demonstrations, FastAPI analytics endpoints, a React threat dashboard, and an automated threat intelligence report generator.',
    image: '/images/honeypot-telemetry-dashboard.png',
    gallery: [
      {
        src: '/images/honeypot-telemetry-dashboard.png',
        caption: 'Actual Cowrie SSH honeypot dashboard tracking credential pairs, top commands, and sessions',
      },
    ],
    repo: 'https://github.com/JushouaS/honeypot-telemetry-dashboard',
    tags: ['Cowrie', 'Blue Team', 'PostgreSQL', 'FastAPI', 'React', 'Docker'],
    featuredTags: ['Cowrie', 'FastAPI', 'React'],
    metrics: [
      { label: 'Sensor', value: 'Cowrie SSH' },
      { label: 'Lab Mode', value: 'Safe Simulator' },
      { label: 'Reporting', value: 'Auto Threat Brief' },
    ],
    highlights: [
      'Ingests Cowrie SSH honeypot sessions, credential pairs, and executed commands into PostgreSQL.',
      'Provides an isolated Docker Compose lab simulator so detection dashboards can be verified safely offline.',
      'Visualizes attacker TTPs in React and exports automated threat summary reports via FastAPI.',
    ],
  },

  // ── Full-Stack & AI (2) ────────────────────────────────────────
  {
    id: 'smart-receipt-automator',
    index: '06',
    title: 'smart-receipt-automator',
    subtitle: 'Local Tesseract OCR & HITL Expense Pipeline',
    category: 'Full-Stack & AI',
    period: '2026',
    role: 'Full-Stack & Computer Vision Engineer',
    visualType: 'Live Interface',
    summary:
      'Receipt and bill scanner using local Tesseract OCR + OpenCV preprocessing, automated categorization, duplicate/price-spike/due-date alerts, and human-in-the-loop correction accuracy tracking (₱ default).',
    description:
      'Privacy-first document automation platform using OpenCV image deskewing/thresholding and local Tesseract OCR to extract structured line items and Philippine Peso (₱) totals from receipts and utility bills. Automates expense categorization, flags duplicate entries, price spikes, and upcoming due dates, and logs human-in-the-loop edits to track extraction accuracy over time.',
    image: '/images/smart-receipt-automator.png',
    gallery: [
      {
        src: '/images/smart-receipt-automator.png',
        caption: 'Actual dashboard screenshot with ₱ expense totals, active alerts, and OCR accuracy tracking',
      },
    ],
    repo: 'https://github.com/JushouaS/smart-receipt-automator',
    tags: ['Tesseract OCR', 'OpenCV', 'FastAPI', 'PostgreSQL', 'React', 'Docker'],
    featuredTags: ['Tesseract OCR', 'OpenCV', 'FastAPI'],
    metrics: [
      { label: 'OCR Engine', value: 'Local Tesseract' },
      { label: 'Currency', value: '₱ PHP Default' },
      { label: 'Quality Loop', value: 'HITL Accuracy' },
    ],
    highlights: [
      'Preprocesses noisy mobile receipt photos with OpenCV before running offline Tesseract OCR extraction.',
      'Detects duplicate receipts, sudden merchant price spikes, and upcoming bill due dates automatically.',
      'Tracks human-in-the-loop field corrections in PostgreSQL to measure and improve parser accuracy.',
    ],
  },
  {
    id: 'anilytics',
    index: '07',
    title: 'AniLytics',
    subtitle: 'Philippine Regional Rice Yield ML Web App',
    category: 'Full-Stack & AI',
    period: 'Oct 2025',
    role: 'Machine Learning & Web Developer',
    visualType: '3D Spatial Relief',
    summary:
      'Rice yield prediction ML web app comparing Linear Regression and Random Forest models across Philippine regions (Oct 2025).',
    description:
      'Agricultural machine learning web application built to forecast rice yield performance across Philippine regions. Benchmarks Linear Regression against Random Forest regression models so users can explore regional predictions, model accuracy trade-offs, and seasonal production trends through an accessible web interface.',
    image: '/images/anilytics.jpg',
    gallery: [
      {
        src: '/images/anilytics.jpg',
        caption: '3D topographic rice-terrace sculptural visual representing Philippine regional yield modeling',
      },
    ],
    repo: 'https://github.com/JushouaS/AniLytics_PIT',
    tags: ['Python', 'ML', 'Random Forest', 'Web App'],
    featuredTags: ['Python', 'Random Forest', 'ML'],
    metrics: [
      { label: 'Models', value: 'LR vs Random Forest' },
      { label: 'Geography', value: 'Philippine Regions' },
      { label: 'Shipped', value: 'Oct 2025' },
    ],
    highlights: [
      'Evaluated and compared Linear Regression and Random Forest regressors on Philippine regional rice production datasets.',
      'Built an interactive web application to visualize predicted yields and comparative model error metrics.',
      'Delivered clear decision-support outputs tailored for regional agricultural planning.',
    ],
  },

  // ── IoT & Hardware (4) ─────────────────────────────────────────
  {
    id: 'cerebroil',
    index: '08',
    title: 'CEREBROIL',
    subtitle: 'Undergraduate Thesis · 3D Depth & CNN Poultry AI',
    category: 'IoT & Hardware',
    period: '2026 – 2027',
    role: 'Lead Thesis Engineer',
    visualType: '3D Setup + Live UI (4 Views)',
    summary:
      'Undergraduate Thesis: Hybrid 3D depth imaging (Microsoft Kinect v2) for non-contact broiler weight estimation and 2D CNN behavioral classification on Raspberry Pi 4, Dahua IR CCTV, DHT22/MQ-137 sensors, Fastify 5, PostgreSQL, and React dashboard.',
    description:
      'BS Computer Engineering undergraduate thesis integrating non-contact 3D depth imaging via Microsoft Kinect v2 (mounted at 1.5 m) for broiler weight estimation alongside 2D CNN behavioral classification from a Dahua IR bullet CCTV camera (2.0 m) inside a 3.0 m × 1.8 m experimental pen. Runs edge sensing on Raspberry Pi 4 with head-height DHT22 temperature/humidity and MQ-137 ammonia sensors, streaming real-time flock telemetry to a Fastify 5 + PostgreSQL backend and React monitoring console.',
    image: '/images/cerebroil-setup.jpg',
    gallery: [
      {
        src: '/images/cerebroil-setup.jpg',
        caption: '3D architectural render of the physical 3.0 m × 1.8 m broiler pen with 1.5 m Kinect v2 depth sensor, 2.0 m IR CCTV bullet camera, and head-height DHT22/MQ-137 sensors',
      },
      {
        src: '/images/cerebroil-dashboard.png',
        caption: 'Actual CEREBROIL telemetry dashboard tracking flock weight trend, climate, and ammonia ppm',
      },
      {
        src: '/images/cerebroil-flock.png',
        caption: 'Flock tracking and behavioral activity monitoring view',
      },
      {
        src: '/images/cerebroil-alerts.png',
        caption: 'Automated environmental and anomaly alert console',
      },
    ],
    repo: 'https://github.com/JushouaS/Thesis',
    tags: ['Raspberry Pi 4', 'Kinect v2', '2D CNN', 'Fastify 5', 'PostgreSQL', 'React'],
    featuredTags: ['Kinect v2', '2D CNN', 'Raspberry Pi 4'],
    metrics: [
      { label: 'Depth Sensor', value: 'Kinect v2 3D' },
      { label: 'Vision Model', value: '2D CNN + IR CCTV' },
      { label: 'Edge Stack', value: 'RPi 4 · DHT22 · MQ-137' },
    ],
    highlights: [
      'Non-contact broiler weight estimation using Microsoft Kinect v2 3D depth frames to reduce handling stress.',
      '2D CNN behavioral classification paired with Dahua IR CCTV for 24/7 flock activity monitoring.',
      'Edge environmental sensing (DHT22 + MQ-137 ammonia) on Raspberry Pi 4 backed by Fastify 5, PostgreSQL, and React.',
    ],
  },
  {
    id: 'medistock',
    index: '09',
    title: 'MediStock',
    subtitle: 'Smart 3-Compartment IoT Medicine Dispenser',
    category: 'IoT & Hardware',
    period: 'May 2026',
    role: 'Embedded Systems & Full-Stack Lead',
    visualType: '3D Industrial Render',
    summary:
      'Smart 3-compartment IoT medicine dispenser (ESP32, SG90 servos, dual TCRT-5000 IR sensors with auto_stop_on_detection, OLED LCD, Firebase Realtime DB/FCM, SMTP alerts, React.js/Node.js dashboard, ₱2,875 BOM).',
    description:
      'Low-cost, high-reliability automated medication adherence dispenser built on ESP32 (C/C++) with three SG90 servo compartments, dual TCRT-5000 infrared drop-verification sensors implementing auto_stop_on_detection, an OLED status display, Firebase Realtime Database + FCM push notifications, SMTP escalation alerts, and a React.js/Node.js caregiver dashboard—all within a ₱2,875 Bill of Materials.',
    image: '/images/medistock.jpg',
    gallery: [
      {
        src: '/images/medistock.jpg',
        caption: '3D industrial hardware design of the 3-compartment countertop IoT medicine dispenser',
      },
    ],
    repo: null,
    tags: ['ESP32', 'C/C++', 'IR Sensors', 'Firebase', 'React.js', 'IoT'],
    featuredTags: ['ESP32', 'C/C++', 'Firebase'],
    metrics: [
      { label: 'DAR (78/78)', value: '100%' },
      { label: 'NRR / SAR / OFP', value: '98.46% / 96% / 98.15%' },
      { label: 'SUS Score', value: '87.0' },
      { label: 'Endurance / BOM', value: '48h Crash-Free · ₱2,875' },
    ],
    highlights: [
      'Verified 100% DAR (78/78), 98.46% NRR, 96% SAR, 98.15% OFP, 87.0 SUS score, and a 48h crash-free test (May 2026).',
      'Engineered dual TCRT-5000 optical drop verification with auto_stop_on_detection across 3 SG90 servo compartments.',
      'Integrated OLED LCD, Firebase Realtime DB/FCM, SMTP alerts, and React.js/Node.js dashboard at a ₱2,875 BOM.',
    ],
  },
  {
    id: 'footmop-vendo',
    index: '10',
    title: 'Footmop Vendo',
    subtitle: 'Automated Raspberry Pi Kiosk & Flutter App',
    category: 'IoT & Hardware',
    period: 'Sep – Nov 2026',
    role: 'Embedded & Mobile Developer',
    visualType: 'Kiosk UI (3 Screens)',
    summary:
      'Automated Raspberry Pi kiosk prototype featuring an XPT2046 LCD GUI, physical GPIO buttons, coin acceptor integration, and a companion Flutter stock-tracking app (Sep–Nov 2026).',
    description:
      'Self-service Raspberry Pi vending kiosk prototype engineered with an XPT2046 touchscreen LCD interface, physical GPIO push-button controls, pulse-based coin acceptor payment handling, dispensing state fault-locks, admin PIN diagnostics, and a companion Flutter application for live inventory and sales tracking.',
    image: '/images/footmop-vendo.png',
    gallery: [
      {
        src: '/images/footmop-vendo.png',
        caption: 'Actual XPT2046 kiosk landing touchscreen GUI',
      },
      {
        src: '/images/footmop-dispensing.png',
        caption: 'Active dispensing state with timeout protection',
      },
      {
        src: '/images/footmop-admin.png',
        caption: 'PIN-protected admin console for stock control, sales CSV, and hardware tests',
      },
    ],
    repo: 'https://github.com/JushouaS/EmbedniJuswa',
    tags: ['Raspberry Pi', 'Flutter', 'GPIO', 'Embedded'],
    featuredTags: ['Raspberry Pi', 'Flutter', 'GPIO'],
    metrics: [
      { label: 'Display', value: 'XPT2046 LCD GUI' },
      { label: 'Hardware I/O', value: 'GPIO + Coin Pulse' },
      { label: 'Companion', value: 'Flutter Stock App' },
    ],
    highlights: [
      'Built a full kiosk state machine covering landing, quantity selection, partial coin tracking, dispensing, and fault recovery.',
      'Integrated physical GPIO buttons, coin acceptor pulse counting, and an admin PIN menu with hardware tests and sales CSV export.',
      'Paired the kiosk with a companion Flutter mobile app for remote stock visibility (Sep–Nov 2026).',
    ],
  },
  {
    id: 'inerti-a',
    index: '11',
    title: 'Inerti-A',
    subtitle: 'Smart Belt Buckle Wearable for Fall Detection',
    category: 'IoT & Hardware',
    period: 'Mar 2026',
    role: 'Embedded Hardware Prototyper',
    visualType: '3D Hardware Render',
    summary:
      'Smart belt buckle prototype for elderly fall detection using ESP32-C3 and MPU6050 IMU sensor (Mar 2026).',
    description:
      'Discreet waist-mounted wearable safety prototype built into a belt buckle form factor for elderly fall detection. Uses a compact RISC-V ESP32-C3 microcontroller paired with an MPU6050 6-axis accelerometer/gyroscope to monitor center-of-mass impact vectors and post-fall posture orientation while minimizing wrist-motion false positives.',
    image: '/images/inerti-a.jpg',
    gallery: [
      {
        src: '/images/inerti-a.jpg',
        caption: '3D industrial wearable render of the compact titanium smart belt buckle enclosure',
      },
    ],
    repo: null,
    tags: ['ESP32-C3', 'MPU6050', 'Wearable', 'IoT'],
    featuredTags: ['ESP32-C3', 'MPU6050', 'Wearable'],
    metrics: [
      { label: 'Controller', value: 'ESP32-C3' },
      { label: 'IMU Sensor', value: 'MPU6050 6-DOF' },
      { label: 'Prototype', value: 'Mar 2026' },
    ],
    highlights: [
      'Designed around a compact waist-mounted belt buckle enclosure to track true center-of-mass acceleration.',
      'Combines ESP32-C3 wireless telemetry with MPU6050 impact-threshold and tilt-angle verification.',
      'Focused on practical ergonomics and reliable alert triggers for elderly home safety.',
    ],
  },

  // ── Civic & Startup — Team ArcTech Solutions (4) ───────────────
  {
    id: 'cropwise',
    index: '12',
    title: 'CropWise',
    subtitle: 'Team ArcTech Solutions · Solar 7-in-1 Soil & AI',
    category: 'Civic & Startup',
    period: 'Active Venture',
    role: 'Co-Founder & COO · ArcTech Solutions',
    visualType: '3D Hardware Render',
    summary:
      'Solar- and battery-powered 7-in-1 soil-health monitoring device paired with an offline-capable AI farm management mobile app developed under the student startup incubation program.',
    description:
      'Flagship AgriTech product by ArcTech Solutions developed under the student startup incubation program. Combines an off-grid solar- and battery-powered 7-in-1 soil-health monitoring device with an offline-capable AI farm management mobile app built for low-connectivity agricultural communities.',
    image: '/images/cropwise.jpg',
    gallery: [
      {
        src: '/images/cropwise.jpg',
        caption: '3D industrial product render of the off-grid solar 7-in-1 soil-health sensor probe',
      },
    ],
    repo: null,
    tags: ['AgriTech', 'IoT', 'Solar', 'Offline AI', 'Startup'],
    featuredTags: ['AgriTech', 'Solar IoT', 'Offline AI'],
    metrics: [
      { label: 'Hardware', value: '7-in-1 Soil Node' },
      { label: 'Power', value: 'Solar + Battery' },
      { label: 'Program', value: 'Startup Incubation' },
    ],
    highlights: [
      'Developed by Team ArcTech Solutions under the student startup incubation program.',
      'Pairs solar- and battery-powered 7-in-1 field soil diagnostics with an offline-capable AI mobile farm management app.',
      'Leading operations, strategy, and product coordination as Co-Founder & COO.',
    ],
  },
  {
    id: 'orocle',
    index: '13',
    title: 'OROCLE',
    subtitle: 'Team ArcTech Solutions · Economic Foresight Engine',
    category: 'Civic & Startup',
    period: 'Nov 2026',
    role: 'Co-Founder & COO · Systems Architect',
    visualType: '3D Spatial Maquette',
    summary:
      'Cognitive Leading-indicator Engine: early-warning economic foresight concept for Cagayan de Oro unifying siloed LGU Excel, PDF, and GIS exports (permits, zoning, CPI) into a 4-layer pipeline (Diagnostic Audit → Universal Translator → PostGIS Store → Watchdog Console) using privacy-safe aggregated barangay counts across District I & II for Oro-TIPC, LIIB & DRP, and Region X LGUs (Nov 2026).',
    description:
      'Civic economic foresight architecture designed for Cagayan de Oro City and Region X LGUs. Unifies fragmented municipal Excel, PDF, and GIS exports (business permits, zoning changes, CPI metrics) through a 4-layer pipeline—Diagnostic Audit → Universal Translator → PostGIS Store → Watchdog Console—using strictly privacy-safe aggregated barangay counts across District I & II for Oro-TIPC, LIIB & DRP, and Region X LGUs.',
    image: '/images/orocle.jpg',
    gallery: [
      {
        src: '/images/orocle.jpg',
        caption: '3D architectural spatial maquette representing PostGIS urban economic density signals',
      },
    ],
    repo: null,
    tags: ['PostGIS', 'Data Pipeline', 'Civic Tech', 'Spatial Analytics'],
    featuredTags: ['PostGIS', 'Civic Tech', 'Spatial'],
    metrics: [
      { label: 'Architecture', value: '4-Layer Pipeline' },
      { label: 'Jurisdiction', value: 'CDO District I & II' },
      { label: 'Privacy', value: 'Aggregated Barangay' },
    ],
    highlights: [
      'Unifies siloed LGU Excel, PDF, and GIS exports (permits, zoning, CPI) into a single PostGIS spatial store.',
      'Structured as Diagnostic Audit → Universal Translator → PostGIS Store → Watchdog Console.',
      'Uses privacy-safe aggregated barangay counts for Oro-TIPC, LIIB & DRP, and Region X LGUs (Nov 2026).',
    ],
  },
  {
    id: 'chismesh',
    index: '14',
    title: 'chisMESH',
    subtitle: 'Team ArcTech Solutions · Self-Healing LoRa Mesh',
    category: 'Civic & Startup',
    period: 'Sep 2026',
    role: 'Co-Founder & COO · Embedded Network Architect',
    visualType: '3D Hardware Render',
    summary:
      'Continuous Hazard Information Stream (Robothon 2026 CpE Challenge): off-grid solar ESP32 + SX1262 self-healing LoRa mesh network for flood early warning in Cagayan de Oro with multi-sensor cross-validation, AES-128 encryption & authentication, RSSI-based rerouting, geofenced rescue-unit dispatch, and 72-hour LiFePO4 backup (Sep 2026).',
    description:
      'Off-grid disaster resilience architecture built for the Robothon 2026 CpE Challenge to deliver flood early warning across Cagayan de Oro when cellular and grid infrastructure fail. Uses solar ESP32 + SX1262 nodes forming a self-healing LoRa mesh with RSSI-based rerouting, multi-sensor cross-validation, AES-128 encryption and authentication, geofenced rescue-unit dispatch, and 72-hour LiFePO4 backup.',
    image: '/images/chismesh.jpg',
    gallery: [
      {
        src: '/images/chismesh.jpg',
        caption: '3D hardware render of the weatherproof off-grid solar ESP32 + SX1262 LoRa mesh relay node',
      },
    ],
    repo: null,
    tags: ['ESP32', 'LoRa SX1262', 'AES-128', 'Mesh Network', 'Disaster Tech'],
    featuredTags: ['LoRa SX1262', 'AES-128', 'ESP32'],
    metrics: [
      { label: 'Security', value: 'AES-128 Auth' },
      { label: 'Autonomy', value: '72h LiFePO4' },
      { label: 'Routing', value: 'RSSI Self-Healing' },
    ],
    highlights: [
      'Engineered for the Robothon 2026 CpE Challenge to sustain flood telemetry across Cagayan de Oro off-grid.',
      'Combines multi-sensor cross-validation, AES-128 encryption/authentication, and dynamic RSSI-based rerouting.',
      'Supports geofenced rescue-unit dispatch backed by solar charging and 72-hour LiFePO4 backup (Sep 2026).',
    ],
  },
  {
    id: 'brownie',
    index: '15',
    title: 'Brownie',
    subtitle: 'Team ArcTech Solutions · Solar Grading Rover',
    category: 'Civic & Startup',
    period: 'Oct 2026',
    role: 'Co-Founder & COO · Robotics Systems Lead',
    visualType: '3D Industrial Rover',
    summary:
      'Solar-powered, weatherproof (target IP65) mobile rover proposal for in-field sorting, grading, and transport of pineapple harvests in Bukidnon using Raspberry Pi 4/5 + ESP32/Arduino, sealed light-controlled grading chamber, classical CV + lightweight defect classifier, load cells, servo gate (Grade A/B, Reject, Review bins), 100–200 W solar + MPPT + LiFePO4, and ₱103,000 planning estimate (Oct 2026).',
    description:
      'Autonomous agricultural robotics proposal engineered for Bukidnon pineapple plantations. Integrates a weatherproof (target IP65) solar rover powered by 100–200 W solar panels, MPPT charge controller, and LiFePO4 storage with dual-tier compute (Raspberry Pi 4/5 + ESP32/Arduino), a sealed light-controlled grading chamber combining classical CV, a lightweight defect classifier, and load cells to actuate a servo sorting gate into Grade A/B, Reject, and Review bins—budgeted at a ₱103,000 planning estimate.',
    image: '/images/brownie.jpg',
    gallery: [
      {
        src: '/images/brownie.jpg',
        caption: '3D industrial robotics concept of the weatherproof IP65 solar pineapple grading rover',
      },
    ],
    repo: null,
    tags: ['Raspberry Pi', 'Computer Vision', 'Robotics', 'Solar', 'AgriTech'],
    featuredTags: ['Robotics', 'Computer Vision', 'Solar'],
    metrics: [
      { label: 'Planning BOM', value: '₱103,000' },
      { label: 'Enclosure', value: 'Target IP65' },
      { label: 'Power', value: '100–200W Solar + MPPT' },
    ],
    highlights: [
      'Dual-compute robotics architecture pairing Raspberry Pi 4/5 vision processing with ESP32/Arduino actuation.',
      'Sealed light-controlled grading chamber combines classical CV, a lightweight defect classifier, and load-cell weighing.',
      'Servo gate routes harvests into Grade A/B, Reject, and Review bins with a ₱103,000 planning estimate (Oct 2026).',
    ],
  },
]
