'use client'

import Link from 'next/link'
import { useState } from 'react'

type SignalGroup = 'prog' | 'data' | 'sec' | 'sys'

interface SignalRow {
  group: SignalGroup
  label: string
  items: readonly string[]
}

const FOUNDATION_ROWS: readonly SignalRow[] = [
  {
    group: 'prog',
    label: 'Programming & OOP',
    items: [
      'Java (Swing, JDBC, Servlets, JSP)',
      'C++ (Data Structures & Algorithms)',
      'VB.NET (ADO.NET)',
      'HTML5 / CSS3 / JavaScript',
    ],
  },
  {
    group: 'data',
    label: 'Databases & Data',
    items: [
      'Relational SQL (Stored Procedures, Triggers)',
      'Microsoft SQL Server',
      'Data Science & Visualisation',
      'Machine Learning',
      'Statistics',
      'Big Data & IoT',
    ],
  },
  {
    group: 'sec',
    label: 'Networks, Security & Cloud',
    items: [
      'IPv4/IPv6 Subnetting & Routing',
      'VLANs & DHCP',
      'Applied Cryptography (Hashes, MAC, Signatures)',
      'Cloud Virtualization (IaaS / PaaS / SaaS)',
      'Operating Systems',
    ],
  },
  {
    group: 'sys',
    label: 'Systems & Mobile',
    items: [
      'Android Studio (SQLite)',
      'Software Engineering (SDLC)',
      'Autonomous Systems & Robotics',
      'HCI',
    ],
  },
] as const

const APPLIED_ROWS: readonly SignalRow[] = [
  {
    group: 'prog',
    label: 'Web & Mobile',
    items: [
      'Next.js',
      'TypeScript',
      'React Native / Expo',
      'Tailwind CSS',
      'Android Studio (Java & SQLite)',
    ],
  },
  {
    group: 'data',
    label: 'Backend & Databases',
    items: [
      'PostgreSQL / Supabase',
      'Custom RPCs & Row-Level Security',
      'MySQL',
      'SQLite',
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
  },
  {
    group: 'sys',
    label: 'Workflow',
    items: [
      'Git & GitHub',
      'Microsoft Excel (POD Reconciliation)',
    ],
  },
] as const

const APPLIED_PROJECTS = [
  { slug: 'sa-health-plus', label: 'SA Health+' },
  { slug: 'pharmacy-inventory-system', label: 'PIMS' },
  { slug: 'smart-pantry-manager', label: 'Smart Pantry Manager' },
  { slug: 'virtualbox-network-security-lab', label: 'VirtualBox Security Lab' },
] as const

export function TechStackSection() {
  const [activeGroup, setActiveGroup] = useState<SignalGroup | null>(null)

  const rowClasses = (group: SignalGroup, isApplied: boolean) => {
    const isMatch = activeGroup === group
    const isDimmed = activeGroup !== null && activeGroup !== group

    return [
      'relative min-w-0 border-t border-[var(--border)] py-4 pl-3 transition-all duration-200 dark:border-white/10',
      isMatch
        ? 'bg-[#ea580c]/[0.06] dark:bg-[#ea580c]/[0.09]'
        : isDimmed
          ? 'opacity-45'
          : isApplied
            ? 'opacity-100'
            : 'opacity-90',
    ].join(' ')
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
              <div className="pb-5">
                <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[var(--text-subtle)] uppercase">
                  {'01 // Covered Through Degree'}
                </p>
                <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                  Richfield BSc IT (NQF Level 7) verified coursework
                </p>
              </div>

              <div>
                {FOUNDATION_ROWS.map((row) => {
                  const isMatch = activeGroup === row.group
                  return (
                    <div
                      key={row.group}
                      data-group={row.group}
                      tabIndex={0}
                      onMouseEnter={() => setActiveGroup(row.group)}
                      onFocus={() => setActiveGroup(row.group)}
                      onBlur={() => setActiveGroup(null)}
                      className={rowClasses(row.group, false)}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute top-4 bottom-4 left-0 w-[2px] transition-colors duration-200 ${
                          isMatch ? 'bg-[#ea580c]' : 'bg-transparent'
                        }`}
                      />
                      <h3
                        className={`font-mono text-[11.5px] font-semibold tracking-wider uppercase transition-colors duration-200 ${
                          isMatch ? 'text-[#ea580c] dark:text-[#fb923c]' : 'text-[var(--text-muted)]'
                        }`}
                      >
                        {row.label}
                      </h3>
                      <p className="mt-1.5 break-words text-sm leading-relaxed text-[var(--text-muted)]">
                        {row.items.join(' · ')}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>

            <p className="mt-4 border-t border-[var(--border)] pt-4 font-mono text-[11px] leading-relaxed text-[var(--text-subtle)] dark:border-white/10">
              Strictly matched to official Richfield Academic Transcript (395 credits).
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
          <article className="flex min-w-0 flex-1 flex-col justify-between rounded-2xl border border-[var(--border-strong)] border-t-2 border-t-[#ea580c] bg-[var(--surface)] p-6 backdrop-blur-sm sm:p-7 dark:border-white/15 dark:border-t-[#ea580c] dark:bg-[#141416]">
            <div className="min-w-0">
              <div className="pb-5">
                <p className="font-mono text-xs font-semibold tracking-[0.12em] text-[#ea580c] uppercase dark:text-[#fb923c]">
                  {'02 // Applied in Projects'}
                </p>
                <p className="mt-1.5 text-sm text-[var(--text-muted)]">
                  Tools and systems shipped in production &amp; labs
                </p>
              </div>

              <div>
                {APPLIED_ROWS.map((row) => {
                  const isMatch = activeGroup === row.group
                  return (
                    <div
                      key={row.group}
                      data-group={row.group}
                      tabIndex={0}
                      onMouseEnter={() => setActiveGroup(row.group)}
                      onFocus={() => setActiveGroup(row.group)}
                      onBlur={() => setActiveGroup(null)}
                      className={rowClasses(row.group, true)}
                    >
                      <span
                        aria-hidden="true"
                        className={`absolute top-4 bottom-4 left-0 w-[2px] transition-colors duration-200 ${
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
                      <p className="mt-1.5 break-words text-sm leading-relaxed text-[var(--text)]/90">
                        {row.items.join(' · ')}
                      </p>
                    </div>
                  )
                })}
              </div>
            </div>

            <p className="mt-4 border-t border-[var(--border)] pt-4 font-mono text-[11px] leading-relaxed text-[var(--text-subtle)] dark:border-white/10">
              <span>Applied in: </span>
              {APPLIED_PROJECTS.map((proj, idx) => (
                <span key={proj.slug}>
                  {idx > 0 ? ' · ' : null}
                  <Link
                    href={`/projects/${proj.slug}/`}
                    className="text-[var(--text-muted)] transition-colors duration-200 hover:text-[#ea580c] dark:hover:text-[#fb923c]"
                  >
                    {proj.label}
                  </Link>
                </span>
              ))}
            </p>
          </article>
        </div>
      </div>
    </section>
  )
}
