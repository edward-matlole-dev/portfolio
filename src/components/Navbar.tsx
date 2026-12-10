'use client'

import Link from 'next/link'
import { useState } from 'react'
import { PROFILE } from '@/data/profile'
import { useTheme } from './ThemeProvider'

const NAV_LINKS = [
  { label: 'Work', href: '/#projects' },
  { label: 'Capabilities', href: '/#competencies' },
  { label: 'Background', href: '/#background' },
  { label: 'Contact', href: '/#contact' },
] as const

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--text)]/80 bg-[var(--bg)]/92 backdrop-blur-md dark:border-white/20">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <div className="flex items-center gap-5">
          <Link
            href="/"
            className="group flex items-center gap-3 text-sm font-semibold tracking-tight text-[var(--text)]"
            onClick={() => setMenuOpen(false)}
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-md border border-[var(--border-strong)] bg-[var(--surface-subtle)] font-mono text-xs font-bold text-[var(--text)] transition-colors duration-200 group-hover:border-[var(--text)]">
              MR
            </span>
            <span className="flex flex-col leading-tight">
              <span className="font-display font-bold">{PROFILE.shortName}</span>
              <span className="font-mono text-[10.5px] font-normal text-[var(--text-subtle)]">
                Systems · Security
              </span>
            </span>
          </Link>
          <span
            aria-hidden="true"
            className="hidden h-7 w-px bg-[var(--text)]/75 md:block dark:bg-white/25"
          />
        </div>

        {/* Desktop navigation */}
        <nav aria-label="Primary navigation" className="hidden items-center gap-2 md:flex">
          {NAV_LINKS.map((item, idx) => (
            <Link
              key={item.href}
              href={item.href}
              className={`relative rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors duration-200 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)] ${
                idx === 0 ? 'text-[var(--text)]' : 'text-[var(--text-muted)]'
              }`}
            >
              <span>{item.label}</span>
              {idx === 0 ? (
                <span
                  aria-hidden="true"
                  className="absolute right-3 bottom-0.5 left-3 h-[1.5px] bg-[#ea580c]"
                />
              ) : null}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-3">
          <span
            aria-hidden="true"
            className="hidden h-7 w-px bg-[var(--text)]/75 md:block dark:bg-white/25"
          />
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text-muted)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:text-[var(--text)]"
          >
            {theme === 'dark' ? (
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <circle cx="12" cy="12" r="4" />
                <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
              </svg>
            ) : (
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
                <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
              </svg>
            )}
          </button>

          <Link
            href="/projects/sa-health-plus/"
            className="group hidden items-center gap-1.5 rounded-md bg-[var(--accent)] px-3.5 py-1.5 font-mono text-[11.5px] font-medium text-[var(--accent-fg)] transition-colors duration-200 hover:bg-[var(--accent-hover)] sm:inline-flex"
          >
            <span>SA Health+</span>
            <span
              aria-hidden="true"
              className="inline-block text-[#ea580c] transition-transform duration-200 group-hover:translate-x-0.5"
            >
              →
            </span>
          </Link>

          <button
            type="button"
            className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] md:hidden"
            aria-label="Toggle navigation menu"
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((o) => !o)}
          >
            <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" aria-hidden="true">
              {menuOpen ? (
                <path d="M18 6 6 18M6 6l12 12" />
              ) : (
                <path d="M4 6h16M4 12h16M4 18h16" />
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen ? (
        <nav
          aria-label="Mobile navigation"
          className="border-t border-[var(--border)] bg-[var(--surface)] px-6 py-3 md:hidden"
        >
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="rounded-md px-3 py-2 text-sm font-medium text-[var(--text-muted)] transition-colors duration-200 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/projects/sa-health-plus/"
              onClick={() => setMenuOpen(false)}
              className="mt-2 rounded-md bg-[var(--accent)] px-3 py-2 text-center font-mono text-xs font-semibold text-[var(--accent-fg)]"
            >
              Explore SA Health+ Case Study →
            </Link>
          </div>
        </nav>
      ) : null}
    </header>
  )
}
