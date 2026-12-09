import Image from 'next/image'
import Link from 'next/link'
import type { Project } from '@/data/projects'

export function ProjectCard({
  project,
  index,
  wide = false,
}: {
  project: Project
  index: number
  wide?: boolean
}) {
  const leadShot = project.screenshots[0]

  return (
    <article className="surface-card group flex h-full flex-col justify-between overflow-hidden rounded-xl transition-colors duration-200 hover:border-[var(--border-strong)]">
      <div>
        {/* Crisp visual preview */}
        {leadShot?.src ? (
          <Link
            href={`/projects/${project.slug}/`}
            className="block overflow-hidden border-b border-[var(--border)] bg-[var(--surface-subtle)]"
            tabIndex={-1}
            aria-hidden="true"
          >
            <div className={`relative w-full ${wide ? 'aspect-[16/9]' : 'aspect-[16/10]'}`}>
              <Image
                src={leadShot.src}
                alt={project.title}
                width={1440}
                height={900}
                unoptimized
                className="h-full w-full object-contain"
              />
            </div>
          </Link>
        ) : null}

        <div className="p-6">
          <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px] text-[var(--text-subtle)]">
            <span className="inline-flex items-center gap-2">
              <span className="tabular-nums">0{index}</span>
              <span aria-hidden="true">/</span>
              <span className="text-[var(--text-muted)]">{project.category}</span>
            </span>
            <span>{project.period}</span>
          </div>

          <h3 className="mt-3 text-xl font-bold tracking-tight text-[var(--text)]">
            <Link
              href={`/projects/${project.slug}/`}
              className="transition-colors duration-200 hover:text-[var(--accent-text)] focus:outline-none"
            >
              {project.title}
            </Link>
          </h3>

          <p className="mt-1.5 text-xs font-medium text-[var(--accent-text)]">{project.tagline}</p>

          <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">{project.summary}</p>

          {/* Hairline-divided compact metrics row */}
          <dl className="mt-5 grid grid-cols-3 divide-x divide-[var(--border)] border-y border-[var(--border)] py-3">
            {project.metrics.slice(0, 3).map((m, i) => (
              <div key={m.label} className={i === 0 ? 'pr-3' : i === 2 ? 'pl-3' : 'px-3'}>
                <dt className="truncate font-mono text-xs font-semibold text-[var(--text)] tabular-nums">
                  {m.value}
                </dt>
                <dd className="mt-0.5 truncate text-[11px] text-[var(--text-subtle)]">{m.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      <div className="px-6 pb-6">
        <div className="flex flex-wrap gap-1.5">
          {project.techStack.slice(0, wide ? 6 : 4).map((tech) => (
            <span
              key={tech}
              className="rounded border border-[var(--border)] bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
            >
              {tech}
            </span>
          ))}
          {project.techStack.length > (wide ? 6 : 4) ? (
            <span className="rounded border border-[var(--border)] px-2 py-0.5 font-mono text-[11px] text-[var(--text-subtle)]">
              +{project.techStack.length - (wide ? 6 : 4)}
            </span>
          ) : null}
        </div>

        <div className="mt-5 flex items-center justify-between border-t border-[var(--border)] pt-4">
          <span className="font-mono text-[11px] text-[var(--text-subtle)]">{project.status}</span>
          <Link
            href={`/projects/${project.slug}/`}
            className="inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-[var(--text)] transition-colors duration-200 hover:text-[var(--accent-text)]"
          >
            Read Case Study
            <span
              aria-hidden="true"
              className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>
        </div>
      </div>
    </article>
  )
}
