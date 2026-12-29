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

interface PointerRow {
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
        technology: 'Next.js / TypeScript',
        targets: [
          { label: 'Portfolio' },
          { label: 'SA Health+', href: '/projects/sa-health-plus/' },
        ],
        separator: ' & ',
      },
      {
        technology: 'React Native / Expo',
        targets: [{ label: 'SA Health+', href: '/projects/sa-health-plus/' }],
      },
      {
        technology: 'Tailwind CSS',
        targets: [{ label: 'Portfolio' }],
      },
      {
        technology: 'Android Studio (Java)',
        targets: [{ label: 'Smart Pantry Manager', href: '/projects/smart-pantry-manager/' }],
      },
    ],
  },
  {
    title: 'Backend & Databases',
    rows: [
      {
        technology: 'PostgreSQL / Supabase',
        targets: [{ label: 'SA Health+', href: '/projects/sa-health-plus/' }],
      },
      {
        technology: 'Custom RPCs & Row-Level Security',
        targets: [{ label: 'SA Health+', href: '/projects/sa-health-plus/' }],
      },
      {
        technology: 'MySQL',
        targets: [
          {
            label: 'Pharmacy Inventory Management System (PIMS)',
            href: '/projects/pharmacy-inventory-system/',
          },
        ],
      },
      {
        technology: 'SQLite',
        targets: [{ label: 'Smart Pantry Manager', href: '/projects/smart-pantry-manager/' }],
      },
    ],
  },
  {
    title: 'Security & Home Lab',
    rows: [
      {
        technology: 'VirtualBox & Kali Linux',
        targets: [
          { label: 'Cybersecurity Home Lab', href: '/projects/virtualbox-network-security-lab/' },
        ],
      },
      {
        technology: 'pfSense & Metasploitable',
        targets: [
          { label: 'Cybersecurity Home Lab', href: '/projects/virtualbox-network-security-lab/' },
        ],
      },
      {
        technology: 'Ubuntu',
        targets: [
          { label: 'Cybersecurity Home Lab', href: '/projects/virtualbox-network-security-lab/' },
        ],
      },
      {
        technology: 'Applied HMAC & Offline Continuity',
        targets: [{ label: 'SA Health+', href: '/projects/sa-health-plus/' }],
      },
    ],
  },
  {
    title: 'Engineering Workflow',
    rows: [
      {
        technology: 'Git & GitHub',
        targets: [{ label: 'All shipped repositories' }],
      },
      {
        technology: 'Live DB Test Suites & CI Checks',
        targets: [{ label: 'SA Health+', href: '/projects/sa-health-plus/' }],
      },
      {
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

export function TechStackSection() {
  return (
    <section id="tech-stack" className="scroll-mt-20 border-t border-[var(--border)] py-20">
      <div className="mx-auto max-w-7xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-[var(--text-subtle)] uppercase">
            TECH STACK
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text)]">
            Degree foundation &amp; applied tools.
          </h2>
        </div>

        <div className="mt-8 flex flex-col gap-6">
          {/* Card 1 (Top Wide Horizontal Rectangle): Covered Through Degree */}
          <article className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6 dark:border-white/10">
            <div className="pb-4">
              <h3 className="text-lg font-bold tracking-tight text-[var(--text)]">
                Covered Through Degree
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Richfield BSc IT (NQF Level 7) · Core technical foundation
              </p>
            </div>

            <div className="grid grid-cols-1 gap-3.5 md:grid-cols-2 lg:grid-cols-3">
              {DEGREE_TOPICS.map((topic) => (
                <div
                  key={topic.title}
                  className="flex min-w-0 flex-col rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]/70 p-4 dark:border-white/10 dark:bg-[#101012]"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] dark:border-white/10 dark:bg-[#161618]">
                      <TopicLogo icon={topic.icon} />
                    </span>
                    <h4 className="min-w-0 break-words text-[13.5px] font-semibold leading-snug text-[var(--text)]">
                      {topic.title}
                    </h4>
                  </div>

                  <ul className="mt-2.5 space-y-1 text-[12.5px] leading-[1.48] text-[var(--text-muted)]">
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
              ))}
            </div>

            <p className="mt-4 border-t border-[var(--border)] pt-3.5 font-mono text-[11px] leading-relaxed text-[var(--text-subtle)] dark:border-white/10">
              Verified against official Richfield Academic Transcript (395 credits).
            </p>
          </article>

          {/* Card 2 (Bottom Wide Horizontal Rectangle): Applied in Projects */}
          <article className="min-w-0 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8 dark:border-white/10">
            <div className="pb-5">
              <h3 className="text-lg font-bold tracking-tight text-[var(--text)]">
                Applied in Projects
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Direct mapping from tool to shipped project
              </p>
            </div>

            <div className="grid grid-cols-1 gap-x-6 gap-y-6 border-t border-[var(--border)] pt-5 md:grid-cols-2 lg:grid-cols-4 dark:border-white/10">
              {APPLIED_CATEGORIES.map((category) => (
                <div key={category.title} className="min-w-0">
                  <h4 className="font-mono text-xs font-semibold tracking-[0.08em] text-[var(--text)] uppercase">
                    {category.title}
                  </h4>

                  <ul className="mt-3 divide-y divide-[var(--border)] border-t border-[var(--border)] dark:divide-white/10 dark:border-white/10">
                    {category.rows.map((row, rIdx) => (
                      <li
                        key={row.technology}
                        className={`min-w-0 py-3 ${rIdx === category.rows.length - 1 ? 'pb-0' : ''}`}
                      >
                        <p className="break-words text-sm font-medium leading-snug text-[var(--text)]">
                          {row.technology}
                        </p>
                        <p className="mt-1 flex min-w-0 items-baseline gap-1.5 text-sm leading-snug text-[var(--text-muted)]">
                          <span
                            aria-hidden="true"
                            className="shrink-0 font-mono text-xs text-[#ea580c] dark:text-[#fb923c]"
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
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
