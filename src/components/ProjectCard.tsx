import Link from 'next/link'
import type { Project } from '@/data/projects'

export function ProjectCard({ project }: { project: Project }) {
  const githubLink = project.links.find((link) => link.href.includes('github.com'))
  const leadMetric = project.metrics[0]

  return (
    <article className="group flex h-full min-w-0 flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors duration-200 hover:border-[var(--border-strong)]">
      <div className="min-w-0">
        <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-subtle)] uppercase">
          <span>{project.category}</span>
          <span className="shrink-0 normal-case">{project.period.split('·')[0].trim()}</span>
        </div>

        <h3 className="mt-3 text-lg font-bold tracking-tight text-[var(--text)]">
          <Link
            href={`/projects/${project.slug}/`}
            className="transition-colors duration-200 hover:text-[var(--text-muted)] focus:outline-none"
          >
            {project.title}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">{project.summary}</p>
      </div>

      <div className="mt-5">
        {leadMetric ? (
          <p className="mb-3.5 flex min-w-0 items-baseline gap-2 border-t border-[var(--border)] pt-3 font-mono text-[11.5px] leading-snug">
            <span className="shrink-0 font-semibold text-[var(--text)] tabular-nums">
              {leadMetric.value}
            </span>
            <span aria-hidden="true" className="text-[#ea580c] dark:text-[#fb923c]">
              ·
            </span>
            <span className="min-w-0 break-words text-[var(--text-muted)]">{leadMetric.label}</span>
          </p>
        ) : null}

        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, 5).map((tech) => (
            <span
              key={tech}
              className="rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[11px] whitespace-nowrap text-[var(--text-muted)]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
          <Link
            href={`/projects/${project.slug}/`}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold whitespace-nowrap text-[var(--text)] transition-colors duration-200 hover:text-[var(--text-muted)]"
          >
            <span>Read Case Study</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>

          {githubLink ? (
            <a
              href={githubLink.href}
              target="_blank"
              rel="noopener noreferrer"
              className="font-mono text-[11px] font-medium whitespace-nowrap text-[var(--text-subtle)] transition-colors duration-200 hover:text-[var(--text)]"
            >
              GitHub ↗
            </a>
          ) : null}
        </div>
      </div>
    </article>
  )
}
