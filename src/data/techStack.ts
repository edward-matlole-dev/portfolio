export type TechCategory =
  | 'Frontend & Mobile'
  | 'Backend & Databases'
  | 'Security & Infrastructure'
  | 'Languages & Data'

export type TechLinkedProject = {
  slug: string
  title: string
  usage: string
}

export type TechItem = {
  id: string
  name: string
  shortTag: string
  category: TechCategory
  summary: string
  projects: TechLinkedProject[]
  academicNote?: string
}

export const TECH_CATEGORIES: readonly ('All' | TechCategory)[] = [
  'All',
  'Frontend & Mobile',
  'Backend & Databases',
  'Security & Infrastructure',
  'Languages & Data',
] as const

export const MARQUEE_TECH_ITEMS: readonly string[] = [
  'TypeScript',
  'Next.js 16',
  'React Native / Expo',
  'PostgreSQL 17',
  'Supabase RLS',
  'Java 17',
  'MySQL 8.0',
  'SQLite',
  'Python',
  'C++',
  'Tailwind CSS',
  'VirtualBox',
  'Kali Linux',
  'pfSense',
  'Ubuntu',
  'Applied Cryptography',
  'Git & GitHub',
] as const

export const TECH_STACK: readonly TechItem[] = [
  // Frontend & Mobile
  {
    id: 'nextjs',
    name: 'Next.js',
    shortTag: 'SSR & Static',
    category: 'Frontend & Mobile',
    summary: 'App Router web portals, server-rendered routes, nonce CSP proxy enforcement, and static exports.',
    projects: [
      {
        slug: 'sa-health-plus',
        title: 'SA Health+',
        usage: '21-route Staff Clinical Web Portal (Reception, Nurse, Clinic Admin, Super Admin) with src/proxy.ts nonce CSP.',
      },
    ],
  },
  {
    id: 'react-native-expo',
    name: 'React Native / Expo',
    shortTag: 'Cross-Platform',
    category: 'Frontend & Mobile',
    summary: 'Multilingual mobile interfaces with real-time queue alerts, offline clinic hours, and consent management.',
    projects: [
      {
        slug: 'sa-health-plus',
        title: 'SA Health+',
        usage: '13-screen Expo SDK 58 Patient Mobile App localized across 5 South African languages.',
      },
    ],
  },
  {
    id: 'tailwind-css',
    name: 'Tailwind CSS',
    shortTag: 'Design System',
    category: 'Frontend & Mobile',
    summary: 'Responsive utility styling for high-density clinical workflows, dashboards, and accessible Dark/Light UIs.',
    projects: [
      {
        slug: 'sa-health-plus',
        title: 'SA Health+',
        usage: 'Clinical web portal UI components, alert banners, and responsive analytics dashboards.',
      },
    ],
  },
  {
    id: 'android-studio',
    name: 'Android Studio (Java & SQLite)',
    shortTag: 'Native Android',
    category: 'Frontend & Mobile',
    summary: 'Native Android Activities, RecyclerView adapters, Material 3 Day/Night themes, and local SQLite persistence.',
    projects: [
      {
        slug: 'smart-pantry-manager',
        title: 'Smart Pantry Manager',
        usage: 'Offline API 24+ Java Android app with local SQLite DAOs, strict recipe matching, and 27 JVM unit tests.',
      },
    ],
  },
  {
    id: 'hci',
    name: 'Human-Computer Interaction (HCI)',
    shortTag: 'Usability & UX',
    category: 'Frontend & Mobile',
    summary: 'Workflow clarity, accessible contrast, keyboard navigation, and error-tolerant clinical and consumer interfaces.',
    projects: [
      {
        slug: 'sa-health-plus',
        title: 'SA Health+',
        usage: '7-step guided DoH clinical encounter flow with live BMI calculation and clear CRISIS escalation prompts.',
      },
    ],
    academicNote: 'Coursework / Richfield BSc IT',
  },

  // Backend & Databases
  {
    id: 'postgresql-supabase',
    name: 'PostgreSQL / Supabase',
    shortTag: 'Hardened RDBMS',
    category: 'Backend & Databases',
    summary: 'Versioned SQL migrations, strict Row-Level Security, SECURITY DEFINER RPCs, Realtime channels, and Edge Functions.',
    projects: [
      {
        slug: 'sa-health-plus',
        title: 'SA Health+',
        usage: '68 SQL migrations, 37/37 RLS-enabled public tables, 38 client RPCs, 11 Deno Edge Functions, and 14 live database test suites.',
      },
    ],
  },
  {
    id: 'mysql',
    name: 'MySQL',
    shortTag: 'Relational DB',
    category: 'Backend & Databases',
    summary: 'Normalized multi-table schemas, foreign key integrity, atomic JDBC transactions, and operational SQL reporting.',
    projects: [
      {
        slug: 'pharmacy-inventory-system',
        title: 'HealthFirst Pharmacy Inventory Management System (PIMS)',
        usage: '5-table pims_db schema (users, suppliers, medicines, sales, sale_items) with atomic POS checkout and 4 SQL reports.',
      },
    ],
  },
  {
    id: 'sqlite',
    name: 'SQLite',
    shortTag: 'Embedded DB',
    category: 'Backend & Databases',
    summary: 'Zero-latency on-device relational storage with SQLiteOpenHelper, DAO separation, and foreign key constraints.',
    projects: [
      {
        slug: 'smart-pantry-manager',
        title: 'Smart Pantry Manager',
        usage: '3-table smart_pantry.db schema seeded with 18 starter recipes for 100% offline pantry management.',
      },
    ],
  },
  {
    id: 'mssql-adonet',
    name: 'Microsoft SQL Server / ADO.NET',
    shortTag: 'Enterprise SQL',
    category: 'Backend & Databases',
    summary: 'Relational database design, stored queries, and connected/disconnected data access patterns via ADO.NET.',
    projects: [],
    academicNote: 'Coursework / Richfield BSc IT',
  },
  {
    id: 'rpcs-rls',
    name: 'Custom RPCs & Row-Level Security',
    shortTag: 'Zero Trust DB',
    category: 'Backend & Databases',
    summary: 'Database-enforced least privilege policies, pinned search_path functions, and privacy suppression for analytics.',
    projects: [
      {
        slug: 'sa-health-plus',
        title: 'SA Health+',
        usage: '60 hardened SECURITY DEFINER functions, zero-PHI admin isolation, blind lookup tokens, and < 5 disclosure suppression.',
      },
    ],
  },

  // Security & Infrastructure
  {
    id: 'virtualbox',
    name: 'VirtualBox',
    shortTag: 'Virtualisation',
    category: 'Security & Infrastructure',
    summary: 'Isolated multi-VM network sandboxes using Internal Network and Host-Only adapters with snapshot rollbacks.',
    projects: [
      {
        slug: 'virtualbox-network-security-lab',
        title: 'VirtualBox Ethical Hacking & Network Lab',
        usage: 'Contained multi-subnet lab isolating pfSense, Kali Linux, Ubuntu, Metasploitable, and DVWA away from the host LAN.',
      },
    ],
  },
  {
    id: 'kali-linux',
    name: 'Kali Linux',
    shortTag: 'Auditing Node',
    category: 'Security & Infrastructure',
    summary: 'Controlled network discovery, service enumeration (Nmap), packet inspection (Wireshark), and OWASP Top 10 testing.',
    projects: [
      {
        slug: 'virtualbox-network-security-lab',
        title: 'VirtualBox Ethical Hacking & Network Lab',
        usage: 'Dedicated auditing workstation used to verify firewall boundaries and test remediations inside the isolated lab.',
      },
    ],
  },
  {
    id: 'pfsense',
    name: 'pfSense',
    shortTag: 'Firewall / Router',
    category: 'Security & Infrastructure',
    summary: 'Virtual firewalling, stateful packet filtering, inter-subnet routing, and zone segmentation policies.',
    projects: [
      {
        slug: 'virtualbox-network-security-lab',
        title: 'VirtualBox Ethical Hacking & Network Lab',
        usage: 'Central virtual gateway enforcing allow/deny rules across auditing, hardened, and vulnerable practice subnets.',
      },
    ],
  },
  {
    id: 'metasploitable',
    name: 'Metasploitable',
    shortTag: 'Practice Target',
    category: 'Security & Infrastructure',
    summary: 'Intentionally vulnerable Linux VM for safe, repeatable discovery of common service misconfigurations.',
    projects: [
      {
        slug: 'virtualbox-network-security-lab',
        title: 'VirtualBox Ethical Hacking & Network Lab',
        usage: 'Sandbox practice target paired with DVWA to link offensive findings directly to defensive firewall and host fixes.',
      },
    ],
  },
  {
    id: 'ubuntu',
    name: 'Ubuntu',
    shortTag: 'Linux Host',
    category: 'Security & Infrastructure',
    summary: 'Linux service administration, SSH hardening, UFW/iptables firewall validation, and system log inspection.',
    projects: [
      {
        slug: 'virtualbox-network-security-lab',
        title: 'VirtualBox Ethical Hacking & Network Lab',
        usage: 'Hardened target server used to validate host firewall rules, minimized services, and auth log visibility.',
      },
    ],
  },
  {
    id: 'applied-cryptography',
    name: 'Applied Cryptography (HMAC, Hashing, Digital Signatures)',
    shortTag: 'Web Crypto & SHA',
    category: 'Security & Infrastructure',
    summary: 'Non-extractable ECDSA P-256 keys, ES256 signed leases, PBKDF2 + AES-256-GCM vaults, HMAC digests, and SHA-256.',
    projects: [
      {
        slug: 'sa-health-plus',
        title: 'SA Health+',
        usage: 'Offline shift vault encryption, 8-hour server-signed ES256 leases, and DB-only HMAC mutation verification.',
      },
      {
        slug: 'pharmacy-inventory-system',
        title: 'HealthFirst Pharmacy Inventory Management System (PIMS)',
        usage: 'Dedicated SHA-256 PasswordUtil hashing implementation for credential upgrade path.',
      },
    ],
  },
  {
    id: 'subnetting-routing',
    name: 'IPv4/IPv6 Subnetting & Routing',
    shortTag: 'TCP/IP Core',
    category: 'Security & Infrastructure',
    summary: 'Address planning, CIDR subnetting, default gateway routing, and cross-subnet reachability verification.',
    projects: [
      {
        slug: 'virtualbox-network-security-lab',
        title: 'VirtualBox Ethical Hacking & Network Lab',
        usage: 'Multi-subnet virtual routing and traffic segmentation behind pfSense aligned with CompTIA Network+ (N10-009).',
      },
    ],
    academicNote: 'Coursework / Richfield BSc IT',
  },
  {
    id: 'vlans-dhcp',
    name: 'VLANs & DHCP',
    shortTag: 'Network Switching',
    category: 'Security & Infrastructure',
    summary: 'Logical broadcast domain segmentation, virtual interface separation, and managed IP address allocation.',
    projects: [
      {
        slug: 'virtualbox-network-security-lab',
        title: 'VirtualBox Ethical Hacking & Network Lab',
        usage: 'Segmented VirtualBox Internal Networks separating auditing, hardened, and vulnerable lab zones.',
      },
    ],
    academicNote: 'Coursework / Richfield BSc IT',
  },
  {
    id: 'operating-systems',
    name: 'Operating Systems',
    shortTag: 'Systems · 71%',
    category: 'Security & Infrastructure',
    summary: 'Process management, memory allocation, scheduling, file systems, and permissions across Linux and Windows.',
    projects: [],
    academicNote: 'Coursework / Richfield BSc IT (Operating Systems 700, 71%)',
  },
  {
    id: 'cloud-virtualization',
    name: 'Cloud Computing & Virtualization (IaaS/PaaS/SaaS)',
    shortTag: 'Cloud · 74%',
    category: 'Security & Infrastructure',
    summary: 'Cloud deployment models, virtualized infrastructure patterns, managed databases, and static edge delivery.',
    projects: [],
    academicNote: 'Coursework / Richfield BSc IT (Cloud Computing 600, 74%)',
  },
  {
    id: 'big-data-iot',
    name: 'Big Data & IoT',
    shortTag: 'Distributed Data',
    category: 'Security & Infrastructure',
    summary: 'Telemetry ingestion concepts, sensor data pipelines, and large-scale data processing architectures.',
    projects: [],
    academicNote: 'Coursework / Richfield BSc IT',
  },
  {
    id: 'autonomous-robotics',
    name: 'Autonomous Systems & Robotics',
    shortTag: 'Robotics · 71%',
    category: 'Security & Infrastructure',
    summary: 'Control loops, sensor feedback fundamentals, and autonomous decision-making principles.',
    projects: [],
    academicNote: 'Coursework / Richfield BSc IT (Autonomous Systems & Robotics 700, 71%)',
  },
  {
    id: 'git-github',
    name: 'Git & GitHub',
    shortTag: 'Version Control & CI',
    category: 'Security & Infrastructure',
    summary: 'Branch protection rulesets, pull-request workflows, Dependabot monitoring, and GitHub Actions CI pipelines.',
    projects: [
      {
        slug: 'sa-health-plus',
        title: 'SA Health+',
        usage: 'Versioned 68-migration repository with automated GitHub Actions verification suites.',
      },
      {
        slug: 'smart-pantry-manager',
        title: 'Smart Pantry Manager',
        usage: 'Public Android Java repository with unit-tested DAO and RecipeMatcher modules.',
      },
    ],
  },

  // Languages & Data
  {
    id: 'javascript-typescript',
    name: 'JavaScript / TypeScript',
    shortTag: 'Primary Web Stack',
    category: 'Languages & Data',
    summary: 'Strict type-safe full-stack engineering across Next.js portals, React Native apps, and Deno Edge Functions.',
    projects: [
      {
        slug: 'sa-health-plus',
        title: 'SA Health+',
        usage: 'End-to-end TypeScript across Staff Portal, Patient App, vitals parity validation, and 11 Edge Functions.',
      },
    ],
    academicNote: 'Coursework / Richfield BSc IT (Web Technology 512, 73%)',
  },
  {
    id: 'python',
    name: 'Python',
    shortTag: 'Data & Scripting',
    category: 'Languages & Data',
    summary: 'Data manipulation, exploratory analysis, automation scripts, and foundational machine learning workflows.',
    projects: [],
    academicNote: 'Coursework / Richfield BSc IT & Cisco Data Science Essentials with Python',
  },
  {
    id: 'java-ecosystem',
    name: 'Java (Swing, JDBC, Servlets, JSP)',
    shortTag: 'Desktop & Mobile',
    category: 'Languages & Data',
    summary: 'Object-oriented desktop applications (Swing + FlatLaf), transactional JDBC backends, Android apps, and web fundamentals.',
    projects: [
      {
        slug: 'pharmacy-inventory-system',
        title: 'HealthFirst Pharmacy Inventory Management System (PIMS)',
        usage: 'Standalone Java 17 Swing + FlatLaf desktop POS and inventory system backed by MySQL via JDBC.',
      },
      {
        slug: 'smart-pantry-manager',
        title: 'Smart Pantry Manager',
        usage: 'Native Java Android application with strict ingredient matching and 27 JUnit tests.',
      },
    ],
    academicNote: 'Coursework / Richfield BSc IT (Programming 512: 78%, Programming 621: 72%)',
  },
  {
    id: 'cpp-dsa',
    name: 'C++ (Data Structures & Algorithms)',
    shortTag: 'Core CS',
    category: 'Languages & Data',
    summary: 'Memory-aware programming, algorithmic complexity, arrays, linked structures, trees, sorting, and search.',
    projects: [],
    academicNote: 'Coursework / Richfield BSc IT',
  },
  {
    id: 'sql',
    name: 'SQL',
    shortTag: 'PostgreSQL / MySQL',
    category: 'Languages & Data',
    summary: 'Schema normalization, relational constraints, transactional rollbacks, triggers, RLS policies, and analytics rollups.',
    projects: [
      {
        slug: 'sa-health-plus',
        title: 'SA Health+',
        usage: 'PostgreSQL 17 migrations, 116-indicator e-TIC rollups, and sub-500ms 365-day geographic analytics.',
      },
      {
        slug: 'pharmacy-inventory-system',
        title: 'HealthFirst Pharmacy Inventory Management System (PIMS)',
        usage: 'MySQL 8.0 schema, atomic checkout transactions, and 4 live operational SQL reports.',
      },
      {
        slug: 'smart-pantry-manager',
        title: 'Smart Pantry Manager',
        usage: 'Local SQLite schema and parameterized DAO queries.',
      },
    ],
  },
  {
    id: 'html5-css3',
    name: 'HTML5 / CSS3',
    shortTag: 'Web Standards',
    category: 'Languages & Data',
    summary: 'Semantic accessible markup, responsive CSS Grid/Flexbox layouts, and self-contained interactive prototypes.',
    projects: [
      {
        slug: 'sa-health-plus',
        title: 'SA Health+',
        usage: 'Semantic web portal markup and standalone sandboxed HTML5 interactive showcase.',
      },
    ],
    academicNote: 'Coursework / Richfield BSc IT (Web Technology 512, 73%)',
  },
  {
    id: 'vb-net',
    name: 'VB.NET',
    shortTag: 'Desktop Coursework',
    category: 'Languages & Data',
    summary: 'Event-driven desktop form development and structured programming fundamentals on the .NET framework.',
    projects: [],
    academicNote: 'Coursework / Richfield BSc IT',
  },
  {
    id: 'ml-data-science',
    name: 'Machine Learning & Data Science Fundamentals',
    shortTag: 'Data Science · 72%',
    category: 'Languages & Data',
    summary: 'Supervised and unsupervised learning basics, data preparation workflows, and model evaluation principles.',
    projects: [],
    academicNote: 'Coursework / Richfield BSc IT (Data Science 500, 72%)',
  },
  {
    id: 'data-manipulation-vis',
    name: 'Data Manipulation & Visualisation',
    shortTag: 'Visualisation · 71%',
    category: 'Languages & Data',
    summary: 'Cleaning structured datasets, aggregation pipelines, and translating metrics into clear visual summaries.',
    projects: [],
    academicNote: 'Coursework / Richfield BSc IT (Data Manipulation & Visualisation 600, 71%)',
  },
  {
    id: 'statistics-data-science',
    name: 'Statistics for Data Science',
    shortTag: 'Quantitative',
    category: 'Languages & Data',
    summary: 'Probability distributions, descriptive statistics, hypothesis testing, and analytical reasoning.',
    projects: [],
    academicNote: 'Coursework / Richfield BSc IT',
  },
] as const
