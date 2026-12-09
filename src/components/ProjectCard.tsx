import Link from 'next/link'
import type { Project } from '@/data/projects'

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const indexLabel = String(index).padStart(2, '0')

  return (
    <article className="group py-10 transition-colors duration-200 ease-out">
      <div className="grid gap-6 lg:grid-cols-12 lg:items-start lg:gap-8">
        {/* Left column (3 cols): Index number, category label & year/status */}
        <div className="lg:col-span-3">
          <div className="font-mono text-sm font-semibold text-[var(--accent-text)] tabular-nums">{indexLabel}</div>
          <p className="mt-1.5 font-mono text-[11px] font-medium tracking-wider text-[var(--text-muted)] uppercase">
            {project.category}
          </p>
          <p className="mt-1 font-mono text-[11px] text-[var(--text-subtle)]">
            {project.period}
            <span className="mx-1.5" aria-hidden="true">
              ·
            </span>
            {project.status}
          </p>
        </div>

        {/* Middle column (6 cols): Bold title, clear summary & minimal stack tags */}
        <div className="lg:col-span-6">
          <h3 className="text-xl font-bold tracking-tight text-[var(--text)] sm:text-2xl">
            <Link
              href={`/projects/${project.slug}/`}
              className="transition-colors duration-200 ease-out hover:text-[var(--accent-text)] focus:outline-none"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-2.5 text-sm leading-[1.75] text-[var(--text-muted)] sm:text-[15px]">{project.summary}</p>

          <div className="mt-4 flex flex-wrap gap-1.5">
            {project.techStack.slice(0, 6).map((tech) => (
              <span
                key={tech}
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </div>

        {/* Right column (3 cols, right-aligned): Crisp View Case Study link */}
        <div className="flex items-center lg:col-span-3 lg:justify-end lg:pt-1">
          <Link
            href={`/projects/${project.slug}/`}
            className="inline-flex items-center gap-2 font-mono text-xs font-semibold text-[var(--text)] transition-colors duration-200 ease-out hover:text-[var(--accent-text)]"
          >
            <span>View Case Study</span>
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-1"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </article>
  )
}
