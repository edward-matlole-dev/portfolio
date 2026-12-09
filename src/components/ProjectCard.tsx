import Link from 'next/link'
import type { Project } from '@/data/projects'

export function ProjectCard({ project }: { project: Project }) {
  const isTemplate = Boolean(project.isTemplate)

  return (
    <article className="group flex h-full flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition-all hover:-translate-y-0.5 hover:border-[var(--accent)]/50 hover:shadow-md">
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="rounded-full bg-[var(--surface-subtle)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--text-muted)]">
            {project.category}
          </span>
          <span
            className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
              isTemplate
                ? 'border border-dashed border-[var(--border-strong)] bg-[var(--surface-subtle)] text-[var(--text-muted)]'
                : 'bg-[var(--accent-soft)] text-[var(--accent-text)]'
            }`}
          >
            {project.status}
          </span>
        </div>

        <h3 className="mt-3.5 text-lg font-bold tracking-tight text-[var(--text)] group-hover:text-[var(--accent)]">
          <Link href={`/projects/${project.slug}/`} className="focus:outline-none">
            {project.title}
          </Link>
        </h3>
        <p className="mt-1 text-xs font-medium text-[var(--accent-text)]">{project.tagline}</p>
        <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">{project.summary}</p>

        {/* Key metrics preview */}
        <div className="mt-4 grid grid-cols-3 gap-2">
          {project.metrics.slice(0, 3).map((m) => (
            <div
              key={m.label}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-2"
            >
              <div className="font-mono text-xs font-bold text-[var(--text)]">{m.value}</div>
              <div className="mt-0.5 line-clamp-1 text-[10px] text-[var(--text-muted)]">{m.label}</div>
            </div>
          ))}
        </div>
      </div>

      <div className="mt-5 border-t border-[var(--border)] pt-4">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded-md bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > 5 ? (
            <span className="rounded-md bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
              +{project.techStack.length - 5}
            </span>
          ) : null}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <span className="font-mono text-xs text-[var(--text-muted)]">{project.period}</span>
          <Link
            href={`/projects/${project.slug}/`}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--accent-text)] transition-colors hover:text-[var(--accent)]"
          >
            {isTemplate ? 'View Template Slot' : 'Read Case Study'}
            <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
              <path d="M5 12h14M13 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </article>
  )
}
