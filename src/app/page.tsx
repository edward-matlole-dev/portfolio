import Link from 'next/link'
import { CapabilitiesSection } from '@/components/CapabilitiesSection'
import { CredentialsSection } from '@/components/CredentialsSection'
import { ProjectsSection } from '@/components/ProjectsSection'
import { TechStackSection } from '@/components/TechStackSection'
import { PROFILE, TIMELINE } from '@/data/profile'

export default function HomePage() {
  return (
    <main>
      {/* ================================================================
          HERO: SWISS EDITORIAL TWO-COLUMN COMPOSITION + PERSONAL PORTRAIT
          ================================================================ */}
      <section className="border-b border-[var(--border)]">
        <div className="mx-auto max-w-6xl px-6 py-16 sm:py-20 lg:py-24">
          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12 lg:gap-10">
            {/* Left Column: Editorial Typography & CTAs */}
            <div className="min-w-0 lg:col-span-7">
              <p className="flex flex-wrap items-center gap-x-2.5 gap-y-1 font-mono text-xs font-semibold tracking-[0.12em] text-[var(--text-subtle)] uppercase">
                <span aria-hidden="true" className="inline-flex shrink-0 items-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ea580c] dark:bg-[#fb923c]" />
                  <span className="h-px w-4 bg-[#ea580c]/70 dark:bg-[#fb923c]/70" />
                </span>
                <span className="text-[#ea580c] dark:text-[#fb923c]">Johannesburg, South Africa</span>
                <span aria-hidden="true" className="text-[var(--text-subtle)]/60">
                  /
                </span>
                <span>Systems, Security &amp; Full-Stack Engineering</span>
              </p>

              <div className="relative mt-6 border-l border-[var(--border-strong)] pl-5 sm:pl-6 dark:border-white/20">
                <span
                  aria-hidden="true"
                  className="absolute -top-[3px] -left-[3.5px] h-1.5 w-1.5 rounded-full bg-[#ea580c] dark:bg-[#fb923c]"
                />
                <span
                  aria-hidden="true"
                  className="absolute -bottom-[3px] -left-[3.5px] h-1.5 w-1.5 rounded-full border border-[var(--border-strong)] bg-[var(--bg)] dark:border-white/35"
                />

                <h1 className="text-4xl font-extrabold tracking-tight text-[var(--text)] sm:text-5xl lg:text-[3.75rem] lg:leading-[1.04]">
                  {PROFILE.name}
                </h1>

                <p className="mt-4 text-lg font-medium tracking-tight text-[var(--text)] sm:text-xl">
                  {PROFILE.headline.split(' · ').map((part, idx) => (
                    <span key={part}>
                      {idx > 0 ? (
                        <span
                          aria-hidden="true"
                          className="mx-2 font-mono text-base text-[#ea580c] dark:text-[#fb923c]"
                        >
                          /
                        </span>
                      ) : null}
                      <span>{part}</span>
                    </span>
                  ))}
                </p>

                <p className="mt-5 max-w-xl text-base leading-relaxed text-[var(--text-muted)] sm:text-[17px]">
                  {PROFILE.intro}
                </p>

                {/* Two balanced buttons */}
                <div className="mt-8 flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/#projects"
                    className="group inline-flex items-center gap-2 rounded-lg bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[var(--accent-fg)] transition-colors duration-200 hover:bg-[var(--accent-hover)]"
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
                    className="inline-flex items-center gap-2 rounded-lg border border-[var(--text)]/80 bg-[var(--surface)] px-5 py-2.5 text-sm font-medium text-[var(--text)] transition-colors duration-200 hover:bg-[var(--surface-subtle)] dark:border-[var(--border-strong)]"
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

                <p className="mt-6 flex items-center gap-2.5 font-mono text-xs text-[var(--text-subtle)]">
                  <span aria-hidden="true" className="inline-flex shrink-0 items-center">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#ea580c] dark:bg-[#fb923c]" />
                    <span className="h-px w-3 bg-[#ea580c]/70 dark:bg-[#fb923c]/70" />
                  </span>
                  <span>{PROFILE.availability}</span>
                </p>
              </div>
            </div>

            {/* Right Column: Personal Portrait Cutout + Restrained Swiss Geometric Backdrop */}
            <div className="relative mx-auto w-full max-w-[390px] sm:max-w-[430px] lg:col-span-5 lg:max-w-none">
              <div className="relative mx-auto aspect-[460/430] w-full max-w-[460px]">
                {/* Restrained orange parallelogram + crisp 1px black geometric frame & registration marks */}
                <svg
                  viewBox="0 0 460 430"
                  fill="none"
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 h-full w-full select-none"
                >
                  {/* Solid restrained orange architectural parallelogram behind portrait */}
                  <polygon points="118,122 378,122 302,398 42,398" fill="#ea580c" />

                  {/* Offset fine 1px black structural parallelogram outline */}
                  <polyline
                    points="96,102 22,398 302,398"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    className="text-[var(--text)]/85 dark:text-white/40"
                  />
                  <polyline
                    points="272,62 392,62 346,214"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    className="text-[var(--text)]/85 dark:text-white/40"
                  />
                  {/* Short diagonal structural accent on lower-right */}
                  <line
                    x1="392"
                    y1="258"
                    x2="354"
                    y2="378"
                    stroke="currentColor"
                    strokeWidth="1.2"
                    className="text-[var(--text)]/85 dark:text-white/40"
                  />

                  {/* Minimal Swiss registration crosshairs (+) */}
                  <g
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="square"
                    className="text-[var(--text)]/85 dark:text-white/50"
                  >
                    <line x1="108" y1="88" x2="108" y2="102" />
                    <line x1="101" y1="95" x2="115" y2="95" />

                    <line x1="408" y1="234" x2="408" y2="248" />
                    <line x1="401" y1="241" x2="415" y2="241" />
                  </g>
                </svg>

                {/* Small supporting technical signature, clear of face on desktop and mobile */}
                <div
                  aria-label="Build. Secure. Innovate."
                  className="absolute top-[13%] right-0 z-20 rounded-md bg-[#111827] px-2.5 py-1 font-mono text-[10px] font-medium tracking-tight text-white shadow-sm sm:px-3 sm:py-1.5 sm:text-[11px] dark:border dark:border-white/15 dark:bg-[#141414]"
                >
                  <span>&lt; Build. </span>
                  <span className="text-[#fb923c]">Secure.</span>
                  <span> Innovate. /&gt;</span>
                </div>

                {/* Actual Personal Portrait Cutout (extracted from supplied photograph) */}
                <div className="relative z-10 flex h-full w-full items-end justify-center pr-8 pb-[7.4%] sm:pr-10">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/images/matlole-portrait.png"
                    alt="Portrait of Matlole Edward Rabopape"
                    width={472}
                    height={648}
                    decoding="async"
                    fetchPriority="high"
                    className="h-[95%] w-auto max-w-[82%] object-contain object-bottom"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Horizontal typographic stats row separated by 1px vertical dividers */}
          <dl className="mt-14 grid grid-cols-2 gap-y-8 border-t border-[var(--border)] pt-9 sm:grid-cols-4 sm:divide-x sm:divide-[var(--border)]">
            {PROFILE.heroStats.map((stat, idx) => (
              <div
                key={stat.label}
                className={idx === 0 ? 'pr-6' : idx === PROFILE.heroStats.length - 1 ? 'sm:pl-8' : 'pr-6 sm:px-8'}
              >
                <span className="block font-mono text-[10px] font-semibold tracking-wider text-[#ea580c] tabular-nums dark:text-[#fb923c]">
                  {String(idx + 1).padStart(2, '0')}
                </span>
                <dt className="mt-1.5 font-mono text-2xl font-bold tracking-tight text-[var(--text)] tabular-nums sm:text-3xl">
                  {stat.value.includes(' / ')
                    ? stat.value.split(' / ').map((part, pIdx) => (
                        <span key={pIdx}>
                          {pIdx > 0 ? (
                            <span
                              aria-hidden="true"
                              className="mx-1.5 font-normal text-[#ea580c] dark:text-[#fb923c]"
                            >
                              /
                            </span>
                          ) : null}
                          <span>{part}</span>
                        </span>
                      ))
                    : stat.value}
                </dt>
                <dd className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)]">{stat.label}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      {/* ================================================================
          SELECTED WORK: FLAGSHIP SHOWCASE + 3-COLUMN ALIGNED CARD GRID
          ================================================================ */}
      <ProjectsSection />

      {/* ================================================================
          VERIFIED TECH STACK: TRANSCRIPT & PROJECT FOUNDATION
          ================================================================ */}
      <TechStackSection />

      {/* ================================================================
          CORE COMPETENCIES: OPEN 3-COLUMN ARCHITECTURAL BLUEPRINT STRIP
          ================================================================ */}
      <CapabilitiesSection />

      {/* ================================================================
          EDUCATION & EXPERIENCE: SWISS ARCHITECTURAL DUAL-TRACK TIMELINE
          ================================================================ */}
      <section id="background" className="scroll-mt-24 border-t border-[var(--border)] py-20">
        <div className="mx-auto max-w-6xl px-6">
          <div className="max-w-2xl">
            <p className="flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.12em] text-[var(--text-subtle)] uppercase">
              <span aria-hidden="true" className="inline-flex items-center">
                <span className="h-1.5 w-1.5 rounded-full bg-[#ea580c] dark:bg-[#fb923c]" />
                <span className="h-px w-4 bg-[#ea580c]/70 dark:bg-[#fb923c]/70" />
              </span>
              <span>Background &amp; Track Record</span>
            </p>
            <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text)]">
              Education &amp; Experience
            </h2>
          </div>

          <div className="mt-12 space-y-12">
            {(
              [
                {
                  code: '01',
                  label: 'Education',
                  subtitle: 'Academic qualifications & honours progression',
                  entries: TIMELINE.filter((e) => e.kind === 'education'),
                },
                {
                  code: '02',
                  label: 'Experience',
                  subtitle: 'Operations, IT diagnostics & dispatch verification',
                  entries: TIMELINE.filter((e) => e.kind === 'experience'),
                },
              ] as const
            ).map((track) => (
              <div key={track.code}>
                {/* Track Blueprint Sub-Header */}
                <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1.5 pb-4">
                  <div className="flex items-center gap-2 font-mono text-xs font-semibold tracking-[0.12em] uppercase">
                    <span className="text-[#ea580c] tabular-nums dark:text-[#fb923c]">{track.code}</span>
                    <span aria-hidden="true" className="text-[var(--text-subtle)]/60">
                      /
                    </span>
                    <span className="text-[var(--text)]">{track.label}</span>
                  </div>
                  <p className="font-mono text-[11.5px] text-[var(--text-subtle)]">{track.subtitle}</p>
                </div>

                {/* Open Hairline-Ruled Timeline Entries (Zero Cards) */}
                <div className="border-y border-[var(--border)]">
                  {track.entries.map((entry, idx) => {
                    const isActive = Boolean(entry.statusBadge)
                    return (
                      <article
                        key={entry.id}
                        className={`relative grid gap-4 py-7 md:grid-cols-12 md:gap-0 ${
                          idx > 0 ? 'border-t border-[var(--border)]/80' : ''
                        }`}
                      >
                        {/* Left Rail: Period, Track Number & Status */}
                        <div className="min-w-0 md:col-span-4 md:pr-8 md:text-right">
                          <p className="font-mono text-xs font-semibold text-[var(--text)] tabular-nums">
                            {entry.period}
                          </p>
                          <div className="mt-1.5 flex flex-wrap items-center gap-2 font-mono text-[11px] uppercase md:justify-end">
                            <span className="text-[var(--text-subtle)] tabular-nums">
                              {track.code}.{String(idx + 1).padStart(2, '0')}
                            </span>
                            {entry.statusBadge ? (
                              <>
                                <span aria-hidden="true" className="text-[var(--text-subtle)]/60">
                                  /
                                </span>
                                <span className="font-medium text-[#ea580c] dark:text-[#fb923c]">
                                  {entry.statusBadge}
                                </span>
                              </>
                            ) : entry.roleTag ? (
                              <>
                                <span aria-hidden="true" className="text-[var(--text-subtle)]/60">
                                  /
                                </span>
                                <span className="text-[var(--text-muted)]">{entry.roleTag}</span>
                              </>
                            ) : null}
                          </div>
                        </div>

                        {/* Right Column: Precision Vertical Rail + Leader Node + Content */}
                        <div className="relative min-w-0 border-l border-[var(--border)] pl-6 md:col-span-8 md:pl-10">
                          {/* Architectural Node + Horizontal Leader Trace */}
                          <span
                            aria-hidden="true"
                            className="absolute top-[9px] -left-[4px] inline-flex items-center"
                          >
                            <span
                              className={`h-2 w-2 rounded-full ${
                                isActive
                                  ? 'bg-[#ea580c] dark:bg-[#fb923c]'
                                  : 'border border-[var(--text)]/70 bg-[var(--bg)]'
                              }`}
                            />
                            <span
                              className={`h-px w-3 md:w-5 ${
                                isActive
                                  ? 'bg-[#ea580c]/70 dark:bg-[#fb923c]/70'
                                  : 'bg-[var(--border-strong)]'
                              }`}
                            />
                          </span>

                          <h3 className="text-lg font-bold tracking-tight text-[var(--text)]">
                            {entry.title}
                          </h3>

                          {entry.organization || entry.location ? (
                            <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">
                              {entry.organization ? (
                                <span className="text-[var(--text)]">{entry.organization}</span>
                              ) : null}
                              {entry.organization && entry.location ? (
                                <span
                                  className="mx-2 font-mono text-xs text-[#ea580c]/70 dark:text-[#fb923c]/70"
                                  aria-hidden="true"
                                >
                                  /
                                </span>
                              ) : null}
                              {entry.location ? <span>{entry.location}</span> : null}
                            </p>
                          ) : null}

                          {entry.highlights.length > 0 ? (
                            <ul className="mt-3.5 space-y-2 text-sm text-[var(--text-muted)]">
                              {entry.highlights.map((item) => (
                                <li key={item} className="flex min-w-0 gap-3">
                                  <span
                                    className={`mt-2 h-1 w-1 shrink-0 rounded-full ${
                                      isActive
                                        ? 'bg-[#ea580c] dark:bg-[#fb923c]'
                                        : 'bg-[var(--text-subtle)]'
                                    }`}
                                    aria-hidden="true"
                                  />
                                  <span className="min-w-0 break-words leading-relaxed">{item}</span>
                                </li>
                              ))}
                            </ul>
                          ) : null}

                          {entry.focus && entry.focus.length > 0 ? (
                            <div className="mt-4 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10.5px] leading-relaxed text-[var(--text-subtle)]">
                              {entry.focus.map((item) => (
                                <span key={item} className="inline-flex items-baseline gap-1">
                                  <span
                                    aria-hidden="true"
                                    className="text-[#ea580c]/65 dark:text-[#fb923c]/65"
                                  >
                                    /
                                  </span>
                                  <span>{item}</span>
                                </span>
                              ))}
                            </div>
                          ) : null}
                        </div>
                      </article>
                    )
                  })}
                </div>
              </div>
            ))}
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
              <p className="flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.12em] text-[var(--text-subtle)] uppercase">
                <span aria-hidden="true" className="inline-flex items-center">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#ea580c] dark:bg-[#fb923c]" />
                  <span className="h-px w-4 bg-[#ea580c]/70 dark:bg-[#fb923c]/70" />
                </span>
                <span>Contact</span>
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
