'use client'

import Image from 'next/image'
import { useCallback, useEffect, useState } from 'react'
import type { ProjectScreenshot } from '@/data/projects'

export function ScreenshotGallery({ screenshots }: { screenshots: readonly ProjectScreenshot[] }) {
  const [activeIndex, setActiveIndex] = useState<number | null>(null)

  const navigableIndices = screenshots
    .map((shot, idx) => (shot.src ? idx : -1))
    .filter((idx) => idx !== -1)

  const closeModal = useCallback(() => setActiveIndex(null), [])

  const showPrev = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null || navigableIndices.length <= 1) return current
      const pos = navigableIndices.indexOf(current)
      if (pos === -1) return current
      return navigableIndices[(pos - 1 + navigableIndices.length) % navigableIndices.length]
    })
  }, [navigableIndices])

  const showNext = useCallback(() => {
    setActiveIndex((current) => {
      if (current === null || navigableIndices.length <= 1) return current
      const pos = navigableIndices.indexOf(current)
      if (pos === -1) return current
      return navigableIndices[(pos + 1) % navigableIndices.length]
    })
  }, [navigableIndices])

  useEffect(() => {
    if (activeIndex === null) return

    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        closeModal()
      } else if (event.key === 'ArrowLeft') {
        showPrev()
      } else if (event.key === 'ArrowRight') {
        showNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [activeIndex, closeModal, showPrev, showNext])

  const activeShot = activeIndex !== null ? screenshots[activeIndex] : null

  return (
    <>
      <div className="mt-6 grid gap-5 md:grid-cols-2">
        {screenshots.map((shot, idx) => (
          <figure
            key={shot.title}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[var(--border)] bg-[var(--surface)] transition-colors duration-200 hover:border-[var(--border-strong)]"
          >
            {shot.src ? (
              <button
                type="button"
                onClick={() => setActiveIndex(idx)}
                aria-label={`Inspect ${shot.title}`}
                className="relative aspect-[16/10] w-full cursor-pointer overflow-hidden border-b border-[var(--border)] bg-[var(--surface-subtle)] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[var(--accent)]"
              >
                <Image
                  src={shot.src}
                  alt={`${shot.title} (${shot.placeholderTag})`}
                  width={1440}
                  height={900}
                  unoptimized
                  className="h-full w-full object-contain"
                />
                <span className="pointer-events-none absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-md border border-white/15 bg-neutral-950/85 px-2.5 py-1 font-mono text-[10.5px] font-medium text-white backdrop-blur-xs">
                  <svg className="h-3 w-3" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.1" aria-hidden="true">
                    <path d="M15 3h6v6M9 21H3v-6M21 3l-7 7M3 21l7-7" />
                  </svg>
                  Inspect
                </span>
              </button>
            ) : null}

            <figcaption className="flex flex-1 flex-col p-5">
              <div className="flex items-center justify-between gap-2">
                <span className="font-mono text-[11px] font-medium text-[var(--text-subtle)]">
                  {shot.placeholderTag}
                </span>
                {shot.src ? (
                  <button
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    className="cursor-pointer font-mono text-[11px] font-medium text-[var(--text-subtle)] transition-colors duration-200 hover:text-[var(--text)]"
                  >
                    Expand ↗
                  </button>
                ) : null}
              </div>
              <h3 className="mt-2 text-base font-bold tracking-tight text-[var(--text)]">{shot.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--text-muted)]">{shot.caption}</p>
            </figcaption>
          </figure>
        ))}
      </div>

      {/* Accessible Lightbox Modal */}
      {activeShot && activeShot.src ? (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="lightbox-title"
          className="fixed inset-0 z-[100] flex items-center justify-center bg-zinc-950/85 p-4 backdrop-blur-sm sm:p-6"
          onClick={closeModal}
        >
          <div
            className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden rounded-xl border border-white/12 bg-[#111113] text-zinc-100 shadow-2xl"
            onClick={(event) => event.stopPropagation()}
          >
            {/* Header bar */}
            <div className="flex items-center justify-between gap-3 border-b border-white/10 px-4 py-3 sm:px-6">
              <div className="min-w-0">
                <p className="truncate font-mono text-[11px] font-medium text-neutral-400">
                  {activeShot.placeholderTag}
                </p>
                <h3 id="lightbox-title" className="truncate text-sm font-bold text-white sm:text-base">
                  {activeShot.title}
                </h3>
              </div>

              <div className="flex shrink-0 items-center gap-2">
                {navigableIndices.length > 1 ? (
                  <>
                    <button
                      type="button"
                      onClick={showPrev}
                      aria-label="Previous visual"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/12 bg-zinc-900 text-zinc-200 transition-colors duration-200 hover:border-white/30 hover:text-white"
                    >
                      ←
                    </button>
                    <span className="font-mono text-xs text-zinc-400 tabular-nums">
                      {navigableIndices.indexOf(activeIndex!) + 1} / {navigableIndices.length}
                    </span>
                    <button
                      type="button"
                      onClick={showNext}
                      aria-label="Next visual"
                      className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-white/12 bg-zinc-900 text-zinc-200 transition-colors duration-200 hover:border-white/30 hover:text-white"
                    >
                      →
                    </button>
                  </>
                ) : null}

                <a
                  href={activeShot.src}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hidden rounded-md border border-white/12 bg-zinc-900 px-2.5 py-1.5 font-mono text-[11px] font-medium text-zinc-200 transition-colors duration-200 hover:border-white/30 hover:text-white sm:inline-flex"
                >
                  Open Raw ↗
                </a>

                <button
                  type="button"
                  onClick={closeModal}
                  aria-label="Close preview modal"
                  className="inline-flex h-8 w-8 cursor-pointer items-center justify-center rounded-md border border-white/15 bg-neutral-900 text-neutral-200 transition-colors duration-200 hover:border-white/40 hover:text-white"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Image viewport */}
            <div className="flex-1 overflow-auto bg-[#09090b] p-3 sm:p-5">
              <Image
                src={activeShot.src}
                alt={activeShot.title}
                width={1440}
                height={900}
                unoptimized
                className="mx-auto h-auto max-h-[68vh] w-full rounded-lg border border-white/10 object-contain"
              />
            </div>

            {/* Caption footer */}
            <div className="border-t border-white/10 px-4 py-3 text-xs leading-relaxed text-zinc-300 sm:px-6 sm:text-sm">
              {activeShot.caption}
            </div>
          </div>
        </div>
      ) : null}
    </>
  )
}
