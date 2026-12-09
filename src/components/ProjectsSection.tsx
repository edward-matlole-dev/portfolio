'use client'

import { useState } from 'react'
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from '@/data/projects'
import { ProjectCard } from './ProjectCard'

export function ProjectsSection() {
  const [selected, setSelected] = useState<'All' | ProjectCategory>('All')

  const visible = selected === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === selected)
  const useAsymmetricBento = selected === 'All' && visible.length === 4

  return (
    <section id="projects" className="scroll-mt-20 py-20 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[var(--accent-text)] uppercase">
              02 / Selected Work
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.025em] text-[var(--text)] sm:text-4xl">
              Systems, Applications &amp; Labs
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Four documented builds across clinical full-stack systems, relational desktop software, offline Android
              engineering, and segmented network security.
            </p>
          </div>

          <div
            className="inline-flex w-fit flex-wrap items-center gap-1 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-1"
            role="tablist"
            aria-label="Filter projects by category"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const active = selected === category
              const count =
                category === 'All' ? PROJECTS.length : PROJECTS.filter((p) => p.category === category).length
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(category)}
                  className={`inline-flex items-center gap-1.5 rounded-md px-2.5 py-1.5 text-xs font-medium whitespace-nowrap transition-colors duration-200 ${
                    active
                      ? 'bg-[var(--text)] text-[var(--bg)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  <span>{category}</span>
                  <span className="font-mono text-[10px] opacity-70 tabular-nums">0{count}</span>
                </button>
              )
            })}
          </div>
        </div>

        {/* Asymmetric 12-col bento for full index (7/5 + 5/7 rhythm), balanced 2-col when filtered */}
        <div
          className={`mt-10 grid gap-5 ${
            useAsymmetricBento ? 'grid-cols-1 lg:grid-cols-12' : 'grid-cols-1 md:grid-cols-2'
          }`}
        >
          {visible.map((project, idx) => {
            const spanClass = useAsymmetricBento
              ? idx === 0 || idx === 3
                ? 'lg:col-span-7'
                : 'lg:col-span-5'
              : ''
            return (
              <div key={project.slug} className={spanClass}>
                <ProjectCard project={project} index={idx + 1} wide={useAsymmetricBento && (idx === 0 || idx === 3)} />
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
