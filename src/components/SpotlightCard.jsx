import { useRef, useCallback } from 'react'
import './SpotlightCard.css'

export default function SpotlightCard({
  as = 'div',
  className = '',
  children,
  tilt = false,
  ...rest
}) {
  const ref = useRef(null)
  const rafRef = useRef(0)

  const handlePointerMove = useCallback(
    e => {
      const el = ref.current
      if (!el || e.pointerType === 'touch') return
      const clientX = e.clientX
      const clientY = e.clientY

      if (rafRef.current) cancelAnimationFrame(rafRef.current)
      rafRef.current = requestAnimationFrame(() => {
        const rect = el.getBoundingClientRect()
        const x = clientX - rect.left
        const y = clientY - rect.top
        el.style.setProperty('--mx', `${x}px`)
        el.style.setProperty('--my', `${y}px`)

        if (tilt && window.matchMedia?.('(prefers-reduced-motion: no-preference)').matches) {
          const rx = ((y / rect.height) - 0.5) * -5
          const ry = ((x / rect.width) - 0.5) * 5
          el.style.transform = `perspective(900px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg) translateY(-3px)`
        }
      })
    },
    [tilt]
  )

  const handlePointerLeave = useCallback(() => {
    const el = ref.current
    if (!el) return
    if (rafRef.current) cancelAnimationFrame(rafRef.current)
    el.style.removeProperty('--mx')
    el.style.removeProperty('--my')
    if (tilt) el.style.transform = ''
  }, [tilt])

  const Tag = as
  return (
    <Tag
      ref={ref}
      className={`spotlight-card ${className}`}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      {...rest}
    >
      {children}
    </Tag>
  )
}
