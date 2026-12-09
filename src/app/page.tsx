import Link from 'next/link'
import { ProjectsSection } from '@/components/ProjectsSection'
import { COMPETENCIES, PROFILE, TIMELINE } from '@/data/profile'

export default function HomePage() {
  return (
    <main>
      {/* ================================================================
          HERO — SPACIOUS EDITORIAL OPENING (NO GRIDS, NO PULSING DOTS)
          ================================================================ */}
      <section className="border-b border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-5 pt-28 pb-24 sm:px-6 lg:px-8">
          <div className="max-w-3xl">
            <p className="font-mono text-[11.5px] font-medium tracking-[0.14em] text-[var(--accent-text)] uppercase">
              Johannesburg, South Africa · Systems, Security &amp; Full-Stack Engineering
            </p>

            <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.03em] text-[var(--text)] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.06]">
              {PROFILE.name}
            </h1>

            <p className="mt-4 text-xl font-medium tracking-tight text-[var(--text)]/85 sm:text-2xl">
              {PROFILE.headline}
            </p>

            <p className="mt-6 max-w-2xl text-base leading-[1.75] text-[var(--text-muted)] sm:text-[17px]">
              {PROFILE.intro}
            </p>

            {/* Two crisp, well-proportioned buttons */}
            <div className="mt-10 flex flex-wrap items-center gap-3.5">
              <Link
                href="/#projects"
                className="group inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-white transition-colors duration-200 ease-out hover:bg-[var(--accent-hover)] dark:text-[#0c0d0f]"
              >
                <span>Explore Selected Work</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 ease-out group-hover:translate-x-0.5"
                >
                  →
                </span>
              </Link>

              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFilename}
                className="inline-flex items-center gap-2 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-5 py-3 text-sm font-medium text-[var(--text)] transition-colors duration-200 ease-out hover:border-[var(--text-subtle)] hover:bg-[var(--surface-subtle)]"
              >
                <svg
                  className="h-4 w-4 text-[var(--text-muted)]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  aria-hidden="true"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4M7 10l5 5 5-5M12 15V3" />
                </svg>
                <span>Download CV</span>
              </a>
            </div>
          </div>

          {/* Clean, borderless typographic metrics row separated by fine vertical hairlines */}
          <dl className="mt-20 grid grid-cols-2 gap-y-8 sm:grid-cols-4 sm:divide-x sm:divide-[var(--border)]">
            {PROFILE.heroStats.map((stat, idx) => (
              <div
                key={stat.label}
                className={idx === 0 ? 'pr-6' : idx === PROFILE.heroStats.length - 1 ? 'sm:pl-8' : 'pr-6 sm:px-8'}
              >
                <dt className="font-mono text-2xl font-bold tracking-tight text-[var(--text)] tabular-nums sm:text-[1.85rem]">
                  {stat.value}
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ================================================================
          SELECTED WORK — FLAGSHIP EDITORIAL FEATURE + FULL-WIDTH INDEX ROWS
          ================================================================ */}
      <ProjectsSection />

      {/* ================================================================
          ENGINEERING CAPABILITIES — EDITORIAL SPECIFICATION LEDGER
          ================================================================ */}
      <section id="competencies" className="scroll-mt-20 border-t border-[var(--border)] py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-[0.12em] text-[var(--accent-text)] uppercase">
              Engineering Capabilities
            </p>
            <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[var(--text)] sm:text-4xl">
              Systems, Security &amp; Software Depth
            </h2>
            <p className="mt-3 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Practical depth spanning physical workstation troubleshooting, segmented virtual networks, hardened
              relational databases, and offline-resilient applications.
            </p>
          </div>

          <div className="mt-12 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {COMPETENCIES.map((pillar, idx) => (
              <div key={pillar.id} className="grid gap-6 py-9 md:grid-cols-12 md:gap-10">
                <div className="md:col-span-4">
                  <span className="font-mono text-xs font-medium text-[var(--text-subtle)] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2 text-lg font-bold tracking-tight text-[var(--text)]">{pillar.title}</h3>
                  <p className="mt-1 font-mono text-xs text-[var(--accent-text)]">{pillar.subtitle}</p>
                </div>

                <div className="md:col-span-8">
                  <p className="text-sm leading-[1.75] text-[var(--text-muted)] sm:text-[15px]">{pillar.summary}</p>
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
          EDUCATION, CERTIFICATIONS & EXPERIENCE — LEFT-RAIL TIMELINE (KEPT AS IS)
          ================================================================ */}
      <section id="background" className="scroll-mt-20 border-t border-[var(--border)] py-20 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-medium tracking-wider text-[var(--accent-text)] uppercase">
              Background &amp; Track Record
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
          CONTACT — EDITORIAL INDEX
          ================================================================ */}
      <section id="contact" className="scroll-mt-20 border-t border-[var(--border)] py-24 sm:py-28">
        <div className="mx-auto max-w-6xl px-5 sm:px-6 lg:px-8">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-medium tracking-[0.12em] text-[var(--accent-text)] uppercase">
                Contact
              </p>
              <h2 className="mt-3 text-3xl font-bold tracking-[-0.025em] text-[var(--text)] sm:text-4xl">
                Let&apos;s Talk Systems &amp; Roles
              </h2>
              <p className="mt-4 text-sm leading-[1.75] text-[var(--text-muted)] sm:text-base">
                Open to 2027 graduate software engineering, cybersecurity, systems administration, and networking
                opportunities in South Africa or remote.
              </p>
            </div>

            <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-7">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-center justify-between gap-4 py-5 transition-colors duration-200 ease-out hover:bg-[var(--surface-subtle)]/70 sm:px-3"
              >
                <div>
                  <div className="font-mono text-[11px] text-[var(--text-subtle)] uppercase">Direct Email</div>
                  <div className="mt-0.5 text-sm font-semibold text-[var(--text)] sm:text-base">{PROFILE.email}</div>
                </div>
                <span className="font-mono text-xs font-medium text-[var(--accent-text)] transition-transform duration-200 ease-out group-hover:translate-x-1">
                  Send Email →
                </span>
              </a>

              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFilename}
                className="group flex items-center justify-between gap-4 py-5 transition-colors duration-200 ease-out hover:bg-[var(--surface-subtle)]/70 sm:px-3"
              >
                <div>
                  <div className="font-mono text-[11px] text-[var(--text-subtle)] uppercase">Curriculum Vitae</div>
                  <div className="mt-0.5 text-sm font-semibold text-[var(--text)] sm:text-base">
                    Matlole Edward Rabopape — Public CV (PDF)
                  </div>
                </div>
                <span className="font-mono text-xs text-[var(--text-muted)] transition-colors duration-200 ease-out group-hover:text-[var(--text)]">
                  Download ↓
                </span>
              </a>

              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5 transition-colors duration-200 ease-out hover:bg-[var(--surface-subtle)]/70 sm:px-3"
              >
                <div>
                  <div className="font-mono text-[11px] text-[var(--text-subtle)] uppercase">GitHub</div>
                  <div className="mt-0.5 text-sm font-semibold text-[var(--text)] sm:text-base">
                    {PROFILE.githubHandle}
                  </div>
                </div>
                <span className="font-mono text-xs text-[var(--text-muted)] transition-all duration-200 ease-out group-hover:translate-x-1 group-hover:text-[var(--text)]">
                  Repositories ↗
                </span>
              </a>

              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex items-center justify-between gap-4 py-5 transition-colors duration-200 ease-out hover:bg-[var(--surface-subtle)]/70 sm:px-3"
              >
                <div>
                  <div className="font-mono text-[11px] text-[var(--text-subtle)] uppercase">LinkedIn</div>
                  <div className="mt-0.5 text-sm font-semibold text-[var(--text)] sm:text-base">
                    Matlole Edward Rabopape
                  </div>
                </div>
                <span className="font-mono text-xs text-[var(--text-muted)] transition-all duration-200 ease-out group-hover:translate-x-1 group-hover:text-[var(--text)]">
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
