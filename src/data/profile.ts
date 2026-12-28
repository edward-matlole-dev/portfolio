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
  organization?: string
  location?: string
  period: string
  statusBadge?: string
  highlights: string[]
}

export const PROFILE = {
  name: 'Matlole Edward Rabopape',
  shortName: 'Matlole Rabopape',
  headline: 'IT Graduate · Security, Network & Full-Stack Systems Builder',
  location: 'Johannesburg, ZA',
  availability: 'Available for 2027 Graduate & Security/Systems Roles',
  intro:
    'I design and build resilient full-stack applications, hardened PostgreSQL databases, and secure network environments. My work focuses on practical reliability, with layered access controls, cryptographic offline continuity, and analytics that protect privacy in critical environments.',
  email: 'edwardmatlole1221@gmail.com',
  githubUrl: 'https://github.com/edward-matlole-dev',
  githubHandle: '@edward-matlole-dev',
  linkedinUrl: 'https://www.linkedin.com/in/rabopape-matlole-edward-85524b358',
  cvUrl: '/Matlole_Edward_Rabopape_CV.pdf',
  cvFilename: 'Matlole_Edward_Rabopape_CV.pdf',
  heroStats: [
    { value: '37 / 37', label: 'Tables Protected with Row-Level Security' },
    { value: '87%', label: 'IT Project Mark (Highest BSc IT Module)' },
    { value: '68', label: 'Versioned PostgreSQL Migrations Shipped' },
    { value: '14 / 14', label: 'Automated Live Database Security & Contract Suites' },
  ],
} as const

export const COMPETENCIES: readonly CompetencyPillar[] = [
  {
    id: 'systems-networking',
    title: 'Systems & Network Engineering',
    subtitle: 'Infrastructure, Troubleshooting & Segmented Labs',
    summary:
      'Hands-on hardware diagnostics, server room experience, virtualised network segmentation, and methodical troubleshooting from the physical layer up to application telemetry.',
    highlights: [
      'Workstation hardware diagnostics, component repair, and enterprise server room infrastructure experience',
      'Segmented VirtualBox network labs for packet inspection, firewall rules, and defensive security testing',
      'Preparing for CompTIA A+ and CompTIA Network+ (N10-009) industry certifications',
    ],
    tools: ['TCP/IP', 'DNS & Routing', 'VirtualBox', 'Linux', 'Wireshark', 'CompTIA A+ / N10-009'],
  },
  {
    id: 'security-database',
    title: 'Application Security & Database Hardening',
    subtitle: 'PostgreSQL RLS, POPIA Privacy & Zero Trust RPCs',
    summary:
      'Enforcing least privilege boundaries directly inside the database engine so client bugs can never expose sensitive records or data from another clinic.',
    highlights: [
      '100% Row-Level Security across 37 PostgreSQL tables, plus token and audit tables restricted to the service role',
      '60 hardened SECURITY DEFINER functions with pinned search_path, no triggers callable by clients, and a strict nonce Content Security Policy on every request',
      'POPIA consent workflows, blind exact match patient lookups, and privacy suppression for counts under 5',
    ],
    tools: ['PostgreSQL 17', 'Supabase RLS', 'Deno Edge Functions', 'Web Crypto API', 'Nonce CSP', 'POPIA'],
  },
  {
    id: 'fullstack-offline',
    title: 'Full-Stack & Offline Development',
    subtitle: 'Next.js, TypeScript, React Native & Data Visualisation',
    summary:
      'Building fast, accessible web and mobile software designed to handle real South African load shedding and connectivity drops without losing user work.',
    highlights: [
      'Next.js 16 (App Router) and React 19 SSR portals paired with Expo SDK 58 / React Native cross-platform apps',
      'Encrypted IndexedDB vaults in the browser using PBKDF2 and AES-256-GCM, ES256 signed 8-hour offline leases, and idempotent FIFO sync',
      'Automated static and live database verification pipelines using TypeScript, ESLint, and GitHub Actions CI',
    ],
    tools: ['TypeScript', 'Next.js 16', 'React Native / Expo', 'Tailwind CSS', 'IndexedDB', 'GitHub Actions'],
  },
] as const

export const TIMELINE: readonly TimelineEntry[] = [
  {
    id: 'bsc-hons-eduvos',
    kind: 'education',
    title: 'BSc Honours in Security and Network Engineering',
    organization: 'Eduvos',
    location: 'Midrand',
    period: '2027 (Provisionally Accepted)',
    statusBadge: 'Provisionally Accepted',
    highlights: [
      'Focusing on advanced network architecture, cybersecurity, and practical defence, complementing hands-on lab work with Kali Linux, pfSense, and Metasploitable.',
    ],
  },
  {
    id: 'bsc-it',
    kind: 'education',
    title: 'Bachelor of Science in Information Technology (BSc IT)',
    organization: 'Richfield Graduate Institute of Technology',
    location: 'Newtown Campus, Johannesburg · NQF Level 7 (SAQA ID 122369)',
    period: '2024 to Dec 2026 (Graduation: June 2027)',
    statusBadge: 'Final Module In Progress',
    highlights: [
      'Currently completing the final remaining module (Work Integrated Learning 700) ahead of receiving the official Letter of Completion.',
      'Emerging Technology major with a 64.17% current overall average (calculated from first year to date, excluding Work Integrated Learning which is currently in progress).',
      'Distinctions (75%+): IT Project 700 (SA Health+, 87%), Cyber Security 700 (81%), Programming 512 (78%), Information Systems 622 (77%), Mobile App Development 700 (75%), Mathematics 512 (75%).',
      'Strong modules (70% to 74%): Programming 511 (74%), Cloud Computing 600 (74%), Web Technology 512 (73%), Data Science 500 (72%), Programming 621 (72%), Data Manipulation & Visualisation 600 (71%), Autonomous Systems & Robotics 700 (71%), Operating Systems 700 (71%).',
      'Completed all remaining core BSc IT coursework across networking, database systems, information systems, software engineering, and data science, with full academic transcript available on request.',
    ],
  },
  {
    id: 'comptia-certs',
    kind: 'certification',
    title: 'CompTIA A+ & CompTIA Network+ (N10-009)',
    organization: 'CompTIA Certification Track',
    location: 'Independent Lab & Exam Preparation',
    period: 'In Progress',
    statusBadge: 'In Progress',
    highlights: [
      'Building structured mastery across hardware and OS troubleshooting, enterprise networking, subnetting, routing and switching, network security, and fault isolation.',
      'Reinforcing exam topics through practical VirtualBox multi-subnet labs and packet analysis exercises.',
    ],
  },
  {
    id: 'cisco-data-science-python',
    kind: 'certification',
    title: 'Data Science Essentials with Python',
    organization: 'Cisco',
    location: 'Digital Badge',
    period: 'Completed',
    statusBadge: 'Completed',
    highlights: [],
  },
  {
    id: 'aws-academy-data-engineering',
    kind: 'certification',
    title: 'Data Engineering',
    organization: 'AWS Academy',
    location: 'Digital Badge',
    period: 'Completed',
    statusBadge: 'Completed',
    highlights: [],
  },
  {
    id: 'admin-clerk-contract',
    kind: 'experience',
    title: 'Admin Clerk (Temporary Contract)',
    organization: "Food Lover's Market Inland DC",
    location: 'Lords View Industrial Park, Chloorkop, Midrand',
    period: 'December 2026 to 15 March 2027',
    highlights: [
      'Sort incoming supplier invoices from dispatch in descending order by document number to identify gaps or missing originals before matching.',
      'Verify supplier invoices and run them through Proof of Delivery (POD) assessment, attaching each signed and verified POD to its original invoice.',
      'Trace missing original invoices using the Matrix dispatch management system, searching by document number or order number when document number pages are missing.',
      'Verify and log Proof of Delivery (POD) invoice statuses in Microsoft Excel, flagging missing documentation to maintain audit-ready records.',
      'Organise, file, and box completed invoice records for archiving.',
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
      'Isolated hardware failures in simulated and live faulty desktops through systematic troubleshooting, then repaired and upgraded the machines.',
      'Gained exposure to enterprise server room infrastructure and network architecture, and completed technical mentoring linking hardware reliability to software architecture.',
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
