'use client'

import { useState } from 'react'
import { PROJECT_CATEGORIES, PROJECTS, type ProjectCategory } from '@/data/projects'
import { ProjectCard } from './ProjectCard'

export function ProjectsSection() {
  const [selected, setSelected] = useState<'All' | ProjectCategory>('All')

  const visible = selected === 'All' ? PROJECTS : PROJECTS.filter((p) => p.category === selected)

  return (
    <section id="projects" className="scroll-mt-20 py-16 sm:py-20">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
              Project Registry
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
              Systems, Applications &amp; Engineering Labs
            </h2>
            <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
              Backed by a typed project registry (<code className="font-mono text-xs">src/data/projects.ts</code>).
              Flagship <strong>SA Health+</strong> is complete; two structured template slots are ready to expand with
              upcoming database and networking lab write-ups.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter projects by category">
            {PROJECT_CATEGORIES.map((category) => {
              const active = selected === category
              return (
                <button
                  key={category}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setSelected(category)}
                  className={`rounded-full px-3 py-1.5 text-xs font-semibold transition-colors ${
                    active
                      ? 'bg-[var(--accent)] text-white'
                      : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] hover:border-[var(--border-strong)] hover:text-[var(--text)]'
                  }`}
                >
                  {category}
                </button>
              )
            })}
          </div>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {visible.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  )
}
