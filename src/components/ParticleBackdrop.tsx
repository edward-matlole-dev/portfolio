'use client'

import { useEffect, useRef } from 'react'
import { useTheme } from './ThemeProvider'

interface GridPoint {
  x: number
  y: number
}

interface SignalTrace {
  col: number
  row: number
  dirX: number
  dirY: number
  progress: number
  speed: number // grid cells per second
  history: GridPoint[]
  maxHistory: number
}

const DESKTOP_SPACING = 28
const MOBILE_SPACING = 32
const MAJOR_STEP = 5
const BASE_DOT_RADIUS = 1.05
const CROSSHAIR_ARM = 3.5
const SPOTLIGHT_RADIUS = 150
const SPOTLIGHT_RADIUS_SQ = SPOTLIGHT_RADIUS * SPOTLIGHT_RADIUS

const DIRS: readonly [number, number][] = [
  [1, 0],
  [-1, 0],
  [0, 1],
  [0, -1],
]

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
    let spacing = DESKTOP_SPACING
    let cols = 0
    let rows = 0
    let offsetX = 0
    let offsetY = 0
    let traces: SignalTrace[] = []
    let rafId: number | null = null
    let resizeRafId: number | null = null
    let lastTime = 0

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      strength: 0,
    }

    const gridToPx = (col: number, row: number): GridPoint => ({
      x: offsetX + col * spacing,
      y: offsetY + row * spacing,
    })

    const spawnTrace = (): SignalTrace => {
      const col = Math.floor(Math.random() * Math.max(1, cols))
      const row = Math.floor(Math.random() * Math.max(1, rows))
      const [dirX, dirY] = DIRS[Math.floor(Math.random() * DIRS.length)]
      const startPt = gridToPx(col, row)
      return {
        col,
        row,
        dirX,
        dirY,
        progress: 0,
        speed: 2.0 + Math.random() * 1.1, // calm 56 to 88 px/s
        history: [startPt],
        maxHistory: 7 + Math.floor(Math.random() * 3),
      }
    }

    const buildGrid = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      spacing = width < 640 ? MOBILE_SPACING : DESKTOP_SPACING
      cols = Math.ceil(width / spacing) + 1
      rows = Math.ceil(height / spacing) + 1
      offsetX = Math.floor((width - (cols - 1) * spacing) / 2)
      offsetY = Math.floor((height - (rows - 1) * spacing) / 2)

      const traceCount = width < 768 ? 2 : 3
      traces = Array.from({ length: traceCount }, () => spawnTrace())
    }

    const advanceTraces = (dtSec: number) => {
      for (let i = 0; i < traces.length; i++) {
        const tr = traces[i]
        tr.progress += tr.speed * dtSec

        while (tr.progress >= 1) {
          tr.progress -= 1
          tr.col += tr.dirX
          tr.row += tr.dirY

          // Respawn cleanly on another edge/intersection if trace drifts past bounds
          if (tr.col < -1 || tr.col > cols || tr.row < -1 || tr.row > rows) {
            traces[i] = spawnTrace()
            break
          }

          const pt = gridToPx(tr.col, tr.row)
          tr.history.push(pt)
          if (tr.history.length > tr.maxHistory) {
            tr.history.shift()
          }

          // Strict 90-degree orthogonal turn at ~34% of intersections (never 180-degree backtrack)
          if (Math.random() < 0.34) {
            const perp: [number, number][] =
              tr.dirX !== 0
                ? [
                    [0, 1],
                    [0, -1],
                  ]
                : [
                    [1, 0],
                    [-1, 0],
                  ]
            const [nx, ny] = perp[Math.random() < 0.5 ? 0 : 1]
            tr.dirX = nx
            tr.dirY = ny
          }
        }
      }
    }

    const drawGridAndTraces = (includeAnimation: boolean) => {
      ctx.clearRect(0, 0, width, height)
      const isDark = themeRef.current === 'dark'

      const baseR = isDark ? 228 : 17
      const baseG = isDark ? 228 : 24
      const baseB = isDark ? 231 : 39
      const baseDotAlpha = isDark ? 0.14 : 0.19
      const baseCrossAlpha = isDark ? 0.18 : 0.22

      const accR = isDark ? 249 : 234
      const accG = isDark ? 115 : 88
      const accB = isDark ? 22 : 12

      const spotActive = includeAnimation && hasFinePointer && pointer.strength > 0.01
      const px = pointer.x
      const py = pointer.y
      const pStrength = pointer.strength

      // 1. Batched architectural dot grid & major "+" crosshairs
      ctx.beginPath()
      const litDots: { x: number; y: number; r: number; fill: string }[] = []
      const litCrosses: { x: number; y: number; stroke: string }[] = []

      for (let r = 0; r < rows; r++) {
        const gy = offsetY + r * spacing
        const isMajorRow = r % MAJOR_STEP === 0
        for (let c = 0; c < cols; c++) {
          const gx = offsetX + c * spacing
          const isMajor = isMajorRow && c % MAJOR_STEP === 0

          let influence = 0
          if (spotActive) {
            const dx = gx - px
            const dy = gy - py
            const distSq = dx * dx + dy * dy
            if (distSq < SPOTLIGHT_RADIUS_SQ) {
              const norm = 1 - Math.sqrt(distSq) / SPOTLIGHT_RADIUS
              influence = norm * norm * (3 - 2 * norm) * pStrength
            }
          }

          if (isMajor) {
            if (influence > 0.02) {
              const mix = influence * 0.65
              const cr = Math.round(baseR + (accR - baseR) * mix)
              const cg = Math.round(baseG + (accG - baseG) * mix)
              const cb = Math.round(baseB + (accB - baseB) * mix)
              const ca = Math.min(0.75, baseCrossAlpha + influence * 0.45)
              litCrosses.push({ x: gx, y: gy, stroke: `rgba(${cr}, ${cg}, ${cb}, ${ca.toFixed(3)})` })
            }
            continue
          }

          if (influence > 0.02) {
            const mix = influence * 0.35
            const cr = Math.round(baseR + (accR - baseR) * mix)
            const cg = Math.round(baseG + (accG - baseG) * mix)
            const cb = Math.round(baseB + (accB - baseB) * mix)
            const ca = Math.min(0.65, baseDotAlpha + influence * 0.38)
            litDots.push({
              x: gx,
              y: gy,
              r: BASE_DOT_RADIUS + influence * 0.45,
              fill: `rgba(${cr}, ${cg}, ${cb}, ${ca.toFixed(3)})`,
            })
          } else {
            ctx.moveTo(gx + BASE_DOT_RADIUS, gy)
            ctx.arc(gx, gy, BASE_DOT_RADIUS, 0, Math.PI * 2)
          }
        }
      }

      ctx.fillStyle = `rgba(${baseR}, ${baseG}, ${baseB}, ${baseDotAlpha})`
      ctx.fill()

      // Batch resting major "+" crosshairs in a single crisp 1px stroke pass
      ctx.beginPath()
      for (let r = 0; r < rows; r += MAJOR_STEP) {
        const gy = offsetY + r * spacing
        for (let c = 0; c < cols; c += MAJOR_STEP) {
          const gx = offsetX + c * spacing
          ctx.moveTo(gx - CROSSHAIR_ARM, gy)
          ctx.lineTo(gx + CROSSHAIR_ARM, gy)
          ctx.moveTo(gx, gy - CROSSHAIR_ARM)
          ctx.lineTo(gx, gy + CROSSHAIR_ARM)
        }
      }
      ctx.strokeStyle = `rgba(${baseR}, ${baseG}, ${baseB}, ${baseCrossAlpha})`
      ctx.lineWidth = 1
      ctx.stroke()

      // Draw hover-spotlight brightened dots & crosshairs
      for (let i = 0; i < litDots.length; i++) {
        const d = litDots[i]
        ctx.beginPath()
        ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2)
        ctx.fillStyle = d.fill
        ctx.fill()
      }
      for (let i = 0; i < litCrosses.length; i++) {
        const cr = litCrosses[i]
        ctx.beginPath()
        ctx.moveTo(cr.x - CROSSHAIR_ARM, cr.y)
        ctx.lineTo(cr.x + CROSSHAIR_ARM, cr.y)
        ctx.moveTo(cr.x, cr.y - CROSSHAIR_ARM)
        ctx.lineTo(cr.x, cr.y + CROSSHAIR_ARM)
        ctx.strokeStyle = cr.stroke
        ctx.lineWidth = 1
        ctx.stroke()
      }

      if (!includeAnimation) return

      // 2. Calm hairline-thin orange orthogonal signal traces (90-degree turns, smooth fading tail)
      ctx.lineWidth = 1.15
      ctx.lineCap = 'round'
      ctx.lineJoin = 'miter'

      const headAlpha = isDark ? 0.62 : 0.72

      for (let i = 0; i < traces.length; i++) {
        const tr = traces[i]
        if (tr.history.length === 0) continue

        const currentBase = gridToPx(tr.col, tr.row)
        const headX = currentBase.x + tr.dirX * tr.progress * spacing
        const headY = currentBase.y + tr.dirY * tr.progress * spacing

        const pts: GridPoint[] = [...tr.history, { x: headX, y: headY }]
        const segCount = pts.length - 1

        for (let s = 0; s < segCount; s++) {
          const p0 = pts[s]
          const p1 = pts[s + 1]
          // Skip segments if a wrap/jump ever exceeds 1.5 grid cells
          if (Math.abs(p1.x - p0.x) > spacing * 1.5 || Math.abs(p1.y - p0.y) > spacing * 1.5) {
            continue
          }
          const t = (s + 1) / segCount
          const segAlpha = headAlpha * t * t
          ctx.beginPath()
          ctx.moveTo(p0.x, p0.y)
          ctx.lineTo(p1.x, p1.y)
          ctx.strokeStyle = `rgba(${accR}, ${accG}, ${accB}, ${segAlpha.toFixed(3)})`
          ctx.stroke()
        }

        // Crisp 1.8px packet head dot (no blurry glow blob)
        ctx.beginPath()
        ctx.arc(headX, headY, 1.8, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${accR}, ${accG}, ${accB}, ${(headAlpha + 0.22).toFixed(3)})`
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

      const elapsedMs = lastTime ? Math.min(now - lastTime, 50) : 16.67
      lastTime = now

      const targetStrength = pointer.active ? 1 : 0
      pointer.strength += (targetStrength - pointer.strength) * Math.min(1, 0.14 * (elapsedMs / 16.67))
      if (!pointer.active && pointer.strength < 0.01) {
        pointer.strength = 0
      }

      advanceTraces(elapsedMs / 1000)
      drawGridAndTraces(true)
      rafId = window.requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (prefersReducedMotion || document.hidden || rafId !== null) return
      lastTime = 0
      rafId = window.requestAnimationFrame(tick)
    }

    const renderCurrent = () => {
      drawGridAndTraces(!prefersReducedMotion)
    }

    const handleResize = () => {
      if (resizeRafId !== null) return
      resizeRafId = window.requestAnimationFrame(() => {
        resizeRafId = null
        buildGrid()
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
        drawGridAndTraces(false)
      } else {
        startLoop()
      }
    }

    const handleMotionChange = (event: MediaQueryListEvent) => {
      prefersReducedMotion = event.matches
      if (prefersReducedMotion) {
        stopLoop()
        drawGridAndTraces(false)
      } else {
        startLoop()
      }
    }

    const handlePointerChange = (event: MediaQueryListEvent) => {
      hasFinePointer = event.matches
      if (!hasFinePointer) {
        pointer.active = false
        pointer.strength = 0
      }
    }

    drawRef.current = renderCurrent
    buildGrid()
    if (prefersReducedMotion) {
      drawGridAndTraces(false)
    } else {
      // Pre-advance traces slightly so trails are immediately visible on first frame
      advanceTraces(1.6)
      drawGridAndTraces(true)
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
