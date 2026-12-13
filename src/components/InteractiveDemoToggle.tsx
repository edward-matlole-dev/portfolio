'use client'

import { useState } from 'react'
import type { ProjectInteractiveDemo } from '@/data/projects'

export function InteractiveDemoToggle({ demo }: { demo: ProjectInteractiveDemo }) {
  const [open, setOpen] = useState(false)

  return (
    <section id="interactive-demo" aria-label={demo.title} className="scroll-mt-24">
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div className="max-w-2xl">
          <p className="font-mono text-xs font-medium tracking-wider text-[var(--text-subtle)] uppercase">
            Live Interactive Preview
          </p>
          <h2 className="mt-2 text-2xl font-bold tracking-tight text-[var(--text)]">{demo.title}</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--text-muted)]">{demo.subtitle}</p>
        </div>

        <div className="flex shrink-0 flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={() => setOpen((prev) => !prev)}
            aria-expanded={open}
            className="group inline-flex cursor-pointer items-center justify-center gap-2 rounded-lg bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[var(--accent-fg)] transition-colors duration-200 hover:bg-[var(--accent-hover)]"
          >
            <span>{open ? 'Hide Interactive Demo' : 'Open Interactive Demo'}</span>
            <span aria-hidden="true">{open ? '↑' : '↓'}</span>
          </button>

          <a
            href={demo.src}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-1.5 rounded-lg border border-[var(--border-strong)] bg-[var(--surface)] px-3.5 py-2.5 font-mono text-xs font-medium text-[var(--text)] transition-colors duration-200 hover:bg-[var(--surface-subtle)]"
          >
            <span>Full Screen ↗</span>
          </a>
        </div>
      </div>

      {/* Browser Frame Box, hidden until "Open Interactive Demo" is clicked */}
      {open ? (
        <div className="mt-6 overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)]">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--surface-subtle)] px-4 py-2.5">
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5" aria-hidden="true">
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
                <span className="h-2.5 w-2.5 rounded-full bg-[var(--border-strong)]" />
              </div>
              <div className="rounded border border-[var(--border)] bg-[var(--surface)] px-2.5 py-0.5 font-mono text-[11px] text-[var(--text-muted)]">
                {demo.urlLabel}
              </div>
            </div>
            <div className="flex items-center gap-3">
              {demo.badge ? (
                <span className="font-mono text-[11px] text-[var(--text-subtle)]">{demo.badge}</span>
              ) : null}
              <a
                href={demo.src}
                target="_blank"
                rel="noopener noreferrer"
                className="font-mono text-[11px] font-medium text-[var(--text)] transition-colors duration-200 hover:text-[var(--text-muted)]"
              >
                New Tab ↗
              </a>
            </div>
          </div>

          <div className="w-full bg-[#F3F6F8]">
            <iframe
              src={demo.src}
              title={demo.title}
              sandbox="allow-scripts"
              referrerPolicy="no-referrer"
              loading="lazy"
              className="block h-[640px] w-full border-0 sm:h-[740px] lg:h-[820px]"
            />
          </div>
        </div>
      ) : null}
    </section>
  )
}
