import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center justify-center px-4 py-28 text-center">
      <p className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--accent-text)]">404</p>
      <h1 className="mt-2 text-3xl font-extrabold text-[var(--text)]">Page Not Found</h1>
      <p className="mt-3 text-sm text-[var(--text-muted)]">
        The requested portfolio page or project case study does not exist.
      </p>
      <Link
        href="/"
        className="mt-6 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-[var(--accent-hover)]"
      >
        Back to Portfolio Home
      </Link>
    </main>
  )
}
