'use client'

import { useRef } from 'react'

export function HeroPortraitCard() {
  const cardRef = useRef<HTMLDivElement | null>(null)

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (!window.matchMedia('(pointer: fine)').matches) return

    const rect = el.getBoundingClientRect()
    const nx = (event.clientX - rect.left) / rect.width - 0.5
    const ny = (event.clientY - rect.top) / rect.height - 0.5
    const rotateY = nx * 7
    const rotateX = -ny * 6

    el.style.transform = `perspective(950px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg)`
  }

  const handleMouseLeave = () => {
    const el = cardRef.current
    if (!el) return
    el.style.transform = 'perspective(950px) rotateX(0deg) rotateY(0deg)'
  }

  return (
    <div className="mx-auto w-full max-w-[360px] sm:max-w-[390px] lg:ml-auto lg:max-w-[400px]">
      <div
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="group relative overflow-hidden rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)]/92 shadow-[0_20px_50px_-24px_rgba(0,0,0,0.55)] backdrop-blur-sm transition-transform duration-300 ease-out will-change-transform dark:border-white/12 dark:bg-[#111113]/92"
      >
        {/* Subtle Corner Architectural Registration Ticks */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 left-2.5 z-30 h-2.5 w-2.5 border-t border-l border-[var(--text)]/35 transition-colors duration-300 group-hover:border-[#ea580c]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2.5 right-2.5 z-30 h-2.5 w-2.5 border-t border-r border-[var(--text)]/35 transition-colors duration-300 group-hover:border-[#ea580c]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute bottom-2.5 left-2.5 z-30 h-2.5 w-2.5 border-b border-l border-[var(--text)]/35 transition-colors duration-300 group-hover:border-[#ea580c]"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute right-2.5 bottom-2.5 z-30 h-2.5 w-2.5 border-r border-b border-[var(--text)]/35 transition-colors duration-300 group-hover:border-[#ea580c]"
        />

        {/* Top Corner Metadata Header */}
        <div className="relative z-20 flex items-center justify-between border-b border-[var(--border)] px-5 py-3 font-mono text-[10px] tracking-[0.14em] text-[var(--text-subtle)] uppercase">
          <span>00 // PORTRAIT</span>
          <span className="inline-flex items-center gap-1.5 text-[var(--text-muted)]">
            <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-[#ea580c]" />
            <span>JHB, ZA</span>
          </span>
        </div>

        {/* Portrait Stage with Restrained Orange Geometric Plane */}
        <div className="relative aspect-[4/4.55] w-full overflow-hidden bg-[var(--surface-subtle)] dark:bg-[#0d0d0f]">
          <svg
            viewBox="0 0 400 455"
            fill="none"
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 h-full w-full select-none"
          >
            {/* Subtle structural hairline rules */}
            <line
              x1="36"
              y1="0"
              x2="36"
              y2="455"
              stroke="currentColor"
              strokeWidth="0.75"
              className="text-[var(--border)]"
            />
            <line
              x1="364"
              y1="0"
              x2="364"
              y2="455"
              stroke="currentColor"
              strokeWidth="0.75"
              className="text-[var(--border)]"
            />
            <line
              x1="0"
              y1="118"
              x2="400"
              y2="118"
              stroke="currentColor"
              strokeWidth="0.75"
              className="text-[var(--border)]"
            />

            {/* Restrained warm orange architectural parallelogram behind portrait */}
            <polygon
              points="96,118 338,118 274,455 32,455"
              fill="#ea580c"
              className="transition-transform duration-500 ease-out group-hover:translate-x-1"
            />

            {/* Fine offset black/white structural outline */}
            <polyline
              points="76,94 18,430 274,430"
              stroke="currentColor"
              strokeWidth="1"
              className="text-[var(--text)]/55 dark:text-white/30"
            />
          </svg>

          {/* Actual Personal Portrait Cutout */}
          <div className="relative z-10 flex h-full w-full items-end justify-center px-5 pt-6">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/matlole-portrait.png"
              alt="Portrait of Matlole Edward Rabopape"
              width={472}
              height={648}
              decoding="async"
              fetchPriority="high"
              className="h-[94%] w-auto max-w-[90%] object-contain object-bottom transition-transform duration-500 ease-out group-hover:-translate-y-1 group-hover:scale-[1.02]"
            />
          </div>
        </div>

        {/* Bottom Metadata Footer */}
        <div className="relative z-20 flex items-center justify-between gap-2 border-t border-[var(--border)] px-5 py-3 font-mono text-[10.5px]">
          <span className="text-[var(--text)]">
            &lt; Build. <span className="text-[#ea580c] dark:text-[#fb923c]">Secure.</span> Innovate. /&gt;
          </span>
          <span className="text-[10px] tracking-wider text-[var(--text-subtle)] uppercase">BSc IT · NQF 7</span>
        </div>
      </div>
    </div>
  )
}
