'use client'

import Link from 'next/link'
import { useEffect, useRef, useState } from 'react'
import { PROFILE } from '@/data/profile'
import { useTheme } from './ThemeProvider'

const NAV_LINKS = [
  { label: 'Work', href: '/#projects', sectionId: 'projects' },
  { label: 'Tech Stack', href: '/#tech-stack', sectionId: 'tech-stack' },
  { label: 'Capabilities', href: '/#competencies', sectionId: 'competencies' },
  { label: 'Background', href: '/#background', sectionId: 'background' },
  { label: 'Credentials', href: '/#credentials', sectionId: 'credentials' },
] as const

type NavSectionId = (typeof NAV_LINKS)[number]['sectionId'] | 'contact'

export function Navbar() {
  const { theme, toggleTheme } = useTheme()
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeId, setActiveId] = useState<NavSectionId>('projects')
  const [hoveredId, setHoveredId] = useState<NavSectionId | null>(null)
  const linkRefs = useRef<Partial<Record<NavSectionId, HTMLAnchorElement | null>>>({})
  const indicatorRef = useRef<HTMLSpanElement | null>(null)
  const hasPositionedRef = useRef(false)

  const highlightedId: NavSectionId = hoveredId ?? activeId

  useEffect(() => {
    const syncIndicator = () => {
      const bar = indicatorRef.current
      if (!bar) return
      const el = linkRefs.current[highlightedId]
      if (!el) {
        bar.style.opacity = '0'
        return
      }
      if (!hasPositionedRef.current) {
        bar.style.transition = 'none'
      } else {
        bar.style.transition =
          'left 220ms cubic-bezier(0.22, 1, 0.36, 1), width 220ms cubic-bezier(0.22, 1, 0.36, 1), opacity 180ms ease'
      }
      bar.style.left = `${el.offsetLeft}px`
      bar.style.width = `${el.offsetWidth}px`
      bar.style.opacity = '1'
      if (!hasPositionedRef.current) {
        hasPositionedRef.current = true
      }
    }

    syncIndicator()
    window.addEventListener('resize', syncIndicator)
    return () => window.removeEventListener('resize', syncIndicator)
  }, [highlightedId])

  useEffect(() => {
    const allIds: NavSectionId[] = [
      'projects',
      'tech-stack',
      'competencies',
      'background',
      'credentials',
      'contact',
    ]

    const syncFromScroll = () => {
      const scrollY = window.scrollY
      const viewportBottom = scrollY + window.innerHeight
      const docHeight = document.documentElement.scrollHeight

      if (docHeight > window.innerHeight && viewportBottom >= docHeight - 64) {
        setActiveId('contact')
        return
      }

      const threshold = scrollY + 150
      let matched: NavSectionId = 'projects'
      for (const id of allIds) {
        const el = document.getElementById(id)
        if (el && el.offsetTop <= threshold) {
          matched = id
        }
      }
      setActiveId(matched)
    }

    const syncFromHash = () => {
      const hash = window.location.hash.replace(/^#/, '') as NavSectionId
      if (allIds.includes(hash)) {
        setActiveId(hash)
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
    <header className="pointer-events-none sticky top-3 z-50 w-full px-4 sm:top-4 sm:px-6">
      <div className="pointer-events-auto mx-auto max-w-4xl">
        <div className="flex h-13 items-center justify-between gap-2 rounded-full border border-[var(--border-strong)]/80 bg-[var(--surface)]/82 px-2.5 shadow-[0_8px_28px_-8px_rgba(15,23,42,0.14)] backdrop-blur-xl sm:px-3 dark:border-white/12 dark:bg-[#111113]/82 dark:shadow-[0_12px_36px_-10px_rgba(0,0,0,0.7)]">
          {/* Brand Monogram Pill */}
          <Link
            href="/"
            onClick={() => setMenuOpen(false)}
            className="group flex shrink-0 items-center gap-2.5 rounded-full py-1 pr-2.5 pl-1 transition-colors duration-200 hover:bg-[var(--surface-subtle)]"
          >
            <span className="flex h-8 w-8 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--surface-subtle)] font-mono text-[11px] font-bold tracking-tight text-[var(--text)] transition-colors duration-200 group-hover:border-[#ea580c] dark:border-white/15 dark:bg-white/[0.06]">
              MR
            </span>
            <span className="hidden flex-col leading-none sm:flex">
              <span className="font-display text-xs font-bold tracking-tight text-[var(--text)]">
                {PROFILE.shortName}
              </span>
              <span className="mt-0.5 font-mono text-[9.5px] tracking-wider text-[var(--text-subtle)] uppercase">
                JHB · ZA
              </span>
            </span>
          </Link>

          {/* Centered Desktop Pill Links with Gliding Highlight */}
          <nav
            aria-label="Primary navigation"
            className="relative hidden items-center gap-0.5 md:flex"
            onMouseLeave={() => setHoveredId(null)}
          >
            <span
              ref={indicatorRef}
              aria-hidden="true"
              style={{ left: 0, width: 0, opacity: 0 }}
              className="pointer-events-none absolute top-0 bottom-0 rounded-full border border-[var(--border)] bg-[var(--surface-subtle)] dark:border-white/10 dark:bg-white/[0.07]"
            />
            {NAV_LINKS.map((item) => {
              const isActive = activeId === item.sectionId
              const isHighlighted = highlightedId === item.sectionId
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
                  className={`relative z-10 inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-[12.5px] font-medium whitespace-nowrap transition-colors duration-200 ${
                    isHighlighted ? 'text-[var(--text)]' : 'text-[var(--text-muted)] hover:text-[var(--text)]'
                  }`}
                >
                  {isActive ? (
                    <span
                      aria-hidden="true"
                      className="h-1.5 w-1.5 rounded-full bg-[#ea580c] dark:bg-[#fb923c]"
                    />
                  ) : null}
                  <span>{item.label}</span>
                </Link>
              )
            })}
          </nav>

          {/* Right Controls: Theme Toggle, Contact Pill CTA & Mobile Drawer Trigger */}
          <div className="flex shrink-0 items-center gap-1.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-subtle)]/80 text-[var(--text-muted)] transition-colors duration-200 hover:border-[var(--border-strong)] hover:text-[var(--text)] dark:border-white/12 dark:bg-white/[0.04]"
            >
              {theme === 'dark' ? (
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="4" />
                  <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
                </svg>
              ) : (
                <svg
                  className="h-3.5 w-3.5"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  aria-hidden="true"
                >
                  <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
                </svg>
              )}
            </button>

            <Link
              href="/#contact"
              onClick={() => {
                setActiveId('contact')
                setMenuOpen(false)
              }}
              className={`group hidden items-center gap-1.5 rounded-full px-3.5 py-1.5 font-mono text-[11.5px] font-semibold whitespace-nowrap transition-colors duration-200 sm:inline-flex ${
                activeId === 'contact'
                  ? 'bg-[#ea580c] text-white'
                  : 'bg-[var(--accent)] text-[var(--accent-fg)] hover:bg-[var(--accent-hover)]'
              }`}
            >
              <span>Contact</span>
              <span
                aria-hidden="true"
                className={`inline-block transition-transform duration-200 group-hover:translate-x-0.5 ${
                  activeId === 'contact' ? 'text-white' : 'text-[#ea580c]'
                }`}
              >
                →
              </span>
            </Link>

            <button
              type="button"
              className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-full border border-[var(--border)] bg-[var(--surface-subtle)]/80 text-[var(--text)] md:hidden dark:border-white/12 dark:bg-white/[0.04]"
              aria-label="Toggle navigation menu"
              aria-expanded={menuOpen}
              onClick={() => setMenuOpen((o) => !o)}
            >
              <svg
                className="h-4 w-4"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.9"
                aria-hidden="true"
              >
                {menuOpen ? (
                  <path d="M18 6 6 18M6 6l12 12" />
                ) : (
                  <path d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>

        {/* Floating Mobile Glass Drawer */}
        {menuOpen ? (
          <nav
            aria-label="Mobile navigation"
            className="mt-2 rounded-2xl border border-[var(--border-strong)]/80 bg-[var(--surface)]/95 p-2.5 shadow-xl backdrop-blur-xl md:hidden dark:border-white/12 dark:bg-[#111113]/95"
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
                    className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-sm font-medium transition-colors duration-200 hover:bg-[var(--surface-subtle)] hover:text-[var(--text)] ${
                      isActive
                        ? 'bg-[var(--surface-subtle)] text-[var(--text)] dark:bg-white/[0.06]'
                        : 'text-[var(--text-muted)]'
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
                href="/#contact"
                onClick={() => {
                  setActiveId('contact')
                  setMenuOpen(false)
                }}
                className="mt-1.5 inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--accent)] px-4 py-2.5 font-mono text-xs font-semibold text-[var(--accent-fg)]"
              >
                <span>Contact</span>
                <span aria-hidden="true" className="text-[#ea580c]">
                  →
                </span>
              </Link>
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  )
}
