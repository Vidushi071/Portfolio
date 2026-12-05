export interface TrackItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  stackTag: string;
  duration: string;
  plays: string;
  details: {
    impact: string;
    architecture: string[];
    metrics: string[];
  };
}

export interface AlbumProject {
  id: string;
  title: string;
  subtitle: string;
  year: string;
  gradient: string;
  accentShape: string;
  problem: string;
  solution: string;
  stack: string[];
  impact: string;
}

export interface OffTheClockCard {
  id: string;
  title: string;
  front: string;
  back: string;
}

export interface SkillCategoryCard {
  id: string;
  title: string;
  skills: string[];
}

export const PROFILE = {
  name: 'Vidushi Sharma',
  role: 'Packaged App Development Analyst',
  headline: 'Building enterprise workflows, SQL/JS automation & reliable API systems.',
  stats: '2+ Years Experience • 30+ Production Workflows • $77K Annual Impact',
  email: 'vidushisharma071@gmail.com',
  phone: '+91-8787025388',
  linkedin: 'https://www.linkedin.com/in/vidushi-sharma',
  github: 'https://github.com',
  education: 'B.Tech CS (Data Analytics), GLA University • CGPA 8.67',
};

export const ABOUT_BIO =
  'I’m Vidushi Sharma—a Packaged App Development Analyst by day, trained Kathak classical dancer at heart, and a serial hobby-explorer on weekends. Whether I’m building clean workflows, racing on a go-kart track, or getting my hands messy with clay modeling, I love bringing rhythm, curiosity, and creativity into everything I do.';

export const OFF_THE_CLOCK_CARDS: OffTheClockCard[] = [
  {
    id: 'rhythm-roots',
    title: 'Rhythm & Roots',
    front: 'Trained Kathak Dancer',
    back: 'Years of classical dance taught me precision, discipline, and how to stay calm when the tempo speeds up.',
  },
  {
    id: 'side-quests',
    title: 'Side Quests',
    front: 'Karting to Clay Modeling',
    back: 'Always down to try something new—equally happy chasing lap times on a karting track or sculpting clay on a slow Sunday.',
  },
  {
    id: 'how-i-recharge',
    title: 'How I Recharge',
    front: 'Dancing & Short Getaways',
    back: 'Good music, spontaneous weekend trips, and stepping away from the screen to reset my creative battery.',
  },
  {
    id: 'left-right-brain',
    title: 'Left Brain, Right Brain',
    front: 'Logic Meets Art',
    back: 'I love balancing structured problem-solving at work with hands-on, creative outlets outside of it.',
  },
];

export const POPULAR_TRACKS: TrackItem[] = [
  {
    id: 'workflows',
    number: '01',
    title: 'Enterprise Workflow Automation',
    subtitle: '30+ post-purchase workflows • $77K annual impact',
    stackTag: 'SQL • JavaScript • APIs',
    duration: '2024–Now',
    plays: '30+ Flows',
    details: {
      impact:
        'Built and maintained 30+ production workflows at Accenture supporting post-purchase customer journeys, delivering $77,000 in client-documented annual impact.',
      architecture: [
        'Embedded SQL & JavaScript inside workflow platforms for dynamic customer routing.',
        'Processed JSON API responses with resilient error handling and edge-case logic.',
        'Delivered rapid post-deployment production hotfixes with root-cause documentation.',
      ],
      metrics: ['$77,000 Annual Impact', '30+ Production Workflows', 'Accenture Recognition Award'],
    },
  },
  {
    id: 'design-tdd',
    number: '02',
    title: 'Technical Design & Stakeholder Alignment',
    subtitle: 'Client requirements & Figma reviews to TDDs/LRDs',
    stackTag: 'TDD • LRD • Figma',
    duration: 'SDLC',
    plays: '100% Spec',
    details: {
      impact:
        'Partnered directly with anonymized client stakeholders to turn ambiguous business rules into clear Technical Design Documents (TDD) and Low-Level Requirement Documents (LRD).',
      architecture: [
        'Reviewed Figma flows from both business and technical perspectives before build.',
        'Documented API contracts, exception handling, and test scenarios for every release.',
      ],
      metrics: ['End-to-End SDLC', 'Zero-Ambiguity Handoffs', 'Cross-Functional Lead'],
    },
  },
  {
    id: 'appsheet',
    number: '03',
    title: 'AppSheet Onboarding Platform',
    subtitle: 'Solo-built role-based hub for SOPs & training',
    stackTag: 'Google AppSheet',
    duration: 'Solo Build',
    plays: '1 Unified Hub',
    details: {
      impact:
        'Independently designed and launched a role-based onboarding management app using Google AppSheet, replacing fragmented Drive folders with one structured hub.',
      architecture: [
        'Role-based views tailored to onboarding cohorts and mentors.',
        'Centralized SOPs, training guides, and resource links for fast ramp-up.',
      ],
      metrics: ['Role-Based Access', 'Unified SOP Hub', 'Independent Delivery'],
    },
  },
  {
    id: 'plx-analytics',
    number: '04',
    title: 'Leadership PLX Analytics Dashboards',
    subtitle: 'Automated PLX scripts for productivity & utilisation',
    stackTag: 'PLX • SQL',
    duration: 'Analytics',
    plays: 'Live KPIs',
    details: {
      impact:
        'Built and maintained PLX dashboards for project leadership—automating data extraction and aggregation for performance monitoring and resource planning.',
      architecture: [
        'Designed dashboard structure and authored automated PLX aggregation scripts.',
        'Surfaced real-time team utilisation and delivery throughput metrics.',
      ],
      metrics: ['Automated Extraction', 'Leadership Visibility', 'Resource Planning'],
    },
  },
  {
    id: 'certifications',
    number: '05',
    title: 'Cloud & Applied AI Certifications',
    subtitle: 'Gemini Enterprise Agent Specialist • OCI Certified',
    stackTag: 'Gemini • OCI • AI',
    duration: '2025',
    plays: '3 Certs',
    details: {
      impact:
        'Expanding enterprise workflow expertise into cloud infrastructure and applied generative AI agents.',
      architecture: [
        'Certified Partner Specialist — Gemini Enterprise Agent Development.',
        'Oracle Cloud Infrastructure 2025 Foundations Associate (Certified).',
        'Oracle Cloud Infrastructure Generative AI Professional (In Progress).',
      ],
      metrics: ['Gemini Agent Dev', 'OCI Foundations', 'OCI GenAI (In Progress)'],
    },
  },
];

export const DISCOGRAPHY_PROJECTS: AlbumProject[] = [
  {
    id: 'post-purchase-suite',
    title: 'Post-Purchase Workflow Suite',
    subtitle: '30+ production flows • $77K impact',
    year: '2024–Now',
    gradient: 'from-[#1DB954] via-[#15803d] to-[#09090b]',
    accentShape: '01',
    problem:
      'High-volume post-purchase journeys (replacements, returns, refunds, subscriptions, fraud checks) needed consistent, error-proof automation across client APIs.',
    solution:
      'Architected 30+ production workflows with embedded SQL/JavaScript rules, JSON edge-case handling, and clear TDD/LRD specs.',
    stack: ['JavaScript', 'SQL', 'APIs & JSON', 'TDD / LRD'],
    impact: '$77,000 client-documented annual impact across multiple anonymized enterprise projects.',
  },
  {
    id: 'appsheet-hub',
    title: 'Role-Based Onboarding Hub',
    subtitle: 'Google AppSheet • Solo build',
    year: '2024',
    gradient: 'from-[#3B82F6] via-[#1D4ED8] to-[#121212]',
    accentShape: '02',
    problem:
      'Training materials, SOPs, and onboarding resources were scattered across multiple Google Drives, slowing down new-joiner ramp-up.',
    solution:
      'Independently designed and built a role-based Google AppSheet application consolidating all onboarding assets into one guided experience.',
    stack: ['Google AppSheet', 'Google Drive', 'Apps Script'],
    impact: 'Eliminated fragmented folder hunting with a single role-aware onboarding portal.',
  },
  {
    id: 'plx-telemetry',
    title: 'Leadership PLX Dashboards',
    subtitle: 'Automated PLX • Resource KPIs',
    year: '2025',
    gradient: 'from-[#A855F7] via-[#6D28D9] to-[#121212]',
    accentShape: '03',
    problem:
      'Project leadership lacked automated visibility into team productivity and utilisation across active workflow deliveries.',
    solution:
      'Designed dashboard architecture and wrote PLX scripts for automated data extraction and aggregation.',
    stack: ['PLX Dashboards', 'PLX Scripts', 'SQL'],
    impact: 'Enabled real-time performance monitoring and data-driven resource planning.',
  },
];

export const SKILL_CATEGORIES: SkillCategoryCard[] = [
  {
    id: 'languages-backend',
    title: 'Languages & Backend',
    skills: [
      'JavaScript',
      'Java',
      'Python (Learning)',
      'HTML/CSS',
      'APIs',
      'JSON',
      'API Error Handling & Edge-Case Logic',
    ],
  },
  {
    id: 'databases-data',
    title: 'Databases & Data',
    skills: [
      'SQL',
      'PLX Dashboards',
      'PLX Scripting',
      'Alteryx',
      'Databricks (Learning)',
    ],
  },
  {
    id: 'cloud-tools-platforms',
    title: 'Cloud, Tools & Platforms',
    skills: [
      'Google AppSheet',
      'Google Apps Script',
      'Google Drive',
      'Github',
      'Figma (Review)',
      'Gemini',
      'Prompt Engineering',
      'OCI 2025 Foundations',
      'OCI GenAI (In Progress)',
      'Internal Enterprise Bug Tracking',
    ],
  },
  {
    id: 'workflow-documentation',
    title: 'Workflow & Documentation',
    skills: [
      'Technical Design Documents (TDD)',
      'Low-Level Requirement Documents (LRD)',
      'Production Workflow Automation',
      'Hotfix & Root-Cause Analysis',
    ],
  },
  {
    id: 'client-soft-skills',
    title: 'Client Handling & Soft Skills',
    skills: [
      'Stakeholder Management',
      'Technical Documentation',
      'Cross-functional Collaboration',
      'Problem Solving',
    ],
  },
];
