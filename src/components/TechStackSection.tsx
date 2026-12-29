'use client'

import Link from 'next/link'
import { Fragment, useState } from 'react'

type SignalGroup = 'prog' | 'data' | 'sec' | 'sys'

interface FoundationItem {
  id: string
  group: SignalGroup
  title: string
  bullets: readonly string[]
}

interface ProjectRef {
  label: string
  href?: string
}

interface AppliedRow {
  group: SignalGroup
  label: string
  items: readonly string[]
  projects: readonly ProjectRef[]
}

const FOUNDATION_ITEMS: readonly FoundationItem[] = [
  {
    id: 'java',
    group: 'prog',
    title: 'Java',
    bullets: [
      'Built object-oriented applications with inheritance, interfaces, exception handling, multithreading, and I/O file streams.',
      'Developed desktop GUIs using AWT and Swing with event listeners and layout managers.',
      'Implemented client-server socket networking and database connectivity using JDBC, Servlets, and JSP.',
    ],
  },
  {
    id: 'cpp',
    group: 'prog',
    title: 'C++',
    bullets: [
      'Applied OOP concepts including classes, constructors, operator overloading, polymorphism, and virtual functions.',
      'Worked with pointers, templates, exception handling, file streams, and STL containers.',
      'Implemented data structures and algorithms: stacks, queues, linked lists, binary trees, graphs, sorting, and searching.',
    ],
  },
  {
    id: 'vbnet',
    group: 'prog',
    title: 'VB.NET & ADO.NET',
    bullets: [
      'Built Windows Forms applications with input validation, decision structures, loops, arrays, and exception handling.',
      'Used OOP classes, structures, sequential and random access files, and graphical data display.',
      'Connected applications to Microsoft Access and SQL Server databases using ADO.NET.',
    ],
  },
  {
    id: 'web-core',
    group: 'prog',
    title: 'HTML, CSS & JavaScript',
    bullets: [
      'Built structured HTML pages with tables, forms, hyperlinks, and external/embedded CSS stylesheets.',
      'Wrote client-side JavaScript using the DOM (getElementById), arrays, functions, form validation, and error handling.',
      'Managed browser state and cookies.',
    ],
  },
  {
    id: 'sql-rdbms',
    group: 'data',
    title: 'SQL & Relational Databases',
    bullets: [
      'Designed normalized relational schemas and Entity-Relationship (E-R) models.',
      'Wrote SQL queries along with stored procedures and triggers in an RDBMS.',
      'Evaluated database design strategies within the SDLC and DBLC.',
    ],
  },
  {
    id: 'data-ml-bigdata',
    group: 'data',
    title: 'Data Science, ML & Big Data',
    bullets: [
      'Covered data cleaning, privacy, statistics, linear regression, decision trees, clustering, SVM, and neural networks.',
      'Applied Big Data analysis, storage, security, and IoT architecture concepts.',
    ],
  },
  {
    id: 'networking',
    group: 'sec',
    title: 'Networking',
    bullets: [
      'Studied OSI and TCP/IP models, network topologies, switches, VLANs, PoE, and STP.',
      'Practiced IPv4/IPv6 addressing, subnetting, classless addressing, DHCP, and static/dynamic routing.',
      'Used troubleshooting tools including ipconfig/ifconfig, ping, and ICMP.',
    ],
  },
  {
    id: 'cybersecurity',
    group: 'sec',
    title: 'Cyber Security',
    bullets: [
      'Covered applied cryptography including plain-text, cipher-text, hashing, MACs, and digital signatures.',
      'Studied authentication, access control, malicious code, and security across networks, OS, databases, and cloud.',
    ],
  },
  {
    id: 'cloud-os',
    group: 'sec',
    title: 'Cloud Computing & Operating Systems',
    bullets: [
      'Evaluated IaaS, PaaS, and SaaS delivery models alongside private, public, and hybrid cloud architectures.',
      'Covered virtualization, hypervisors, multitenancy, cloud security, and the CIA triad.',
    ],
  },
  {
    id: 'mobile-dev',
    group: 'sys',
    title: 'Mobile App Development',
    bullets: [
      'Built Android apps in Android Studio with multi-screen navigation and UI design.',
      'Implemented local data persistence using SQLite and Shared Preferences.',
      'Accessed device hardware features including sensors, maps/location, and camera.',
    ],
  },
  {
    id: 'se-ai',
    group: 'sys',
    title: 'Software Engineering & AI',
    bullets: [
      'Applied SDLC phases, software specification, configuration management, testing, and maintenance.',
      'Covered AI fundamentals including search techniques, knowledge representation, reasoning, and planning.',
    ],
  },
] as const

const APPLIED_ROWS: readonly AppliedRow[] = [
  {
    group: 'prog',
    label: 'Web & Mobile',
    items: [
      'Next.js',
      'TypeScript',
      'React Native / Expo',
      'Tailwind CSS',
      'Android Studio (Java)',
    ],
    projects: [
      { label: 'SA Health+', href: '/projects/sa-health-plus/' },
      { label: 'Smart Pantry Manager', href: '/projects/smart-pantry-manager/' },
      { label: 'Portfolio' },
    ],
  },
  {
    group: 'data',
    label: 'Backend & Databases',
    items: [
      'PostgreSQL / Supabase',
      'Custom RPCs',
      'Row-Level Security',
      'MySQL',
      'SQLite',
    ],
    projects: [
      { label: 'SA Health+', href: '/projects/sa-health-plus/' },
      { label: 'PIMS', href: '/projects/pharmacy-inventory-system/' },
      { label: 'Smart Pantry Manager', href: '/projects/smart-pantry-manager/' },
    ],
  },
  {
    group: 'sec',
    label: 'Security & Home Lab',
    items: [
      'VirtualBox',
      'Kali Linux',
      'pfSense',
      'Metasploitable',
      'Ubuntu',
      'Applied HMAC & Offline Continuity',
    ],
    projects: [
      { label: 'VirtualBox Security Lab', href: '/projects/virtualbox-network-security-lab/' },
      { label: 'SA Health+', href: '/projects/sa-health-plus/' },
    ],
  },
  {
    group: 'sys',
    label: 'Engineering Workflow',
    items: [
      'Git & GitHub',
      'Live DB Test Suites & CI Checks',
      'Visual Studio Code',
    ],
    projects: [{ label: 'All shipped repositories' }],
  },
] as const

export function TechStackSection() {
  const [activeGroup, setActiveGroup] = useState<SignalGroup | null>(null)
  const [expandedId, setExpandedId] = useState<string | null>(null)

  const toggleItem = (id: string) => {
    setExpandedId((prev) => (prev === id ? null : id))
  }

  return (
    <section id="tech-stack" className="scroll-mt-24 border-t border-[var(--border)] py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section Header */}
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#ea580c] uppercase dark:text-[#fb923c]">
            {'02 // TECH STACK'}
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text)] sm:text-4xl">
            Degree foundation &amp; hands-on stack.
          </h2>
        </div>

        {/* 3-Column Asymmetric Signal Bridge (Desktop) / Vertical Stack (Mobile) */}
        <div
          className="mt-12 flex flex-col items-stretch lg:flex-row"
          onMouseLeave={() => setActiveGroup(null)}
        >
          {/* CARD 1: 01 // Covered Through Degree */}
          <article className="flex min-w-0 flex-1 flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)]/75 p-6 backdrop-blur-sm sm:p-7 dark:border-white/10 dark:bg-[#111113]/75">
            <div className="min-w-0">
              <div className="pb-4">
                <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--text-subtle)] uppercase">
                  {'01 // Covered Through Degree'}
                </p>
                <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                  Core technical foundation · Richfield BSc IT (NQF Level 7)
                </p>
              </div>

              <div className="divide-y divide-[var(--border)] border-t border-[var(--border)] dark:divide-white/10 dark:border-white/10">
                {FOUNDATION_ITEMS.map((item) => {
                  const isMatch = activeGroup === item.group
                  const isDimmed = activeGroup !== null && activeGroup !== item.group
                  const isExpanded = expandedId === item.id
                  const panelId = `foundation-panel-${item.id}`

                  return (
                    <div
                      key={item.id}
                      data-group={item.group}
                      onMouseEnter={() => setActiveGroup(item.group)}
                      className={`relative min-w-0 transition-all duration-200 ${
                        isMatch
                          ? 'bg-[#ea580c]/[0.06] dark:bg-[#ea580c]/[0.09]'
                          : isDimmed
                            ? 'opacity-45'
                            : 'opacity-95'
                      }`}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute top-2.5 bottom-2.5 left-0 w-[2px] transition-colors duration-200 ${
                          isMatch || isExpanded ? 'bg-[#ea580c]' : 'bg-transparent'
                        }`}
                      />

                      <button
                        type="button"
                        aria-expanded={isExpanded}
                        aria-controls={panelId}
                        onClick={() => toggleItem(item.id)}
                        onFocus={() => setActiveGroup(item.group)}
                        onBlur={() => setActiveGroup(null)}
                        className="flex w-full min-w-0 cursor-pointer items-center justify-between gap-3 py-3 pr-1 pl-3 text-left transition-colors duration-200"
                      >
                        <span
                          className={`min-w-0 break-words text-sm font-medium transition-colors duration-200 ${
                            isMatch || isExpanded
                              ? 'text-[#ea580c] dark:text-[#fb923c]'
                              : 'text-[var(--text)]/85'
                          }`}
                        >
                          {item.title}
                        </span>
                        <svg
                          aria-hidden="true"
                          className={`h-3.5 w-3.5 shrink-0 transition-transform duration-200 ${
                            isExpanded
                              ? 'rotate-180 text-[#ea580c] dark:text-[#fb923c]'
                              : isMatch
                                ? 'text-[#ea580c] dark:text-[#fb923c]'
                                : 'text-[var(--text-subtle)]'
                          }`}
                          viewBox="0 0 16 16"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        >
                          <path d="M4 6l4 4 4-4" />
                        </svg>
                      </button>

                      <div
                        id={panelId}
                        className={`grid transition-[grid-template-rows,opacity] duration-200 ease-out ${
                          isExpanded ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                        }`}
                      >
                        <div className="min-w-0 overflow-hidden">
                          <ul className="space-y-1.5 pb-3.5 pr-2 pl-3 text-[13px] leading-relaxed text-[var(--text-muted)]">
                            {item.bullets.map((bullet, idx) => (
                              <li key={idx} className="flex min-w-0 items-start gap-2">
                                <span
                                  aria-hidden="true"
                                  className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#ea580c]/80"
                                />
                                <span className="min-w-0 break-words">{bullet}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>
                  )
                })}
              </div>
            </div>

            <p className="mt-4 border-t border-[var(--border)] pt-4 font-mono text-[11px] leading-relaxed text-[var(--text-subtle)] dark:border-white/10">
              Verified against official Richfield Academic Transcript (395 credits).
            </p>
          </article>

          {/* CENTER BRIDGE: Horizontal Orange Signal Line (Desktop) */}
          <div
            aria-hidden="true"
            className="hidden w-16 shrink-0 flex-col items-center justify-center lg:flex xl:w-20"
          >
            <div className="relative flex w-full items-center">
              <div
                className={`h-px w-full transition-colors duration-200 ${
                  activeGroup ? 'bg-[#ea580c]/85' : 'bg-[#ea580c]/40'
                }`}
              />
              {/* Single subtle looping orange pulse dot moving Left -> Right */}
              <span className="signal-bridge-pulse absolute left-1 h-1.5 w-1.5 rounded-full bg-[#ea580c] dark:bg-[#fb923c]" />
              {/* Crisp right arrowhead */}
              <svg
                className={`-ml-1.5 h-3 w-3 shrink-0 transition-colors duration-200 ${
                  activeGroup ? 'text-[#ea580c] dark:text-[#fb923c]' : 'text-[#ea580c]/75'
                }`}
                viewBox="0 0 12 12"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="M4 2.5 8.5 6 4 9.5" />
              </svg>
            </div>
          </div>

          {/* MOBILE CONNECTOR: Subtle Vertical Hairline Arrow (< lg) */}
          <div aria-hidden="true" className="flex flex-col items-center justify-center py-3 lg:hidden">
            <div className="h-6 w-px bg-[#ea580c]/50" />
            <svg
              className="-mt-1 h-3 w-3 text-[#ea580c]"
              viewBox="0 0 12 12"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M2.5 4 6 8.5 9.5 4" />
            </svg>
          </div>

          {/* CARD 2: 02 // Applied in Projects */}
          <article className="flex min-w-0 flex-1 flex-col rounded-2xl border border-[var(--border-strong)] border-t-2 border-t-[#ea580c] bg-[var(--surface)] p-6 backdrop-blur-sm sm:p-7 dark:border-white/15 dark:border-t-[#ea580c] dark:bg-[#141416]">
            <div className="pb-4">
              <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#ea580c] uppercase dark:text-[#fb923c]">
                {'02 // Applied in Projects'}
              </p>
              <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                Production &amp; lab stack actively used to ship systems
              </p>
            </div>

            <div className="flex flex-1 flex-col divide-y divide-[var(--border)] border-t border-[var(--border)] dark:divide-white/10 dark:border-white/10">
              {APPLIED_ROWS.map((row) => {
                const isMatch = activeGroup === row.group
                const isDimmed = activeGroup !== null && activeGroup !== row.group

                return (
                  <div
                    key={row.group}
                    data-group={row.group}
                    tabIndex={0}
                    onMouseEnter={() => setActiveGroup(row.group)}
                    onFocus={() => setActiveGroup(row.group)}
                    onBlur={() => setActiveGroup(null)}
                    className={`relative flex min-w-0 flex-1 flex-col justify-center py-5 pl-3 transition-all duration-200 ${
                      isMatch
                        ? 'bg-[#ea580c]/[0.06] dark:bg-[#ea580c]/[0.09]'
                        : isDimmed
                          ? 'opacity-45'
                          : 'opacity-100'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`absolute top-5 bottom-5 left-0 w-[2px] transition-colors duration-200 ${
                        isMatch ? 'bg-[#ea580c]' : 'bg-transparent'
                      }`}
                    />
                    <h3
                      className={`font-mono text-[11.5px] font-semibold tracking-wider uppercase transition-colors duration-200 ${
                        isMatch ? 'text-[#ea580c] dark:text-[#fb923c]' : 'text-[var(--text)]'
                      }`}
                    >
                      {row.label}
                    </h3>
                    <p className="mt-2 break-words text-sm leading-relaxed text-[var(--text)]/90">
                      {row.items.join(' · ')}
                    </p>
                    <p className="mt-2 break-words font-mono text-[11.5px] leading-relaxed text-[var(--text-subtle)]">
                      <span aria-hidden="true" className="mr-1.5 text-[#ea580c] dark:text-[#fb923c]">
                        →
                      </span>
                      {row.projects.map((proj, idx) => (
                        <Fragment key={proj.label}>
                          {idx > 0 ? ' · ' : null}
                          {proj.href ? (
                            <Link
                              href={proj.href}
                              className="text-[var(--text-muted)] transition-colors duration-200 hover:text-[#ea580c] dark:hover:text-[#fb923c]"
                            >
                              {proj.label}
                            </Link>
                          ) : (
                            <span className="text-[var(--text-muted)]">{proj.label}</span>
                          )}
                        </Fragment>
                      ))}
                    </p>
                  </div>
                )
              })}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
