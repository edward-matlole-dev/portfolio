import Link from 'next/link'
import { TECH_STACK, type TechCategory } from '@/data/techStack'

const CATEGORY_GROUPS: readonly {
  index: string
  category: TechCategory
  subtitle: string
  linkedProjects: readonly { slug: string; label: string }[]
}[] = [
  {
    index: '01',
    category: 'Frontend & Mobile',
    subtitle: 'Web Portals, Cross-Platform Mobile & Native Android',
    linkedProjects: [
      { slug: 'sa-health-plus', label: 'SA Health+' },
      { slug: 'smart-pantry-manager', label: 'Smart Pantry Manager' },
    ],
  },
  {
    index: '02',
    category: 'Backend & Databases',
    subtitle: 'Relational Schemas, Row-Level Security & Transactions',
    linkedProjects: [
      { slug: 'sa-health-plus', label: 'SA Health+' },
      { slug: 'pharmacy-inventory-system', label: 'HealthFirst PIMS' },
      { slug: 'smart-pantry-manager', label: 'Smart Pantry Manager' },
    ],
  },
  {
    index: '03',
    category: 'Security & Infrastructure',
    subtitle: 'Virtualised Labs, Firewalls, Cryptography & Cloud',
    linkedProjects: [
      { slug: 'virtualbox-network-security-lab', label: 'VirtualBox Security Lab' },
      { slug: 'sa-health-plus', label: 'SA Health+' },
    ],
  },
  {
    index: '04',
    category: 'Languages & Data',
    subtitle: 'Verified Programming Languages & Data Science Coursework',
    linkedProjects: [
      { slug: 'sa-health-plus', label: 'SA Health+' },
      { slug: 'pharmacy-inventory-system', label: 'HealthFirst PIMS' },
      { slug: 'smart-pantry-manager', label: 'Smart Pantry Manager' },
    ],
  },
] as const

export function TechStackSection() {
  return (
    <section id="tech-stack" className="scroll-mt-24 border-t border-[var(--border)] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-[var(--text-subtle)] uppercase">
            Verified Tech Stack
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text)]">
            Tools, Languages &amp; Transcript Foundation
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Aligned strictly with shipped portfolio systems and official Richfield BSc IT coursework.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {CATEGORY_GROUPS.map((group) => {
            const items = TECH_STACK.filter((t) => t.category === group.category)
            const hasAcademicOnly = items.some((t) => t.projects.length === 0)

            return (
              <article
                key={group.category}
                className="flex min-w-0 flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <div className="min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-xs font-medium text-[var(--text-subtle)] tabular-nums">
                      {group.index}
                    </span>
                    <span className="font-mono text-[11px] text-[var(--text-subtle)] tabular-nums">
                      {String(items.length).padStart(2, '0')} items
                    </span>
                  </div>

                  <h3 className="mt-1.5 text-lg font-bold tracking-tight text-[var(--text)]">{group.category}</h3>
                  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">{group.subtitle}</p>

                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {items.map((item) => (
                      <span
                        key={item.id}
                        className="break-words rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)]"
                      >
                        {item.name}
                      </span>
                    ))}
                  </div>
                </div>

                <div className="mt-5 flex flex-wrap items-center gap-x-3 gap-y-1.5 border-t border-[var(--border)] pt-4 font-mono text-[11px] text-[var(--text-subtle)]">
                  <span>Applied in:</span>
                  {group.linkedProjects.map((proj) => (
                    <Link
                      key={proj.slug}
                      href={`/projects/${proj.slug}/`}
                      className="font-medium text-[var(--text)] transition-colors duration-200 hover:text-[#ea580c] dark:hover:text-[#fb923c]"
                    >
                      {proj.label} →
                    </Link>
                  ))}
                  {hasAcademicOnly ? <span>· Coursework / Richfield BSc IT</span> : null}
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
