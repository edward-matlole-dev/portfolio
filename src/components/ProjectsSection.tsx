'use client'

import Image from 'next/image'
import Link from 'next/link'
import { useEffect, useState } from 'react'
import { PROJECTS, type Project } from '@/data/projects'

type WorkFilter = 'All' | 'Full-Stack' | 'Security & Systems' | 'Mobile & Desktop'

const WORK_FILTER_TABS: readonly WorkFilter[] = [
  'All',
  'Full-Stack',
  'Security & Systems',
  'Mobile & Desktop',
] as const

function matchesWorkFilter(project: Project, filter: WorkFilter): boolean {
  if (filter === 'All') return true
  if (filter === 'Full-Stack') return project.slug === 'sa-health-plus'
  if (filter === 'Security & Systems') {
    return project.slug === 'virtualbox-network-security-lab' || project.slug === 'sa-health-plus'
  }
  if (filter === 'Mobile & Desktop') {
    return project.slug === 'pharmacy-inventory-system' || project.slug === 'smart-pantry-manager'
  }
  return true
}

export function ProjectsSection() {
  const [selected, setSelected] = useState<WorkFilter>('All')
  const [demoOpen, setDemoOpen] = useState(false)
  const [activeModalProject, setActiveModalProject] = useState<Project | null>(null)

  const visible = PROJECTS.filter((p) => matchesWorkFilter(p, selected))

  useEffect(() => {
    if (!activeModalProject) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveModalProject(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeModalProject])

  return (
    <section id="projects" className="scroll-mt-24 py-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header + Filter Pills */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#ea580c] uppercase dark:text-[#fb923c]">
              02 // SELECTED WORK · {String(visible.length).padStart(2, '0')} OF{' '}
              {String(PROJECTS.length).padStart(2, '0')}
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text)]">
              Engineered Systems &amp; Case Studies
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
              Click any project card to inspect its architecture summary in a quick case study modal, or open its full
              engineering breakdown.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter projects by track"
          >
            {WORK_FILTER_TABS.map((tab) => {
              const active = selected === tab
              const count = PROJECTS.filter((p) => matchesWorkFilter(p, tab)).length
              return (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(tab)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]'
                      : 'border-[var(--border)] bg-[var(--surface)]/85 text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)] dark:border-white/10 dark:bg-[#141416]/85'
                  }`}
                >
                  <span>{tab}</span>
                  <span className="font-mono text-[10px] opacity-75 tabular-nums">
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Clean Bento Grid Layout */}
        <div className="mt-10 grid grid-cols-1 gap-6 lg:grid-cols-12">
          {visible.map((project, idx) => {
            const isFlagship = project.featured
            const preview = project.screenshots[0]
            const gridSpan = isFlagship ? 'lg:col-span-12' : 'lg:col-span-4'

            if (isFlagship) {
              return (
                <article
                  key={project.slug}
                  id="flagship"
                  className={`group relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]/92 p-6 backdrop-blur-sm transition-colors duration-200 hover:border-[#ea580c]/60 sm:p-8 dark:border-white/12 dark:bg-[#111113]/92 ${gridSpan}`}
                >
                  <div className="grid gap-8 lg:grid-cols-12 lg:items-start lg:gap-10">
                    {/* Left Narrative */}
                    <div className="min-w-0 lg:col-span-7">
                      <div className="flex flex-wrap items-center gap-2 font-mono text-[11px] text-[var(--text-subtle)] uppercase">
                        <span className="inline-flex items-center gap-1.5 font-semibold text-[#ea580c] dark:text-[#fb923c]">
                          <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#ea580c]" />
                          01 / FLAGSHIP
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{project.category}</span>
                        <span aria-hidden="true">·</span>
                        <span>{project.period}</span>
                      </div>

                      <h3 className="mt-3 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                        <button
                          type="button"
                          onClick={() => setActiveModalProject(project)}
                          className="cursor-pointer text-left transition-colors duration-200 hover:text-[#ea580c] dark:hover:text-[#fb923c]"
                        >
                          {project.title}
                        </button>
                      </h3>

                      <p className="mt-2 text-sm font-medium text-[var(--text-muted)]">{project.tagline}</p>

                      <p className="mt-4 text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">
                        {project.summary}
                      </p>

                      <div className="mt-5 flex flex-wrap gap-1.5">
                        {project.techStack.slice(0, 6).map((tech) => (
                          <span
                            key={tech}
                            className="rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[11px] whitespace-nowrap text-[var(--text-muted)] dark:border-white/10"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="mt-7 flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setActiveModalProject(project)}
                          className="group/btn inline-flex cursor-pointer items-center gap-2 rounded-full bg-[var(--accent)] px-4.5 py-2.5 text-xs font-semibold whitespace-nowrap text-[var(--accent-fg)] transition-colors duration-200 hover:bg-[var(--accent-hover)]"
                        >
                          <span>Quick Case Study</span>
                          <span aria-hidden="true" className="text-[#ea580c]">
                            ↗
                          </span>
                        </button>

                        {project.interactiveDemo ? (
                          <button
                            type="button"
                            onClick={() => setDemoOpen((prev) => !prev)}
                            aria-expanded={demoOpen}
                            className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-4 py-2.5 text-xs font-semibold whitespace-nowrap text-[var(--text)] transition-colors duration-200 hover:border-[var(--text)] dark:border-white/15"
                          >
                            <span>{demoOpen ? 'Hide Interactive Demo' : 'Open Interactive Demo'}</span>
                            <span aria-hidden="true">{demoOpen ? '✕' : '→'}</span>
                          </button>
                        ) : null}

                        <Link
                          href={`/projects/${project.slug}/`}
                          className="group/link inline-flex items-center gap-1.5 px-1 font-mono text-xs font-semibold whitespace-nowrap text-[var(--text)] transition-colors duration-200 hover:text-[#ea580c] dark:hover:text-[#fb923c]"
                        >
                          <span>Full Page</span>
                          <span
                            aria-hidden="true"
                            className="inline-block transition-transform duration-200 group-hover/link:translate-x-0.5"
                          >
                            →
                          </span>
                        </Link>
                      </div>
                    </div>

                    {/* Right: Preview Visual + 2x2 Key Metrics */}
                    <div className="min-w-0 space-y-4 lg:col-span-5">
                      {preview?.src ? (
                        <button
                          type="button"
                          onClick={() => setActiveModalProject(project)}
                          aria-label={`Open ${project.title} case study preview`}
                          className="group/img relative block aspect-[16/9] w-full cursor-pointer overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] text-left dark:border-white/10"
                        >
                          <Image
                            src={preview.src}
                            alt={preview.title}
                            width={1440}
                            height={900}
                            unoptimized
                            className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover/img:scale-[1.03]"
                          />
                          <span className="pointer-events-none absolute right-2.5 bottom-2.5 rounded-full border border-white/15 bg-neutral-950/85 px-2.5 py-0.5 font-mono text-[10px] font-medium text-white backdrop-blur-sm">
                            {preview.placeholderTag}
                          </span>
                        </button>
                      ) : null}

                      <dl className="grid grid-cols-2 gap-x-6 gap-y-5 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4.5 dark:border-white/10 dark:bg-white/[0.03]">
                        {project.metrics.slice(0, 4).map((m) => (
                          <div key={m.label} className="min-w-0">
                            <dt className="font-mono text-lg font-bold text-[var(--text)] tabular-nums">{m.value}</dt>
                            <dd className="mt-0.5 text-xs font-medium text-[var(--text-muted)]">{m.label}</dd>
                            {m.detail ? (
                              <dd className="mt-0.5 break-words font-mono text-[10.5px] text-[var(--text-subtle)] [overflow-wrap:anywhere]">
                                {m.detail}
                              </dd>
                            ) : null}
                          </div>
                        ))}
                      </dl>
                    </div>
                  </div>

                  {/* Expandable Live Interactive Demo Iframe */}
                  {demoOpen && project.interactiveDemo ? (
                    <div className="mt-8 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)]">
                      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2.5">
                        <div className="flex min-w-0 items-center gap-3">
                          <div className="flex shrink-0 items-center gap-1.5" aria-hidden="true">
                            <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                            <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                          </div>
                          <span className="min-w-0 truncate rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                            {project.interactiveDemo.urlLabel}
                          </span>
                        </div>
                        <a
                          href={project.interactiveDemo.src}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="shrink-0 font-mono text-[11px] font-medium whitespace-nowrap text-[var(--text)] transition-colors duration-200 hover:text-[#ea580c]"
                        >
                          Full Screen ↗
                        </a>
                      </div>

                      <div className="relative h-[440px] w-full overflow-hidden bg-[#f3f6f8] sm:h-[520px] lg:h-[600px]">
                        <iframe
                          src={project.interactiveDemo.src}
                          title={project.interactiveDemo.title}
                          sandbox="allow-scripts"
                          referrerPolicy="no-referrer"
                          loading="lazy"
                          className="h-full w-full border-0"
                        />
                      </div>
                    </div>
                  ) : null}
                </article>
              )
            }

            return (
              <article
                key={project.slug}
                className={`group flex flex-col justify-between overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]/92 backdrop-blur-sm transition-colors duration-200 hover:border-[#ea580c]/60 dark:border-white/10 dark:bg-[#111113]/92 ${gridSpan}`}
              >
                <div>
                  {/* Live Preview Thumbnail */}
                  {preview?.src ? (
                    <button
                      type="button"
                      onClick={() => setActiveModalProject(project)}
                      aria-label={`Inspect ${project.title}`}
                      className="relative block aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-[var(--border)] bg-[var(--surface-subtle)] text-left dark:border-white/10"
                    >
                      <Image
                        src={preview.src}
                        alt={preview.title}
                        width={1200}
                        height={750}
                        unoptimized
                        className="h-full w-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                      />
                      <span className="pointer-events-none absolute top-3 left-3 rounded-full border border-white/15 bg-neutral-950/80 px-2.5 py-0.5 font-mono text-[10px] font-medium text-white backdrop-blur-sm">
                        {`0${idx + 1} // ${project.category}`}
                      </span>
                    </button>
                  ) : null}

                  <div className="p-6">
                    <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-subtle)]">
                      <span className="uppercase">{project.status}</span>
                      <span className="tabular-nums">{project.period.split('·')[0].trim()}</span>
                    </div>

                    <h3 className="mt-2.5 text-lg font-bold tracking-tight text-[var(--text)]">
                      <button
                        type="button"
                        onClick={() => setActiveModalProject(project)}
                        className="cursor-pointer text-left transition-colors duration-200 hover:text-[#ea580c] dark:hover:text-[#fb923c]"
                      >
                        {project.title}
                      </button>
                    </h3>

                    <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">{project.summary}</p>

                    {/* Compact 2-metric preview */}
                    <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-3 dark:border-white/10 dark:bg-white/[0.03]">
                      {project.metrics.slice(0, 2).map((m) => (
                        <div key={m.label} className="min-w-0">
                          <dt className="font-mono text-xs font-bold text-[var(--text)] tabular-nums">{m.value}</dt>
                          <dd className="mt-0.5 truncate text-[11px] text-[var(--text-subtle)]">{m.label}</dd>
                        </div>
                      ))}
                    </dl>
                  </div>
                </div>

                <div className="px-6 pb-6">
                  <div className="flex flex-wrap gap-1.5">
                    {project.techStack.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[10.5px] text-[var(--text-muted)] dark:border-white/10"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() => setActiveModalProject(project)}
                      className="inline-flex cursor-pointer items-center gap-1.5 font-mono text-xs font-semibold text-[var(--text)] transition-colors duration-200 hover:text-[#ea580c] dark:hover:text-[#fb923c]"
                    >
                      <span>Quick View</span>
                      <span aria-hidden="true">↗</span>
                    </button>

                    <Link
                      href={`/projects/${project.slug}/`}
                      className="inline-flex items-center gap-1 font-mono text-xs text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--text)]"
                    >
                      <span>Full Case Study</span>
                      <span aria-hidden="true">→</span>
                    </Link>
                  </div>
                </div>
              </article>
            )
          })}
        </div>
      </div>

      {/* Polished Case Study Quick-View Modal */}
      {activeModalProject ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="case-study-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-3 backdrop-blur-sm sm:p-6"
          onClick={() => setActiveModalProject(null)}
        >
          <div
            className="relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl dark:border-white/15 dark:bg-[#111113]"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] px-5 py-4 sm:px-6 dark:border-white/10">
              <div className="min-w-0">
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.12em] text-[#ea580c] uppercase dark:text-[#fb923c]">
                  {activeModalProject.category} · {activeModalProject.status}
                </p>
                <h3
                  id="case-study-modal-title"
                  className="mt-1 text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl"
                >
                  {activeModalProject.title}
                </h3>
                <p className="mt-1 text-xs text-[var(--text-muted)] sm:text-sm">{activeModalProject.tagline}</p>
              </div>

              <button
                type="button"
                onClick={() => setActiveModalProject(null)}
                aria-label="Close case study modal"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text)] transition-colors duration-200 hover:border-[var(--text)] dark:border-white/15"
              >
                ✕
              </button>
            </div>

            {/* Modal Scrollable Body */}
            <div className="flex-1 space-y-6 overflow-y-auto px-5 py-5 sm:px-6">
              {/* Key Metrics Grid (strict min-w-0 + anywhere wrapping for narrow mobile) */}
              <dl className="grid grid-cols-2 gap-x-5 gap-y-5 rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-4 sm:grid-cols-3 dark:border-white/10 dark:bg-white/[0.03]">
                {activeModalProject.metrics.map((metric) => (
                  <div key={metric.label} className="min-w-0">
                    <dt className="font-mono text-base font-bold text-[var(--text)] tabular-nums sm:text-lg">
                      {metric.value}
                    </dt>
                    <dd className="mt-0.5 text-xs font-medium text-[var(--text-muted)]">{metric.label}</dd>
                    {metric.detail ? (
                      <dd className="mt-0.5 break-words font-mono text-[10.5px] text-[var(--text-subtle)] [overflow-wrap:anywhere]">
                        {metric.detail}
                      </dd>
                    ) : null}
                  </div>
                ))}
              </dl>

              {/* Problem Statement & Solution */}
              <div className="grid gap-5 sm:grid-cols-2">
                <div className="min-w-0 rounded-xl border border-[var(--border)] p-4 dark:border-white/10">
                  <p className="font-mono text-[10.5px] font-semibold tracking-wider text-[#ea580c] uppercase dark:text-[#fb923c]">
                    01 // Problem Statement
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{activeModalProject.problem}</p>
                </div>

                <div className="min-w-0 rounded-xl border border-[var(--border)] p-4 dark:border-white/10">
                  <p className="font-mono text-[10.5px] font-semibold tracking-wider text-[#ea580c] uppercase dark:text-[#fb923c]">
                    02 // Engineered Solution
                  </p>
                  <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                    {activeModalProject.solution}
                  </p>
                </div>
              </div>

              {/* Architecture Highlights */}
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-wider text-[var(--text-subtle)] uppercase">
                  03 // Architecture Highlights
                </p>
                <ul className="mt-2.5 space-y-2 text-sm text-[var(--text-muted)]">
                  {activeModalProject.architectureHighlights.slice(0, 4).map((item) => (
                    <li key={item} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ea580c]"
                      />
                      <span className="min-w-0 break-words leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Tech Stack Pills */}
              <div>
                <p className="font-mono text-[10.5px] font-semibold tracking-wider text-[var(--text-subtle)] uppercase">
                  04 // Tech Stack
                </p>
                <div className="mt-2.5 flex flex-wrap gap-1.5">
                  {activeModalProject.techStack.map((tech) => (
                    <span
                      key={tech}
                      className="rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)] dark:border-white/10"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            {/* Modal Footer Actions */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] bg-[var(--surface-subtle)]/70 px-5 py-3.5 sm:px-6 dark:border-white/10 dark:bg-white/[0.02]">
              <div className="flex flex-wrap items-center gap-2.5">
                <Link
                  href={`/projects/${activeModalProject.slug}/`}
                  onClick={() => setActiveModalProject(null)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[var(--accent-fg)] transition-colors duration-200 hover:bg-[var(--accent-hover)]"
                >
                  <span>Open Full Case Study</span>
                  <span aria-hidden="true" className="text-[#ea580c]">
                    →
                  </span>
                </Link>

                {activeModalProject.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target={link.external ? '_blank' : undefined}
                    rel={link.external ? 'noopener noreferrer' : undefined}
                    className="inline-flex items-center gap-1 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 font-mono text-[11px] font-medium text-[var(--text)] transition-colors duration-200 hover:border-[var(--text)] dark:border-white/15"
                  >
                    <span>{link.label}</span>
                    {link.external ? <span aria-hidden="true">↗</span> : null}
                  </a>
                ))}
              </div>

              <button
                type="button"
                onClick={() => setActiveModalProject(null)}
                className="cursor-pointer font-mono text-xs text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--text)]"
              >
                Close [ESC]
              </button>
            </div>
          </div>
        </div>
      ) : null}
    </section>
  )
}
