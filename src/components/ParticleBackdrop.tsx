'use client'

import { useEffect, useRef } from 'react'
import { useTheme } from './ThemeProvider'

interface Particle {
  x: number
  y: number
  vx: number
  vy: number
  radius: number
  alpha: number
  isAccent: boolean
}

const ACCENT_RATIO = 0.12
const WRAP_MARGIN = 4

function computeParticleCount(width: number, height: number): number {
  const scaled = Math.round((width * height) / 18000)
  return Math.max(28, Math.min(85, scaled))
}

function createParticle(width: number, height: number): Particle {
  const angle = Math.random() * Math.PI * 2
  const speed = 0.12 + Math.random() * 0.24
  const isAccent = Math.random() < ACCENT_RATIO

  return {
    x: Math.random() * width,
    y: Math.random() * height,
    vx: Math.cos(angle) * speed,
    vy: Math.sin(angle) * speed,
    radius: isAccent ? 1.15 + Math.random() * 0.6 : 1.0 + Math.random() * 0.75,
    alpha: isAccent ? 0.34 + Math.random() * 0.24 : 0.12 + Math.random() * 0.16,
    isAccent,
  }
}

export function ParticleBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null)
  const drawRef = useRef<(() => void) | null>(null)
  const { theme } = useTheme()
  const themeRef = useRef(theme)

  useEffect(() => {
    themeRef.current = theme
    drawRef.current?.()
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)')
    let prefersReducedMotion = motionQuery.matches
    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let particles: Particle[] = []
    let rafId: number | null = null
    let resizeRafId: number | null = null
    let lastTime = 0

    const syncCanvasSize = () => {
      const prevWidth = width || 1
      const prevHeight = height || 1
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const targetCount = computeParticleCount(width, height)

      if (particles.length === 0) {
        particles = Array.from({ length: targetCount }, () => createParticle(width, height))
      } else {
        const scaleX = width / prevWidth
        const scaleY = height / prevHeight
        for (const p of particles) {
          p.x *= scaleX
          p.y *= scaleY
        }
        while (particles.length < targetCount) {
          particles.push(createParticle(width, height))
        }
        if (particles.length > targetCount) {
          particles.length = targetCount
        }
      }
    }

    const drawFrame = () => {
      ctx.clearRect(0, 0, width, height)
      const isDark = themeRef.current === 'dark'

      for (const p of particles) {
        ctx.beginPath()
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2)
        if (p.isAccent) {
          const accentAlpha = isDark ? p.alpha : Math.min(0.68, p.alpha + 0.12)
          ctx.fillStyle = isDark
            ? `rgba(251, 146, 60, ${accentAlpha})`
            : `rgba(234, 88, 12, ${accentAlpha})`
        } else {
          const neutralAlpha = isDark ? p.alpha : Math.min(0.32, p.alpha + 0.04)
          ctx.fillStyle = isDark
            ? `rgba(228, 228, 231, ${neutralAlpha})`
            : `rgba(17, 24, 39, ${neutralAlpha})`
        }
        ctx.fill()
      }
    }

    const stopLoop = () => {
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId)
        rafId = null
      }
    }

    const tick = (now: number) => {
      if (prefersReducedMotion || document.hidden) {
        rafId = null
        return
      }

      const elapsed = lastTime ? Math.min(now - lastTime, 50) : 16.67
      const step = elapsed / 16.67
      lastTime = now

      for (const p of particles) {
        p.x += p.vx * step
        p.y += p.vy * step

        if (p.x < -WRAP_MARGIN) p.x = width + WRAP_MARGIN
        else if (p.x > width + WRAP_MARGIN) p.x = -WRAP_MARGIN

        if (p.y < -WRAP_MARGIN) p.y = height + WRAP_MARGIN
        else if (p.y > height + WRAP_MARGIN) p.y = -WRAP_MARGIN
      }

      drawFrame()
      rafId = window.requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (prefersReducedMotion || document.hidden || rafId !== null) return
      lastTime = 0
      rafId = window.requestAnimationFrame(tick)
    }

    const handleResize = () => {
      if (resizeRafId !== null) return
      resizeRafId = window.requestAnimationFrame(() => {
        resizeRafId = null
        syncCanvasSize()
        drawFrame()
      })
    }

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop()
      } else if (prefersReducedMotion) {
        drawFrame()
      } else {
        startLoop()
      }
    }

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches
      if (prefersReducedMotion) {
        stopLoop()
        drawFrame()
      } else {
        startLoop()
      }
    }

    drawRef.current = drawFrame
    syncCanvasSize()
    drawFrame()
    if (!prefersReducedMotion) {
      startLoop()
    }

    window.addEventListener('resize', handleResize, { passive: true })
    document.addEventListener('visibilitychange', handleVisibility)
    motionQuery.addEventListener('change', handleMotionChange)

    return () => {
      drawRef.current = null
      stopLoop()
      if (resizeRafId !== null) {
        window.cancelAnimationFrame(resizeRafId)
      }
      window.removeEventListener('resize', handleResize)
      document.removeEventListener('visibilitychange', handleVisibility)
      motionQuery.removeEventListener('change', handleMotionChange)
    }
  }, [])

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 h-full w-full"
    />
  )
}
