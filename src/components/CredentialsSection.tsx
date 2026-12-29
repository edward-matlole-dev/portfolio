import { CREDENTIALS, type CredentialStatusVariant } from '@/data/credentials'

function statusBadgeStyle(variant: CredentialStatusVariant): string {
  switch (variant) {
    case 'completed':
      return 'border-emerald-500/30 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
    case 'active':
    case 'provisional':
    case 'award':
      return 'border-[#ea580c]/35 bg-[#ea580c]/10 text-[#c2410c] dark:text-[#fb923c]'
    case 'planned':
      return 'border-[var(--border-strong)] bg-[var(--surface-subtle)] text-[var(--text-subtle)] dark:border-white/15'
  }
}

export function CredentialsSection() {
  return (
    <section id="credentials" className="scroll-mt-24 border-t border-[var(--border)] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[#ea580c] uppercase dark:text-[#fb923c]">
            06 // CREDENTIALS &amp; QUALIFICATIONS
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text)]">
            Education, Certifications &amp; Awards
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Verified academic standing, completed industry programmes, digital badges, bursary recognition, and planned
            2027 certification milestones.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
          {CREDENTIALS.map((cred) => (
            <article
              key={cred.id}
              className={`flex min-w-0 flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)]/92 p-6 backdrop-blur-sm transition-colors duration-200 hover:border-[var(--border-strong)] dark:border-white/10 dark:bg-[#111113]/92 ${
                cred.featured ? 'md:col-span-2' : ''
              }`}
            >
              <div className="min-w-0">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="font-mono text-[10.5px] font-medium tracking-wider text-[var(--text-subtle)] uppercase">
                    {cred.category}
                  </span>
                  <span
                    className={`rounded-full border px-2.5 py-0.5 font-mono text-[10.5px] font-semibold ${statusBadgeStyle(
                      cred.variant,
                    )}`}
                  >
                    {cred.status}
                  </span>
                </div>

                <h3 className="mt-3 break-words text-base font-bold tracking-tight text-[var(--text)] sm:text-lg">
                  {cred.title}
                </h3>

                <p className="mt-1.5 text-xs font-medium text-[var(--text-muted)] sm:text-sm">{cred.issuer}</p>

                <p className="mt-2 font-mono text-[11px] font-medium text-[var(--text)]">{cred.meta}</p>

                <ul className="mt-4 space-y-2 text-xs leading-relaxed text-[var(--text-muted)] sm:text-sm">
                  {cred.details.map((line) => (
                    <li key={line} className="flex gap-2.5">
                      <span
                        aria-hidden="true"
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#ea580c]/80"
                      />
                      <span className="min-w-0 break-words">{line}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
