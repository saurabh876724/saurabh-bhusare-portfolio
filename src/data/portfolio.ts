// Single source of truth for portfolio content.
// Every value below was verified from local project sources or the GitHub API
// during the Phase 1 audit. Optional fields are null when unverified - never invented.

export interface PersonalInfo {
  name: string
  firstName: string
  role: string
  headline: string
  intro: string
  education: {
    degree: string
    institute: string
    university: string
    graduationYear: number
    cgpa: string
  }
  location: string
}

export interface SocialLink {
  id: 'github' | 'linkedin' | 'email' | 'resume'
  label: string
  href: string
  download?: boolean
}

export interface SkillGroup {
  id: string
  label: string
  skills: string[]
}

export interface ProjectMetric {
  label: string
  value: string
}

export interface GalleryImage {
  src: string
  label: string
}

export interface ArchitectureLayer {
  label: string
  nodes: string[]
}

export interface Project {
  id: string
  title: string
  tagline: string
  shortDescription: string
  problem: string
  solution: string
  stack: string[]
  features: string[]
  metrics: ProjectMetric[]
  githubUrl: string | null
  liveUrl: string | null
  gallery: GalleryImage[]
  coverImage: string | null
  architecture: ArchitectureLayer[]
  architectureNote: string
  role: string
  teamNote?: string
}

export interface Experience {
  id: string
  role: string
  company: string
  period: string
  location: string | null
  bullets: string[]
  tech: string[]
}

export interface Achievement {
  id: string
  title: string
  description: string
}

export interface Certification {
  id: string
  name: string
  issuer: string
  kind: 'certification' | 'course-completion'
  verifyUrl?: string
}

export const contact = {
  heading: "Let's Build Something Intelligent.",
  copy: "I'm open to opportunities in Artificial Intelligence, Machine Learning, Python Backend Development and Generative AI. Feel free to reach out to discuss opportunities or engineering collaborations.",
} as const

export interface NavItem {
  id: string
  label: string
}

export const personal: PersonalInfo = {
  name: 'Saurabh Bhusare',
  firstName: 'Saurabh',
  role: 'AI/ML Engineer · Python & Backend Developer',
  headline: 'Building intelligent systems, from raw signal to shipped product.',
  intro:
    'Final-year AI/ML student who builds end-to-end Python applications - predictive-maintenance platforms, computer-vision pipelines and retrieval-augmented assistants - with a bias for tested backends and honest metrics.',
  education: {
    degree: 'B.Tech in Artificial Intelligence and Machine Learning',
    institute: 'Institute of Information and Communication Technology (IICT)',
    university: 'MGM University, Chhatrapati Sambhajinagar, Maharashtra',
    graduationYear: 2027,
    cgpa: '7.91/10',
  },
  location: 'Chhatrapati Sambhajinagar, Maharashtra, India',
}

export const socials: SocialLink[] = [
  { id: 'github', label: 'GitHub', href: 'https://github.com/saurabh876724' },
  { id: 'linkedin', label: 'LinkedIn', href: 'https://linkedin.com/in/saurabh-bhusare-a506402bb' },
  { id: 'email', label: 'Email', href: 'mailto:Saurabhbhusare123@gmail.com' },
  { id: 'resume', label: 'Resume', href: '/Saurabh_Bhusare_Resume_Final.pdf', download: true },
]

export const navigation: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'contact', label: 'Contact' },
]

export const hero = {
  availability: 'Open to 2027 AI/ML & Backend Roles',
  intro:
    'Building intelligent applications through Machine Learning, Computer Vision, Generative AI and scalable Python backends.',
} as const

/** Offline test metrics for MechPulse, sourced from the Phase 1 audit (see projects[0].metrics). */
export const mechpulseModel = {
  name: 'XGBoost',
  rocAuc: '0.9729',
  prAuc: '0.8144',
} as const

export interface TelemetryPreset {
  id: 'nominal' | 'drift' | 'failure'
  label: string
  health: number
  failureRisk: number
  anomaly: string
  tone: 'ok' | 'warn' | 'critical'
  waveform: number[]
}

// Illustrative demo values only - these presets do not run the real models.
export const telemetryPresets: TelemetryPreset[] = [
  {
    id: 'nominal',
    label: 'Nominal',
    health: 96,
    failureRisk: 3,
    anomaly: 'Normal',
    tone: 'ok',
    waveform: [30, 31, 29, 30, 32, 30, 29, 31, 30, 30, 31, 29, 30, 31, 30, 30],
  },
  {
    id: 'drift',
    label: 'Vibration Drift',
    health: 71,
    failureRisk: 22,
    anomaly: 'Anomaly flagged',
    tone: 'warn',
    waveform: [30, 32, 31, 36, 33, 40, 35, 44, 38, 47, 41, 50, 44, 52, 46, 55],
  },
  {
    id: 'failure',
    label: 'Failure Risk',
    health: 38,
    failureRisk: 87,
    anomaly: 'Critical anomaly',
    tone: 'critical',
    waveform: [32, 40, 36, 55, 42, 68, 50, 80, 58, 88, 52, 95, 62, 90, 70, 98],
  },
]

export const skillGroups: SkillGroup[] = [
  { id: 'core', label: 'Languages & Core', skills: ['Python', 'SQL', 'TypeScript'] },
  {
    id: 'ai-ml',
    label: 'AI / ML & Computer Vision',
    skills: ['PyTorch', 'OpenCV', 'YOLOv8', 'YOLO11', 'Scikit-learn', 'Random Forest', 'XGBoost', 'Isolation Forest'],
  },
  {
    id: 'genai',
    label: 'Generative AI',
    skills: ['LLMs', 'RAG', 'LangChain', 'Gemini API', 'ChromaDB', 'Function Calling'],
  },
  { id: 'backend', label: 'Backend & Web', skills: ['FastAPI', 'REST APIs', 'WebSockets', 'JWT', 'RBAC', 'React'] },
  { id: 'data-tools', label: 'Data & Tools', skills: ['Pandas', 'Matplotlib', 'Git', 'GitHub'] },
]

export const about = {
  intro: [
    "I'm an AI/ML engineering student focused on building practical intelligent systems. My interests span applied machine learning, computer vision, generative AI and Python backend development.",
    'I enjoy taking ideas beyond experimentation - building complete systems that combine trained models, APIs, data pipelines and user-facing applications.',
  ],
} as const

export interface FocusArea {
  index: string
  title: string
  points: string[]
  tools: string
}

export const focusAreas: FocusArea[] = [
  {
    index: '01',
    title: 'Applied Machine Learning',
    points: ['Predictive modelling', 'Classification', 'Model evaluation'],
    tools: 'Scikit-learn · Random Forest · XGBoost',
  },
  {
    index: '02',
    title: 'Computer Vision',
    points: ['Object detection', 'Image processing', 'Object tracking'],
    tools: 'YOLO · OpenCV · PyTorch',
  },
  {
    index: '03',
    title: 'Generative AI & RAG',
    points: ['LLM applications', 'Document-based retrieval', 'Function calling'],
    tools: 'Gemini API · LangChain · ChromaDB',
  },
  {
    index: '04',
    title: 'Python Backend Engineering',
    points: ['REST API development', 'Backend architecture', 'Real-time communication'],
    tools: 'FastAPI · WebSockets · JWT',
  },
]

export const projects: Project[] = [
  {
    id: 'mechpulse',
    title: 'MechPulse AI',
    tagline: 'Intelligent Predictive Maintenance & Industrial Intelligence Platform',
    shortDescription:
      'Full-stack platform that predicts machine failures, detects real-time anomalies and answers maintenance questions from technical documents.',
    problem:
      'Industrial equipment fails unexpectedly, causing unplanned downtime. Maintenance teams need early warnings from sensor data and fast access to the right manual pages when something looks wrong.',
    solution:
      'A FastAPI service ingests industrial sensor data (live or simulated), runs supervised failure prediction (Random Forest / XGBoost) and per-machine Isolation Forest anomaly detection, persists telemetry to SQLite, and pairs a React dashboard with a document-grounded Gemini RAG assistant that cites its sources.',
    stack: ['Python', 'FastAPI', 'scikit-learn', 'XGBoost', 'Isolation Forest', 'ChromaDB', 'Gemini', 'React', 'TypeScript', 'Vite', 'Tailwind CSS', 'SQLAlchemy', 'SQLite'],
    features: [
      'Failure prediction with metadata-driven decision thresholds (never a hard-coded 0.5)',
      'Per-machine Isolation Forest anomaly detection with severity and cooldown-aware alerts',
      'Virtual industrial simulator - 5 machines, 7 sensor channels, NORMAL/WARNING/CRITICAL conditions',
      'Versioned REST API with optional API-key auth and structured request logging',
      'RAG maintenance assistant with citations (document, page, section, excerpt)',
      'PDF maintenance reports with persisted snapshots',
    ],
    metrics: [
      { label: 'XGBoost test ROC-AUC', value: '0.9729' },
      { label: 'XGBoost test PR-AUC', value: '0.8144' },
      { label: 'Backend tests passing', value: '313' },
    ],
    githubUrl: 'https://github.com/saurabh876724/MechPulse-Genesis',
    liveUrl: null,
    gallery: [
      { src: '/images/mechpulse-overview.webp', label: 'Fleet overview' },
      { src: '/images/mechpulse-monitoring.webp', label: 'Live sensor monitoring' },
      { src: '/images/mechpulse-alerts.webp', label: 'Sentinel alerts' },
      { src: '/images/mechpulse-assistant.webp', label: 'RAG maintenance assistant' },
      { src: '/images/mechpulse-maintenance.webp', label: 'Maintenance recommendations' },
    ],
    coverImage: '/images/mechpulse-overview.webp',
    architecture: [
      { label: 'Data', nodes: ['AI4I 2020 dataset', 'Virtual machine simulator (7 sensor channels)'] },
      { label: 'Machine learning', nodes: ['Random Forest / XGBoost failure prediction', 'Isolation Forest anomaly detection (Sentinel)'] },
      { label: 'Backend', nodes: ['FastAPI REST API', 'SQLAlchemy + SQLite persistence', 'Gemini RAG assistant'] },
      { label: 'Frontend', nodes: ['React + TypeScript dashboard', 'Alerts, maintenance and PDF reports'] },
    ],
    architectureNote: 'Simplified from the repository README. Failure prediction and anomaly detection are deliberately separate pipelines with separate feature spaces.',
    role: 'Individual project',
  },
  {
    id: 'smart-parking',
    title: 'AI-Based Smart Parking Management System',
    tagline: 'Perception-to-dashboard parking platform',
    shortDescription:
      'Real-time parking-bay occupancy from video with vehicle tracking, ANPR, a JWT-secured API and a live React dashboard.',
    problem:
      'Manual parking-lot management wastes driver time and spaces. A camera-based system must recognise vehicles, decide which bay is occupied, read plates at the gate, and expose it all securely to operators.',
    solution:
      'A layered Python pipeline: YOLO11s vehicle detection, ByteTrack identity, a velocity gate and footprint containment assign one slot per vehicle with per-slot debounce. A parallel ANPR stage reads plates, gate-line crossings create entry/exit sessions, and everything persists through SQLAlchemy into SQLite. FastAPI serves it with JWT auth and role-based access control, plus two WebSocket channels for live updates.',
    stack: ['Python', 'YOLO11s', 'ByteTrack', 'OpenCV', 'ANPR', 'FastAPI', 'JWT / RBAC', 'React', 'TypeScript', 'Vite', 'SQLite', 'SQLAlchemy'],
    features: [
      '27 REST routes + 2 WebSocket channels (29 endpoints: original brief counted both; the source has 27 HTTP route decorators)',
      'JWT authentication with four roles (ADMIN, OPERATOR, VIEWER, CUSTOMER)',
      'Live slot map, session table and revenue chart in a React/TypeScript dashboard',
      'Gate entry/exit sessions with plate-to-track association',
      'Layered architecture with import-boundary guard tests',
      '646 backend and 105 frontend tests passing',
    ],
    metrics: [
      { label: 'REST routes', value: '27' },
      { label: 'WebSocket channels', value: '2' },
      { label: 'Backend tests passing', value: '646' },
      { label: 'Frontend tests passing', value: '105' },
      { label: 'Parking-lot pipeline', value: '29.7 FPS' },
      { label: 'Gate pipeline', value: '14.8 FPS' },
    ],
    githubUrl: 'https://github.com/saurabh876724/Smart-parking',
    liveUrl: null,
    gallery: [{ src: '/images/smart-parking-annotated-frame.webp', label: 'Annotated lot frame - slot detection' }],
    coverImage: '/images/smart-parking-annotated-frame.webp',
    architecture: [
      { label: 'Perception', nodes: ['YOLO11s vehicles', 'ByteTrack identity', 'Velocity gate + slot assignment'] },
      { label: 'Gate / ANPR', nodes: ['Plate detector + OCR', 'Gate-line crossings', 'Entry/exit sessions'] },
      { label: 'Backend', nodes: ['FastAPI + JWT auth (4 roles)', 'SQLAlchemy + SQLite', '2 WebSocket channels'] },
      { label: 'Frontend', nodes: ['React + TypeScript dashboard', 'Live slot map, sessions, revenue'] },
    ],
    architectureNote: 'Simplified from the repository README. The perception pipeline and the gate camera pipeline are independent.',
    role: 'Individual project',
  },
  {
    id: 'radshield',
    title: 'RadShield AI',
    tagline: 'Gamma-Ray Shielding & Nanomaterial Research Platform',
    shortDescription:
      'Team research platform for radiation-shielding and nanomaterial-enhanced radiotherapy analysis with a Gemini-powered assistant.',
    problem:
      'Researchers studying gamma-ray shielding and nanoparticle-enhanced radiotherapy juggle physics formulas, reference data and long research papers, so a single grounded assistant and a structured dose lab save real time.',
    solution:
      'A FastAPI + MongoDB backend with a React/Vite frontend. Saurabh independently built the AI components: Random Forest and XGBoost prediction workflows fused with physics-based shielding calculations, plus a Gemini assistant with function calling and per-user PDF RAG over uploaded research papers.',
    stack: ['Python', 'FastAPI', 'MongoDB', 'React', 'Vite', 'Gemini API', 'RAG', 'Random Forest', 'XGBoost', 'NIST attenuation data'],
    features: [
      'Tumor dose lab: BED / EQD2, nanoparticle dose-enhancement factor, beam attenuation',
      'Gemini assistant with function calling for calculations',
      'Per-user PDF RAG - upload a research paper and ask grounded questions',
      'Oncology hub covering 10 tumour sites and 8 materials',
    ],
    metrics: [],
    githubUrl: 'https://github.com/saurabh876724/NanoMed-AI-Oncology',
    liveUrl: null,
    gallery: [],
    coverImage: null,
    architecture: [
      { label: 'AI', nodes: ['Gemini assistant (function calling)', 'PDF RAG over research papers', 'Random Forest / XGBoost workflows'] },
      { label: 'Physics', nodes: ['BED / EQD2 calculations', 'NIST-based attenuation', 'Nanoparticle dose enhancement'] },
      { label: 'Backend', nodes: ['FastAPI + MongoDB', 'JWT auth'] },
      { label: 'Frontend', nodes: ['React + Vite', 'Oncology hub, dose lab, chatbot'] },
    ],
    architectureNote: 'Simplified from the repository README. No genuine UI screenshots are available on disk, so this labeled diagram stands in - it is not an application screenshot.',
    role: 'Team project - AI components built independently',
    teamNote: 'Part of a 7-member team (Bright Nova Tech Solutions); recognised with a BAMU Certificate of Appreciation for the team.',
  },
  {
    id: 'garbage-detection',
    title: 'Garbage Detection & Analytics System',
    tagline: 'Computer-vision waste monitoring with a desktop dashboard',
    shortDescription:
      'End-to-end 10-class garbage detection from webcam, image or video with a PySide6 dashboard, SQLite history and analytics.',
    problem:
      'Litter monitoring needs more than a detector: it needs class-aware counting, a clear CLEAN/DIRTY/REVIEW status, a durable history and trustworthy evidence for each event.',
    solution:
      'A YOLOv8 model trained on an audited 10-class dataset (19,929 catalogued images, 23,562 bounding boxes, 80/10/10 split) wrapped in a PySide6 desktop application with live camera, image, video, history, analytics and settings pages. Every event is stored in SQLite and evidence bundles are written with a never-overwrite guarantee and SHA-256 hashes.',
    stack: ['Python', 'YOLOv8', 'PyTorch', 'OpenCV', 'ByteTrack', 'PySide6', 'SQLite', 'NumPy'],
    features: [
      'Three input modes - webcam, single image, video - with optional ByteTrack unique counting',
      'Derived scene status CLEAN / DIRTY / REVIEW with a model-schema guard',
      'SQLite history with filters, aggregates and CSV export',
      'Analytics with class distribution and activity charts (custom QPainter, no QtCharts)',
      'Evidence bundles - original frame, annotated frame, JSON metadata',
      'Throttled alerts and a 16-check self-test',
    ],
    metrics: [
      { label: 'mAP@50 (final run)', value: '0.83' },
      { label: 'mAP@50-95 (final run)', value: '0.66' },
      { label: 'Precision / Recall', value: '0.79 / 0.77' },
      { label: 'Dataset images', value: '19,929' },
    ],
    githubUrl: 'https://github.com/saurabh876724/Garbage_Detection_Project',
    liveUrl: null,
    gallery: [
      { src: '/images/garbage-detection-image.webp', label: 'Image detection' },
      { src: '/images/garbage-history.webp', label: 'Detection history' },
      { src: '/images/garbage-analytics.webp', label: 'Analytics dashboard' },
    ],
    coverImage: '/images/garbage-analytics.webp',
    architecture: [
      { label: 'Perception', nodes: ['YOLOv8 10-class detector', 'OpenCV frames', 'ByteTrack counting'] },
      { label: 'Application', nodes: ['PySide6 desktop dashboard', 'CLEAN / DIRTY / REVIEW status', 'Throttled alerts'] },
      { label: 'Storage', nodes: ['SQLite history + aggregates', 'Evidence bundles (SHA-256)'] },
    ],
    architectureNote: 'Simplified from the repository README - a single-machine desktop application.',
    role: 'Individual project',
  },
  {
    id: 'rag-study-assistant',
    title: 'RAG Study Assistant',
    tagline: 'Document-grounded study chatbot',
    shortDescription:
      'Retrieval-augmented study assistant that answers from an indexed knowledge base with Gemini, LangChain and ChromaDB.',
    problem:
      'Generic chatbots hallucinate details when asked about a specific syllabus, project or reference set. Students need answers that come from their own documents and admit when the documents do not contain the answer.',
    solution:
      'A Flask app that routes each message by intent (knowledge lookup, physics calculation or follow-up), retrieves relevant chunks from a ChromaDB vector index built with LangChain loaders and splitters, and asks Gemini to answer strictly from the retrieved context, keeping conversation history scoped to the browser session.',
    stack: ['Python', 'Flask', 'Gemini API', 'LangChain', 'ChromaDB'],
    features: [
      'Intent routing: knowledge lookup, verified physics calculations, contextual follow-ups',
      'ChromaDB vector index over a curated knowledge base',
      'Grounded prompts - answers restricted to retrieved context',
      'Session-scoped conversation memory with reset and history endpoints',
      'Graceful errors when the AI service is not configured',
    ],
    metrics: [],
    githubUrl: null,
    liveUrl: null,
    gallery: [],
    coverImage: null,
    architecture: [
      { label: 'Knowledge base', nodes: ['Curated markdown + project PDF'] },
      { label: 'Ingestion', nodes: ['LangChain loaders + splitter', 'Embeddings → ChromaDB index'] },
      { label: 'Runtime', nodes: ['Intent routing', 'Gemini grounded prompt', 'Session-scoped memory'] },
      { label: 'Interface', nodes: ['Flask chat UI'] },
    ],
    architectureNote: 'Simplified from the local implementation (inspectable at runtime). No screenshots are available - this diagram is not an application screenshot.',
    role: 'Individual project',
  },
]

export const experiences: Experience[] = [
  {
    id: 'codexintern',
    role: 'Python Development Intern',
    company: 'CODEXINTERN',
    period: 'July - August 2025',
    location: null,
    bullets: [
      'Analyzed CSV datasets with Pandas - data cleaning, transformation and exploratory data analysis to prepare data for prediction tasks.',
      'Built and tested baseline machine-learning models in Python.',
      'Created Matplotlib visualizations that surfaced trends and insights for practical assignments.',
    ],
    tech: ['Python', 'Pandas', 'Matplotlib', 'Scikit-learn', 'EDA'],
  },
]

export const achievements: Achievement[] = [
  {
    id: 'ieee-hack-the-gap',
    title: 'IEEE IICT MGMU HACK-the-GAP 2.0',
    description: 'Top 10 among 90+ teams in the final evaluation.',
  },
  {
    id: 'sih',
    title: 'Smart India Hackathon',
    description: 'Selected at the college level in two editions.',
  },
  {
    id: 'bamu',
    title: 'BAMU Certificate of Appreciation',
    description: 'Team recognition for RadShield AI - one of seven team members.',
  },
]

export const certifications: Certification[] = [
  {
    id: 'google-foundations',
    name: 'Foundations: Data, Data, Everywhere',
    issuer: 'Google · Coursera',
    kind: 'certification',
    verifyUrl: 'https://coursera.org/share/aaf5641080b13b5e94c663227fd027ab',
  },
  { id: 'infosys-advanced-python', name: 'Advanced Python Programming', issuer: 'Infosys Springboard', kind: 'certification' },
  { id: 'infosys-explore-ml', name: 'Explore Machine Learning using Python', issuer: 'Infosys Springboard', kind: 'certification' },
  { id: 'nptel-deep-learning', name: 'Deep Learning', issuer: 'NPTEL', kind: 'certification' },
  {
    id: 'aws-ai-practitioner-prep',
    name: 'AWS Certified AI Practitioner Exam Prep & AI Foundations',
    issuer: 'Udemy · YouAccel',
    kind: 'course-completion',
  },
  {
    id: 'aws-saa-prep',
    name: 'AWS Solutions Architect Associate 2026 Exam Prep',
    issuer: 'Udemy · Zeal Vora',
    kind: 'course-completion',
  },
]

export const githubProfile = {
  username: 'saurabh876724',
  url: 'https://github.com/saurabh876724',
  bio: 'Final-year AIML student building Python AI apps: RAG chatbots, computer-vision models & detection systems.',
}
