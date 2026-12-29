import { CREDENTIALS } from '@/data/credentials'

export function CredentialsSection() {
  return (
    <section id="credentials" className="scroll-mt-24 border-t border-[var(--border)] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-[var(--text-subtle)] uppercase">
            Qualifications &amp; Recognition
          </p>
          <h2 className="mt-2.5 text-3xl font-bold tracking-tight text-[var(--text)]">
            Credentials, Programmes &amp; Awards
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            Verified academic qualifications, completed industry programmes, digital badges, bursary recognition, and
            planned 2027 certification milestones.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {CREDENTIALS.map((cred) => {
            const isHighlighted =
              cred.variant === 'active' || cred.variant === 'provisional' || cred.variant === 'award'
            return (
              <article
                key={cred.id}
                className={`flex min-w-0 flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 ${
                  cred.featured ? 'md:col-span-2' : ''
                }`}
              >
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                    <span className="text-[var(--text-subtle)] uppercase">{cred.category}</span>
                    <span
                      className={`rounded border px-2 py-0.5 text-[10.5px] font-medium ${
                        isHighlighted
                          ? 'border-[#ea580c]/40 bg-[var(--surface-subtle)] text-[#ea580c] dark:text-[#fb923c]'
                          : 'border-[var(--border)] bg-[var(--surface-subtle)] text-[var(--text-muted)]'
                      }`}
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
                          className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[var(--text-subtle)]"
                        />
                        <span className="min-w-0 break-words">{line}</span>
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
  )
}
