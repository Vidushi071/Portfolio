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
  summary: string;
  year: string;
  gradient: string;
  labelColor: string;
  accentShape: string;
  stack: string[];
  impact: string;
}

export interface CertificationItem {
  id: string;
  title: string;
  issuer: string;
  status: 'Certified' | 'In Progress';
}

export interface SkillCategoryCard {
  id: string;
  title: string;
  skills: string[];
}

export interface OffTheClockCard {
  id: string;
  title: string;
  front: string;
  back: string;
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
    id: 'stakeholders-figma',
    number: '01',
    title: 'Stakeholder Alignment & Figma Reviews',
    subtitle: 'Translating client needs & UI flows into build-ready specs',
    stackTag: 'Figma • Stakeholders',
    duration: 'Discovery',
    plays: 'Pre-Build',
    details: {
      impact:
        'Collaborated directly with anonymized enterprise client stakeholders to turn ambiguous business requirements into clear, scalable workflow solutions.',
      architecture: [
        'Reviewed Figma designs from both business and technical perspectives before build commenced.',
        'Bridged communication across product, design, and engineering teams.',
      ],
      metrics: ['Client-Facing', 'Zero-Ambiguity Reviews', 'Cross-Functional'],
    },
  },
  {
    id: 'tdd-lrd',
    number: '02',
    title: 'Technical Design & Low-Level Docs',
    subtitle: 'Authored TDDs & LRDs for rules, APIs, exceptions & tests',
    stackTag: 'TDD • LRD • SDLC',
    duration: 'Design',
    plays: '100% Spec',
    details: {
      impact:
        'Authored comprehensive Technical Design Documents (TDD) and Low-Level Requirement Documents (LRD) for every production delivery.',
      architecture: [
        'Defined workflow behaviour, business rules, API integrations, and exception handling.',
        'Outlined end-to-end testing scenarios prior to QA and deployment.',
      ],
      metrics: ['TDD Authoring', 'LRD Specs', 'Full SDLC Ownership'],
    },
  },
  {
    id: 'sql-js-routing',
    number: '03',
    title: 'Embedded SQL & JavaScript Routing',
    subtitle: 'Dynamic data-driven business rules & JSON API edge cases',
    stackTag: 'SQL • JavaScript • JSON',
    duration: 'Build',
    plays: 'Core Logic',
    details: {
      impact:
        'Wrote SQL and JavaScript embedded directly within workflow platforms to enforce complex business rules and power dynamic customer routing.',
      architecture: [
        'Parsed external API JSON responses with resilient error handling and edge-case logic.',
        'Maintained strict data integrity across high-volume customer journeys.',
      ],
      metrics: ['Dynamic Routing', 'API Error Handling', 'Data-Driven Rules'],
    },
  },
  {
    id: 'hotfixes-rca',
    number: '04',
    title: 'Production Hotfixes & Root-Cause Analysis',
    subtitle: 'Targeted post-deployment fixes under operational pressure',
    stackTag: 'RCA • Hotfixes',
    duration: 'Support',
    plays: 'SLA Guard',
    details: {
      impact:
        'Delivered rapid hotfixes for multiple production issues post-deployment, protecting live customer journeys under tight operational timelines.',
      architecture: [
        'Performed deep root-cause analysis across workflow logs and API payloads.',
        'Published clear resolution documentation to prevent issue recurrence.',
      ],
      metrics: ['Rapid Hotfixes', 'Root-Cause Docs', 'Production Stability'],
    },
  },
  {
    id: 'accenture-awards',
    number: '05',
    title: 'Accenture Performance Recognition',
    subtitle: 'Monthly & quarterly leadership awards for high-impact delivery',
    stackTag: 'Delivery • Quality',
    duration: '2024–Now',
    plays: 'Awarded',
    details: {
      impact:
        'Recipient of monthly and quarterly performance recognition awards at Accenture, awarded by project leadership for excellence in delivery and high-impact client contributions.',
      architecture: [
        'Recognized for consistent quality of work and taking end-to-end ownership.',
        'Sustained high reliability across critical post-purchase workflow releases.',
      ],
      metrics: ['Monthly Awards', 'Quarterly Awards', 'Leadership Recognition'],
    },
  },
];

export const DISCOGRAPHY_PROJECTS: AlbumProject[] = [
  {
    id: 'post-purchase-suite',
    title: 'Post-Purchase Workflow Suite',
    subtitle: '30+ production flows • $77K impact',
    summary:
      'Built and maintained 30+ enterprise post-purchase workflows supporting replacements, subscriptions, returns, refunds, and fraud prevention.',
    year: '2024–Now',
    gradient: 'from-[#1DB954] via-[#15803d] to-[#09090b]',
    labelColor: '#1DB954',
    accentShape: '01',
    stack: ['JavaScript', 'SQL', 'APIs & JSON', 'TDD / LRD'],
    impact: '$77,000 client-documented annual impact across anonymized enterprise projects.',
  },
  {
    id: 'appsheet-hub',
    title: 'Role-Based Onboarding Hub',
    subtitle: 'Google AppSheet • Solo build',
    summary:
      'Independently designed and built a role-based Google AppSheet portal unifying training materials, SOPs, and scattered Drive resources.',
    year: '2024',
    gradient: 'from-[#3B82F6] via-[#1D4ED8] to-[#121212]',
    labelColor: '#3B82F6',
    accentShape: '02',
    stack: ['Google AppSheet', 'Google Drive', 'Apps Script'],
    impact: 'Consolidated fragmented Drive folders into one structured, role-aware onboarding hub.',
  },
  {
    id: 'plx-telemetry',
    title: 'Leadership PLX Dashboards',
    subtitle: 'Automated PLX • Resource KPIs',
    summary:
      'Designed dashboard structure and authored PLX scripts for automated data extraction, surfacing productivity and utilisation metrics for leadership.',
    year: '2025',
    gradient: 'from-[#A855F7] via-[#6D28D9] to-[#121212]',
    labelColor: '#A855F7',
    accentShape: '03',
    stack: ['PLX Dashboards', 'PLX Scripts', 'SQL'],
    impact: 'Enabled real-time performance monitoring and data-driven resource planning.',
  },
];

export const CERTIFICATIONS: CertificationItem[] = [
  {
    id: 'gemini-agent',
    title: 'Certified Partner Specialist: Gemini Enterprise Agent Development',
    issuer: 'Google Cloud / Partner',
    status: 'Certified',
  },
  {
    id: 'oci-foundations',
    title: 'Oracle Cloud Infrastructure 2025 Foundations Associate',
    issuer: 'Oracle',
    status: 'Certified',
  },
  {
    id: 'oci-genai',
    title: 'Oracle Cloud Infrastructure Generative AI Professional',
    issuer: 'Oracle',
    status: 'In Progress',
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
