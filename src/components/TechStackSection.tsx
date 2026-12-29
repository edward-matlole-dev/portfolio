import Link from 'next/link'
import { Fragment } from 'react'

type TopicIconKey =
  | 'java'
  | 'cpp'
  | 'vbnet'
  | 'web'
  | 'sql'
  | 'data'
  | 'network'
  | 'security'
  | 'cloud'
  | 'mobile'
  | 'se-ai'

interface DegreeTopic {
  icon: TopicIconKey
  title: string
  bullets: readonly string[]
}

interface ProjectTarget {
  label: string
  href?: string
}

type AppliedIconKey =
  | 'nextjs-ts'
  | 'react-expo'
  | 'tailwind'
  | 'android'
  | 'postgres-supabase'
  | 'rpc-rls'
  | 'mysql'
  | 'sqlite'
  | 'vbox-kali'
  | 'pfsense'
  | 'ubuntu'
  | 'hmac-offline'
  | 'git'
  | 'ci-tests'
  | 'vscode'

interface PointerRow {
  icon: AppliedIconKey
  technology: string
  targets: readonly ProjectTarget[]
  separator?: string
}

interface AppliedCategory {
  title: string
  rows: readonly PointerRow[]
}

const DEGREE_TOPICS: readonly DegreeTopic[] = [
  {
    icon: 'java',
    title: 'Java',
    bullets: [
      'Built object-oriented applications with inheritance, interfaces, exception handling, multithreading, and I/O file streams.',
      'Developed desktop GUIs using AWT and Swing with event listeners and layout managers.',
      'Implemented client-server socket networking and database connectivity using JDBC, Servlets, and JSP.',
    ],
  },
  {
    icon: 'cpp',
    title: 'C++',
    bullets: [
      'Applied OOP concepts including classes, constructors, operator overloading, polymorphism, and virtual functions.',
      'Worked with pointers, templates, exception handling, file streams, and STL containers.',
      'Implemented data structures and algorithms: stacks, queues, linked lists, binary trees, graphs, sorting, and searching.',
    ],
  },
  {
    icon: 'vbnet',
    title: 'VB.NET & ADO.NET',
    bullets: [
      'Built Windows Forms applications with input validation, decision structures, loops, arrays, and exception handling.',
      'Used OOP classes, structures, sequential and random access files, and graphical data display.',
      'Connected applications to Microsoft Access and SQL Server databases using ADO.NET.',
    ],
  },
  {
    icon: 'web',
    title: 'HTML, CSS & JavaScript',
    bullets: [
      'Built structured HTML pages with tables, forms, hyperlinks, and external/embedded CSS stylesheets.',
      'Wrote client-side JavaScript using the DOM (getElementById), arrays, functions, form validation, and error handling.',
      'Managed browser state and cookies.',
    ],
  },
  {
    icon: 'sql',
    title: 'SQL & Relational Databases',
    bullets: [
      'Designed normalized relational schemas and Entity-Relationship (E-R) models.',
      'Wrote SQL queries along with stored procedures and triggers in an RDBMS.',
      'Evaluated database design strategies within the SDLC and DBLC.',
    ],
  },
  {
    icon: 'data',
    title: 'Data Science, ML & Big Data',
    bullets: [
      'Covered data cleaning, privacy, statistics, linear regression, decision trees, clustering, SVM, and neural networks.',
      'Applied Big Data analysis, storage, security, and IoT architecture concepts.',
    ],
  },
  {
    icon: 'network',
    title: 'Networking',
    bullets: [
      'Studied OSI and TCP/IP models, network topologies, switches, VLANs, PoE, and STP.',
      'Practiced IPv4/IPv6 addressing, subnetting, classless addressing, DHCP, and static/dynamic routing.',
      'Used troubleshooting tools including ipconfig/ifconfig, ping, and ICMP.',
    ],
  },
  {
    icon: 'security',
    title: 'Cyber Security',
    bullets: [
      'Covered applied cryptography including plain-text, cipher-text, hashing, MACs, and digital signatures.',
      'Studied authentication, access control, malicious code, and security across networks, OS, databases, and cloud.',
    ],
  },
  {
    icon: 'cloud',
    title: 'Cloud Computing & Operating Systems',
    bullets: [
      'Evaluated IaaS, PaaS, and SaaS delivery models alongside private, public, and hybrid cloud architectures.',
      'Covered virtualization, hypervisors, multitenancy, cloud security, and the CIA triad.',
    ],
  },
  {
    icon: 'mobile',
    title: 'Mobile App Development',
    bullets: [
      'Built Android apps in Android Studio with multi-screen navigation and UI design.',
      'Implemented local data persistence using SQLite and Shared Preferences.',
      'Accessed device hardware features including sensors, maps/location, and camera.',
    ],
  },
  {
    icon: 'se-ai',
    title: 'Software Engineering & AI',
    bullets: [
      'Applied SDLC phases, software specification, configuration management, testing, and maintenance.',
      'Covered AI fundamentals including search techniques, knowledge representation, reasoning, and planning.',
    ],
  },
] as const

const APPLIED_CATEGORIES: readonly AppliedCategory[] = [
  {
    title: 'Web & Mobile',
    rows: [
      {
        icon: 'nextjs-ts',
        technology: 'Next.js / TypeScript',
        targets: [
          { label: 'Portfolio' },
          { label: 'SA Health+', href: '/projects/sa-health-plus/' },
        ],
        separator: ' & ',
      },
      {
        icon: 'react-expo',
        technology: 'React Native / Expo',
        targets: [{ label: 'SA Health+', href: '/projects/sa-health-plus/' }],
      },
      {
        icon: 'tailwind',
        technology: 'Tailwind CSS',
        targets: [{ label: 'Portfolio' }],
      },
      {
        icon: 'android',
        technology: 'Android Studio (Java)',
        targets: [{ label: 'Smart Pantry Manager', href: '/projects/smart-pantry-manager/' }],
      },
    ],
  },
  {
    title: 'Backend & Databases',
    rows: [
      {
        icon: 'postgres-supabase',
        technology: 'PostgreSQL / Supabase',
        targets: [{ label: 'SA Health+', href: '/projects/sa-health-plus/' }],
      },
      {
        icon: 'rpc-rls',
        technology: 'Custom RPCs & Row-Level Security',
        targets: [{ label: 'SA Health+', href: '/projects/sa-health-plus/' }],
      },
      {
        icon: 'mysql',
        technology: 'MySQL',
        targets: [
          {
            label: 'Pharmacy Inventory Management System (PIMS)',
            href: '/projects/pharmacy-inventory-system/',
          },
        ],
      },
      {
        icon: 'sqlite',
        technology: 'SQLite',
        targets: [{ label: 'Smart Pantry Manager', href: '/projects/smart-pantry-manager/' }],
      },
    ],
  },
  {
    title: 'Security & Home Lab',
    rows: [
      {
        icon: 'vbox-kali',
        technology: 'VirtualBox & Kali Linux',
        targets: [
          { label: 'Cybersecurity Home Lab', href: '/projects/virtualbox-network-security-lab/' },
        ],
      },
      {
        icon: 'pfsense',
        technology: 'pfSense & Metasploitable',
        targets: [
          { label: 'Cybersecurity Home Lab', href: '/projects/virtualbox-network-security-lab/' },
        ],
      },
      {
        icon: 'ubuntu',
        technology: 'Ubuntu',
        targets: [
          { label: 'Cybersecurity Home Lab', href: '/projects/virtualbox-network-security-lab/' },
        ],
      },
      {
        icon: 'hmac-offline',
        technology: 'Applied HMAC & Offline Continuity',
        targets: [{ label: 'SA Health+', href: '/projects/sa-health-plus/' }],
      },
    ],
  },
  {
    title: 'Engineering Workflow',
    rows: [
      {
        icon: 'git',
        technology: 'Git & GitHub',
        targets: [{ label: 'All shipped repositories' }],
      },
      {
        icon: 'ci-tests',
        technology: 'Live DB Test Suites & CI Checks',
        targets: [{ label: 'SA Health+', href: '/projects/sa-health-plus/' }],
      },
      {
        icon: 'vscode',
        technology: 'Visual Studio Code',
        targets: [{ label: 'All shipped repositories' }],
      },
    ],
  },
] as const

function TopicLogo({ icon }: { icon: TopicIconKey }) {
  const shared = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'h-4 w-4 text-[var(--text)]',
    'aria-hidden': true as const,
  }

  switch (icon) {
    case 'java':
      return (
        <svg {...shared}>
          <path d="M5 11h10v4.5a4.5 4.5 0 0 1-4.5 4.5h-1A4.5 4.5 0 0 1 5 15.5V11Z" />
          <path d="M15 12.5h2a2.25 2.25 0 0 1 0 4.5h-2" />
          <path d="M8.5 7.5c0-1.2 1.2-1.7 1.2-3" className="text-[#ea580c] dark:text-[#fb923c]" />
          <path d="M12 7.5c0-1.2 1.2-1.7 1.2-3" className="text-[#ea580c] dark:text-[#fb923c]" />
          <path d="M4.5 22h11" />
        </svg>
      )
    case 'cpp':
      return (
        <svg {...shared}>
          <path d="M12 2.5 20 7v10l-8 4.5L4 17V7l8-4.5Z" />
          <path d="M11.2 9.4a3.2 3.2 0 1 0 0 5.2" />
          <path d="M14 10.75v2.5M12.75 12h2.5" className="text-[#ea580c] dark:text-[#fb923c]" />
          <path d="M17.5 10.75v2.5M16.25 12h2.5" className="text-[#ea580c] dark:text-[#fb923c]" />
        </svg>
      )
    case 'vbnet':
      return (
        <svg {...shared}>
          <rect x="3.5" y="4" width="17" height="16" rx="2" />
          <path d="M3.5 9h17" />
          <path d="M7.5 13.5 9.2 17l1.7-3.5" />
          <path d="M13 13.5h2.3a1 1 0 0 1 0 1.8H13v1.7h2.5a1 1 0 0 0 0-1.7" />
          <circle cx="6.5" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
          <circle cx="9" cy="6.5" r="0.6" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'web':
      return (
        <svg {...shared}>
          <path d="m8 8-4 4 4 4" />
          <path d="m16 8 4 4-4 4" />
          <path d="m13.5 5.5-3 13" className="text-[#ea580c] dark:text-[#fb923c]" />
        </svg>
      )
    case 'sql':
      return (
        <svg {...shared}>
          <ellipse cx="12" cy="6" rx="7.5" ry="2.8" />
          <path d="M4.5 6v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8V6" />
          <path d="M4.5 12v6c0 1.55 3.36 2.8 7.5 2.8s7.5-1.25 7.5-2.8v-6" />
        </svg>
      )
    case 'data':
      return (
        <svg {...shared}>
          <circle cx="6" cy="17.5" r="2" />
          <circle cx="11.5" cy="11.5" r="2" className="text-[#ea580c] dark:text-[#fb923c]" />
          <circle cx="18" cy="6.5" r="2" />
          <circle cx="18" cy="17.5" r="2" />
          <path d="m7.4 16 2.7-3" />
          <path d="m13.1 10.3 3.3-2.6" />
          <path d="m13 13 3.5 3.2" />
        </svg>
      )
    case 'network':
      return (
        <svg {...shared}>
          <rect x="9.5" y="3.5" width="5" height="4" rx="1" />
          <rect x="3" y="16.5" width="5" height="4" rx="1" />
          <rect x="9.5" y="16.5" width="5" height="4" rx="1" />
          <rect x="16" y="16.5" width="5" height="4" rx="1" />
          <path d="M12 7.5V12m0 0v4.5M12 12H5.5v4.5M12 12h6.5v4.5" />
        </svg>
      )
    case 'security':
      return (
        <svg {...shared}>
          <path d="M12 3 5 6v5.5c0 4.5 3 8.1 7 9.5 4-1.4 7-5 7-9.5V6l-7-3Z" />
          <rect x="9.25" y="11" width="5.5" height="4.25" rx="1" className="text-[#ea580c] dark:text-[#fb923c]" />
          <path d="M10.5 11V9.75a1.5 1.5 0 0 1 3 0V11" className="text-[#ea580c] dark:text-[#fb923c]" />
        </svg>
      )
    case 'cloud':
      return (
        <svg {...shared}>
          <path d="M7.5 18.5h9.5a4 4 0 0 0 .8-7.92A5.5 5.5 0 0 0 7.2 8.7 3.75 3.75 0 0 0 7.5 18.5Z" />
          <path d="M9.5 14.5h5" className="text-[#ea580c] dark:text-[#fb923c]" />
        </svg>
      )
    case 'mobile':
      return (
        <svg {...shared}>
          <rect x="6.5" y="2.75" width="11" height="18.5" rx="2.25" />
          <path d="M10.5 18h3" />
          <path d="M9.5 7h5" className="text-[#ea580c] dark:text-[#fb923c]" />
        </svg>
      )
    case 'se-ai':
      return (
        <svg {...shared}>
          <rect x="7" y="7" width="10" height="10" rx="1.75" />
          <rect x="10.25" y="10.25" width="3.5" height="3.5" rx="0.5" className="text-[#ea580c] dark:text-[#fb923c]" />
          <path d="M9.5 4v3M14.5 4v3M9.5 17v3M14.5 17v3M4 9.5h3M4 14.5h3M17 9.5h3M17 14.5h3" />
        </svg>
      )
  }
}

function AppliedLogo({ icon }: { icon: AppliedIconKey }) {
  const shared = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.75,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'h-4 w-4 text-[var(--text)]',
    'aria-hidden': true as const,
  }

  switch (icon) {
    case 'nextjs-ts':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="9" />
          <path d="M9 15.5v-7l7.4 9.2" />
          <path d="M15 8.5v4.5" className="text-[#ea580c] dark:text-[#fb923c]" />
        </svg>
      )
    case 'react-expo':
      return (
        <svg {...shared}>
          <ellipse cx="12" cy="12" rx="9" ry="3.7" />
          <ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(60 12 12)" />
          <ellipse cx="12" cy="12" rx="9" ry="3.7" transform="rotate(120 12 12)" />
          <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" className="text-[#ea580c] dark:text-[#fb923c]" />
        </svg>
      )
    case 'tailwind':
      return (
        <svg {...shared}>
          <path d="M5 10.5c1-2.5 2.75-3.75 5.25-3.75 3.5 0 4 2.5 5.75 3 1.2.35 2.2-.1 3-1.25-1 2.5-2.75 3.75-5.25 3.75-3.5 0-4-2.5-5.75-3-1.2-.35-2.2.1-3 1.25Z" />
          <path
            d="M5 16.5c1-2.5 2.75-3.75 5.25-3.75 3.5 0 4 2.5 5.75 3 1.2.35 2.2-.1 3-1.25-1 2.5-2.75 3.75-5.25 3.75-3.5 0-4-2.5-5.75-3-1.2-.35-2.2.1-3 1.25Z"
            className="text-[#ea580c] dark:text-[#fb923c]"
          />
        </svg>
      )
    case 'android':
      return (
        <svg {...shared}>
          <path d="M6 14.5a6 6 0 0 1 12 0v2H6v-2Z" />
          <path d="M8.5 9 7 6.5M15.5 9 17 6.5" />
          <circle cx="9.75" cy="13" r="0.8" fill="currentColor" stroke="none" className="text-[#ea580c] dark:text-[#fb923c]" />
          <circle cx="14.25" cy="13" r="0.8" fill="currentColor" stroke="none" className="text-[#ea580c] dark:text-[#fb923c]" />
        </svg>
      )
    case 'postgres-supabase':
      return (
        <svg {...shared}>
          <ellipse cx="10.5" cy="6" rx="6.5" ry="2.5" />
          <path d="M4 6v11c0 1.38 2.91 2.5 6.5 2.5 1.15 0 2.23-.12 3.16-.32" />
          <path d="M4 11.5c0 1.38 2.91 2.5 6.5 2.5" />
          <path d="M17 6v3.5" />
          <path d="M17.5 11.5 14 16h3.2l-.7 4.5L20 15.5h-3.1l.6-4Z" className="text-[#ea580c] dark:text-[#fb923c]" />
        </svg>
      )
    case 'rpc-rls':
      return (
        <svg {...shared}>
          <rect x="3.5" y="4.5" width="12.5" height="14" rx="2" />
          <path d="M3.5 9h12.5M7.5 13h4" />
          <path
            d="M17 11.5 20.5 13v3c0 2.3-1.45 4.1-3.5 4.8-2.05-.7-3.5-2.5-3.5-4.8v-3l3.5-1.5Z"
            className="text-[#ea580c] dark:text-[#fb923c]"
          />
        </svg>
      )
    case 'mysql':
      return (
        <svg {...shared}>
          <ellipse cx="12" cy="6" rx="7.25" ry="2.6" />
          <path d="M4.75 6v6c0 1.44 3.25 2.6 7.25 2.6s7.25-1.16 7.25-2.6V6" />
          <path d="M4.75 12v6c0 1.44 3.25 2.6 7.25 2.6s7.25-1.16 7.25-2.6v-6" />
          <path d="M9.5 11.2h5" className="text-[#ea580c] dark:text-[#fb923c]" />
        </svg>
      )
    case 'sqlite':
      return (
        <svg {...shared}>
          <path d="M6.5 3.5h7.5l4 4v13H6.5a1.5 1.5 0 0 1-1.5-1.5V5a1.5 1.5 0 0 1 1.5-1.5Z" />
          <path d="M14 3.5v4h4" />
          <ellipse cx="11.5" cy="12.5" rx="3.5" ry="1.4" className="text-[#ea580c] dark:text-[#fb923c]" />
          <path d="M8 12.5v3.5c0 .77 1.57 1.4 3.5 1.4s3.5-.63 3.5-1.4v-3.5" />
        </svg>
      )
    case 'vbox-kali':
      return (
        <svg {...shared}>
          <path d="M12 3 20 7.5v9L12 21l-8-4.5v-9L12 3Z" />
          <path d="M12 12 20 7.5M12 12 4 7.5M12 12v9" />
          <circle cx="12" cy="12" r="1.4" fill="currentColor" stroke="none" className="text-[#ea580c] dark:text-[#fb923c]" />
        </svg>
      )
    case 'pfsense':
      return (
        <svg {...shared}>
          <rect x="3.5" y="5" width="17" height="14" rx="2" />
          <path d="M3.5 9.75h17M3.5 14.5h17M9.5 5v4.75M14.5 9.75v4.75M9.5 14.5V19" />
          <circle cx="16.5" cy="7.4" r="0.9" fill="currentColor" stroke="none" className="text-[#ea580c] dark:text-[#fb923c]" />
        </svg>
      )
    case 'ubuntu':
      return (
        <svg {...shared}>
          <circle cx="12" cy="12" r="6.2" />
          <circle cx="18.2" cy="12" r="1.6" fill="currentColor" stroke="none" className="text-[#ea580c] dark:text-[#fb923c]" />
          <circle cx="8.9" cy="6.6" r="1.6" fill="currentColor" stroke="none" />
          <circle cx="8.9" cy="17.4" r="1.6" fill="currentColor" stroke="none" />
        </svg>
      )
    case 'hmac-offline':
      return (
        <svg {...shared}>
          <circle cx="8.5" cy="11.5" r="3.25" className="text-[#ea580c] dark:text-[#fb923c]" />
          <path d="M11.75 11.5H20M17 11.5v2.75M19.5 11.5v2" />
          <path d="M5 18.5h14" />
        </svg>
      )
    case 'git':
      return (
        <svg {...shared}>
          <circle cx="7" cy="6" r="2" />
          <circle cx="7" cy="18" r="2" />
          <circle cx="17" cy="9" r="2" className="text-[#ea580c] dark:text-[#fb923c]" />
          <path d="M7 8v8" />
          <path d="M17 11c0 3.5-2.5 5-10 5" />
        </svg>
      )
    case 'ci-tests':
      return (
        <svg {...shared}>
          <rect x="3.5" y="4.5" width="17" height="15" rx="2" />
          <path d="M3.5 9h17" />
          <path d="m8.5 14.5 2.25 2.25 4.75-4.75" className="text-[#ea580c] dark:text-[#fb923c]" />
        </svg>
      )
    case 'vscode':
      return (
        <svg {...shared}>
          <path d="m16.5 4.2 3.5 1.8v12l-3.5 1.8L6.5 10l-2.5 2 2.5 2 10-9.8Z" />
          <path d="M16.5 4.2v15.6" className="text-[#ea580c] dark:text-[#fb923c]" />
        </svg>
      )
  }
}

const CATEGORY_CODES = ['A', 'B', 'C', 'D'] as const

export function TechStackSection() {
  return (
    <section id="tech-stack" className="scroll-mt-24 border-t border-[var(--border)] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-[var(--text-subtle)] uppercase">
            TECH STACK
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text)]">
            Degree foundation &amp; applied tools.
          </h2>
        </div>

        {/* ==============================================================
            01 // COVERED THROUGH DEGREE: OPEN 4x3 ARCHITECTURAL BLUEPRINT
            ============================================================== */}
        <div className="mt-12">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pb-4">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="inline-flex items-center">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ea580c] dark:bg-[#fb923c]" />
                <span className="h-px w-4 bg-[#ea580c]/70 dark:bg-[#fb923c]/70" />
              </span>
              <h3 className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--text)] uppercase">
                {'01 / Covered Through Degree'}
              </h3>
            </div>
            <p className="font-mono text-[11.5px] text-[var(--text-subtle)]">
              Richfield BSc IT (NQF Level 7) · Core technical foundation
            </p>
          </div>

          <div className="grid grid-cols-1 border-y border-[var(--border)] md:grid-cols-2 lg:grid-cols-3">
            {DEGREE_TOPICS.map((topic, idx) => {
              const isFirstRowLg = idx < 3
              const isFirstRowMd = idx < 2
              const isLastColLg = (idx + 1) % 3 === 0
              const isLastColMd = (idx + 1) % 2 === 0

              return (
                <div
                  key={topic.title}
                  className={[
                    'flex min-w-0 flex-col py-5',
                    idx > 0 ? 'border-t border-[var(--border)]' : '',
                    isFirstRowMd ? 'md:border-t-0' : 'md:border-t',
                    isFirstRowLg ? 'lg:border-t-0' : 'lg:border-t',
                    !isLastColMd ? 'md:border-r md:border-[var(--border)] md:pr-6' : 'md:pl-6',
                    'lg:px-6',
                    idx % 3 === 0 ? 'lg:pl-0' : '',
                    isLastColLg ? 'lg:border-r-0 lg:pr-0' : 'lg:border-r lg:border-[var(--border)]',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <div className="flex min-w-0 items-center justify-between gap-3">
                    <div className="flex min-w-0 items-center gap-2.5">
                      <span className="flex h-6 w-6 shrink-0 items-center justify-center">
                        <TopicLogo icon={topic.icon} />
                      </span>
                      <h4 className="min-w-0 break-words text-[13.5px] font-semibold leading-snug text-[var(--text)]">
                        {topic.title}
                      </h4>
                    </div>
                    <span className="shrink-0 font-mono text-[10px] text-[var(--text-subtle)]/75 tabular-nums">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                  </div>

                  <ul className="mt-2.5 space-y-1.5 text-[12.5px] leading-[1.5] text-[var(--text-muted)]">
                    {topic.bullets.map((bullet, bIdx) => (
                      <li key={bIdx} className="flex min-w-0 items-start gap-2">
                        <span
                          aria-hidden="true"
                          className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[var(--text-subtle)]"
                        />
                        <span className="min-w-0 break-words">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}

            {/* Slot 12: Clean Transcript Verification Ledger (Completes 4x3 Symmetry) */}
            <div className="flex min-w-0 flex-col justify-between border-t border-[var(--border)] py-5 md:pl-6 lg:border-r-0 lg:px-6 lg:pr-0">
              <div>
                <p className="flex items-center gap-2 font-mono text-[10px] font-semibold tracking-[0.12em] text-[#ea580c] uppercase dark:text-[#fb923c]">
                  <span>Transcript Record</span>
                  <span aria-hidden="true" className="h-px w-4 bg-[#ea580c]/60 dark:bg-[#fb923c]/60" />
                </p>
                <p className="mt-3 font-mono text-2xl font-bold tracking-tight text-[var(--text)] tabular-nums">
                  395 Credits
                </p>
                <p className="mt-1.5 text-[12.5px] leading-relaxed text-[var(--text-muted)]">
                  Verified against official Richfield Academic Transcript (395 credits).
                </p>
              </div>

              <p className="mt-5 font-mono text-[10.5px] text-[var(--text-subtle)]">
                <span aria-hidden="true" className="mr-1 text-[#ea580c]/70 dark:text-[#fb923c]/70">
                  /
                </span>
                NQF Level 7 · Emerging Technologies
              </p>
            </div>
          </div>
        </div>

        {/* ==============================================================
            02 // APPLIED IN PROJECTS: OPEN 4-COLUMN ARCHITECTURAL LEDGER
            ============================================================== */}
        <div className="mt-14">
          <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-2 pb-4">
            <div className="flex items-center gap-2.5">
              <span aria-hidden="true" className="inline-flex items-center">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ea580c] dark:bg-[#fb923c]" />
                <span className="h-px w-4 bg-[#ea580c]/70 dark:bg-[#fb923c]/70" />
              </span>
              <h3 className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--text)] uppercase">
                {'02 / Applied in Projects'}
              </h3>
            </div>
            <p className="font-mono text-[11.5px] text-[var(--text-subtle)]">
              Direct mapping from tool to shipped project
            </p>
          </div>

          <div className="grid grid-cols-1 border-y border-[var(--border)] md:grid-cols-2 lg:grid-cols-4">
            {APPLIED_CATEGORIES.map((category, catIdx) => {
              const code = CATEGORY_CODES[catIdx] ?? String(catIdx + 1)
              const isSecondRowMd = catIdx >= 2
              const isOddColMd = catIdx % 2 === 0
              const isLastColLg = catIdx === APPLIED_CATEGORIES.length - 1

              return (
                <div
                  key={category.title}
                  className={[
                    'flex min-w-0 flex-col py-6',
                    catIdx > 0 ? 'border-t border-[var(--border)]' : '',
                    isSecondRowMd ? 'md:border-t' : 'md:border-t-0',
                    'lg:border-t-0',
                    isOddColMd ? 'md:border-r md:border-[var(--border)] md:pr-6' : 'md:pl-6',
                    'lg:px-5',
                    catIdx === 0 ? 'lg:pl-0' : '',
                    isLastColLg ? 'lg:border-r-0 lg:pr-0' : 'lg:border-r lg:border-[var(--border)]',
                  ]
                    .filter(Boolean)
                    .join(' ')}
                >
                  <h4 className="flex items-baseline gap-1.5 font-mono text-[11px] font-semibold tracking-[0.1em] text-[var(--text)] uppercase">
                    <span className="text-[#ea580c] dark:text-[#fb923c]">{code}</span>
                    <span aria-hidden="true" className="text-[var(--text-subtle)]/60">
                      /
                    </span>
                    <span className="text-[var(--text-subtle)]">{category.title}</span>
                  </h4>

                  <ul className="mt-4 divide-y divide-[var(--border)]/75 border-t border-[var(--border)]/75">
                    {category.rows.map((row, rIdx) => (
                      <li
                        key={row.technology}
                        className={`min-w-0 py-3.5 ${rIdx === category.rows.length - 1 ? 'pb-0' : ''}`}
                      >
                        <div className="flex min-w-0 items-center gap-2.5">
                          <span className="flex h-5 w-5 shrink-0 items-center justify-center">
                            <AppliedLogo icon={row.icon} />
                          </span>
                          <p className="min-w-0 break-words text-[13.5px] font-semibold leading-snug text-[var(--text)]">
                            {row.technology}
                          </p>
                        </div>

                        <p className="mt-1.5 flex min-w-0 items-baseline gap-1.5 pl-[30px] text-xs font-medium leading-snug text-[var(--text-muted)]">
                          <span
                            aria-hidden="true"
                            className="shrink-0 font-mono text-[11px] text-[#ea580c] dark:text-[#fb923c]"
                          >
                            →
                          </span>
                          <span className="min-w-0 break-words">
                            {row.targets.map((target, tIdx) => (
                              <Fragment key={target.label}>
                                {tIdx > 0 ? (row.separator ?? ', ') : null}
                                {target.href ? (
                                  <Link
                                    href={target.href}
                                    className="underline-offset-4 transition-colors duration-150 hover:text-[var(--text)] hover:underline"
                                  >
                                    {target.label}
                                  </Link>
                                ) : (
                                  <span>{target.label}</span>
                                )}
                              </Fragment>
                            ))}
                          </span>
                        </p>
                      </li>
                    ))}
                  </ul>
                </div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
