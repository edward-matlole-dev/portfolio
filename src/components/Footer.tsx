import Link from 'next/link'
import { PROFILE } from '@/data/profile'

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--bg)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-5 py-10 text-xs text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-display text-sm font-semibold text-[var(--text)]">{PROFILE.name}</p>
          <p className="mt-1 font-mono text-[11px] text-[var(--text-subtle)]">
            {PROFILE.headline} · {PROFILE.location}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-[11.5px]">
          <a href={`mailto:${PROFILE.email}`} className="transition-colors duration-200 hover:text-[var(--text)]">
            Email
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200 hover:text-[var(--text)]"
          >
            GitHub ↗
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors duration-200 hover:text-[var(--text)]"
          >
            LinkedIn ↗
          </a>
          <a
            href={PROFILE.cvUrl}
            download={PROFILE.cvFilename}
            className="transition-colors duration-200 hover:text-[var(--text)]"
          >
            CV (PDF)
          </a>
          <Link href="/projects/sa-health-plus/" className="transition-colors duration-200 hover:text-[var(--text)]">
            SA Health+
          </Link>
        </div>
      </div>
    </footer>
  )
}
