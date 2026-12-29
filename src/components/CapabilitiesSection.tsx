import Link from 'next/link'
import { COMPETENCIES } from '@/data/profile'

function CapabilitySchematic({ id }: { id: string }) {
  const strokeMuted = 'text-[var(--text)]/22 dark:text-white/20'
  const strokeMid = 'text-[var(--text)]/45 dark:text-white/40'
  const accent = 'text-[#ea580c] dark:text-[#fb923c]'

  if (id === 'systems-networking') {
    return (
      <svg
        viewBox="0 0 280 56"
        fill="none"
        aria-hidden="true"
        className="h-14 w-full select-none"
      >
        {/* Subtle drafting baseline */}
        <line x1="0" y1="28" x2="280" y2="28" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 4" className={strokeMuted} />

        {/* Left Audit Node */}
        <rect x="4" y="18" width="44" height="20" rx="2" stroke="currentColor" strokeWidth="1" className={strokeMid} />
        <circle cx="14" cy="28" r="2" fill="currentColor" className={strokeMid} />
        <line x1="21" y1="28" x2="40" y2="28" stroke="currentColor" strokeWidth="1" className={strokeMuted} />

        {/* Signal into firewall */}
        <line x1="48" y1="28" x2="112" y2="28" stroke="currentColor" strokeWidth="1.25" className={accent} />
        <circle cx="80" cy="28" r="2" fill="currentColor" className={accent} />

        {/* Center pfSense Firewall Gate */}
        <line x1="120" y1="6" x2="120" y2="50" stroke="currentColor" strokeWidth="1.5" className={accent} />
        <rect x="112" y="16" width="16" height="24" rx="2" stroke="currentColor" strokeWidth="1.25" fill="var(--bg)" className={accent} />
        <line x1="116" y1="24" x2="124" y2="24" stroke="currentColor" strokeWidth="1" className={accent} />
        <line x1="116" y1="32" x2="124" y2="32" stroke="currentColor" strokeWidth="1" className={accent} />

        {/* Orthogonal branches to segmented target zones */}
        <path d="M128 28 H172 V14 H216" stroke="currentColor" strokeWidth="1" className={strokeMid} />
        <path d="M172 28 V42 H216" stroke="currentColor" strokeWidth="1" className={strokeMid} />
        <circle cx="172" cy="28" r="2" fill="currentColor" className={strokeMid} />

        {/* Target Nodes */}
        <rect x="216" y="6" width="58" height="16" rx="2" stroke="currentColor" strokeWidth="1" className={strokeMid} />
        <line x1="226" y1="14" x2="264" y2="14" stroke="currentColor" strokeWidth="1" className={strokeMuted} />

        <rect x="216" y="34" width="58" height="16" rx="2" stroke="currentColor" strokeWidth="1" className={strokeMid} />
        <line x1="226" y1="42" x2="256" y2="42" stroke="currentColor" strokeWidth="1" className={strokeMuted} />
      </svg>
    )
  }

  if (id === 'security-database') {
    return (
      <svg
        viewBox="0 0 280 56"
        fill="none"
        aria-hidden="true"
        className="h-14 w-full select-none"
      >
        {/* Incoming query lines (top blocked, middle verified, bottom blocked) */}
        <line x1="4" y1="14" x2="96" y2="14" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" className={strokeMuted} />
        <path d="M92 10 L100 18 M100 10 L92 18" stroke="currentColor" strokeWidth="1" className={strokeMid} />

        <line x1="4" y1="28" x2="178" y2="28" stroke="currentColor" strokeWidth="1.25" className={accent} />
        <circle cx="52" cy="28" r="2" fill="currentColor" className={accent} />

        <line x1="4" y1="42" x2="96" y2="42" stroke="currentColor" strokeWidth="1" strokeDasharray="3 3" className={strokeMuted} />
        <path d="M92 38 L100 46 M100 38 L92 46" stroke="currentColor" strokeWidth="1" className={strokeMid} />

        {/* Vertical RLS Enforcement Policy Wall */}
        <line x1="124" y1="4" x2="124" y2="52" stroke="currentColor" strokeWidth="1.5" className={accent} />
        <path
          d="M124 17 L135 21.5 V29 C135 34.2 130.4 38.2 124 40 C117.6 38.2 113 34.2 113 29 V21.5 L124 17 Z"
          fill="var(--bg)"
          stroke="currentColor"
          strokeWidth="1.25"
          className={accent}
        />
        <circle cx="124" cy="28" r="1.75" fill="currentColor" className={accent} />

        {/* Protected PostgreSQL Scoped Table Rows */}
        <rect x="178" y="8" width="96" height="10" rx="1.5" stroke="currentColor" strokeWidth="1" className={strokeMuted} />
        <rect x="178" y="23" width="96" height="10" rx="1.5" stroke="currentColor" strokeWidth="1.2" className={strokeMid} />
        <circle cx="187" cy="28" r="2" fill="currentColor" className={accent} />
        <line x1="195" y1="28" x2="262" y2="28" stroke="currentColor" strokeWidth="1" className={strokeMid} />
        <rect x="178" y="38" width="96" height="10" rx="1.5" stroke="currentColor" strokeWidth="1" className={strokeMuted} />
      </svg>
    )
  }

  return (
    <svg
      viewBox="0 0 280 56"
      fill="none"
      aria-hidden="true"
      className="h-14 w-full select-none"
    >
      {/* Local Encrypted Vault */}
      <rect x="4" y="10" width="66" height="36" rx="2" stroke="currentColor" strokeWidth="1" className={strokeMid} />
      <line x1="14" y1="20" x2="58" y2="20" stroke="currentColor" strokeWidth="1" className={strokeMuted} />
      <line x1="14" y1="28" x2="50" y2="28" stroke="currentColor" strokeWidth="1.2" className={accent} />
      <line x1="14" y1="36" x2="44" y2="36" stroke="currentColor" strokeWidth="1" className={strokeMuted} />

      {/* FIFO Queue Packets Across Outage Gap */}
      <line x1="70" y1="28" x2="108" y2="28" stroke="currentColor" strokeWidth="1.2" className={strokeMid} />
      <line x1="108" y1="28" x2="176" y2="28" stroke="currentColor" strokeWidth="1.25" strokeDasharray="4 4" className={accent} />
      <rect x="116" y="23" width="10" height="10" rx="1.5" fill="var(--bg)" stroke="currentColor" strokeWidth="1.2" className={accent} />
      <rect x="136" y="23" width="10" height="10" rx="1.5" fill="var(--bg)" stroke="currentColor" strokeWidth="1.2" className={accent} />
      <rect x="156" y="23" width="10" height="10" rx="1.5" fill="var(--bg)" stroke="currentColor" strokeWidth="1.2" className={accent} />
      <path d="M176 28 H206 M201 23.5 L206.5 28 L201 32.5" stroke="currentColor" strokeWidth="1.25" className={accent} />

      {/* Reconciled Cloud / API State */}
      <circle cx="242" cy="28" r="18" stroke="currentColor" strokeWidth="1" className={strokeMid} />
      <circle cx="242" cy="28" r="10" stroke="currentColor" strokeWidth="1" strokeDasharray="2 3" className={strokeMuted} />
      <circle cx="242" cy="28" r="2.5" fill="currentColor" className={accent} />
    </svg>
  )
}

export function CapabilitiesSection() {
  return (
    <section id="competencies" className="scroll-mt-24 border-t border-[var(--border)] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-[var(--text-subtle)] uppercase">
            Engineering Capabilities
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text)]">
            Systems, Security &amp; Software Depth
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Practical experience spanning workstation hardware diagnostics, segmented virtual networks, hardened
            relational databases, and applications built to keep working offline.
          </p>
        </div>

        {/* Open 3-Column Architectural Blueprint Strip, Zero Cards */}
        <div className="mt-12 grid grid-cols-1 divide-y divide-[var(--border)] border-y border-[var(--border)] lg:grid-cols-3 lg:divide-x lg:divide-y-0">
          {COMPETENCIES.map((pillar, idx) => (
            <article
              key={pillar.id}
              className="flex min-w-0 flex-col justify-between py-8 lg:px-8 lg:first:pl-0 lg:last:pr-0"
            >
              <div className="min-w-0">
                {/* Minimalist 1px Architectural Schematic */}
                <div className="mb-6">
                  <CapabilitySchematic id={pillar.id} />
                </div>

                {/* Index + Headline Proof */}
                <div className="flex items-baseline justify-between gap-3 font-mono text-xs">
                  <span className="font-semibold tracking-wider text-[#ea580c] tabular-nums dark:text-[#fb923c]">
                    0{idx + 1}
                  </span>
                  <span className="truncate font-semibold text-[var(--text)] tabular-nums">
                    {pillar.proofMetric}
                  </span>
                </div>

                <h3 className="mt-3 text-lg font-bold tracking-tight text-[var(--text)]">
                  {pillar.title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">
                  {pillar.summary}
                </p>

                <ul className="mt-5 space-y-2.5 text-[13px] leading-relaxed text-[var(--text-muted)]">
                  {pillar.highlights.map((item) => (
                    <li key={item.lead} className="flex min-w-0 gap-2.5">
                      <span
                        className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-[#ea580c] dark:bg-[#fb923c]"
                        aria-hidden="true"
                      />
                      <span className="min-w-0 break-words">
                        <strong className="font-semibold text-[var(--text)]">{item.lead}</strong>{' '}
                        {item.text}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 border-t border-[var(--border)]/80 pt-4">
                {/* Architectural Evidence Trace Footer */}
                <div className="flex min-w-0 items-start gap-2.5 font-mono text-[11.5px]">
                  <span className="mt-[2px] flex shrink-0 items-center gap-1.5 text-[10px] font-semibold tracking-[0.12em] text-[var(--text-subtle)] uppercase">
                    <span>Proof</span>
                    <span aria-hidden="true" className="inline-flex items-center">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#ea580c] dark:bg-[#fb923c]" />
                      <span className="h-px w-3 bg-[#ea580c]/70 dark:bg-[#fb923c]/70" />
                    </span>
                  </span>

                  <div className="flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-1">
                    {pillar.verifiedIn.map((link) => (
                      <Link
                        key={link.href}
                        href={link.href}
                        className="group inline-flex items-baseline gap-1 font-medium text-[var(--text)] transition-colors duration-150 hover:text-[#ea580c] dark:hover:text-[#fb923c]"
                      >
                        <span className="underline decoration-[var(--border-strong)] underline-offset-4 transition-colors duration-150 group-hover:decoration-[#ea580c] dark:group-hover:decoration-[#fb923c]">
                          {link.label}
                        </span>
                        <span
                          aria-hidden="true"
                          className="text-[10px] text-[#ea580c] transition-transform duration-150 group-hover:translate-x-0.5 dark:text-[#fb923c]"
                        >
                          ↗
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Slash-Indexed Technical Spec Row (Zero Pills) */}
                <div className="mt-3 flex flex-wrap gap-x-3 gap-y-1 font-mono text-[10.5px] leading-relaxed text-[var(--text-subtle)]">
                  {pillar.tools.map((tool) => (
                    <span key={tool} className="inline-flex items-baseline gap-1">
                      <span aria-hidden="true" className="text-[#ea580c]/65 dark:text-[#fb923c]/65">
                        /
                      </span>
                      <span>{tool}</span>
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
