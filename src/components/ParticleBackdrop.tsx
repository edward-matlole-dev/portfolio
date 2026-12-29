'use client'

import { useEffect, useRef } from 'react'
import { useTheme } from './ThemeProvider'

interface GridNode {
  gx: number
  gy: number
  ox: number
  oy: number
  scale: number
  bright: number
  pulseStart: number
  pulseDuration: number
  pulsePeak: number
}

const DESKTOP_SPACING = 28
const MOBILE_SPACING = 32
const BASE_RADIUS = 1.15
const CURSOR_RADIUS = 135
const CURSOR_RADIUS_SQ = CURSOR_RADIUS * CURSOR_RADIUS
const MAX_REPEL_PX = 3.5
const MAX_ACTIVE_PULSES = 5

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
    const finePointerQuery = window.matchMedia('(pointer: fine)')
    let prefersReducedMotion = motionQuery.matches
    let hasFinePointer = finePointerQuery.matches

    let width = window.innerWidth
    let height = window.innerHeight
    let dpr = Math.min(window.devicePixelRatio || 1, 2)
    let nodes: GridNode[] = []
    let cols = 0
    let rows = 0
    let rafId: number | null = null
    let resizeRafId: number | null = null
    let lastTime = 0
    let nextPulseAt = 0

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
    }

    const buildGrid = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      const spacing = width < 640 ? MOBILE_SPACING : DESKTOP_SPACING
      cols = Math.ceil(width / spacing) + 1
      rows = Math.ceil(height / spacing) + 1
      const offsetX = Math.floor((width - (cols - 1) * spacing) / 2)
      const offsetY = Math.floor((height - (rows - 1) * spacing) / 2)

      const rebuilt: GridNode[] = []
      for (let r = 0; r < rows; r++) {
        const gy = offsetY + r * spacing
        for (let c = 0; c < cols; c++) {
          const gx = offsetX + c * spacing
          rebuilt.push({
            gx,
            gy,
            ox: 0,
            oy: 0,
            scale: 0,
            bright: 0,
            pulseStart: 0,
            pulseDuration: 0,
            pulsePeak: 0,
          })
        }
      }
      nodes = rebuilt
    }

    const triggerAmbientPulse = (now: number) => {
      if (nodes.length === 0) return

      let activeCount = 0
      const activeIndices: number[] = []
      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        if (n.pulseDuration > 0 && now - n.pulseStart < n.pulseDuration) {
          activeCount++
          activeIndices.push(i)
        }
      }
      if (activeCount >= MAX_ACTIVE_PULSES) return

      const spawnCount = activeCount < 2 ? 2 : 1
      for (let s = 0; s < spawnCount && activeCount < MAX_ACTIVE_PULSES; s++) {
        for (let attempt = 0; attempt < 12; attempt++) {
          const idx = Math.floor(Math.random() * nodes.length)
          const candidate = nodes[idx]
          if (candidate.pulseDuration > 0 && now - candidate.pulseStart < candidate.pulseDuration) {
            continue
          }

          // Keep pulsing nodes well spaced apart across the viewport
          let tooClose = false
          for (const otherIdx of activeIndices) {
            const o = nodes[otherIdx]
            const dx = candidate.gx - o.gx
            const dy = candidate.gy - o.gy
            if (dx * dx + dy * dy < 160 * 160) {
              tooClose = true
              break
            }
          }
          if (tooClose) continue

          candidate.pulseStart = now
          candidate.pulseDuration = 2800 + Math.random() * 1400
          candidate.pulsePeak = 0.62 + Math.random() * 0.24
          activeIndices.push(idx)
          activeCount++
          break
        }
      }
    }

    const drawStaticGrid = () => {
      ctx.clearRect(0, 0, width, height)
      const isDark = themeRef.current === 'dark'
      const baseColor = isDark ? 'rgba(228, 228, 231, 0.16)' : 'rgba(17, 24, 39, 0.22)'
      const accentColor = isDark ? 'rgba(234, 88, 12, 0.58)' : 'rgba(234, 88, 12, 0.68)'

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]
        const col = i % cols
        const row = Math.floor(i / cols)
        const isStaggeredAccent =
          (col % 5 === 1 && row % 5 === 1) || (col % 5 === 3 && row % 5 === 4)

        ctx.beginPath()
        ctx.arc(n.gx, n.gy, BASE_RADIUS, 0, Math.PI * 2)
        ctx.fillStyle = isStaggeredAccent ? accentColor : baseColor
        ctx.fill()
      }
    }

    const drawAnimatedFrame = (now: number, step: number) => {
      ctx.clearRect(0, 0, width, height)
      const isDark = themeRef.current === 'dark'

      // Base neutral RGB & warm orange accent RGB
      const baseR = isDark ? 228 : 17
      const baseG = isDark ? 228 : 24
      const baseB = isDark ? 231 : 39
      const baseAlpha = isDark ? 0.16 : 0.22

      const accR = isDark ? 249 : 234
      const accG = isDark ? 115 : 88
      const accB = isDark ? 22 : 12

      const baseFill = `rgba(${baseR}, ${baseG}, ${baseB}, ${baseAlpha})`
      const springEase = Math.min(1, 0.14 * step)
      const pActive = hasFinePointer && pointer.active
      const px = pointer.x
      const py = pointer.y

      // Batch completely resting base dots in one path for locked 60fps performance
      ctx.beginPath()
      const activeDraws: { x: number; y: number; r: number; fill: string }[] = []

      for (let i = 0; i < nodes.length; i++) {
        const n = nodes[i]

        // 1. Evaluate ambient server-LED pulse
        let pulseLevel = 0
        if (n.pulseDuration > 0) {
          const age = now - n.pulseStart
          if (age >= n.pulseDuration) {
            n.pulseDuration = 0
          } else if (age >= 0) {
            const t = age / n.pulseDuration
            pulseLevel = Math.sin(Math.PI * t) * n.pulsePeak
          }
        }

        // 2. Evaluate localized desktop cursor spotlight & gentle radial shift
        let targetOx = 0
        let targetOy = 0
        let targetScale = 0
        let targetBright = 0

        if (pActive) {
          const dx = n.gx - px
          const dy = n.gy - py
          const distSq = dx * dx + dy * dy
          if (distSq < CURSOR_RADIUS_SQ) {
            const dist = Math.sqrt(distSq)
            const norm = 1 - dist / CURSOR_RADIUS
            // Smooth cubic falloff
            const influence = norm * norm * (3 - 2 * norm)
            targetBright = influence
            targetScale = influence * 0.55
            if (dist > 0.5) {
              const push = influence * MAX_REPEL_PX
              targetOx = (dx / dist) * push
              targetOy = (dy / dist) * push
            }
          }
        }

        const isDisplaced =
          Math.abs(n.ox) > 0.02 ||
          Math.abs(n.oy) > 0.02 ||
          n.scale > 0.01 ||
          n.bright > 0.01

        if (targetBright > 0 || isDisplaced) {
          n.ox += (targetOx - n.ox) * springEase
          n.oy += (targetOy - n.oy) * springEase
          n.scale += (targetScale - n.scale) * springEase
          n.bright += (targetBright - n.bright) * springEase

          if (targetBright === 0 && Math.abs(n.ox) <= 0.02 && Math.abs(n.oy) <= 0.02 && n.bright <= 0.01) {
            n.ox = 0
            n.oy = 0
            n.scale = 0
            n.bright = 0
          }
        }

        if (pulseLevel === 0 && n.ox === 0 && n.oy === 0 && n.scale === 0 && n.bright === 0) {
          ctx.moveTo(n.gx + BASE_RADIUS, n.gy)
          ctx.arc(n.gx, n.gy, BASE_RADIUS, 0, Math.PI * 2)
          continue
        }

        // Blend color from neutral grid dot toward warm orange on pulse (and subtle warm highlight near cursor)
        const orangeMix = Math.min(1, pulseLevel + n.bright * 0.25)
        const rCol = Math.round(baseR + (accR - baseR) * orangeMix)
        const gCol = Math.round(baseG + (accG - baseG) * orangeMix)
        const bCol = Math.round(baseB + (accB - baseB) * orangeMix)
        const alpha = Math.min(
          0.88,
          baseAlpha + pulseLevel * (isDark ? 0.56 : 0.62) + n.bright * (isDark ? 0.36 : 0.32),
        )
        const radius = BASE_RADIUS + n.scale + pulseLevel * 0.35

        activeDraws.push({
          x: n.gx + n.ox,
          y: n.gy + n.oy,
          r: radius,
          fill: `rgba(${rCol}, ${gCol}, ${bCol}, ${alpha.toFixed(3)})`,
        })
      }

      ctx.fillStyle = baseFill
      ctx.fill()

      for (let i = 0; i < activeDraws.length; i++) {
        const d = activeDraws[i]
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = d.fill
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

      if (now >= nextPulseAt) {
        triggerAmbientPulse(now)
        nextPulseAt = now + 1800 + Math.random() * 1400
      }

      drawAnimatedFrame(now, step)
      rafId = window.requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (prefersReducedMotion || document.hidden || rafId !== null) return
      lastTime = 0
      const now = performance.now()
      if (nextPulseAt === 0) {
        // Seed 2 calm ambient pulses immediately so the grid feels quietly alive on load
        triggerAmbientPulse(now)
        nextPulseAt = now + 2000
      }
      rafId = window.requestAnimationFrame(tick)
    }

    const renderCurrent = () => {
      if (prefersReducedMotion) {
        drawStaticGrid()
      } else {
        drawAnimatedFrame(performance.now(), 1)
      }
    }

    const handleResize = () => {
      if (resizeRafId !== null) return
      resizeRafId = window.requestAnimationFrame(() => {
        resizeRafId = null
        buildGrid()
        if (!prefersReducedMotion) {
          triggerAmbientPulse(performance.now())
        }
        renderCurrent()
      })
    }

    const handleMouseMove = (event: MouseEvent) => {
      if (!hasFinePointer) return
      pointer.x = event.clientX
      pointer.y = event.clientY
      pointer.active = true
    }

    const handleMouseLeave = () => {
      pointer.active = false
    }

    const handleVisibility = () => {
      if (document.hidden) {
        stopLoop()
      } else if (prefersReducedMotion) {
        drawStaticGrid()
      } else {
        startLoop()
      }
    }

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches
      if (prefersReducedMotion) {
        stopLoop()
        drawStaticGrid()
      } else {
        startLoop()
      }
    }

    const handlePointerChange = (event: MediaQueryListEvent) => {
      hasFinePointer = event.matches
      if (!hasFinePointer) {
        pointer.active = false
      }
    }

    drawRef.current = renderCurrent
    buildGrid()
    if (prefersReducedMotion) {
      drawStaticGrid()
    } else {
      startLoop()
    }

    window.addEventListener('resize', handleResize, { passive: true })
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    document.addEventListener('mouseleave', handleMouseLeave)
    window.addEventListener('blur', handleMouseLeave)
    document.addEventListener('visibilitychange', handleVisibility)
    motionQuery.addEventListener('change', handleMotionChange)
    finePointerQuery.addEventListener('change', handlePointerChange)

    return () => {
      drawRef.current = null
      stopLoop()
      if (resizeRafId !== null) {
        window.cancelAnimationFrame(resizeRafId)
      }
      window.removeEventListener('resize', handleResize)
      window.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseleave', handleMouseLeave)
      window.removeEventListener('blur', handleMouseLeave)
      document.removeEventListener('visibilitychange', handleVisibility)
      motionQuery.removeEventListener('change', handleMotionChange)
      finePointerQuery.removeEventListener('change', handlePointerChange)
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
