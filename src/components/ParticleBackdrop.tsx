'use client'

import { useEffect, useRef } from 'react'
import { useTheme } from './ThemeProvider'

interface GridCoord {
  col: number
  row: number
}

interface SignalTrace {
  col: number
  row: number
  dirX: number
  dirY: number
  progress: number
  speed: number // grid cells per second
  history: GridCoord[]
  maxHistory: number
  isAccent: boolean
}

interface NodeRipple {
  col: number
  row: number
  age: number
  duration: number
  maxRadius: number
  isAccent: boolean
}

const DESKTOP_SPACING = 28
const TABLET_SPACING = 30
const MOBILE_SPACING = 32
const MAJOR_STEP = 5
const BASE_DOT_RADIUS = 1.05
const CROSSHAIR_ARM = 3.5
const SPOTLIGHT_RADIUS = 155
const SPOTLIGHT_RADIUS_SQ = SPOTLIGHT_RADIUS * SPOTLIGHT_RADIUS
const PARALLAX_FACTOR = 0.14
const MAX_RIPPLES = 8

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
    let smoothScrollY = window.scrollY || 0
    let traces: SignalTrace[] = []
    let ripples: NodeRipple[] = []
    let rafId: number | null = null
    let resizeRafId: number | null = null
    let lastTime = 0

    const pointer = {
      x: -9999,
      y: -9999,
      active: false,
      strength: 0,
    }

    const getParallaxShiftY = () => {
      if (prefersReducedMotion) return 0
      const cycle = spacing * MAJOR_STEP
      return -((smoothScrollY * PARALLAX_FACTOR) % cycle)
    }

    const gridToPx = (col: number, row: number, shiftY: number) => ({
      x: offsetX + col * spacing,
      y: offsetY + row * spacing + shiftY,
    })

    const emitRipple = (col: number, row: number, isAccent: boolean, maxRadius = 11) => {
      if (ripples.length >= MAX_RIPPLES) {
        ripples.shift()
      }
      ripples.push({
        col,
        row,
        age: 0,
        duration: 0.95,
        maxRadius,
        isAccent,
      })
    }

    const spawnTrace = (isAccent: boolean): SignalTrace => {
      const col = Math.floor(Math.random() * Math.max(1, cols))
      const row = Math.floor(Math.random() * Math.max(1, rows))
      const [dirX, dirY] = DIRS[Math.floor(Math.random() * DIRS.length)]
      return {
        col,
        row,
        dirX,
        dirY,
        progress: 0,
        speed: isAccent ? 2.0 + Math.random() * 1.0 : 1.5 + Math.random() * 0.8,
        history: [{ col, row }],
        maxHistory: isAccent ? 7 + Math.floor(Math.random() * 3) : 5 + Math.floor(Math.random() * 3),
        isAccent,
      }
    }

    const buildGrid = () => {
      width = window.innerWidth
      height = window.innerHeight
      dpr = Math.min(window.devicePixelRatio || 1, 2)

      canvas.width = Math.max(1, Math.floor(width * dpr))
      canvas.height = Math.max(1, Math.floor(height * dpr))
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

      spacing = width < 640 ? MOBILE_SPACING : width < 1024 ? TABLET_SPACING : DESKTOP_SPACING
      cols = Math.ceil(width / spacing) + 2
      rows = Math.ceil(height / spacing) + MAJOR_STEP + 2
      offsetX = Math.floor((width - (cols - 2) * spacing) / 2)
      offsetY = Math.floor((height - (Math.ceil(height / spacing)) * spacing) / 2)

      const accentCount = width < 768 ? 2 : 3
      const neutralCount = width < 768 ? 1 : 2
      traces = [
        ...Array.from({ length: accentCount }, () => spawnTrace(true)),
        ...Array.from({ length: neutralCount }, () => spawnTrace(false)),
      ]
      ripples = []
    }

    const advanceSimulation = (dtSec: number) => {
      const targetScroll = window.scrollY || 0
      smoothScrollY += (targetScroll - smoothScrollY) * Math.min(1, 0.16 * (dtSec * 60))

      // Advance active node handshake ripples
      for (let i = ripples.length - 1; i >= 0; i--) {
        ripples[i].age += dtSec
        if (ripples[i].age >= ripples[i].duration) {
          ripples.splice(i, 1)
        }
      }

      // Advance orthogonal traces
      for (let i = 0; i < traces.length; i++) {
        const tr = traces[i]
        tr.progress += tr.speed * dtSec

        while (tr.progress >= 1) {
          tr.progress -= 1
          tr.col += tr.dirX
          tr.row += tr.dirY

          if (tr.col < -1 || tr.col > cols || tr.row < -1 || tr.row > rows) {
            traces[i] = spawnTrace(tr.isAccent)
            break
          }

          tr.history.push({ col: tr.col, row: tr.row })
          if (tr.history.length > tr.maxHistory) {
            tr.history.shift()
          }

          const onMajorCrosshair =
            ((tr.col % MAJOR_STEP) + MAJOR_STEP) % MAJOR_STEP === 0 &&
            ((tr.row % MAJOR_STEP) + MAJOR_STEP) % MAJOR_STEP === 0

          let turned = false
          if (Math.random() < (onMajorCrosshair ? 0.55 : 0.3)) {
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
            turned = true
          }

          // Emit a subtle 1px architectural handshake ripple on major crosshairs or accent 90-degree turns
          if (tr.isAccent && (onMajorCrosshair || (turned && Math.random() < 0.45))) {
            emitRipple(tr.col, tr.row, true, onMajorCrosshair ? 13 : 9)
          }
        }
      }
    }

    const drawGridAndTraces = (includeAnimation: boolean) => {
      ctx.clearRect(0, 0, width, height)
      const isDark = themeRef.current === 'dark'
      const shiftY = getParallaxShiftY()

      const baseR = isDark ? 228 : 17
      const baseG = isDark ? 228 : 24
      const baseB = isDark ? 231 : 39
      const baseDotAlpha = isDark ? 0.14 : 0.19
      const baseCrossAlpha = isDark ? 0.19 : 0.23

      const accR = isDark ? 249 : 234
      const accG = isDark ? 115 : 88
      const accB = isDark ? 22 : 12

      const spotActive = includeAnimation && hasFinePointer && pointer.strength > 0.01
      const px = pointer.x
      const py = pointer.y
      const pStrength = pointer.strength

      // Track nearest intersection to cursor for subtle CAD reticle snap
      let nearestX = 0
      let nearestY = 0
      let nearestDistSq = Number.POSITIVE_INFINITY

      // 1. Batched architectural dot grid & major "+" crosshairs
      ctx.beginPath()
      const litDots: { x: number; y: number; r: number; fill: string }[] = []
      const litCrosses: { x: number; y: number; stroke: string }[] = []

      for (let r = 0; r < rows; r++) {
        const gy = offsetY + r * spacing + shiftY
        if (gy < -spacing || gy > height + spacing) continue
        const isMajorRow = r % MAJOR_STEP === 0

        for (let c = 0; c < cols; c++) {
          const gx = offsetX + c * spacing
          const isMajor = isMajorRow && c % MAJOR_STEP === 0

          let influence = 0
          if (spotActive) {
            const dx = gx - px
            const dy = gy - py
            const distSq = dx * dx + dy * dy
            if (distSq < nearestDistSq) {
              nearestDistSq = distSq
              nearestX = gx
              nearestY = gy
            }
            if (distSq < SPOTLIGHT_RADIUS_SQ) {
              const norm = 1 - Math.sqrt(distSq) / SPOTLIGHT_RADIUS
              influence = norm * norm * (3 - 2 * norm) * pStrength
            }
          }

          if (isMajor) {
            if (influence > 0.02) {
              const mix = influence * 0.7
              const cr = Math.round(baseR + (accR - baseR) * mix)
              const cg = Math.round(baseG + (accG - baseG) * mix)
              const cb = Math.round(baseB + (accB - baseB) * mix)
              const ca = Math.min(0.78, baseCrossAlpha + influence * 0.45)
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
        const gy = offsetY + r * spacing + shiftY
        if (gy < -spacing || gy > height + spacing) continue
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

      // 2. Subtle desktop CAD reticle snap on nearest grid intersection under pointer
      if (spotActive && nearestDistSq < spacing * spacing * 1.4) {
        const reticleAlpha = 0.42 * pStrength
        ctx.strokeStyle = `rgba(${accR}, ${accG}, ${accB}, ${reticleAlpha.toFixed(3)})`
        ctx.lineWidth = 1
        ctx.beginPath()
        ctx.arc(nearestX, nearestY, 4.5, 0, Math.PI * 2)
        ctx.stroke()

        // Whisper-faint drafting ticks around snapped node
        const tickAlpha = 0.22 * pStrength
        ctx.strokeStyle = `rgba(${accR}, ${accG}, ${accB}, ${tickAlpha.toFixed(3)})`
        ctx.beginPath()
        ctx.moveTo(nearestX - 12, nearestY)
        ctx.lineTo(nearestX - 7, nearestY)
        ctx.moveTo(nearestX + 7, nearestY)
        ctx.lineTo(nearestX + 12, nearestY)
        ctx.moveTo(nearestX, nearestY - 12)
        ctx.lineTo(nearestX, nearestY - 7)
        ctx.moveTo(nearestX, nearestY + 7)
        ctx.lineTo(nearestX, nearestY + 12)
        ctx.stroke()
      }

      // 3. Hairline 1px architectural node handshake ripples
      for (let i = 0; i < ripples.length; i++) {
        const rp = ripples[i]
        const t = rp.age / rp.duration
        const eased = 1 - (1 - t) * (1 - t)
        const radius = 2 + eased * rp.maxRadius
        const alpha = (1 - t) * (rp.isAccent ? (isDark ? 0.36 : 0.42) : isDark ? 0.22 : 0.26)
        if (alpha <= 0.01) continue

        const pt = gridToPx(rp.col, rp.row, shiftY)
        if (pt.y < -20 || pt.y > height + 20) continue

        ctx.beginPath()
        ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2)
        ctx.strokeStyle = rp.isAccent
          ? `rgba(${accR}, ${accG}, ${accB}, ${alpha.toFixed(3)})`
          : `rgba(${baseR}, ${baseG}, ${baseB}, ${alpha.toFixed(3)})`
        ctx.lineWidth = 1
        ctx.stroke()
      }

      // 4. Dual-tone orthogonal signal traces (warm orange + quiet architectural monochrome)
      ctx.lineCap = 'round'
      ctx.lineJoin = 'miter'

      for (let i = 0; i < traces.length; i++) {
        const tr = traces[i]
        if (tr.history.length === 0) continue

        const currentBase = gridToPx(tr.col, tr.row, shiftY)
        const headX = currentBase.x + tr.dirX * tr.progress * spacing
        const headY = currentBase.y + tr.dirY * tr.progress * spacing

        const pts = tr.history.map((h) => gridToPx(h.col, h.row, shiftY))
        pts.push({ x: headX, y: headY })
        const segCount = pts.length - 1

        const rCol = tr.isAccent ? accR : baseR
        const gCol = tr.isAccent ? accG : baseG
        const bCol = tr.isAccent ? accB : baseB
        const headAlpha = tr.isAccent ? (isDark ? 0.62 : 0.72) : isDark ? 0.24 : 0.26

        ctx.lineWidth = tr.isAccent ? 1.15 : 0.9

        for (let s = 0; s < segCount; s++) {
          const p0 = pts[s]
          const p1 = pts[s + 1]
          if (Math.abs(p1.x - p0.x) > spacing * 1.5 || Math.abs(p1.y - p0.y) > spacing * 1.5) {
            continue
          }
          const t = (s + 1) / segCount
          const segAlpha = headAlpha * t * t
          ctx.beginPath()
          ctx.moveTo(p0.x, p0.y)
          ctx.lineTo(p1.x, p1.y)
          ctx.strokeStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${segAlpha.toFixed(3)})`
          ctx.stroke()
        }

        // Crisp packet head dot (no glow blob)
        ctx.beginPath()
        ctx.arc(headX, headY, tr.isAccent ? 1.8 : 1.35, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(${rCol}, ${gCol}, ${bCol}, ${(headAlpha + 0.18).toFixed(3)})`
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

      advanceSimulation(elapsedMs / 1000)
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

    const handleTouchStart = (event: TouchEvent) => {
      if (prefersReducedMotion || event.touches.length === 0) return
      const touch = event.touches[0]
      const shiftY = getParallaxShiftY()
      const col = Math.round((touch.clientX - offsetX) / spacing)
      const row = Math.round((touch.clientY - offsetY - shiftY) / spacing)
      if (col >= 0 && col < cols && row >= 0 && row < rows) {
        emitRipple(col, row, true, 12)
      }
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
      advanceSimulation(1.8)
      drawGridAndTraces(true)
      startLoop()
    }

    window.addEventListener('resize', handleResize, { passive: true })
    window.addEventListener('mousemove', handleMouseMove, { passive: true })
    window.addEventListener('touchstart', handleTouchStart, { passive: true })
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
      window.removeEventListener('touchstart', handleTouchStart)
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
