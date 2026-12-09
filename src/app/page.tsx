import Link from 'next/link'
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram'
import { ProjectsSection } from '@/components/ProjectsSection'
import { COMPETENCIES, PROFILE, TIMELINE } from '@/data/profile'
import { getFeaturedProject } from '@/data/projects'

export default function HomePage() {
  const flagship = getFeaturedProject()

  return (
    <main>
      {/* ================================================================
          HERO SECTION
          ================================================================ */}
      <section className="bg-grid-pattern relative border-b border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
          <div className="max-w-3xl">
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-[var(--accent)]/30 bg-[var(--accent-soft)] px-3.5 py-1 text-xs font-semibold text-[var(--accent-text)]">
              <span className="h-2 w-2 rounded-full bg-[var(--accent)]" aria-hidden="true" />
              <span>{PROFILE.location}</span>
              <span aria-hidden="true">·</span>
              <span>{PROFILE.availability}</span>
            </div>

            <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl lg:text-[3.4rem] lg:leading-[1.1]">
              {PROFILE.name}
            </h1>
            <p className="mt-3 text-lg font-semibold text-[var(--accent-text)] sm:text-xl">
              {PROFILE.headline}
            </p>
            <p className="mt-5 text-base leading-relaxed text-[var(--text-muted)] sm:text-lg">
              {PROFILE.intro}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                href={`/projects/${flagship.slug}/`}
                className="inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white shadow-xs transition-colors hover:bg-[var(--accent-hover)]"
              >
                Explore SA Health+ Case Study
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                  <path d="M5 12h14M13 5l7 7-7 7" />
                </svg>
              </Link>
              <Link
                href="/#projects"
                className="inline-flex items-center rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
              >
                View All Projects
              </Link>
              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFilename}
                className="inline-flex items-center gap-2 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-3 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                Download CV (PDF)
              </a>
              <Link
                href="/#contact"
                className="inline-flex items-center rounded-xl border border-transparent px-4 py-3 text-sm font-semibold text-[var(--text-muted)] transition-colors hover:text-[var(--text)]"
              >
                Get in Touch
              </Link>
            </div>
          </div>

          {/* Verified engineering metrics strip */}
          <div className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
            {PROFILE.heroStats.map((stat) => (
              <div
                key={stat.label}
                className="rounded-xl border border-[var(--border)] bg-[var(--surface)]/95 p-4 shadow-2xs"
              >
                <div className="font-mono text-2xl font-extrabold text-[var(--accent)]">{stat.value}</div>
                <div className="mt-1 text-xs font-medium leading-snug text-[var(--text-muted)]">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          CORE COMPETENCIES
          ================================================================ */}
      <section id="competencies" className="scroll-mt-20 border-b border-[var(--border)] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
            Core Competencies
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            End-to-End Engineering Across Systems, Security &amp; Software
          </h2>
          <p className="mt-2 max-w-2xl text-sm text-[var(--text-muted)]">
            Grounded in hands-on hardware troubleshooting, formal BSc IT foundations, and verified production-style
            software delivery.
          </p>

          <div className="mt-8 grid gap-6 lg:grid-cols-3">
            {COMPETENCIES.map((pillar) => (
              <div
                key={pillar.id}
                className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6"
              >
                <div>
                  <p className="font-mono text-[11px] font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                    {pillar.subtitle}
                  </p>
                  <h3 className="mt-1.5 text-lg font-bold text-[var(--text)]">{pillar.title}</h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">{pillar.summary}</p>
                  <ul className="mt-4 space-y-2 text-sm text-[var(--text)]">
                    {pillar.highlights.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed text-[var(--text-muted)]">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mt-5 flex flex-wrap gap-1.5 border-t border-[var(--border)] pt-4">
                  {pillar.tools.map((tool) => (
                    <span
                      key={tool}
                      className="rounded-md bg-[var(--surface-subtle)] px-2 py-0.5 font-mono text-[11px] font-medium text-[var(--text-muted)]"
                    >
                      {tool}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          FEATURED FLAGSHIP CASE STUDY — SA HEALTH+
          ================================================================ */}
      <section
        id="flagship"
        className="scroll-mt-20 border-b border-[var(--border)] bg-[var(--surface-subtle)]/60 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                Featured Flagship Case Study
              </p>
              <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                {flagship.title}: {flagship.tagline}
              </h2>
            </div>
            <Link
              href={`/projects/${flagship.slug}/`}
              className="inline-flex items-center gap-1.5 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
            >
              Read Full Architecture Breakdown
              <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" aria-hidden="true">
                <path d="M5 12h14M13 5l7 7-7 7" />
              </svg>
            </Link>
          </div>

          <div className="mt-8 grid gap-8 lg:grid-cols-12 lg:items-start">
            <div className="space-y-5 lg:col-span-5">
              <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">{flagship.summary}</p>

              <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5">
                <h3 className="text-sm font-bold text-[var(--text)]">Verified Engineering Highlights</h3>
                <ul className="mt-3 space-y-2.5 text-sm text-[var(--text-muted)]">
                  {flagship.architectureHighlights.slice(0, 4).map((hl) => (
                    <li key={hl} className="flex gap-2.5">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                        aria-hidden="true"
                      />
                      <span className="leading-relaxed">{hl}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="flex flex-wrap gap-2">
                {flagship.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-xl border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                  >
                    {link.label}
                    <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M7 17 17 7M7 7h10v10" />
                    </svg>
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-4 lg:col-span-7">
              <ArchitectureDiagram />
              <div className="grid grid-cols-2 gap-3 sm:grid-cols-3">
                {flagship.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-3.5"
                  >
                    <div className="font-mono text-lg font-extrabold text-[var(--accent)]">{metric.value}</div>
                    <div className="mt-0.5 text-xs font-semibold text-[var(--text)]">{metric.label}</div>
                    {metric.detail ? (
                      <div className="mt-0.5 text-[11px] text-[var(--text-muted)]">{metric.detail}</div>
                    ) : null}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          ALL PROJECTS (DATA-DRIVEN + CATEGORY FILTERED)
          ================================================================ */}
      <ProjectsSection />

      {/* ================================================================
          EDUCATION, CERTIFICATIONS & EXPERIENCE TIMELINE
          ================================================================ */}
      <section
        id="background"
        className="scroll-mt-20 border-y border-[var(--border)] bg-[var(--surface-subtle)]/60 py-16 sm:py-20"
      >
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
            Education, Certifications &amp; Experience
          </p>
          <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
            Academic Foundation &amp; Technical Track Record
          </h2>

          <div className="mt-8 space-y-5">
            {TIMELINE.map((entry) => {
              const kindBadge =
                entry.kind === 'education'
                  ? 'Education'
                  : entry.kind === 'certification'
                    ? 'Certification Track'
                    : 'Industry Experience'
              return (
                <article
                  key={entry.id}
                  className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
                >
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[var(--accent-soft)] px-2.5 py-0.5 font-mono text-[11px] font-semibold text-[var(--accent-text)]">
                          {kindBadge}
                        </span>
                        {entry.statusBadge ? (
                          <span className="rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--text-muted)]">
                            {entry.statusBadge}
                          </span>
                        ) : null}
                      </div>
                      <h3 className="mt-2.5 text-lg font-bold text-[var(--text)]">{entry.title}</h3>
                      <p className="text-sm font-medium text-[var(--accent-text)]">{entry.organization}</p>
                      <p className="text-xs text-[var(--text-muted)]">{entry.location}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs font-semibold text-[var(--text-muted)]">
                      {entry.period}
                    </span>
                  </div>

                  <ul className="mt-4 space-y-2 text-sm text-[var(--text-muted)]">
                    {entry.highlights.map((item) => (
                      <li key={item} className="flex gap-2.5">
                        <span
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[var(--accent)]"
                          aria-hidden="true"
                        />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          CONTACT SECTION
          ================================================================ */}
      <section id="contact" className="scroll-mt-20 py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-10">
            <div className="grid gap-8 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">
                  Contact &amp; Opportunities
                </p>
                <h2 className="mt-1.5 text-2xl font-bold tracking-tight text-[var(--text)] sm:text-3xl">
                  Let&apos;s Build Reliable, Secure Systems Together
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                  Open to graduate software engineering, cybersecurity, networking, and analytics roles in South Africa
                  or remote. Reach out directly by email or connect on LinkedIn and GitHub.
                </p>
              </div>

              <div className="flex flex-col gap-3 lg:col-span-5">
                <a
                  href={`mailto:${PROFILE.email}`}
                  className="flex items-center justify-between rounded-xl bg-[var(--accent)] px-4 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
                >
                  <span>{PROFILE.email}</span>
                  <span className="font-mono text-xs opacity-90">Email →</span>
                </a>
                <a
                  href={PROFILE.cvUrl}
                  download={PROFILE.cvFilename}
                  className="flex items-center justify-between rounded-xl border border-[var(--accent)]/40 bg-[var(--accent-soft)] px-4 py-3 text-sm font-semibold text-[var(--accent-text)] transition-colors hover:border-[var(--accent)] hover:bg-[var(--accent)] hover:text-white"
                >
                  <span className="inline-flex items-center gap-2">
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
                      <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                    </svg>
                    Download CV (Public PDF)
                  </span>
                  <span className="font-mono text-xs">PDF ↓</span>
                </a>
                <a
                  href={PROFILE.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-4 py-3 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                >
                  <span>LinkedIn Profile</span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">Connect ↗</span>
                </a>
                <a
                  href={PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center justify-between rounded-xl border border-[var(--border-strong)] bg-[var(--surface-subtle)] px-4 py-3 text-sm font-semibold text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent-text)]"
                >
                  <span>GitHub ({PROFILE.githubHandle})</span>
                  <span className="font-mono text-xs text-[var(--text-muted)]">Repositories ↗</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
