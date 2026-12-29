export type CompetencyHighlight = {
  lead: string
  text: string
}

export type CompetencyEvidenceLink = {
  label: string
  href: string
}

export type CompetencyPillar = {
  id: string
  title: string
  subtitle: string
  proofMetric: string
  proofLabel: string
  summary: string
  highlights: CompetencyHighlight[]
  verifiedIn: CompetencyEvidenceLink[]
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
  roleTag?: string
  focus?: string[]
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
    { value: '37 / 37', label: 'SA Health+ Tables Protected with RLS' },
    { value: '87%', label: 'IT Project Mark (Highest BSc IT Module)' },
    { value: '68', label: 'Versioned SQL Migrations (SA Health+)' },
    { value: '14 / 14', label: 'Live Database Security Suites (SA Health+)' },
  ],
} as const

export const COMPETENCIES: readonly CompetencyPillar[] = [
  {
    id: 'systems-networking',
    title: 'Systems & Network Engineering',
    subtitle: 'Infrastructure, Troubleshooting & Segmented Labs',
    proofMetric: '4+ VMs · pfSense',
    proofLabel: 'Isolated Lab & Bühler Hardware',
    summary:
      'Methodical fault isolation from physical workstation hardware and segmented virtual networks up to live packet telemetry.',
    highlights: [
      {
        lead: 'Hardware & Server Room Diagnostics:',
        text: 'Isolated workstation hardware failures, completed component repairs, and gained exposure to enterprise server room infrastructure at Bühler Group.',
      },
      {
        lead: 'Segmented Multi-VM Network Labs:',
        text: 'Built an isolated Oracle VirtualBox lab behind a pfSense firewall and router to practice subnet routing, stateful packet filtering, and host containment.',
      },
      {
        lead: 'Packet & Remediation Verification:',
        text: 'Paired Nmap enumeration and Wireshark packet captures with controlled OWASP Top 10 testing on Metasploitable and DVWA to verify firewall and UFW rules.',
      },
    ],
    verifiedIn: [
      { label: 'VirtualBox Security Lab', href: '/projects/virtualbox-network-security-lab/' },
    ],
    tools: ['TCP/IP & Subnetting', 'Nmap', 'Wireshark', 'UFW / iptables'],
  },
  {
    id: 'security-database',
    title: 'Application Security & Database Hardening',
    subtitle: 'PostgreSQL RLS, POPIA Privacy & Zero Trust RPCs',
    proofMetric: '37 / 37 RLS · 60 RPCs',
    proofLabel: 'Zero-Trust PostgreSQL & POPIA',
    summary:
      'Enforcing least privilege boundaries directly inside the database engine so client bugs can never expose sensitive records or cross-clinic data.',
    highlights: [
      {
        lead: '100% Row-Level Security (37 / 37):',
        text: 'Protected all 37 public PostgreSQL tables with RLS policies in SA Health+, keeping token and audit tables strictly restricted to the service role.',
      },
      {
        lead: '60 Hardened SECURITY DEFINER RPCs:',
        text: 'Pinned search_path on every privileged function, blocked client-callable triggers, and enforced a strict per-request nonce Content Security Policy.',
      },
      {
        lead: 'POPIA Privacy Controls:',
        text: 'Implemented patient consent workflows, blind exact match inter-clinic lookups, and deterministic suppression for analytics counts under 5.',
      },
    ],
    verifiedIn: [
      { label: 'SA Health+', href: '/projects/sa-health-plus/' },
      { label: 'PIMS', href: '/projects/pharmacy-inventory-system/' },
    ],
    tools: ['Deno Edge Functions', 'Web Crypto API', 'Nonce CSP', 'POPIA'],
  },
  {
    id: 'fullstack-offline',
    title: 'Full-Stack & Offline Development',
    subtitle: 'Next.js, TypeScript, React Native & Data Visualisation',
    proofMetric: 'AES-256-GCM · ES256',
    proofLabel: '14 DB Suites · 27 Unit Tests',
    summary:
      'Building fast, accessible web and mobile software designed to preserve user work reliably through South African load shedding and connectivity drops.',
    highlights: [
      {
        lead: 'Dual-App Web & Mobile Delivery:',
        text: 'Shipped Next.js 16 and React 19 SSR staff portals alongside an Expo SDK 58 React Native app in 5 South African languages and a local SQLite Android app.',
      },
      {
        lead: 'Cryptographic Offline Continuity:',
        text: 'Engineered PBKDF2 and AES-256-GCM IndexedDB vaults, ES256 signed 8-hour workstation leases, and idempotent FIFO sync for outage resilience.',
      },
      {
        lead: 'Automated Verification Pipelines:',
        text: 'Verified critical flows with 14 live database security and contract suites, 27 Android JVM unit tests, TypeScript checks, ESLint, and GitHub Actions CI.',
      },
    ],
    verifiedIn: [
      { label: 'SA Health+', href: '/projects/sa-health-plus/' },
      { label: 'Smart Pantry Manager', href: '/projects/smart-pantry-manager/' },
    ],
    tools: ['IndexedDB', 'ES256 / AES-256-GCM', 'JUnit (27 Tests)', 'GitHub Actions'],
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
    id: 'admin-clerk-contract',
    kind: 'experience',
    title: 'Admin Clerk (Temporary Contract)',
    organization: "Food Lover's Market Inland DC",
    location: 'Lords View Industrial Park, Chloorkop, Midrand',
    period: 'December 2026 to 15 March 2027',
    statusBadge: 'Recent Contract',
    roleTag: 'Contract',
    focus: ['Matrix Dispatch System', 'POD Verification', 'Microsoft Excel', 'Audit Archiving'],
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
    roleTag: 'IT Vacation Work',
    focus: ['Hardware Diagnostics', 'Desktop Repair', 'Server Room Exposure', 'Technical Mentoring'],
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
    roleTag: 'Operations',
    focus: ['Inventory Reconciliation', 'Asset Tracking', 'Annual Audit'],
    highlights: [
      'Captured and reconciled warehouse stock records during the annual inventory audit with high data accuracy.',
      'Collaborated with operations teams to verify stock levels, track physical assets, and flag inventory discrepancies.',
    ],
  },
] as const
