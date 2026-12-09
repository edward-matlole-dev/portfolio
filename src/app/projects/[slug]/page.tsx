import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram'
import { ScreenshotGallery } from '@/components/ScreenshotGallery'
import { VirtualBoxTopologyDiagram } from '@/components/VirtualBoxTopologyDiagram'
import { PROFILE } from '@/data/profile'
import { getNextProject, getProjectBySlug, PROJECTS } from '@/data/projects'

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }))
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>
}): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return { title: 'Project Not Found' }
  const fullTitle = `${project.title} — Case Study`
  const canonicalPath = `/projects/${project.slug}/`
  return {
    title: fullTitle,
    description: project.summary,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      type: 'article',
      url: canonicalPath,
      title: `${fullTitle} · ${PROFILE.shortName}`,
      description: project.summary,
      images: [
        {
          url: '/og-image.png',
          width: 1200,
          height: 630,
          alt: `${project.title} — ${PROFILE.name} Portfolio`,
        },
      ],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${fullTitle} · ${PROFILE.shortName}`,
      description: project.summary,
      images: ['/og-image.png'],
    },
  }
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>
}) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const nextProject = getNextProject(project.slug)

  return (
    <main className="pb-20">
      {/* Top Breadcrumb & Hero */}
      <section className="bg-grid-pattern border-b border-[var(--border)]">
        <div className="mx-auto max-w-5xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
          <nav aria-label="Breadcrumb" className="mb-6 flex items-center gap-2 text-xs font-medium text-[var(--text-muted)]">
            <Link href="/" className="transition-colors hover:text-[var(--accent)]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/#projects" className="transition-colors hover:text-[var(--accent)]">
              Projects
            </Link>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--text)]">{project.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-[var(--accent-soft)] px-3 py-1 font-mono text-xs font-semibold text-[var(--accent-text)]">
              {project.category}
            </span>
            <span className="rounded-full border border-[var(--border)] bg-[var(--surface)] px-3 py-1 text-xs font-semibold text-[var(--text-muted)]">
              {project.status}
            </span>
            <span className="font-mono text-xs text-[var(--text-muted)]">{project.period}</span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[var(--text)] sm:text-4xl lg:text-5xl">
            {project.title}
          </h1>
          <p className="mt-2 text-lg font-semibold text-[var(--accent-text)]">{project.tagline}</p>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-[var(--text-muted)]">{project.summary}</p>

          <div className="mt-4 text-xs font-medium text-[var(--text-muted)]">
            <strong className="text-[var(--text)]">Role:</strong> {project.role}
          </div>

          {project.links.length > 0 ? (
            <div className="mt-6 flex flex-wrap gap-3">
              {project.links.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className={
                    idx === 0
                      ? 'inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]'
                      : 'inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]'
                  }
                >
                  {link.label}
                  {link.external ? <span aria-hidden="true">↗</span> : null}
                </a>
              ))}
            </div>
          ) : null}

          {project.isTemplate ? (
            <div className="mt-6 rounded-xl border border-dashed border-[var(--accent)]/50 bg-[var(--accent-soft)] p-4 text-xs leading-relaxed text-[var(--text)]">
              <strong>Template Project Slot:</strong> This case study is pre-wired in{' '}
              <code className="font-mono">src/data/projects.ts</code>. Update its entry and set{' '}
              <code className="font-mono">isTemplate: false</code> whenever you are ready to publish your full write-up
              and screenshots.
            </div>
          ) : null}
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-12 px-4 pt-12 sm:px-6 lg:px-8">
        {/* Metrics Grid */}
        <section aria-label="Key system metrics">
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div
                key={metric.label}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4"
              >
                <div className="font-mono text-2xl font-extrabold text-[var(--accent)]">{metric.value}</div>
                <div className="mt-1 text-xs font-bold text-[var(--text)]">{metric.label}</div>
                {metric.detail ? (
                  <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">{metric.detail}</div>
                ) : null}
              </div>
            ))}
          </div>
        </section>

        {/* Problem vs Solution */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-rose-600 dark:text-rose-400">
              The Problem
            </p>
            <h2 className="mt-1.5 text-lg font-bold text-[var(--text)]">Operational &amp; Technical Challenge</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">{project.problem}</p>
          </div>
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
              The Solution
            </p>
            <h2 className="mt-1.5 text-lg font-bold text-[var(--text)]">Engineered Architecture</h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)]">{project.solution}</p>
          </div>
        </section>

        {/* Interactive Live Showcase Preview */}
        {project.interactiveDemo ? (
          <section id="interactive-demo" aria-label={project.interactiveDemo.title} className="scroll-mt-24">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-3xl">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                  Live Interactive Preview
                </p>
                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)]">
                  {project.interactiveDemo.title}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">
                  {project.interactiveDemo.subtitle}
                </p>
              </div>
              <a
                href={project.interactiveDemo.src}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
              >
                Open Full-Screen Interactive Demo
                <span aria-hidden="true">↗</span>
              </a>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] shadow-md">
              {/* Styled Browser Frame Chrome */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2.5">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-3 w-3 rounded-full bg-rose-400/85" />
                    <span className="h-3 w-3 rounded-full bg-amber-400/85" />
                    <span className="h-3 w-3 rounded-full bg-emerald-400/85" />
                  </div>
                  <div className="rounded-md border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-[11px] text-[var(--text-muted)]">
                    {project.interactiveDemo.urlLabel}
                  </div>
                </div>
                <div className="flex items-center gap-2">
                  {project.interactiveDemo.badge ? (
                    <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-text)]">
                      {project.interactiveDemo.badge}
                    </span>
                  ) : null}
                  <a
                    href={project.interactiveDemo.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] font-semibold text-[var(--accent-text)] transition-colors hover:text-[var(--accent)]"
                  >
                    New Tab ↗
                  </a>
                </div>
              </div>

              {/* Responsive Embedded Iframe */}
              <div className="w-full bg-[#F3F6F8]">
                <iframe
                  src={project.interactiveDemo.src}
                  title={project.interactiveDemo.title}
                  loading="lazy"
                  className="block h-[640px] w-full border-0 sm:h-[740px] lg:h-[820px]"
                />
              </div>
            </div>
          </section>
        ) : null}

        {/* Visual Architecture / Topology Diagram */}
        {project.slug === 'sa-health-plus' ? (
          <section aria-label="Architecture diagram">
            <ArchitectureDiagram />
          </section>
        ) : null}

        {project.slug === 'virtualbox-network-security-lab' ? (
          <section aria-label="VirtualBox network topology diagram">
            <VirtualBoxTopologyDiagram />
          </section>
        ) : null}

        {/* Architecture Highlights & Security Controls */}
        <section className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
              Architecture Highlights
            </p>
            <h2 className="mt-1.5 text-lg font-bold text-[var(--text)]">Core System Design</h2>
            <ul className="mt-4 space-y-3 text-sm text-[var(--text-muted)]">
              {project.architectureHighlights.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--secondary)]">
              Security &amp; Privacy Controls
            </p>
            <h2 className="mt-1.5 text-lg font-bold text-[var(--text)]">Defense-in-Depth Hardening</h2>
            <ul className="mt-4 space-y-3 text-sm text-[var(--text-muted)]">
              {project.securityControls.map((item) => (
                <li key={item} className="flex gap-2.5">
                  <span
                    className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--secondary)]"
                    aria-hidden="true"
                  />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Deep-Dive Case Study Sections */}
        <section className="space-y-6">
          <div>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
              Deep-Dive Workflows
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)]">
              How the System Works Under the Hood
            </h2>
          </div>

          <div className="space-y-5">
            {project.caseStudySections.map((sec) => (
              <article
                key={sec.id}
                className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                  {sec.eyebrow}
                </p>
                <h3 className="mt-1 text-lg font-bold text-[var(--text)]">{sec.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{sec.summary}</p>
                <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-muted)]">
                  {sec.bullets.map((b) => (
                    <li key={b} className="flex gap-2.5">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{b}</span>
                    </li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        {/* Engineering Trade-offs */}
        {project.tradeOffs.length > 0 ? (
          <section>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
              Architectural Decisions
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)]">
              Key Engineering Trade-Offs
            </h2>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--surface-subtle)] text-xs uppercase tracking-wider text-[var(--text-muted)]">
                    <th className="px-4 py-3 font-semibold">Decision Made</th>
                    <th className="px-4 py-3 font-semibold">Alternative Considered</th>
                    <th className="px-4 py-3 font-semibold">Engineering Rationale</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {project.tradeOffs.map((row) => (
                    <tr key={row.decision} className="align-top">
                      <td className="px-4 py-3.5 font-semibold text-[var(--text)]">{row.decision}</td>
                      <td className="px-4 py-3.5 text-[var(--text-muted)]">{row.alternative}</td>
                      <td className="px-4 py-3.5 leading-relaxed text-[var(--text-muted)]">{row.rationale}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : null}

        {/* Key Screens / Artefacts with Click-to-Zoom Lightbox */}
        {project.screenshots.length > 0 ? (
          <section>
            <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
              Key Surfaces &amp; Views
            </p>
            <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)]">
              Interface &amp; System Artefacts
            </h2>
            <p className="mt-1.5 text-sm text-[var(--text-muted)]">
              Click any preview card to open the full-resolution lightbox view (supports keyboard navigation).
            </p>
            <ScreenshotGallery screenshots={project.screenshots} />
          </section>
        ) : null}

        {/* Technology Stack */}
        <section className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6">
          <h2 className="text-sm font-bold uppercase tracking-wider text-[var(--text-muted)]">Technology Stack</h2>
          <div className="mt-3.5 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded-lg border border-[var(--border)] bg-[var(--surface-subtle)] px-3 py-1 font-mono text-xs font-medium text-[var(--text)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Next Project Navigation */}
        <section aria-label="Next project navigation" className="pt-2">
          <Link
            href={`/projects/${nextProject.slug}/`}
            className="group flex flex-col justify-between gap-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 transition-all hover:border-[var(--accent)] sm:flex-row sm:items-center"
          >
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                Next Project
              </p>
              <h2 className="mt-1 text-xl font-bold text-[var(--text)] group-hover:text-[var(--accent)]">
                {nextProject.title}
              </h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">{nextProject.tagline}</p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 rounded-xl bg-[var(--accent-soft)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-text)] group-hover:bg-[var(--accent)] group-hover:text-white">
              Open Case Study →
            </span>
          </Link>
        </section>
      </div>
    </main>
  )
}
