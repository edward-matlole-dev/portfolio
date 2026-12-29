import { CREDENTIALS } from '@/data/credentials'

export function CredentialsSection() {
  return (
    <section id="credentials" className="scroll-mt-24 border-t border-[var(--border)] py-20">
      <div className="mx-auto max-w-6xl px-6">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-[0.12em] text-[var(--text-subtle)] uppercase">
            Recognition &amp; Certifications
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
          {CREDENTIALS.map((cred) => {
            const isActive = cred.variant === 'active'
            return (
              <article
                key={cred.id}
                className="grid gap-3 py-6 md:grid-cols-12 md:items-baseline md:gap-8"
              >
                <div className="min-w-0 md:col-span-3">
                  <p className="font-mono text-[11px] font-medium tracking-wider text-[var(--text-subtle)] uppercase">
                    {cred.category}
                  </p>
                  <p
                    className={`mt-1 font-mono text-xs font-semibold ${
                      isActive ? 'text-[#ea580c] dark:text-[#fb923c]' : 'text-[var(--text)]'
                    }`}
                  >
                    {cred.status}
                  </p>
                </div>

                <div className="min-w-0 md:col-span-6">
                  <h3 className="break-words text-base font-bold tracking-tight text-[var(--text)] sm:text-[17px]">
                    {cred.title}
                  </h3>
                  <p className="mt-1 text-sm font-medium text-[var(--text-muted)]">{cred.issuer}</p>
                  <p className="mt-2 break-words text-sm leading-relaxed text-[var(--text-muted)]">
                    {cred.summary}
                  </p>
                </div>

                <div className="min-w-0 md:col-span-3 md:text-right">
                  <p className="font-mono text-xs font-medium text-[var(--text-subtle)] tabular-nums">
                    {cred.meta}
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
