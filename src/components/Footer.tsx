import Link from 'next/link'
import { PROFILE } from '@/data/profile'

export function Footer() {
  return (
    <footer className="border-t border-[var(--border)] bg-[var(--surface)]">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-4 py-8 text-sm text-[var(--text-muted)] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div>
          <p className="font-semibold text-[var(--text)]">{PROFILE.name}</p>
          <p className="mt-0.5 text-xs">
            {PROFILE.headline} · {PROFILE.location}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-4 text-xs font-medium">
          <a href={`mailto:${PROFILE.email}`} className="transition-colors hover:text-[var(--accent)]">
            Email
          </a>
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--accent)]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="transition-colors hover:text-[var(--accent)]"
          >
            LinkedIn
          </a>
          <a
            href={PROFILE.cvUrl}
            download={PROFILE.cvFilename}
            className="transition-colors hover:text-[var(--accent)]"
          >
            CV (PDF)
          </a>
          <Link href="/projects/sa-health-plus/" className="transition-colors hover:text-[var(--accent)]">
            SA Health+
          </Link>
        </div>
      </div>
    </footer>
  )
}
