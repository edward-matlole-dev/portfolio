'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { PROFILE } from '@/data/profile'
import { useTheme } from './ThemeProvider'

const NAV_LINKS = [
  { label: 'Work', href: '/#projects', sectionId: 'projects' },
  { label: 'Capabilities', href: '/#competencies', sectionId: 'competencies' },
  { label: 'Background', href: '/#background', sectionId: 'background' },
  { label: 'Contact', href: '/#contact', sectionId: 'contact' },
] as const

type NavSectionId = (typeof NAV_LINKS)[number]['sectionId']

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState<NavSectionId>('projects')
  const [hoveredId, setHoveredId] = useState<NavSectionId | null>(null)
  const linkRefs = useRef<Partial<Record<NavSectionId, HTMLAnchorElement | null>>>({})
  const indicatorRef = useRef<HTMLSpanElement | null>(null)
  const hasPositionedRef = useRef(false)

  const currentId: NavSectionId = hoveredId ?? activeId

  // Position instantly on first paint, then smoothly glide the orange underline across nav options
  useEffect(() => {
    const syncIndicator = () => {
      const el = linkRefs.current[currentId]
      const bar = indicatorRef.current
      if (!el || !bar) return
      const inset = 12 // matches px-3 horizontal link padding
      if (!hasPositionedRef.current) {
        bar.style.transition = 'none'
      } else {
        bar.style.transition =
          'left 220ms cubic-bezier(0.22, 1, 0.36, 1), width 220ms cubic-bezier(0.22, 1, 0.36, 1)'
      }
      bar.style.left = `${el.offsetLeft + inset}px`
      bar.style.width = `${Math.max(0, el.offsetWidth - inset * 2)}px`
      if (!hasPositionedRef.current) {
        hasPositionedRef.current = true
      }
    }

    syncIndicator()
    window.addEventListener('resize', syncIndicator)
    return () => window.removeEventListener('resize', syncIndicator)
  }, [currentId])

  // Track the visible section on scroll & URL hash changes so the line moves across options naturally
  useEffect(() => {
    const syncFromScroll = () => {
      const scrollY = window.scrollY
      const viewportBottom = scrollY + window.innerHeight
      const docHeight = document.documentElement.scrollHeight

      // If near the very bottom of the page, highlight Contact
      if (docHeight > window.innerHeight && viewportBottom >= docHeight - 60) {
        setActiveId('contact')
        return
      }

      const threshold = scrollY + 140
      let matched: NavSectionId = 'projects'
      for (const item of NAV_LINKS) {
        const section = document.getElementById(item.sectionId)
        if (section && section.offsetTop <= threshold) {
          matched = item.sectionId
        }
      }
      setActiveId(matched)
    }

    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, '')
      const found = NAV_LINKS.find((item) => item.sectionId === hash)
      if (found) {
        setActiveId(found.sectionId)
        return true
      }
      return false
    }

    if (!syncFromHash()) {
      syncFromScroll()
    }
    window.addEventListener('scroll', syncFromScroll, { passive: true })
    window.addEventListener('hashchange', syncFromHash)
    return () => {
      window.removeEventListener('scroll', syncFromScroll)
      window.removeEventListener('hashchange', syncFromHash)
    }
  }, [])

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

        {/* Desktop navigation with sliding orange active/hover indicator */}
        <nav
          aria-label="Primary navigation"
          className="relative hidden items-center gap-2 md:flex"
          onMouseLeave={() => setHoveredId(null)}
        >
          {NAV_LINKS.map((item) => {
            const isHighlighted = currentId === item.sectionId
            return (
              <Link
                key={item.href}
                href={item.href}
                ref={(node) => {
                  linkRefs.current[item.sectionId] = node
                }}
                onMouseEnter={() => setHoveredId(item.sectionId)}
                onFocus={() => setHoveredId(item.sectionId)}
                onBlur={() => setHoveredId(null)}
                onClick={() => setActiveId(item.sectionId)}
                className={`relative rounded-md px-3 py-1.5 text-[13px] font-medium transition-colors duration-200 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)] ${
                  isHighlighted ? 'text-[var(--text)]' : 'text-[var(--text-muted)]'
                }`}
              >
                <span>{item.label}</span>
              </Link>
            )
          })}
          <span
            ref={indicatorRef}
            aria-hidden="true"
            style={{ left: 12, width: 32 }}
            className="pointer-events-none absolute bottom-0.5 h-[1.5px] bg-[#ea580c]"
          />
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
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.sectionId
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => {
                    setActiveId(item.sectionId)
                    setMenuOpen(false)
                  }}
                  className={`flex items-center justify-between rounded-md px-3 py-2 text-sm font-medium transition-colors duration-200 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)] ${
                    isActive ? 'text-[var(--text)]' : 'text-[var(--text-muted)]'
                  }`}
                >
                  <span>{item.label}</span>
                  {isActive ? (
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#ea580c]" />
                  ) : null}
                </Link>
              )
            })}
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
