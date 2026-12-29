import { CREDENTIALS } from '@/data/credentials'

function CredentialGlyph({ id }: { id: string }) {
  const shared = {
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.65,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
    className: 'h-4 w-4 shrink-0 text-[var(--text)]',
    'aria-hidden': true as const,
  }

  switch (id) {
    case 'buhler-bursary':
      return (
        <svg {...shared}>
          <circle cx="12" cy="9" r="5" />
          <path d="M9 13.5 7.5 21l4.5-2.25L16.5 21 15 13.5" className="text-[#ea580c] dark:text-[#fb923c]" />
        </svg>
      )
    case 'fnb-app-academy':
      return (
        <svg {...shared}>
          <path d="m8 9-3.5 3L8 15" />
          <path d="m16 9 3.5 3L16 15" />
          <path d="m13.5 6.5-3 11" className="text-[#ea580c] dark:text-[#fb923c]" />
        </svg>
      )
    case 'aws-academy-data-engineering':
      return (
        <svg {...shared}>
          <path d="M7.5 17.5h9.5a3.75 3.75 0 0 0 .75-7.42A5.25 5.25 0 0 0 7.2 8.2 3.5 3.5 0 0 0 7.5 17.5Z" />
          <path d="M9 13.5h6" className="text-[#ea580c] dark:text-[#fb923c]" />
        </svg>
      )
    case 'cisco-data-science-python':
      return (
        <svg {...shared}>
          <path d="M4 13v3M8 10v6M12 7v9M16 10v6M20 13v3" />
          <path d="M12 7v9" className="text-[#ea580c] dark:text-[#fb923c]" />
        </svg>
      )
    default:
      return (
        <svg {...shared}>
          <path d="M12 3 5 6v5.5c0 4.5 3 8.1 7 9.5 4-1.4 7-5 7-9.5V6l-7-3Z" />
          <path d="m9.25 12 2 2 3.75-4" className="text-[#ea580c] dark:text-[#fb923c]" />
        </svg>
      )
  }
}

export function CredentialsSection() {
  return (
    <section id="credentials" className="scroll-mt-24 border-t border-[var(--border)] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="flex items-center gap-2.5 font-mono text-xs font-medium tracking-[0.12em] text-[var(--text-subtle)] uppercase">
            <span aria-hidden="true" className="inline-flex items-center">
              <span className="h-1.5 w-1.5 rounded-full bg-[#ea580c] dark:bg-[#fb923c]" />
              <span className="h-px w-4 bg-[#ea580c]/70 dark:bg-[#fb923c]/70" />
            </span>
            <span>Recognition &amp; Certifications</span>
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text)]">
            Programmes, Badges &amp; Awards
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Industry programmes, bursary recognition, verified digital badges, and active certification preparation
            complementing the degree timeline above.
          </p>
        </div>

        <div className="mt-10 divide-y divide-[var(--border)] border-y border-[var(--border)]">
          {CREDENTIALS.map((cred, idx) => {
            const isActive = cred.variant === 'active'
            return (
              <article
                key={cred.id}
                className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                {/* Left Column: Index + Category + Minimalist Status Trace */}
                <div className="min-w-0 md:col-span-3">
                  <p className="flex items-baseline gap-1.5 font-mono text-[11px] font-semibold tracking-wider uppercase">
                    <span className="text-[#ea580c] tabular-nums dark:text-[#fb923c]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <span aria-hidden="true" className="text-[var(--text-subtle)]/60">
                      /
                    </span>
                    <span className="text-[var(--text-subtle)]">{cred.category}</span>
                  </p>

                  <p className="mt-2 flex items-center gap-2 font-mono text-xs font-medium">
                    <span aria-hidden="true" className="inline-flex items-center">
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          isActive
                            ? 'bg-[#ea580c] dark:bg-[#fb923c]'
                            : 'border border-[var(--text)]/70 bg-[var(--bg)]'
                        }`}
                      />
                      <span
                        className={`h-px w-3 ${
                          isActive
                            ? 'bg-[#ea580c]/70 dark:bg-[#fb923c]/70'
                            : 'bg-[var(--border-strong)]'
                        }`}
                      />
                    </span>
                    <span
                      className={
                        isActive ? 'text-[#ea580c] dark:text-[#fb923c]' : 'text-[var(--text)]'
                      }
                    >
                      {cred.status}
                    </span>
                  </p>
                </div>

                {/* Middle Column: Minimal Glyph + Title + Issuer + Summary */}
                <div className="min-w-0 md:col-span-6">
                  <div className="flex min-w-0 items-center gap-2.5">
                    <CredentialGlyph id={cred.id} />
                    <h3 className="min-w-0 break-words text-base font-bold tracking-tight text-[var(--text)] sm:text-[17px]">
                      {cred.title}
                    </h3>
                  </div>

                  <p className="mt-1.5 text-sm font-medium text-[var(--text-muted)]">
                    {cred.issuer.split(' · ').map((part, pIdx) => (
                      <span key={part}>
                        {pIdx > 0 ? (
                          <span
                            aria-hidden="true"
                            className="mx-1.5 font-mono text-xs text-[#ea580c]/70 dark:text-[#fb923c]/70"
                          >
                            /
                          </span>
                        ) : null}
                        <span className={pIdx === 0 ? 'text-[var(--text)]/90' : ''}>{part}</span>
                      </span>
                    ))}
                  </p>

                  <p className="mt-2 break-words text-sm leading-relaxed text-[var(--text-muted)]">
                    {cred.summary}
                  </p>
                </div>

                {/* Right Column: Slash-Indexed Verification / Date Metadata */}
                <div className="min-w-0 md:col-span-3 md:text-right">
                  <p className="inline-flex items-baseline gap-1 font-mono text-xs font-medium text-[var(--text-subtle)] tabular-nums">
                    <span aria-hidden="true" className="text-[#ea580c]/65 dark:text-[#fb923c]/65">
                      /
                    </span>
                    <span>{cred.meta}</span>
                  </p>
                </div>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
