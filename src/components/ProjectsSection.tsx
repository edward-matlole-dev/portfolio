'use client'

import Link from 'next/link'
import { useState } from 'react'
import { PROJECTS, type ProjectCategory } from '@/data/projects'
import { ProjectCard } from './ProjectCard'

type FilterKey = 'All' | ProjectCategory

const FILTER_TABS: readonly { key: FilterKey; label: string }[] = [
  { key: 'All', label: 'All Work' },
  { key: 'Full-Stack & Systems', label: 'Full-Stack & Security' },
  { key: 'Database & Backend', label: 'Database & Backend' },
  { key: 'Security & Networking', label: 'Networking & Labs' },
] as const

export function ProjectsSection() {
  const [selected, setSelected] = useState<FilterKey>('All')

  const visible = selected === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === selected)
  const flagship = visible.find((p) => p.featured)
  const supporting = visible.filter((p) => !p.featured)

  return (
    <section id="projects" className="scroll-mt-20 py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Clean, understated filter tabs above the section header */}
        <div
          className="flex flex-wrap items-center gap-x-6 gap-y-2 border-b border-[var(--border)] pb-4"
          role="tablist"
          aria-label="Filter selected work by discipline"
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
                className={`relative inline-flex items-center gap-1.5 pb-1 text-xs font-medium transition-colors duration-200 ease-out ${
                  active ? 'text-[var(--text)]' : 'text-[var(--text-subtle)] hover:text-[var(--text)]'
                }`}
              >
                <span>{tab.label}</span>
                <span className="font-mono text-[10.5px] opacity-70 tabular-nums">0{count}</span>
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute right-0 -bottom-[17px] left-0 h-[2px] bg-[var(--accent)]"
                  />
                ) : null}
              </button>
            )
          })}
        </div>

        {/* Section Header */}
        <div className="mt-10 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="font-mono text-xs font-medium tracking-[0.12em] text-[var(--accent-text)] uppercase">
              Selected Work
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.025em] text-[var(--text)] sm:text-4xl">
              Engineered Systems &amp; Case Studies
            </h2>
          </div>
          <p className="max-w-md text-sm leading-relaxed text-[var(--text-muted)]">
            Every project below is documented with real architecture notes, verified constraints, and live captures.
          </p>
        </div>

        {/* ==============================================================
            1. FLAGSHIP FEATURE — SA HEALTH+ (FULL-WIDTH EDITORIAL SHOWCASE)
            ============================================================== */}
        {flagship ? (
          <article id="flagship" className="mt-14 scroll-mt-24 border-b border-[var(--border)] pb-16 sm:pb-20">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-12">
              {/* Left (5 cols): Editorial Narrative */}
              <div className="lg:col-span-5">
                <p className="font-mono text-xs font-medium tracking-[0.12em] text-[var(--accent-text)] uppercase">
                  01 / Flagship
                </p>

                <h3 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-[var(--text)] sm:text-[2.15rem]">
                  {flagship.title}
                </h3>

                <p className="mt-2 text-sm font-medium text-[var(--text)]/80">{flagship.tagline}</p>

                <p className="mt-5 text-[15px] leading-[1.75] text-[var(--text-muted)]">{flagship.summary}</p>

                {/* Clean inline key metrics */}
                <p className="mt-6 border-y border-[var(--border)] py-3.5 font-mono text-xs leading-relaxed text-[var(--text)] tabular-nums">
                  37 RLS Tables <span className="mx-1.5 text-[var(--text-subtle)]">·</span> 68 Migrations{' '}
                  <span className="mx-1.5 text-[var(--text-subtle)]">·</span> 116 e-TIC{' '}
                  <span className="mx-1.5 text-[var(--text-subtle)]">·</span> 5 Languages
                </p>

                {/* Minimal stack tags */}
                <div className="mt-5 flex flex-wrap gap-1.5">
                  {flagship.techStack.slice(0, 6).map((tech) => (
                    <span
                      key={tech}
                      className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                {/* Clear actions */}
                <div className="mt-8 flex flex-wrap items-center gap-5">
                  {flagship.interactiveDemo ? (
                    <a
                      href={flagship.interactiveDemo.src}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-200 ease-out hover:bg-[var(--accent-hover)] dark:text-[#0c0d0f]"
                    >
                      <span>Open Interactive Demo</span>
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                      >
                        ↗
                      </span>
                    </a>
                  ) : null}

                  <Link
                    href={`/projects/${flagship.slug}/`}
                    className="group inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--text)] transition-colors duration-200 ease-out hover:text-[var(--accent-text)]"
                  >
                    <span>Read Case Study</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </Link>
                </div>
              </div>

              {/* Right (7 cols): Level, Border-Framed Live Desktop Viewport */}
              <div className="lg:col-span-7">
                <div className="surface-card overflow-hidden rounded-xl">
                  {/* Crisp macOS / Browser Top Bar */}
                  <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2.5">
                    <div className="flex items-center gap-3">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-[#e57373]/75" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#f6c453]/80" />
                        <span className="h-2.5 w-2.5 rounded-full bg-[#68b984]/80" />
                      </div>
                      <span className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                        {flagship.interactiveDemo?.urlLabel ?? 'sa-health-plus.demo / interactive-showcase'}
                      </span>
                    </div>
                    {flagship.interactiveDemo ? (
                      <a
                        href={flagship.interactiveDemo.src}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-mono text-[11px] font-medium text-[var(--accent-text)] transition-colors duration-200 ease-out hover:text-[var(--accent-hover)]"
                      >
                        Full Screen ↗
                      </a>
                    ) : null}
                  </div>

                  {/* Cleanly scaled level live showcase iframe */}
                  {flagship.interactiveDemo ? (
                    <div className="relative h-[430px] w-full overflow-hidden bg-[#f3f6f8] sm:h-[470px]">
                      <iframe
                        src={flagship.interactiveDemo.src}
                        title={flagship.interactiveDemo.title}
                        loading="lazy"
                        className="h-[720px] w-[153.85%] origin-top-left scale-[0.65] border-0"
                      />
                    </div>
                  ) : null}
                </div>
              </div>
            </div>
          </article>
        ) : null}

        {/* ==============================================================
            2. SUPPORTING SELECTED WORKS — EXPANSIVE EDITORIAL INDEX ROWS
            ============================================================== */}
        {supporting.length > 0 ? (
          <div className="divide-y divide-[var(--border)] border-b border-[var(--border)]">
            {supporting.map((project) => {
              const globalIndex = PROJECTS.findIndex((p) => p.slug === project.slug) + 1
              return <ProjectCard key={project.slug} project={project} index={globalIndex} />
            })}
          </div>
        ) : null}
      </div>
    </section>
  )
}
