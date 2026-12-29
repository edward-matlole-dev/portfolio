import Link from 'next/link'
import { Fragment } from 'react'

interface DegreeSkill {
  label: string
  description: string
}

interface ProjectRef {
  label: string
  href?: string
}

interface AppliedGroup {
  label: string
  tools: string
  projects: readonly ProjectRef[]
}

const DEGREE_SKILLS: readonly DegreeSkill[] = [
  {
    label: 'Java',
    description: 'OOP, multithreading, file I/O, Swing GUIs, socket networking, JDBC, Servlets, and JSP.',
  },
  {
    label: 'C++',
    description:
      'OOP, pointers, templates, STL containers, data structures (stacks, queues, lists, trees, graphs), sorting, and searching.',
  },
  {
    label: 'VB.NET & ADO.NET',
    description: 'Windows Forms apps, input validation, file handling, and SQL Server / Access connectivity.',
  },
  {
    label: 'HTML, CSS & JavaScript',
    description: 'Semantic markup, styling, DOM manipulation, form validation, and cookie/state handling.',
  },
  {
    label: 'SQL & Relational Databases',
    description: 'Normalized schemas, E-R modeling, queries, stored procedures, and triggers.',
  },
  {
    label: 'Data Science, ML & Big Data',
    description:
      'Data cleaning, statistics, regression, decision trees, clustering, SVM, neural networks, and IoT fundamentals.',
  },
  {
    label: 'Networking',
    description:
      'OSI and TCP/IP models, IPv4/IPv6 subnetting, VLANs, DHCP, routing, and ping/ipconfig troubleshooting.',
  },
  {
    label: 'Cyber Security',
    description:
      'Applied cryptography (hashing, MACs, digital signatures), authentication, access control, and network/OS/cloud security.',
  },
  {
    label: 'Cloud & Operating Systems',
    description: 'IaaS, PaaS, SaaS models, virtualization, hypervisors, cloud security, and the CIA triad.',
  },
  {
    label: 'Mobile App Development',
    description: 'Android Studio, multi-screen navigation, SQLite, Shared Preferences, sensors, maps, and camera.',
  },
  {
    label: 'Software Engineering & AI',
    description: 'SDLC phases, testing, configuration management, search techniques, and reasoning fundamentals.',
  },
] as const

const APPLIED_GROUPS: readonly AppliedGroup[] = [
  {
    label: 'Web & Mobile',
    tools: 'Next.js, TypeScript, React Native / Expo, Tailwind CSS, Android Studio (Java)',
    projects: [
      { label: 'SA Health+', href: '/projects/sa-health-plus/' },
      { label: 'Smart Pantry Manager', href: '/projects/smart-pantry-manager/' },
      { label: 'Portfolio' },
    ],
  },
  {
    label: 'Backend & Databases',
    tools: 'PostgreSQL / Supabase, Custom RPCs, Row-Level Security, MySQL, SQLite',
    projects: [
      { label: 'SA Health+', href: '/projects/sa-health-plus/' },
      { label: 'PIMS', href: '/projects/pharmacy-inventory-system/' },
      { label: 'Smart Pantry Manager', href: '/projects/smart-pantry-manager/' },
    ],
  },
  {
    label: 'Security & Home Lab',
    tools: 'VirtualBox, Kali Linux, pfSense, Metasploitable, Ubuntu, Applied HMAC & Offline Continuity',
    projects: [
      { label: 'VirtualBox Security Lab', href: '/projects/virtualbox-network-security-lab/' },
      { label: 'SA Health+', href: '/projects/sa-health-plus/' },
    ],
  },
  {
    label: 'Engineering Workflow',
    tools: 'Git & GitHub, Live DB Test Suites & CI Checks, Visual Studio Code',
    projects: [{ label: 'All shipped repositories' }],
  },
] as const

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

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {/* Card 1: Covered Through Degree */}
          <article className="flex min-w-0 flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8 dark:border-white/10">
            <div className="pb-5">
              <h3 className="text-lg font-bold tracking-tight text-[var(--text)]">
                Covered Through Degree
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Richfield BSc IT (NQF Level 7)
              </p>
            </div>

            <div className="divide-y divide-[var(--border)] border-t border-[var(--border)] dark:divide-white/10 dark:border-white/10">
              {DEGREE_SKILLS.map((skill, idx) => (
                <div
                  key={skill.label}
                  className={`min-w-0 py-3.5 ${idx === DEGREE_SKILLS.length - 1 ? 'pb-0' : ''}`}
                >
                  <p className="break-words text-sm font-semibold text-[var(--text)]">
                    {skill.label}
                  </p>
                  <p className="mt-1 break-words text-sm leading-relaxed text-[var(--text-muted)]">
                    {skill.description}
                  </p>
                </div>
              ))}
            </div>
          </article>

          {/* Card 2: Applied in Projects */}
          <article className="flex min-w-0 flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 md:p-8 dark:border-white/10">
            <div className="pb-5">
              <h3 className="text-lg font-bold tracking-tight text-[var(--text)]">
                Applied in Projects
              </h3>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Tools used in production and lab builds
              </p>
            </div>

            <div className="divide-y divide-[var(--border)] border-t border-[var(--border)] dark:divide-white/10 dark:border-white/10">
              {APPLIED_GROUPS.map((group, idx) => (
                <div
                  key={group.label}
                  className={`min-w-0 py-5 ${idx === APPLIED_GROUPS.length - 1 ? 'pb-0' : ''}`}
                >
                  <p className="break-words text-sm font-semibold text-[var(--text)]">
                    {group.label}
                  </p>
                  <p className="mt-1.5 break-words text-sm leading-relaxed text-[var(--text)]/90">
                    {group.tools}
                  </p>
                  <p className="mt-2 break-words text-xs leading-relaxed text-[var(--text-subtle)]">
                    <span>Projects: </span>
                    {group.projects.map((proj, pIdx) => (
                      <Fragment key={proj.label}>
                        {pIdx > 0 ? ', ' : null}
                        {proj.href ? (
                          <Link
                            href={proj.href}
                            className="text-[var(--text-muted)] underline-offset-4 transition-colors duration-150 hover:text-[var(--text)] hover:underline"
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
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  )
}
