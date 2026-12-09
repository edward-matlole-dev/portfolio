export type CompetencyPillar = {
  id: string
  title: string
  subtitle: string
  summary: string
  highlights: string[]
  tools: string[]
}

export type TimelineEntry = {
  id: string
  kind: 'education' | 'certification' | 'experience'
  title: string
  organization: string
  location: string
  period: string
  statusBadge?: string
  highlights: string[]
}

export const PROFILE = {
  name: 'Matlole Edward Rabopape',
  shortName: 'Matlole Rabopape',
  headline: 'IT Graduate · Security, Network & Full-Stack Systems Builder',
  location: 'Johannesburg, South Africa',
  availability: 'Available for Graduate Roles, Internships & Systems Engineering Projects',
  intro:
    'I design and build resilient full-stack applications, hardened PostgreSQL databases, and secure network environments. My work focuses on real-world reliability—enforcing defense-in-depth access controls, cryptographic offline continuity, and privacy-safe analytics for high-stakes environments.',
  email: 'edwardmatlole1221@gmail.com',
  githubUrl: 'https://github.com/edward-matlole-dev',
  githubHandle: '@edward-matlole-dev',
  linkedinUrl: 'https://www.linkedin.com/in/rabopape-matlole-edward-85524b358',
  cvUrl: '/Matlole_Edward_Rabopape_CV.pdf',
  cvFilename: 'Matlole_Edward_Rabopape_CV.pdf',
  heroStats: [
    { value: '37 / 37', label: 'RLS-Hardened Tables in Production Schema' },
    { value: '81%', label: 'Cyber Security Mark (Highest BSc IT Module)' },
    { value: '68', label: 'Versioned PostgreSQL Migrations Shipped' },
    { value: '14 / 14', label: 'Automated Live-DB Security & Contract Suites' },
  ],
} as const

export const COMPETENCIES: readonly CompetencyPillar[] = [
  {
    id: 'systems-networking',
    title: 'Systems & Network Engineering',
    subtitle: 'Infrastructure, Troubleshooting & Segmented Labs',
    summary:
      'Hands-on hardware diagnostics, server-room exposure, virtualised network segmentation, and disciplined troubleshooting from physical layer up to application telemetry.',
    highlights: [
      'Component-level workstation diagnostics, repair, and enterprise server-room infrastructure exposure',
      'Segmented VirtualBox network labs for packet inspection, firewall rules, and defensive security testing',
      'Preparing for CompTIA A+ and CompTIA Network+ (N10-009) industry certifications',
    ],
    tools: ['TCP/IP', 'DNS & Routing', 'VirtualBox', 'Linux', 'Wireshark', 'CompTIA A+ / N10-009'],
  },
  {
    id: 'security-database',
    title: 'Application Security & Database Hardening',
    subtitle: 'PostgreSQL RLS, POPIA Privacy & Zero-Trust RPCs',
    summary:
      'Enforcing least-privilege boundaries directly in the database engine so client bugs can never expose sensitive records or cross-tenant data.',
    highlights: [
      '100% Row-Level Security across 37 PostgreSQL tables plus service-role-only token/audit ledgers',
      '60 hardened SECURITY DEFINER functions with pinned search_path, zero client-callable triggers, and enforced per-request nonce CSP',
      'POPIA consent workflows, blind exact-match patient lookups, and < 5 small-cell disclosure suppression',
    ],
    tools: ['PostgreSQL 17', 'Supabase RLS', 'Deno Edge Functions', 'Web Crypto API', 'Nonce CSP', 'POPIA'],
  },
  {
    id: 'fullstack-offline',
    title: 'Full-Stack & Offline-First Development',
    subtitle: 'Next.js, TypeScript, React Native & Data Visualisation',
    summary:
      'Building fast, accessible web and mobile software engineered to survive real South African load-shedding and connectivity drops without losing user work.',
    highlights: [
      'Next.js 16 (App Router) & React 19 SSR portals paired with Expo SDK 58 / React Native cross-platform apps',
      'Browser-side PBKDF2 + AES-256-GCM encrypted IndexedDB vaults, ES256 signed 8-hour offline leases, and idempotent FIFO sync',
      'Automated static & live-database verification pipelines via TypeScript, ESLint, and GitHub Actions CI',
    ],
    tools: ['TypeScript', 'Next.js 16', 'React Native / Expo', 'Tailwind CSS', 'IndexedDB', 'GitHub Actions'],
  },
] as const

export const TIMELINE: readonly TimelineEntry[] = [
  {
    id: 'bsc-it',
    kind: 'education',
    title: 'Bachelor of Science in Information Technology (BSc IT)',
    organization: 'Richfield Graduate Institute of Technology',
    location: 'Newtown Campus, Johannesburg · NQF Level 7 (SAQA ID 122369)',
    period: '2024 – Dec 2026 (Graduation: June 2027)',
    statusBadge: 'Completed Dec 2026',
    highlights: [
      'Emerging Technology major with 67.50% overall average (improved nearly 7 percentage points year-over-year).',
      'Key distinctions & strong modules: Cyber Security (81%, highest mark), Programming 512 (78%), Cloud Computing (74%), Programming 621 (72%), Data Manipulation & Visualisation (71%), Machine Learning (69%), Artificial Intelligence (68%).',
      'Completed Database Systems, Big Data & IoT, Data Science, Statistics for Data Science, Software Engineering, Mobile App Development, IT Project (SA Health+), and Autonomous Systems & Robotics.',
    ],
  },
  {
    id: 'comptia-certs',
    kind: 'certification',
    title: 'CompTIA A+ & CompTIA Network+ (N10-009)',
    organization: 'CompTIA Certification Track',
    location: 'Self-Directed Lab & Exam Preparation',
    period: 'In Progress',
    statusBadge: 'In Progress',
    highlights: [
      'Building structured mastery across hardware/OS troubleshooting, enterprise networking, subnetting, routing/switching, network security, and fault isolation.',
      'Reinforcing exam domains through hands-on VirtualBox multi-subnet labs and packet analysis exercises.',
    ],
  },
  {
    id: 'buhler-it-support',
    kind: 'experience',
    title: 'Information Technology Support Assistant (Vacation Work)',
    organization: 'Bühler Group',
    location: '5 Star Business Park, Honeydew, Johannesburg',
    period: 'Dec 2024',
    highlights: [
      'Isolated component-level hardware failures in simulated and live faulty desktops using systematic root-cause troubleshooting, then repaired and upgraded machines.',
      'Gained exposure to enterprise server-room infrastructure and network architecture; completed technical mentoring linking hardware reliability to software architecture.',
    ],
  },
  {
    id: 'buhler-stock',
    kind: 'experience',
    title: 'Operation Assistant (Stock Taking)',
    organization: 'Bühler Group',
    location: '5 Star Business Park, Honeydew, Johannesburg',
    period: 'Oct 2022',
    highlights: [
      'Captured and reconciled warehouse stock records during the annual inventory audit with high data accuracy.',
      'Collaborated with operations teams to verify stock levels, track physical assets, and flag inventory discrepancies.',
    ],
  },
] as const
