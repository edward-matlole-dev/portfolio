import Image from 'next/image'
import Link from 'next/link'
import { ArchitectureDiagram } from '@/components/ArchitectureDiagram'
import { ProjectsSection } from '@/components/ProjectsSection'
import { COMPETENCIES, PROFILE, TIMELINE } from '@/data/profile'
import { getFeaturedProject } from '@/data/projects'

export default function HomePage() {
  const flagship = getFeaturedProject()
  const flagshipPreview = flagship.screenshots[0]

  return (
    <main>
      {/* ================================================================
          HERO — EDITORIAL POSITIONING & HAIRLINE METRIC STRIP
          ================================================================ */}
      <section className="relative overflow-hidden border-b border-[var(--border)]">
        {/* Subtle architectural dot-grid strictly confined to Hero */}
        <div
          aria-hidden="true"
          className="bg-hero-dots pointer-events-none absolute inset-0 [mask-image:linear-gradient(to_bottom,black_55%,transparent_100%)]"
        />

        <div className="relative mx-auto max-w-6xl px-5 pt-20 pb-20 sm:px-6 sm:pt-28 sm:pb-24 lg:px-8">
          <div className="max-w-3xl">
            {/* Live status indicator */}
            <div className="inline-flex items-center gap-2.5 rounded-full border border-[var(--border)] bg-[var(--surface)] px-3.5 py-1.5 font-mono text-[11px] font-medium text-[var(--text-muted)] shadow-2xs">
              <span className="relative flex h-2 w-2" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-500/60" />
                <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-500" />
              </span>
              <span className="text-[var(--text)]">{PROFILE.availability}</span>
              <span className="text-[var(--text-subtle)]" aria-hidden="true">
                ·
              </span>
              <span>{PROFILE.location}</span>
            </div>

            <h1 className="mt-8 text-4xl font-extrabold tracking-[-0.03em] text-[var(--text)] sm:text-5xl lg:text-[3.65rem] lg:leading-[1.06]">
              {PROFILE.name}
            </h1>

            <p className="mt-4 font-mono text-sm font-medium tracking-tight text-[var(--accent-text)] sm:text-[15px]">
              {PROFILE.headline}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-[1.7] text-[var(--text-muted)] sm:text-[17px]">
              {PROFILE.intro}
            </p>

            {/* Disciplined CTA hierarchy: 1 sharp primary, 1 crisp outline secondary, 1 quiet link */}
            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <Link
                href={`/projects/${flagship.slug}/`}
                className="group inline-flex items-center gap-2 rounded-lg bg-[var(--text)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] transition-colors duration-200 hover:bg-[var(--accent)] hover:text-white"
              >
                Explore SA Health+ Case Study
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>

              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFilename}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-sm font-medium text-[var(--text)] transition-colors duration-200 hover:border-[var(--text-subtle)] hover:bg-[var(--surface-subtle)]"
              >
                <svg
                  className="h-4 w-4 text-[var(--text-muted)]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.9"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                Download CV (PDF)
              </a>

              <Link
                href="/#contact"
                className="group inline-flex items-center gap-1 px-2 py-2.5 text-sm font-medium text-[var(--text-muted)] transition-colors duration-200 hover:text-[var(--text)]"
              >
                Get in Touch
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                >
                  ↗
                </span>
              </Link>
            </div>
          </div>

          {/* Horizontal hairline-divided metrics strip */}
          <dl className="mt-16 grid grid-cols-2 divide-y divide-[var(--border)] border-y border-[var(--border)] sm:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {PROFILE.heroStats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`py-5 ${
                  idx % 2 === 1 ? 'pl-5 sm:pl-6' : 'pr-5 sm:pr-6'
                } lg:px-6 lg:first:pl-0 lg:last:pr-0`}
              >
                <dt className="font-mono text-2xl font-bold tracking-tight text-[var(--text)] tabular-nums sm:text-[1.75rem]">
                  {stat.value}
                </dt>
                <dd className="mt-1.5 text-xs leading-snug text-[var(--text-muted)]">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ================================================================
          01 / FEATURED FLAGSHIP SHOWCASE — SA HEALTH+
          ================================================================ */}
      <section id="flagship" className="scroll-mt-20 border-b border-[var(--border)] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-6 border-b border-[var(--border)] pb-8 lg:flex-row lg:items-end lg:justify-between">
            <div className="max-w-3xl">
              <p className="font-mono text-xs font-medium tracking-wider text-[var(--accent-text)] uppercase">
                01 / Flagship Architecture
              </p>
              <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.025em] text-[var(--text)] sm:text-4xl">
                {flagship.title}
              </h2>
              <p className="mt-2 text-base font-medium text-[var(--text-muted)]">{flagship.tagline}</p>
            </div>

            {/* Quiet monospace telemetry pills */}
            <div className="flex flex-wrap gap-2">
              {[
                { value: '37 / 37', label: 'RLS Tables' },
                { value: '68', label: 'Migrations' },
                { value: '116', label: 'e-TIC' },
                { value: '14 / 14', label: 'DB Suites' },
              ].map((m) => (
                <span
                  key={m.label}
                  className="inline-flex items-center gap-1.5 rounded-md border border-[var(--border)] bg-[var(--surface)] px-2.5 py-1 font-mono text-[11px] text-[var(--text-muted)]"
                >
                  <strong className="font-semibold text-[var(--text)] tabular-nums">{m.value}</strong>
                  <span>{m.label}</span>
                </span>
              ))}
            </div>
          </div>

          <div className="mt-10 grid gap-10 lg:grid-cols-12 lg:items-start">
            {/* Left narrative & engineering highlights */}
            <div className="space-y-8 lg:col-span-5">
              <p className="text-[15px] leading-[1.75] text-[var(--text-muted)]">{flagship.summary}</p>

              <div className="border-t border-[var(--border)]">
                {flagship.architectureHighlights.slice(0, 4).map((hl, i) => (
                  <div key={hl} className="flex gap-3.5 border-b border-[var(--border)] py-3.5 text-sm">
                    <span className="font-mono text-[11px] font-medium text-[var(--text-subtle)] tabular-nums">
                      0{i + 1}
                    </span>
                    <p className="leading-relaxed text-[var(--text-muted)]">{hl}</p>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3">
                {flagship.interactiveDemo ? (
                  <Link
                    href={`/projects/${flagship.slug}/#interactive-demo`}
                    className="group inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-white transition-colors duration-200 hover:bg-[var(--accent-hover)]"
                  >
                    Try Interactive Demo
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </Link>
                ) : null}
                <Link
                  href={`/projects/${flagship.slug}/`}
                  className="group inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-4 py-2.5 text-xs font-semibold text-[var(--text)] transition-colors duration-200 hover:border-[var(--text-subtle)] hover:bg-[var(--surface-subtle)]"
                >
                  Full Case Study
                  <span
                    aria-hidden="true"
                    className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                  >
                    →
                  </span>
                </Link>
              </div>

              <div className="flex flex-wrap items-center gap-x-5 gap-y-2 pt-1 font-mono text-xs text-[var(--text-muted)]">
                {flagship.links.map((link) => (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 transition-colors duration-200 hover:text-[var(--text)]"
                  >
                    <span>{link.label}</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                    >
                      ↗
                    </span>
                  </a>
                ))}
              </div>
            </div>

            {/* Right: Browser-framed Interactive Preview + System Topology */}
            <div className="space-y-5 lg:col-span-7">
              {flagshipPreview?.src ? (
                <div className="surface-card overflow-hidden rounded-xl">
                  <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-3.5 py-2">
                    <div className="flex items-center gap-2.5">
                      <div className="flex items-center gap-1.5" aria-hidden="true">
                        <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                        <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                        <span className="h-2.5 w-2.5 rounded-full bg-zinc-300 dark:bg-zinc-700" />
                      </div>
                      <span className="font-mono text-[11px] text-[var(--text-muted)]">
                        {flagship.interactiveDemo?.urlLabel ?? 'sa-health-plus · /portal/encounter'}
                      </span>
                    </div>
                    <Link
                      href={`/projects/${flagship.slug}/#interactive-demo`}
                      className="group inline-flex items-center gap-1 font-mono text-[11px] font-medium text-[var(--accent-text)] transition-colors duration-200 hover:text-[var(--accent)]"
                    >
                      Interactive Showcase
                      <span
                        aria-hidden="true"
                        className="inline-block transition-transform duration-200 group-hover:translate-x-0.5"
                      >
                        ↗
                      </span>
                    </Link>
                  </div>
                  <Link
                    href={`/projects/${flagship.slug}/#interactive-demo`}
                    className="block bg-[var(--surface-subtle)]"
                    aria-label="Open SA Health+ interactive showcase"
                  >
                    <Image
                      src={flagshipPreview.src}
                      alt={flagshipPreview.title}
                      width={1440}
                      height={900}
                      unoptimized
                      className="h-auto w-full object-cover"
                    />
                  </Link>
                </div>
              ) : null}

              <ArchitectureDiagram compact />
            </div>
          </div>
        </div>
      </section>

      {/* ================================================================
          02 / SELECTED WORK — ASYMMETRIC BENTO REGISTRY
          ================================================================ */}
      <ProjectsSection />

      {/* ================================================================
          03 / CORE COMPETENCIES — EDITORIAL SPECIFICATION LEDGER
          ================================================================ */}
      <section id="competencies" className="scroll-mt-20 border-t border-[var(--border)] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[var(--accent-text)] uppercase">
              03 / Engineering Capabilities
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.025em] text-[var(--text)] sm:text-4xl">
              Systems, Security &amp; Software Depth
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Practical depth spanning physical workstation troubleshooting, segmented virtual networks, hardened
              relational databases, and offline-resilient applications.
            </p>
          </div>

          <div className="mt-12 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {COMPETENCIES.map((pillar, idx) => (
              <div key={pillar.id} className="grid gap-6 py-8 md:grid-cols-12 md:gap-10">
                <div className="md:col-span-4">
                  <span className="font-mono text-xs font-medium text-[var(--text-subtle)] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 text-lg font-bold tracking-tight text-[var(--text)]">{pillar.title}</h3>
                  <p className="mt-1 font-mono text-xs text-[var(--accent-text)]">{pillar.subtitle}</p>
                </div>

                <div className="md:col-span-8">
                  <p className="text-sm leading-[1.7] text-[var(--text-muted)] sm:text-[15px]">{pillar.summary}</p>
                  <ul className="mt-4 space-y-2 text-sm text-[var(--text-muted)]">
                    {pillar.highlights.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--accent)]" aria-hidden="true" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-1.5">
                    {pillar.tools.map((tool) => (
                      <span
                        key={tool}
                        className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]"
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ================================================================
          04 / EDUCATION, CERTIFICATIONS & EXPERIENCE — LEFT-RAIL TIMELINE
          ================================================================ */}
      <section id="background" className="scroll-mt-20 border-t border-[var(--border)] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[var(--accent-text)] uppercase">
              04 / Background &amp; Track Record
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.025em] text-[var(--text)] sm:text-4xl">
              Education, Certifications &amp; Experience
            </h2>
          </div>

          <div className="mt-12 space-y-0">
            {TIMELINE.map((entry, idx) => {
              const kindLabel =
                entry.kind === 'education'
                  ? 'Education'
                  : entry.kind === 'certification'
                    ? 'Certification'
                    : 'Experience'
              const isLast = idx === TIMELINE.length - 1
              return (
                <article
                  key={entry.id}
                  className="relative grid gap-3 pb-10 md:grid-cols-12 md:gap-8 md:pb-12 last:pb-0"
                >
                  {/* Left Rail: Monospace period & type */}
                  <div className="md:col-span-4 md:pr-6 md:text-right">
                    <div className="font-mono text-xs font-semibold text-[var(--text)] tabular-nums">
                      {entry.period}
                    </div>
                    <div className="mt-1 inline-flex items-center gap-2 font-mono text-[11px] text-[var(--text-subtle)] uppercase">
                      <span>{kindLabel}</span>
                      {entry.statusBadge ? (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[var(--accent-text)]">{entry.statusBadge}</span>
                        </>
                      ) : null}
                    </div>
                  </div>

                  {/* Right Content with vertical hairline rail */}
                  <div
                    className={`relative border-l border-[var(--border)] pl-6 md:col-span-8 md:pl-8 ${
                      isLast ? 'border-l-transparent md:border-l-[var(--border)]' : ''
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className="absolute top-1.5 -left-[4.5px] h-2 w-2 rounded-full border border-[var(--accent)] bg-[var(--bg)]"
                    />

                    <h3 className="text-lg font-bold tracking-tight text-[var(--text)]">{entry.title}</h3>
                    <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
                      <span className="text-[var(--text)]">{entry.organization}</span>
                      <span className="mx-2 text-[var(--text-subtle)]" aria-hidden="true">
                        ·
                      </span>
                      <span>{entry.location}</span>
                    </p>

                    <ul className="mt-3.5 space-y-2 text-sm text-[var(--text-muted)]">
                      {entry.highlights.map((item) => (
                        <li key={item} className="flex gap-3">
                          <span
                            className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--text-subtle)]"
                            aria-hidden="true"
                          />
                          <span className="leading-relaxed">{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          05 / CONTACT — EDITORIAL INDEX
          ================================================================ */}
      <section id="contact" className="scroll-mt-20 border-t border-[var(--border)] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-medium tracking-wider text-[var(--accent-text)] uppercase">
                05 / Contact
              </p>
              <h2 className="mt-2.5 text-3xl font-bold tracking-[-0.025em] text-[var(--text)] sm:text-4xl">
                Let&apos;s Talk Systems &amp; Roles
              </h2>
              <p className="mt-4 text-sm leading-[1.7] text-[var(--text-muted)] sm:text-base">
                Open to 2027 graduate software engineering, cybersecurity, systems administration, and networking
                opportunities in South Africa or remote.
              </p>
            </div>

            <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-7">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-center justify-between gap-4 py-4.5 transition-colors duration-200 hover:bg-[var(--surface-subtle)]/60 sm:px-3"
              >
                <div>
                  <div className="font-mono text-[11px] text-[var(--text-subtle)] uppercase">Direct Email</div>
                  <div className="mt-0.5 text-sm font-semibold text-[var(--text)] sm:text-base">{PROFILE.email}</div>
                </div>
                <span className="font-mono text-xs text-[var(--accent-text)] transition-transform duration-200 group-hover:translate-x-0.5">
                  Send Email →
                </span>
              </a>

              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFilename}
                className="group flex items-center justify-between gap-4 py-4.5 transition-colors duration-200 hover:bg-[var(--surface-subtle)]/60 sm:px-3"
              >
                <div>
                  <div className="font-mono text-[11px] text-[var(--text-subtle)] uppercase">Curriculum Vitae</div>
                  <div className="mt-0.5 text-sm font-semibold text-[var(--text)] sm:text-base">
                    Matlole Edward Rabopape — Public CV (PDF)
                  </div>
                </div>
                <span className="font-mono text-xs text-[var(--text-muted)] transition-colors duration-200 group-hover:text-[var(--text)]">
                  Download ↓
                </span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4.5 transition-colors duration-200 hover:bg-[var(--surface-subtle)]/60 sm:px-3"
              >
                <div>
                  <div className="font-mono text-[11px] text-[var(--text-subtle)] uppercase">GitHub</div>
                  <div className="mt-0.5 text-sm font-semibold text-[var(--text)] sm:text-base">
                    {PROFILE.githubHandle}
                  </div>
                </div>
                <span className="font-mono text-xs text-[var(--text-muted)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--text)]">
                  Repositories ↗
                </span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-4.5 transition-colors duration-200 hover:bg-[var(--surface-subtle)]/60 sm:px-3"
              >
                <div>
                  <div className="font-mono text-[11px] text-[var(--text-subtle)] uppercase">LinkedIn</div>
                  <div className="mt-0.5 text-sm font-semibold text-[var(--text)] sm:text-base">
                    Matlole Edward Rabopape
                  </div>
                </div>
                <span className="font-mono text-xs text-[var(--text-muted)] transition-all duration-200 group-hover:translate-x-0.5 group-hover:text-[var(--text)]">
                  Connect ↗
                </span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </main>
  )
}
