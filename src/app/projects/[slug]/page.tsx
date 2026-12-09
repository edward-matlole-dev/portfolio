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
    <main className="pb-24">
      {/* Editorial Header */}
      <section className="relative overflow-hidden border-b border-[var(--border)]">
        <div
          aria-hidden="true"
          className="bg-hero-dots pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_45%,transparent_100%)]"
        />

        <div className="relative mx-auto max-w-5xl px-5 pt-14 pb-14 sm:px-6 sm:pt-20 sm:pb-16 lg:px-8">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 flex items-center gap-2 font-mono text-xs text-[var(--text-subtle)]"
          >
            <Link href="/" className="transition-colors duration-200 hover:text-[var(--text)]">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/#projects" className="transition-colors duration-200 hover:text-[var(--text)]">
              Work
            </Link>
            <span aria-hidden="true">/</span>
            <span className="truncate text-[var(--text)]">{project.title}</span>
          </nav>

          <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] text-[var(--text-muted)]">
            <span className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 text-[var(--accent-text)]">
              {project.category}
            </span>
            <span className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5">
              {project.status}
            </span>
            <span className="text-[var(--text-subtle)]">{project.period}</span>
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-[-0.03em] text-[var(--text)] sm:text-4xl lg:text-5xl lg:leading-[1.08]">
            {project.title}
          </h1>
          <p className="mt-3 text-base font-medium text-[var(--accent-text)] sm:text-lg">{project.tagline}</p>
          <p className="mt-5 max-w-3xl text-[15px] leading-[1.75] text-[var(--text-muted)] sm:text-base">
            {project.summary}
          </p>

          <p className="mt-5 font-mono text-xs text-[var(--text-subtle)]">
            <span className="text-[var(--text)]">Role:</span> {project.role}
          </p>

          {project.links.length > 0 ? (
            <div className="mt-7 flex flex-wrap gap-3">
              {project.links.map((link, idx) => (
                <a
                  key={link.href}
                  href={link.href}
                  target={link.external ? '_blank' : undefined}
                  rel={link.external ? 'noopener noreferrer' : undefined}
                  className={
                    idx === 0
                      ? 'group inline-flex items-center gap-2 rounded-lg bg-[var(--text)] px-4 py-2.5 text-sm font-semibold text-[var(--bg)] transition-colors duration-200 hover:bg-[var(--accent)] hover:text-white'
                      : 'group inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text)] transition-colors duration-200 hover:border-[var(--text-subtle)] hover:bg-[var(--surface-subtle)]'
                  }
                >
                  <span>{link.label}</span>
                  {link.external ? (
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                    >
                      ↗
                    </span>
                  ) : null}
                </a>
              ))}
            </div>
          ) : null}

          {/* Hairline Metrics Strip */}
          <dl className="mt-12 grid grid-cols-2 divide-y divide-[var(--border)] border-y border-[var(--border)] sm:grid-cols-3 sm:divide-y-0">
            {project.metrics.map((metric, idx) => (
              <div
                key={metric.label}
                className={`py-4 ${idx >= 3 ? 'sm:border-t sm:border-[var(--border)]' : ''} ${
                  idx % 3 !== 0 ? 'sm:border-l sm:border-[var(--border)] sm:pl-5' : ''
                } pr-4`}
              >
                <dt className="font-mono text-xl font-bold tracking-tight text-[var(--text)] tabular-nums sm:text-2xl">
                  {metric.value}
                </dt>
                <dd className="mt-1 text-xs font-medium text-[var(--text-muted)]">{metric.label}</dd>
                {metric.detail ? (
                  <dd className="mt-0.5 font-mono text-[10.5px] text-[var(--text-subtle)]">{metric.detail}</dd>
                ) : null}
              </div>
            ))}
          </dl>
        </div>
      </section>

      <div className="mx-auto max-w-5xl space-y-16 px-5 pt-14 sm:px-6 sm:pt-16 lg:px-8">
        {/* Problem vs Solution */}
        <section className="grid gap-8 border-b border-[var(--border)] pb-14 md:grid-cols-2 md:gap-10">
          <div>
            <p className="font-mono text-xs font-medium tracking-wider text-rose-600 uppercase dark:text-rose-400">
              01 / The Problem
            </p>
            <h2 className="mt-2 text-xl font-bold tracking-tight text-[var(--text)]">
              Operational &amp; Technical Challenge
            </h2>
            <p className="mt-3 text-sm leading-[1.75] text-[var(--text-muted)]">{project.problem}</p>
          </div>
          <div className="border-t border-[var(--border)] pt-8 md:border-t-0 md:border-l md:pt-0 md:pl-10">
            <p className="font-mono text-xs font-medium tracking-wider text-[var(--accent-text)] uppercase">
              02 / The Solution
            </p>
            <h2 className="mt-2 text-xl font-bold tracking-tight text-[var(--text)]">Engineered Architecture</h2>
            <p className="mt-3 text-sm leading-[1.75] text-[var(--text-muted)]">{project.solution}</p>
          </div>
        </section>

        {/* Interactive Live Showcase Preview */}
        {project.interactiveDemo ? (
          <section id="interactive-demo" aria-label={project.interactiveDemo.title} className="scroll-mt-24">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <p className="font-mono text-xs font-medium tracking-wider text-[var(--accent-text)] uppercase">
                  Live Interactive Preview
                </p>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)]">
                  {project.interactiveDemo.title}
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {project.interactiveDemo.subtitle}
                </p>
              </div>
              <a
                href={project.interactiveDemo.src}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex shrink-0 items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[var(--accent-hover)]"
              >
                <span>Open Full-Screen Demo</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </a>
            </div>

            <div className="surface-card mt-6 overflow-hidden rounded-xl">
              {/* Styled Browser Frame Chrome */}
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2.5">
                <div className="flex items-center gap-3">
                  <div className="flex items-center gap-1.5" aria-hidden="true">
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                    <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                  </div>
                  <div className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                    {project.interactiveDemo.urlLabel}
                  </div>
                </div>
                <div className="flex items-center gap-3">
                  {project.interactiveDemo.badge ? (
                    <span className="font-mono text-[11px] text-[var(--text-subtle)]">
                      {project.interactiveDemo.badge}
                    </span>
                  ) : null}
                  <a
                    href={project.interactiveDemo.src}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-mono text-[11px] font-medium text-[var(--accent-text)] transition-colors duration-200 hover:text-[var(--accent)]"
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
          <div className="surface-card rounded-xl p-6">
            <p className="font-mono text-[11px] font-medium tracking-wider text-[var(--accent-text)] uppercase">
              Architecture Highlights
            </p>
            <h2 className="mt-1.5 text-lg font-bold tracking-tight text-[var(--text)]">Core System Design</h2>
            <ul className="mt-4 space-y-3 text-sm text-[var(--text-muted)]">
              {project.architectureHighlights.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="surface-card rounded-xl p-6">
            <p className="font-mono text-[11px] font-medium tracking-wider text-[var(--secondary)] uppercase">
              Security &amp; Privacy Controls
            </p>
            <h2 className="mt-1.5 text-lg font-bold tracking-tight text-[var(--text)]">Defense-in-Depth Hardening</h2>
            <ul className="mt-4 space-y-3 text-sm text-[var(--text-muted)]">
              {project.securityControls.map((item) => (
                <li key={item} className="flex gap-3">
                  <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--secondary)]" aria-hidden="true" />
                  <span className="leading-relaxed">{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* Deep-Dive Case Study Sections (Editorial Hairline Ledger) */}
        <section>
          <p className="font-mono text-xs font-medium tracking-wider text-[var(--accent-text)] uppercase">
            Deep-Dive Workflows
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)]">
            How the System Works Under the Hood
          </h2>

          <div className="mt-8 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {project.caseStudySections.map((sec, idx) => (
              <article key={sec.id} className="grid gap-5 py-7 md:grid-cols-12 md:gap-8">
                <div className="md:col-span-4">
                  <span className="font-mono text-[11px] text-[var(--text-subtle)] tabular-nums">0{idx + 1}</span>
                  <p className="mt-1 font-mono text-[11px] font-medium tracking-wider text-[var(--accent-text)] uppercase">
                    {sec.eyebrow}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold tracking-tight text-[var(--text)]">{sec.title}</h3>
                </div>
                <div className="md:col-span-8">
                  <p className="text-sm leading-[1.7] text-[var(--text-muted)]">{sec.summary}</p>
                  <ul className="mt-4 space-y-2.5 text-sm text-[var(--text-muted)]">
                    {sec.bullets.map((b) => (
                      <li key={b} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                        <span className="leading-relaxed">{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Engineering Trade-offs */}
        {project.tradeOffs.length > 0 ? (
          <section>
            <p className="font-mono text-xs font-medium tracking-wider text-[var(--accent-text)] uppercase">
              Architectural Decisions
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)]">Key Engineering Trade-Offs</h2>
            <div className="surface-card mt-6 overflow-x-auto rounded-xl">
              <table className="w-full min-w-[640px] border-collapse text-left text-sm">
                <thead>
                  <tr className="border-b border-[var(--border)] bg-[var(--surface-subtle)] font-mono text-[11px] tracking-wider text-[var(--text-muted)] uppercase">
                    <th className="px-5 py-3 font-semibold">Decision Made</th>
                    <th className="px-5 py-3 font-semibold">Alternative Considered</th>
                    <th className="px-5 py-3 font-semibold">Engineering Rationale</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-[var(--border)]">
                  {project.tradeOffs.map((row) => (
                    <tr key={row.decision} className="align-top">
                      <td className="px-5 py-4 font-semibold text-[var(--text)]">{row.decision}</td>
                      <td className="px-5 py-4 text-[var(--text-muted)]">{row.alternative}</td>
                      <td className="px-5 py-4 leading-relaxed text-[var(--text-muted)]">{row.rationale}</td>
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
            <p className="font-mono text-xs font-medium tracking-wider text-[var(--accent-text)] uppercase">
              Key Surfaces &amp; Views
            </p>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)]">
              Interface &amp; System Artefacts
            </h2>
            <p className="mt-1.5 text-sm text-[var(--text-muted)]">
              Click any capture to inspect full-resolution details in the lightbox (supports keyboard navigation).
            </p>
            <ScreenshotGallery screenshots={project.screenshots} />
          </section>
        ) : null}

        {/* Technology Stack */}
        <section className="border-t border-[var(--border)] pt-10">
          <h2 className="font-mono text-xs font-medium tracking-wider text-[var(--text-subtle)] uppercase">
            Technology Stack
          </h2>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.techStack.map((tech) => (
              <span
                key={tech}
                className="rounded border border-[var(--border)] bg-[var(--surface)] px-3 py-1 font-mono text-xs text-[var(--text-muted)]"
              >
                {tech}
              </span>
            ))}
          </div>
        </section>

        {/* Next Project Navigation */}
        <section aria-label="Next project navigation" className="border-t border-[var(--border)] pt-10">
          <Link
            href={`/projects/${nextProject.slug}/`}
            className="surface-card group flex flex-col justify-between gap-4 rounded-xl p-6 transition-colors duration-200 hover:border-[var(--border-strong)] sm:flex-row sm:items-center"
          >
            <div>
              <p className="font-mono text-[11px] font-medium tracking-wider text-[var(--accent-text)] uppercase">
                Next Case Study
              </p>
              <h2 className="mt-1.5 text-xl font-bold tracking-tight text-[var(--text)] transition-colors duration-200 group-hover:text-[var(--accent-text)]">
                {nextProject.title}
              </h2>
              <p className="mt-1 text-sm text-[var(--text-muted)]">{nextProject.tagline}</p>
            </div>
            <span className="inline-flex shrink-0 items-center gap-1.5 font-mono text-xs font-semibold text-[var(--text)]">
              Open Case Study
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
              >
                →
              </span>
            </span>
          </Link>
        </section>
      </div>
    </main>
  )
}
