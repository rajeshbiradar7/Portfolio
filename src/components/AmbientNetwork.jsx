import { useEffect, useRef } from 'react'
import './AmbientNetwork.css'

export default function AmbientNetwork({ paused = false }) {
  const canvasRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const ctx = canvas.getContext('2d')
    if (!ctx) return

    const prefersReduced =
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ?? false
    const shouldAnimate = !paused && !prefersReduced

    let width = 0
    let height = 0
    let dpr = 1
    let rafId = 0
    let inView = true
    let tabVisible = !document.hidden
    let isDark = document.documentElement.getAttribute('data-theme') !== 'light'

    const pointer = { x: -9999, y: -9999, active: false }
    let nodes = []
    let pulses = []
    let lastTime = performance.now()

    const maxDist = 155
    const maxDistSq = maxDist * maxDist
    const pointerRadius = 190
    const pointerRadiusSq = pointerRadius * pointerRadius

    const readTheme = () => {
      isDark = document.documentElement.getAttribute('data-theme') !== 'light'
    }

    const seed = () => {
      const targetCount = Math.min(48, Math.max(20, Math.floor((width * height) / 27000)))
      nodes = Array.from({ length: targetCount }, () => ({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 20,
        vy: (Math.random() - 0.5) * 20,
        r: Math.random() * 1.6 + 1.3,
        hue: Math.random(),
      }))
      pulses = []
    }

    const resize = () => {
      const parent = canvas.parentElement
      if (!parent) return
      const rect = parent.getBoundingClientRect()
      width = Math.max(1, Math.floor(rect.width))
      height = Math.max(1, Math.floor(rect.height))
      dpr = Math.min(window.devicePixelRatio || 1, 2)
      canvas.width = Math.floor(width * dpr)
      canvas.height = Math.floor(height * dpr)
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (nodes.length === 0) seed()
      else {
        for (const n of nodes) {
          n.x = Math.min(width, Math.max(0, n.x))
          n.y = Math.min(height, Math.max(0, n.y))
        }
      }
      if (!shouldAnimate) draw(0)
    }

    const draw = dt => {
      ctx.clearRect(0, 0, width, height)

      const lineBase = isDark ? [96, 165, 250] : [37, 99, 235]
      const nodeBlue = isDark ? 'rgba(96, 165, 250, 0.58)' : 'rgba(37, 99, 235, 0.36)'
      const nodeCyan = isDark ? 'rgba(34, 211, 238, 0.62)' : 'rgba(8, 145, 178, 0.42)'
      const nodeViolet = isDark ? 'rgba(167, 139, 250, 0.52)' : 'rgba(99, 102, 241, 0.34)'
      const pulseColor = isDark ? 'rgba(103, 232, 249, 0.95)' : 'rgba(14, 116, 144, 0.85)'
      const pointerGlow = isDark ? 'rgba(96, 165, 250, 0.42)' : 'rgba(37, 99, 235, 0.28)'

      if (dt > 0) {
        const clampedDt = Math.min(dt, 0.05)
        for (const n of nodes) {
          n.x += n.vx * clampedDt
          n.y += n.vy * clampedDt
          if (n.x < 0) {
            n.x = 0
            n.vx = Math.abs(n.vx)
          } else if (n.x > width) {
            n.x = width
            n.vx = -Math.abs(n.vx)
          }
          if (n.y < 0) {
            n.y = 0
            n.vy = Math.abs(n.vy)
          } else if (n.y > height) {
            n.y = height
            n.vy = -Math.abs(n.vy)
          }
        }
      }

      const activeEdges = []

      ctx.lineWidth = 1
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i]
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j]
          const dx = a.x - b.x
          const dy = a.y - b.y
          const distSq = dx * dx + dy * dy
          if (distSq >= maxDistSq) continue

          const dist = Math.sqrt(distSq)
          let alpha = (1 - dist / maxDist) * (isDark ? 0.24 : 0.19)

          if (pointer.active) {
            const mx = (a.x + b.x) * 0.5 - pointer.x
            const my = (a.y + b.y) * 0.5 - pointer.y
            const pDistSq = mx * mx + my * my
            if (pDistSq < pointerRadiusSq) {
              const boost = 1 - Math.sqrt(pDistSq) / pointerRadius
              alpha += boost * (isDark ? 0.34 : 0.26)
            }
          }

          ctx.strokeStyle = `rgba(${lineBase[0]}, ${lineBase[1]}, ${lineBase[2]}, ${alpha.toFixed(3)})`
          ctx.beginPath()
          ctx.moveTo(a.x, a.y)
          ctx.lineTo(b.x, b.y)
          ctx.stroke()

          if (shouldAnimate) activeEdges.push([a, b])
        }
      }

      if (pointer.active) {
        ctx.lineWidth = 1
        for (const n of nodes) {
          const dx = n.x - pointer.x
          const dy = n.y - pointer.y
          const distSq = dx * dx + dy * dy
          if (distSq >= pointerRadiusSq) continue
          const alpha = (1 - Math.sqrt(distSq) / pointerRadius) * (isDark ? 0.36 : 0.24)
          ctx.strokeStyle = `rgba(${lineBase[0]}, ${lineBase[1]}, ${lineBase[2]}, ${alpha.toFixed(3)})`
          ctx.beginPath()
          ctx.moveTo(n.x, n.y)
          ctx.lineTo(pointer.x, pointer.y)
          ctx.stroke()
        }
        ctx.fillStyle = pointerGlow
        ctx.beginPath()
        ctx.arc(pointer.x, pointer.y, 2.2, 0, Math.PI * 2)
        ctx.fill()
      }

      if (shouldAnimate && dt > 0) {
        if (pulses.length < 7 && activeEdges.length > 0 && Math.random() < 0.045) {
          const [a, b] = activeEdges[Math.floor(Math.random() * activeEdges.length)]
          pulses.push({ a, b, t: 0, speed: 0.45 + Math.random() * 0.45 })
        }

        const nextPulses = []
        for (const p of pulses) {
          p.t += p.speed * Math.min(dt, 0.05)
          const dx = p.a.x - p.b.x
          const dy = p.a.y - p.b.y
          if (p.t < 1 && dx * dx + dy * dy < maxDistSq * 1.15) {
            const x = p.a.x + (p.b.x - p.a.x) * p.t
            const y = p.a.y + (p.b.y - p.a.y) * p.t
            ctx.fillStyle = pulseColor
            ctx.beginPath()
            ctx.arc(x, y, 2, 0, Math.PI * 2)
            ctx.fill()
            nextPulses.push(p)
          }
        }
        pulses = nextPulses
      }

      for (const n of nodes) {
        let radius = n.r
        if (pointer.active) {
          const dx = n.x - pointer.x
          const dy = n.y - pointer.y
          const distSq = dx * dx + dy * dy
          if (distSq < pointerRadiusSq) {
            radius += (1 - Math.sqrt(distSq) / pointerRadius) * 1.4
          }
        }
        ctx.fillStyle = n.hue < 0.4 ? nodeBlue : n.hue < 0.78 ? nodeCyan : nodeViolet
        ctx.beginPath()
        ctx.arc(n.x, n.y, radius, 0, Math.PI * 2)
        ctx.fill()
      }
    }

    const tick = now => {
      if (!shouldAnimate || !inView || !tabVisible) {
        rafId = 0
        return
      }
      const dt = (now - lastTime) / 1000
      lastTime = now
      draw(dt)
      rafId = requestAnimationFrame(tick)
    }

    const startLoop = () => {
      if (shouldAnimate && inView && tabVisible && !rafId) {
        lastTime = performance.now()
        rafId = requestAnimationFrame(tick)
      }
    }

    const stopLoop = () => {
      if (rafId) {
        cancelAnimationFrame(rafId)
        rafId = 0
      }
    }

    const onPointerMove = e => {
      if (e.pointerType === 'touch') return
      const rect = canvas.getBoundingClientRect()
      pointer.x = e.clientX - rect.left
      pointer.y = e.clientY - rect.top
      pointer.active =
        pointer.x >= 0 && pointer.x <= rect.width && pointer.y >= 0 && pointer.y <= rect.height
      if (!shouldAnimate && pointer.active) draw(0)
    }

    const onPointerLeave = () => {
      pointer.active = false
      if (!shouldAnimate) draw(0)
    }

    const onVisibility = () => {
      tabVisible = !document.hidden
      if (tabVisible) startLoop()
      else stopLoop()
    }

    const themeObserver = new MutationObserver(() => {
      readTheme()
      if (!shouldAnimate || !rafId) draw(0)
    })
    themeObserver.observe(document.documentElement, {
      attributes: true,
      attributeFilter: ['data-theme'],
    })

    const viewObserver = new IntersectionObserver(
      entries => {
        inView = entries[0]?.isIntersecting ?? true
        if (inView) startLoop()
        else stopLoop()
      },
      { threshold: 0.01 }
    )
    viewObserver.observe(canvas)

    const resizeObserver = new ResizeObserver(resize)
    if (canvas.parentElement) resizeObserver.observe(canvas.parentElement)

    resize()
    draw(0)
    startLoop()

    window.addEventListener('pointermove', onPointerMove, { passive: true })
    document.addEventListener('pointerleave', onPointerLeave)
    document.addEventListener('visibilitychange', onVisibility)

    return () => {
      stopLoop()
      themeObserver.disconnect()
      viewObserver.disconnect()
      resizeObserver.disconnect()
      window.removeEventListener('pointermove', onPointerMove)
      document.removeEventListener('pointerleave', onPointerLeave)
      document.removeEventListener('visibilitychange', onVisibility)
    }
  }, [paused])

  return <canvas ref={canvasRef} className="ambient-network-canvas" aria-hidden="true" />
}
