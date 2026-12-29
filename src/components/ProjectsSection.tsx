'use client'

import Link from 'next/link'
import { useState } from 'react'
import { PROJECTS, type ProjectCategory } from '@/data/projects'
import { ProjectCard } from './ProjectCard'

type FilterKey = 'All' | ProjectCategory

const FILTER_TABS: readonly { key: FilterKey; label: string }[] = [
  { key: 'All', label: 'All Work' },
  { key: 'Full-Stack & Systems', label: 'Full-Stack & Systems' },
  { key: 'Database & Backend', label: 'Database & Backend' },
  { key: 'Security & Networking', label: 'Security & Networking' },
] as const

export function ProjectsSection() {
  const [selected, setSelected] = useState<FilterKey>('All')
  const [demoOpen, setDemoOpen] = useState(false)

  const visible = selected === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === selected)
  const flagship = visible.find((p) => p.featured)
  const supporting = visible.filter((p) => !p.featured)

  return (
    <section id="projects" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header + Flat Hairline Filter Rail */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.12em] text-[var(--text-subtle)] uppercase">
              <span aria-hidden="true" className="inline-flex items-center">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ea580c] dark:bg-[#fb923c]" />
                <span className="h-px w-4 bg-[#ea580c]/70 dark:bg-[#fb923c]/70" />
              </span>
              <span>
                Selected Work · {String(visible.length).padStart(2, '0')} /{' '}
                {String(PROJECTS.length).padStart(2, '0')}
              </span>
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text)]">
              Engineered Systems &amp; Case Studies
            </h2>
          </div>

          <div
            className="flex w-full shrink-0 flex-wrap items-center gap-x-5 gap-y-2 border-b border-[var(--border)] lg:w-auto lg:flex-nowrap"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {FILTER_TABS.map((tab) => {
              const active = selected === tab.key
              const count =
                tab.key === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === tab.key).length
              return (
                <button
                  key={tab.key}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(tab.key)}
                  className={`relative -mb-px inline-flex cursor-pointer items-baseline gap-1.5 border-b-2 pb-2.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 ${
                    active
                      ? 'border-[#ea580c] text-[var(--text)] dark:border-[#fb923c]'
                      : 'border-transparent text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  <span>{tab.label}</span>
                  <span
                    className={`font-mono text-[10px] tabular-nums ${
                      active ? 'text-[#ea580c] dark:text-[#fb923c]' : 'text-[var(--text-subtle)]'
                    }`}
                  >
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* ==============================================================
            FEATURED FLAGSHIP: SA HEALTH+ (DEMO BOX HIDDEN UNTIL CLICKED)
            ============================================================== */}
        {flagship ? (
          <article
            id="flagship"
            className="mt-10 scroll-mt-24 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 dark:border-white/10"
          >
            <div
              className={
                demoOpen
                  ? 'grid gap-8 lg:grid-cols-12 lg:items-center lg:gap-10'
                  : 'grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10'
              }
            >
              {/* Narrative & Actions */}
              <div className={demoOpen ? 'min-w-0 lg:col-span-5' : 'min-w-0 lg:col-span-7'}>
                <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-subtle)] uppercase">
                  <span aria-hidden="true" className="inline-flex items-center">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ea580c] dark:bg-[#fb923c]" />
                    <span className="h-px w-3 bg-[#ea580c]/70 dark:bg-[#fb923c]/70" />
                  </span>
                  <span className="font-semibold text-[#ea580c] dark:text-[#fb923c]">01</span>
                  <span aria-hidden="true" className="text-[var(--text-subtle)]/60">
                    /
                  </span>
                  <span className="font-semibold text-[var(--text)]">Flagship</span>
                  <span aria-hidden="true">·</span>
                  <span>{flagship.category}</span>
                </div>

                <h3 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                  {flagship.title}
                </h3>

                <p className="mt-2 text-sm font-medium text-[var(--text-muted)]">{flagship.tagline}</p>

                <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
                  {flagship.summary}
                </p>

                {/* Slash-indexed technical spec strip (zero pill clutter) */}
                <div className="mt-5 flex flex-wrap gap-x-3 gap-y-1.5 font-mono text-[11px] leading-relaxed text-[var(--text-subtle)]">
                  {flagship.techStack.slice(0, 6).map((tech) => (
                    <span key={tech} className="inline-flex items-baseline gap-1 whitespace-nowrap">
                      <span aria-hidden="true" className="text-[#ea580c]/65 dark:text-[#fb923c]/65">
                        /
                      </span>
                      <span className="text-[var(--text-muted)]">{tech}</span>
                    </span>
                  ))}
                </div>

                {/* Primary & Secondary Actions */}
                <div className="mt-7 flex flex-wrap items-center gap-5">
                  {flagship.interactiveDemo ? (
                    <button
                      type="button"
                      onClick={() => setDemoOpen((prev) => !prev)}
                      aria-expanded={demoOpen}
                      className="group inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold whitespace-nowrap text-[var(--accent-fg)] transition-colors duration-200 hover:bg-[var(--accent-hover)]"
                    >
                      <span>{demoOpen ? 'Close Interactive Demo' : 'Open Interactive Demo'}</span>
                      <span
                        aria-hidden="true"
                        className="inline-block text-[#ea580c] transition-transform duration-200 group-hover:translate-x-0.5"
                      >
                        {demoOpen ? '✕' : '→'}
                      </span>
                    </button>
                  ) : null}

                  <Link
                    href={`/projects/${flagship.slug}/`}
                    className="group inline-flex items-center gap-1.5 font-mono text-xs font-semibold whitespace-nowrap text-[var(--text)] transition-colors duration-200 hover:text-[var(--text-muted)]"
                  >
                    <span>Read Case Study</span>
                    <span
                      aria-hidden="true"
                      className="inline-block text-[#ea580c] transition-transform duration-200 group-hover:translate-x-0.5 dark:text-[#fb923c]"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </div>

              {/* When collapsed: clean hairline-divided 2x2 telemetry grid (zero nested box!) */}
              {!demoOpen ? (
                <div className="min-w-0 lg:col-span-5">
                  <p className="flex items-center gap-2 pb-3 font-mono text-[10px] font-semibold tracking-[0.12em] text-[var(--text-subtle)] uppercase">
                    <span>System Telemetry</span>
                    <span aria-hidden="true" className="h-px flex-1 bg-[var(--border)]" />
                  </p>
                  <dl className="grid grid-cols-2 border-b border-[var(--border)]">
                    {flagship.metrics.slice(0, 4).map((m, idx) => (
                      <div
                        key={m.label}
                        className={[
                          'min-w-0 py-4',
                          idx >= 2 ? 'border-t border-[var(--border)]' : '',
                          idx % 2 === 0 ? 'border-r border-[var(--border)] pr-4 sm:pr-5' : 'pl-4 sm:pl-5',
                        ]
                          .filter(Boolean)
                          .join(' ')}
                      >
                        <dt className="font-mono text-lg font-bold text-[var(--text)] tabular-nums sm:text-xl">
                          {m.value}
                        </dt>
                        <dd className="mt-0.5 text-xs font-medium text-[var(--text-muted)]">{m.label}</dd>
                        {m.detail ? (
                          <dd className="mt-1 break-words font-mono text-[10.5px] leading-snug text-[var(--text-subtle)] [overflow-wrap:anywhere]">
                            {m.detail}
                          </dd>
                        ) : null}
                      </div>
                    ))}
                  </dl>
                </div>
              ) : null}

              {/* When opened: exact original live preview box */}
              {demoOpen && flagship.interactiveDemo ? (
                <div className="min-w-0 lg:col-span-7">
                  <div className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]">
                    <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2.5">
                      <div className="flex min-w-0 items-center gap-3">
                        <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                          <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                        </div>
                        <span className="min-w-0 truncate rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                          {flagship.interactiveDemo.urlLabel}
                        </span>
                      </div>
                      <a
                        href={flagship.interactiveDemo.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="shrink-0 font-mono text-[11px] font-medium whitespace-nowrap text-[var(--text)] transition-colors duration-200 hover:text-[var(--text-muted)]"
                      >
                        Full Screen ↗
                      </a>
                    </div>

                    <div className="relative h-[380px] w-full overflow-hidden bg-[#f3f6f8] sm:h-[440px] lg:h-[480px]">
                      <iframe
                        src={flagship.interactiveDemo.src}
                        title={flagship.interactiveDemo.title}
                        sandbox="allow-scripts"
                        referrerPolicy="no-referrer"
                        loading="lazy"
                        className="h-[740px] w-[200%] origin-top-left scale-50 border-0 sm:w-[166.67%] sm:scale-[0.6] lg:w-[153.85%] lg:scale-[0.65]"
                      />
                    </div>
                  </div>
                </div>
              ) : null}
            </div>
          </article>
        ) : null}

        {/* ==============================================================
            REMAINING PROJECTS: CLEAN 3-COLUMN EQUAL-HEIGHT CARD GRID
            ============================================================== */}
        {supporting.length > 0 ? (
          <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-3">
            {supporting.map((project) => (
              <ProjectCard
                key={project.slug}
                project={project}
                index={PROJECTS.findIndex((p) => p.slug === project.slug) + 1}
              />
            ))}
          </div>
        ) : null}
      </div>
    </section>
  )
}
