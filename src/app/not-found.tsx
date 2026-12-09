import Link from 'next/link'

export default function NotFound() {
  return (
    <main className="mx-auto flex max-w-3xl flex-col items-center justify-center px-5 py-32 text-center">
      <p className="font-mono text-xs font-medium tracking-wider text-[var(--accent-text)] uppercase">404</p>
      <h1 className="mt-2.5 text-3xl font-extrabold tracking-tight text-[var(--text)]">Page Not Found</h1>
      <p className="mt-3 text-sm text-[var(--text-muted)]">
        The requested portfolio page or project case study does not exist.
      </p>
      <Link
        href="/"
        className="group mt-7 inline-flex items-center gap-2 rounded-lg bg-[var(--text)] px-5 py-2.5 text-sm font-semibold text-[var(--bg)] transition-colors duration-200 hover:bg-[var(--accent)] hover:text-white"
      >
        <span>Back to Portfolio Home</span>
        <span aria-hidden="true" className="inline-block transition-transform duration-200 group-hover:translate-x-0.5">
          →
        </span>
      </Link>
    </main>
  )
}
