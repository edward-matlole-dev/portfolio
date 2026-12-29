import Link from 'next/link'
import type { Project } from '@/data/projects'

export function ProjectCard({ project, index }: { project: Project; index?: number }) {
  const githubLink = project.links.find((link) => link.href.includes('github.com'))
  const leadMetric = project.metrics[0]

  return (
    <article className="group flex h-full min-w-0 flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-colors duration-200 hover:border-[var(--border-strong)] dark:border-white/10 dark:hover:border-white/20">
      <div className="min-w-0">
        <div className="flex items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-subtle)] uppercase">
          <span className="flex min-w-0 items-baseline gap-1.5">
            {typeof index === 'number' ? (
              <>
                <span className="shrink-0 font-semibold text-[#ea580c] tabular-nums dark:text-[#fb923c]">
                  {String(index).padStart(2, '0')}
                </span>
                <span aria-hidden="true" className="text-[var(--text-subtle)]/60">
                  /
                </span>
              </>
            ) : null}
            <span className="truncate">{project.category}</span>
          </span>
          <span className="shrink-0 normal-case tabular-nums">{project.period.split('·')[0].trim()}</span>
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

      <div className="mt-6">
        {leadMetric ? (
          <p className="mb-3.5 flex min-w-0 items-center gap-2 border-t border-[var(--border)] pt-3.5 font-mono text-[11.5px] leading-snug">
            <span aria-hidden="true" className="inline-flex shrink-0 items-center">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ea580c] dark:bg-[#fb923c]" />
              <span className="h-px w-2.5 bg-[#ea580c]/70 dark:bg-[#fb923c]/70" />
            </span>
            <span className="shrink-0 font-semibold text-[var(--text)] tabular-nums">
              {leadMetric.value}
            </span>
            <span className="min-w-0 truncate text-[var(--text-muted)]">{leadMetric.label}</span>
          </p>
        ) : null}

        {/* Slash-indexed technical spec strip (zero pill clutter) */}
        <div className="flex flex-wrap gap-x-2.5 gap-y-1 font-mono text-[10.5px] leading-relaxed text-[var(--text-subtle)]">
          {project.techStack.slice(0, 5).map((tech) => (
            <span key={tech} className="inline-flex items-baseline gap-1">
              <span aria-hidden="true" className="text-[#ea580c]/65 dark:text-[#fb923c]/65">
                /
              </span>
              <span>{tech}</span>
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
              className="inline-block text-[#ea580c] transition-transform duration-200 group-hover:translate-x-0.5 dark:text-[#fb923c]"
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
