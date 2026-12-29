import Link from 'next/link'
import { CredentialsSection } from '@/components/CredentialsSection'
import { HeroPortraitCard } from '@/components/HeroPortraitCard'
import { ProjectsSection } from '@/components/ProjectsSection'
import { TechStackSection } from '@/components/TechStackSection'
import { COMPETENCIES, PROFILE, TIMELINE } from '@/data/profile'

const EXPERIENCE_ENTRIES = TIMELINE.filter((entry) => entry.kind === 'experience')

export default function HomePage() {
  return (
    <main>
      {/* ================================================================
          HERO: EDITORIAL TWO-COLUMN COMPOSITION + PORTRAIT CARD
          ================================================================ */}
      <section className="border-b border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-6 pt-12 pb-16 sm:pt-16 sm:pb-20 lg:pt-20 lg:pb-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Editorial Metadata, Display Name & Pill CTAs */}
            <div className="min-w-0 lg:col-span-7">
              <div className="flex flex-wrap items-center gap-2.5 font-mono text-[11px] font-semibold tracking-[0.14em] uppercase">
                <span className="text-[#ea580c] dark:text-[#fb923c]">
                  01 // SYSTEMS, SECURITY &amp; FULL-STACK
                </span>
                <span aria-hidden="true" className="text-[var(--text-subtle)]">
                  ·
                </span>
                <span className="text-[var(--text-subtle)]">JOHANNESBURG, ZA</span>
              </div>

              <div className="mt-5 border-l border-[var(--text)]/75 pl-5 sm:pl-6 dark:border-white/20">
                <h1 className="text-4xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.03]">
                  {PROFILE.name}
                </h1>

                <p className="mt-4 text-lg font-medium tracking-tight text-[var(--text)] sm:text-xl">
                  {PROFILE.headline}
                </p>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-[17px]">
                  {PROFILE.intro}
                </p>

                {/* Clean pill-shaped primary CTAs */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/#projects"
                    className="group inline-flex items-center gap-2 rounded-full bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[var(--accent-fg)] transition-colors duration-200 hover:bg-[var(--accent-hover)]"
                  >
                    <span>Explore Selected Work</span>
                    <span
                      aria-hidden="true"
                      className="inline-block text-[#ea580c] transition-transform duration-200 group-hover:translate-x-0.5"
                    >
                      →
                    </span>
                  </Link>

                  <a
                    href={PROFILE.cvUrl}
                    download={PROFILE.cvFilename}
                    className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] bg-[var(--surface)]/90 px-6 py-3 text-sm font-medium text-[var(--text)] backdrop-blur-sm transition-colors duration-200 hover:border-[var(--text)] hover:bg-[var(--surface-subtle)] dark:border-white/15"
                  >
                    <svg
                      className="h-4 w-4 text-[var(--text)]"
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
            </div>

            {/* Right Column: Sleek Vertical Editorial Portrait Card */}
            <div className="min-w-0 lg:col-span-5">
              <HeroPortraitCard />
            </div>
          </div>

          {/* Horizontal typographic stats row separated by 1px vertical dividers */}
          <dl className="mt-14 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-[var(--border)] pt-10 sm:grid-cols-4 sm:gap-x-0 sm:divide-x sm:divide-[var(--text)]/25 dark:sm:divide-white/15">
            {PROFILE.heroStats.map((stat, idx) => (
              <div
                key={stat.label}
                className={`min-w-0 ${
                  idx === 0 ? 'sm:pr-6' : idx === PROFILE.heroStats.length - 1 ? 'sm:pl-8' : 'sm:px-8'
                }`}
              >
                <dt className="font-mono text-2xl font-bold tracking-tight text-[var(--text)] tabular-nums sm:text-3xl">
                  {stat.value}
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ================================================================
          SELECTED WORK: INTERACTIVE BENTO GRID + CASE STUDY MODAL
          ================================================================ */}
      <ProjectsSection />

      {/* ================================================================
          TECH STACK: MARQUEE + FILTERABLE CATEGORY CARDS + USAGE MODAL
          ================================================================ */}
      <TechStackSection />

      {/* ================================================================
          CORE COMPETENCIES / EXPERTISE (PY-20)
          ================================================================ */}
      <section id="competencies" className="scroll-mt-24 border-t border-[var(--border)] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#ea580c] uppercase dark:text-[#fb923c]">
              04 // ENGINEERING CAPABILITIES
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text)]">
              Systems, Security &amp; Software Depth
            </h2>
            <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
              Practical experience spanning workstation hardware diagnostics, segmented virtual networks, hardened
              relational databases, and applications built to keep working offline.
            </p>
          </div>

          <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
            {COMPETENCIES.map((pillar, idx) => (
              <div key={pillar.id} className="grid gap-6 py-8 md:grid-cols-12 md:gap-10">
                <div className="md:col-span-4">
                  <span className="font-mono text-xs font-medium text-[var(--text-subtle)] tabular-nums">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-1.5 text-lg font-bold tracking-tight text-[var(--text)]">{pillar.title}</h3>
                  <p className="mt-1 font-mono text-xs text-[var(--text-muted)]">{pillar.subtitle}</p>
                </div>

                <div className="md:col-span-8">
                  <p className="text-sm leading-relaxed text-[var(--text-muted)] sm:text-[15px]">{pillar.summary}</p>
                  <ul className="mt-4 space-y-2 text-sm text-[var(--text-muted)]">
                    {pillar.highlights.map((item) => (
                      <li key={item} className="flex gap-3">
                        <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--text)]" aria-hidden="true" />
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
          WORK EXPERIENCE: LEFT-RAIL TIMELINE
          ================================================================ */}
      <section id="background" className="scroll-mt-24 border-t border-[var(--border)] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#ea580c] uppercase dark:text-[#fb923c]">
              05 // WORK EXPERIENCE
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text)]">
              Practical &amp; Industry Experience
            </h2>
          </div>

          <div className="mt-10 space-y-0">
            {EXPERIENCE_ENTRIES.map((entry, idx) => {
              const isLast = idx === EXPERIENCE_ENTRIES.length - 1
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
                      <span>Experience</span>
                      {entry.statusBadge ? (
                        <>
                          <span aria-hidden="true">·</span>
                          <span className="text-[var(--text)]">{entry.statusBadge}</span>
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
                      className="absolute top-1.5 -left-[4.5px] h-2 w-2 rounded-full border border-[var(--text)] bg-[var(--bg)]"
                    />

                    <h3 className="text-lg font-bold tracking-tight text-[var(--text)]">{entry.title}</h3>
                    {entry.organization || entry.location ? (
                      <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
                        {entry.organization ? <span className="text-[var(--text)]">{entry.organization}</span> : null}
                        {entry.organization && entry.location ? (
                          <span className="mx-2 text-[var(--text-subtle)]" aria-hidden="true">
                            ·
                          </span>
                        ) : null}
                        {entry.location ? <span>{entry.location}</span> : null}
                      </p>
                    ) : null}

                    {entry.highlights.length > 0 ? (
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
                    ) : null}
                  </div>
                </article>
              )
            })}
          </div>
        </div>
      </section>

      {/* ================================================================
          CREDENTIALS: VERIFIED QUALIFICATIONS, PROGRAMMES & BADGES
          ================================================================ */}
      <CredentialsSection />

      {/* ================================================================
          CONTACT (PY-20)
          ================================================================ */}
      <section id="contact" className="scroll-mt-24 border-t border-[var(--border)] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
            <div className="lg:col-span-5">
              <p className="font-mono text-xs font-medium tracking-[0.12em] text-[var(--text-subtle)] uppercase">
                Contact
              </p>
              <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text)]">
                Let&apos;s Talk Systems &amp; Roles
              </h2>
              <p className="mt-3.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
                Open to 2027 graduate software engineering, cybersecurity, systems administration, and networking
                opportunities in South Africa or remote.
              </p>
            </div>

            <div className="divide-y divide-[var(--border)] border-y border-[var(--border)] lg:col-span-7">
              <a
                href={`mailto:${PROFILE.email}`}
                className="group flex items-center justify-between gap-4 py-4.5 transition-colors duration-200 hover:bg-[var(--surface)] sm:px-3"
              >
                <div>
                  <div className="font-mono text-[11px] text-[var(--text-subtle)] uppercase">Direct Email</div>
                  <div className="mt-0.5 text-sm font-semibold text-[var(--text)] sm:text-base">{PROFILE.email}</div>
                </div>
                <span className="font-mono text-xs font-medium text-[var(--text)] transition-transform duration-200 group-hover:translate-x-0.5">
                  Send Email →
                </span>
              </a>

              <a
                href={PROFILE.cvUrl}
                download={PROFILE.cvFilename}
                className="group flex items-center justify-between gap-4 py-4.5 transition-colors duration-200 hover:bg-[var(--surface)] sm:px-3"
              >
                <div>
                  <div className="font-mono text-[11px] text-[var(--text-subtle)] uppercase">Curriculum Vitae</div>
                  <div className="mt-0.5 text-sm font-semibold text-[var(--text)] sm:text-base">
                    Matlole Edward Rabopape, Public CV (PDF)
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
                className="group flex items-center justify-between gap-4 py-4.5 transition-colors duration-200 hover:bg-[var(--surface)] sm:px-3"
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
                className="group flex items-center justify-between gap-4 py-4.5 transition-colors duration-200 hover:bg-[var(--surface)] sm:px-3"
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
