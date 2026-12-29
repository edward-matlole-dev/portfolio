import Link from 'next/link'
import { Fragment } from 'react'

interface DegreeTopic {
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
    title: 'Java',
    bullets: [
      'Built object-oriented applications with inheritance, interfaces, exception handling, multithreading, and I/O file streams.',
      'Developed desktop GUIs using AWT and Swing with event listeners and layout managers.',
      'Implemented client-server socket networking and database connectivity using JDBC, Servlets, and JSP.',
    ],
  },
  {
    title: 'C++',
    bullets: [
      'Applied OOP concepts including classes, constructors, operator overloading, polymorphism, and virtual functions.',
      'Worked with pointers, templates, exception handling, file streams, and STL containers.',
      'Implemented data structures and algorithms: stacks, queues, linked lists, binary trees, graphs, sorting, and searching.',
    ],
  },
  {
    title: 'VB.NET & ADO.NET',
    bullets: [
      'Built Windows Forms applications with input validation, decision structures, loops, arrays, and exception handling.',
      'Used OOP classes, structures, sequential and random access files, and graphical data display.',
      'Connected applications to Microsoft Access and SQL Server databases using ADO.NET.',
    ],
  },
  {
    title: 'HTML, CSS & JavaScript',
    bullets: [
      'Built structured HTML pages with tables, forms, hyperlinks, and external/embedded CSS stylesheets.',
      'Wrote client-side JavaScript using the DOM (getElementById), arrays, functions, form validation, and error handling.',
      'Managed browser state and cookies.',
    ],
  },
  {
    title: 'SQL & Relational Databases',
    bullets: [
      'Designed normalized relational schemas and Entity-Relationship (E-R) models.',
      'Wrote SQL queries along with stored procedures and triggers in an RDBMS.',
      'Evaluated database design strategies within the SDLC and DBLC.',
    ],
  },
  {
    title: 'Data Science, ML & Big Data',
    bullets: [
      'Covered data cleaning, privacy, statistics, linear regression, decision trees, clustering, SVM, and neural networks.',
      'Applied Big Data analysis, storage, security, and IoT architecture concepts.',
    ],
  },
  {
    title: 'Networking',
    bullets: [
      'Studied OSI and TCP/IP models, network topologies, switches, VLANs, PoE, and STP.',
      'Practiced IPv4/IPv6 addressing, subnetting, classless addressing, DHCP, and static/dynamic routing.',
      'Used troubleshooting tools including ipconfig/ifconfig, ping, and ICMP.',
    ],
  },
  {
    title: 'Cyber Security',
    bullets: [
      'Covered applied cryptography including plain-text, cipher-text, hashing, MACs, and digital signatures.',
      'Studied authentication, access control, malicious code, and security across networks, OS, databases, and cloud.',
    ],
  },
  {
    title: 'Cloud Computing & Operating Systems',
    bullets: [
      'Evaluated IaaS, PaaS, and SaaS delivery models alongside private, public, and hybrid cloud architectures.',
      'Covered virtualization, hypervisors, multitenancy, cloud security, and the CIA triad.',
    ],
  },
  {
    title: 'Mobile App Development',
    bullets: [
      'Built Android apps in Android Studio with multi-screen navigation and UI design.',
      'Implemented local data persistence using SQLite and Shared Preferences.',
      'Accessed device hardware features including sensors, maps/location, and camera.',
    ],
  },
  {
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

        <div className="mt-8 grid grid-cols-1 items-stretch gap-6 lg:grid-cols-2">
          {/* Card 1 (Left Rectangle): Covered Through Degree */}
          <article className="flex h-full min-w-0 flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6 dark:border-white/10">
            <div className="min-w-0">
              <div className="pb-4">
                <h3 className="text-lg font-bold tracking-tight text-[var(--text)]">
                  Covered Through Degree
                </h3>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  Richfield BSc IT (NQF Level 7) · Core technical foundation
                </p>
              </div>

              <div className="grid grid-cols-1 gap-x-6 sm:grid-cols-2">
                {DEGREE_TOPICS.map((topic, idx) => {
                  const isLastOdd =
                    DEGREE_TOPICS.length % 2 === 1 && idx === DEGREE_TOPICS.length - 1
                  return (
                    <div
                      key={topic.title}
                      className={`min-w-0 border-t border-[var(--border)] py-3.5 dark:border-white/10 ${
                        isLastOdd ? 'sm:col-span-2' : ''
                      }`}
                    >
                      <h4 className="break-words text-sm font-semibold text-[var(--text)]">
                        {topic.title}
                      </h4>
                      <ul className="mt-1.5 space-y-1 text-[12.5px] leading-relaxed text-[var(--text-muted)]">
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
              </div>
            </div>

            <p className="mt-2 border-t border-[var(--border)] pt-3.5 font-mono text-[11px] leading-relaxed text-[var(--text-subtle)] dark:border-white/10">
              Verified against official Richfield Academic Transcript (395 credits).
            </p>
          </article>

          {/* Card 2 (Right Rectangle): Applied in Projects */}
          <article className="flex h-full min-w-0 flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 md:p-6 dark:border-white/10">
            <div className="min-w-0">
              <div className="pb-4">
                <h3 className="text-lg font-bold tracking-tight text-[var(--text)]">
                  Applied in Projects
                </h3>
                <p className="mt-1 text-sm text-[var(--text-muted)]">
                  Direct mapping from tool to shipped project
                </p>
              </div>

              <div className="divide-y divide-[var(--border)] border-t border-[var(--border)] dark:divide-white/10 dark:border-white/10">
                {APPLIED_CATEGORIES.map((category, catIdx) => (
                  <div
                    key={category.title}
                    className={`min-w-0 py-4 ${catIdx === APPLIED_CATEGORIES.length - 1 ? 'pb-0' : ''}`}
                  >
                    <h4 className="font-mono text-xs font-semibold tracking-[0.08em] text-[var(--text)] uppercase">
                      {category.title}
                    </h4>

                    <ul className="mt-2.5 divide-y divide-[var(--border)] border-t border-[var(--border)] dark:divide-white/10 dark:border-white/10">
                      {category.rows.map((row) => (
                        <li
                          key={row.technology}
                          className="grid min-w-0 grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-start gap-x-3 py-2.5 text-sm leading-snug"
                        >
                          <span className="min-w-0 break-words font-medium text-[var(--text)]">
                            {row.technology}
                          </span>
                          <span
                            aria-hidden="true"
                            className="shrink-0 font-mono text-xs text-[#ea580c] dark:text-[#fb923c]"
                          >
                            →
                          </span>
                          <span className="min-w-0 break-words text-right text-[var(--text-muted)]">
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
                        </li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
