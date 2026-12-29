'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import {
  MARQUEE_TECH_ITEMS,
  TECH_CATEGORIES,
  TECH_STACK,
  type TechCategory,
  type TechItem,
} from '@/data/techStack'

type TechFilter = 'All' | TechCategory

export function TechStackSection() {
  const [selected, setSelected] = useState<TechFilter>('All')
  const [activeTech, setActiveTech] = useState<TechItem | null>(null)

  const visible = selected === 'All' ? TECH_STACK : TECH_STACK.filter((item) => item.category === selected)

  useEffect(() => {
    if (!activeTech) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setActiveTech(null)
    }
    window.addEventListener('keydown', onKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', onKeyDown)
    }
  }, [activeTech])

  return (
    <section id="tech-stack" className="scroll-mt-24 border-t border-[var(--border)] py-20">
      <div className="mx-auto max-w-6xl px-6">
        {/* Header + Filter Pills */}
        <div className="flex flex-col gap-5 lg:flex-row lg:items-end lg:justify-between">
          <div className="min-w-0">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#ea580c] uppercase dark:text-[#fb923c]">
              03 // VERIFIED TECH STACK · {String(visible.length).padStart(2, '0')} ITEMS
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text)]">
              Tools, Languages &amp; Systems Foundation
            </h2>
            <p className="mt-2 max-w-xl text-sm leading-relaxed text-[var(--text-muted)]">
              Strictly aligned with my shipped projects and official Richfield BSc IT transcript. Click any item to see
              exactly where it was applied.
            </p>
          </div>

          <div
            className="flex flex-wrap items-center gap-1.5"
            role="tablist"
            aria-label="Filter technologies by category"
          >
            {TECH_CATEGORIES.map((category) => {
              const active = selected === category
              const count =
                category === 'All' ? TECH_STACK.length : TECH_STACK.filter((t) => t.category === category).length
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(category)}
                  className={`inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 ${
                    active
                      ? 'border-[var(--accent)] bg-[var(--accent)] text-[var(--accent-fg)]'
                      : 'border-[var(--border)] bg-[var(--surface)]/85 text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)] dark:border-white/10 dark:bg-[#141416]/85'
                  }`}
                >
                  <span>{category}</span>
                  <span className="font-mono text-[10px] opacity-75 tabular-nums">
                    {String(count).padStart(2, '0')}
                  </span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Subtle Horizontal Marquee Strip */}
        <div
          aria-hidden="true"
          className="relative mt-8 overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]/80 py-3 backdrop-blur-sm dark:border-white/10 dark:bg-[#111113]/80"
        >
          <div className="tech-marquee-track flex w-max items-center gap-3">
            {[...MARQUEE_TECH_ITEMS, ...MARQUEE_TECH_ITEMS].map((label, idx) => (
              <span
                key={`${label}-${idx}`}
                className="inline-flex items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1 font-mono text-[11px] font-medium whitespace-nowrap text-[var(--text-muted)] dark:border-white/10 dark:bg-white/[0.04]"
              >
                <span className="h-1.5 w-1.5 rounded-full bg-[#ea580c]/80" />
                {label}
              </span>
            ))}
          </div>
        </div>

        {/* Filterable Interactive Tech Cards Grid */}
        <div className="mt-8 grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
          {visible.map((item) => {
            const hasProjects = item.projects.length > 0
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTech(item)}
                className="group flex min-w-0 cursor-pointer flex-col justify-between rounded-xl border border-[var(--border)] bg-[var(--surface)]/90 p-4 text-left backdrop-blur-sm transition-colors duration-200 hover:border-[#ea580c]/65 dark:border-white/10 dark:bg-[#111113]/90"
              >
                <div className="min-w-0">
                  <div className="flex items-start justify-between gap-2">
                    <span className="font-mono text-[10px] font-medium tracking-wider text-[var(--text-subtle)] uppercase">
                      {item.category}
                    </span>
                    <span className="shrink-0 rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[10px] text-[var(--text-muted)] dark:border-white/10">
                      {item.shortTag}
                    </span>
                  </div>

                  <h3 className="mt-2 break-words text-sm font-bold tracking-tight text-[var(--text)] transition-colors duration-200 group-hover:text-[#ea580c] dark:group-hover:text-[#fb923c]">
                    {item.name}
                  </h3>

                  <p className="mt-1.5 line-clamp-2 text-xs leading-relaxed text-[var(--text-muted)]">
                    {item.summary}
                  </p>
                </div>

                <div className="mt-3.5 flex items-center justify-between gap-2 border-t border-[var(--border)] pt-2.5 font-mono text-[10.5px] dark:border-white/10">
                  <span className="truncate text-[var(--text-subtle)]">
                    {hasProjects
                      ? `${item.projects.length} Verified ${item.projects.length === 1 ? 'Project' : 'Projects'}`
                      : 'Coursework / Richfield BSc IT'}
                  </span>
                  <span className="shrink-0 font-semibold text-[var(--text)] transition-transform duration-200 group-hover:translate-x-0.5">
                    Details →
                  </span>
                </div>
              </button>
            )
          })}
        </div>
      </div>

      {/* Compact Usage Modal */}
      {activeTech ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="tech-modal-title"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
          onClick={() => setActiveTech(null)}
        >
          <div
            className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-2xl dark:border-white/15 dark:bg-[#111113]"
            onClick={(event) => event.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-3 border-b border-[var(--border)] px-5 py-4 dark:border-white/10">
              <div className="min-w-0">
                <p className="font-mono text-[10.5px] font-semibold tracking-[0.12em] text-[#ea580c] uppercase dark:text-[#fb923c]">
                  {activeTech.category} · {activeTech.shortTag}
                </p>
                <h3
                  id="tech-modal-title"
                  className="mt-1 break-words text-lg font-bold tracking-tight text-[var(--text)]"
                >
                  {activeTech.name}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setActiveTech(null)}
                aria-label="Close technology details modal"
                className="inline-flex h-8 w-8 shrink-0 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text)] transition-colors duration-200 hover:border-[var(--text)] dark:border-white/15"
              >
                ✕
              </button>
            </div>

            <div className="space-y-4 px-5 py-5">
              <p className="text-sm leading-relaxed text-[var(--text-muted)]">{activeTech.summary}</p>

              {activeTech.projects.length > 0 ? (
                <div>
                  <p className="font-mono text-[10.5px] font-semibold tracking-wider text-[var(--text-subtle)] uppercase">
                    Verified Portfolio Projects
                  </p>
                  <div className="mt-2.5 space-y-2.5">
                    {activeTech.projects.map((proj) => (
                      <Link
                        key={proj.slug}
                        href={`/projects/${proj.slug}/`}
                        onClick={() => setActiveTech(null)}
                        className="group block rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5 transition-colors duration-200 hover:border-[#ea580c]/70 dark:border-white/10 dark:bg-white/[0.03]"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <span className="text-sm font-bold text-[var(--text)] group-hover:text-[#ea580c] dark:group-hover:text-[#fb923c]">
                            {proj.title}
                          </span>
                          <span className="shrink-0 font-mono text-xs text-[var(--text-muted)]">Case Study →</span>
                        </div>
                        <p className="mt-1 text-xs leading-relaxed text-[var(--text-muted)]">{proj.usage}</p>
                      </Link>
                    ))}
                  </div>
                </div>
              ) : null}

              {activeTech.academicNote ? (
                <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-subtle)] p-3.5 dark:border-white/10 dark:bg-white/[0.03]">
                  <p className="font-mono text-[10.5px] font-semibold tracking-wider text-[#ea580c] uppercase dark:text-[#fb923c]">
                    Academic Foundation
                  </p>
                  <p className="mt-1 text-xs font-medium text-[var(--text)]">{activeTech.academicNote}</p>
                </div>
              ) : null}
            </div>

            <div className="flex justify-end border-t border-[var(--border)] bg-[var(--surface-subtle)]/70 px-5 py-3 dark:border-white/10 dark:bg-white/[0.02]">
              <button
                type="button"
                onClick={() => setActiveTech(null)}
                className="cursor-pointer rounded-full border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-1.5 font-mono text-xs font-medium text-[var(--text)] transition-colors duration-200 hover:border-[var(--text)] dark:border-white/15"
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
