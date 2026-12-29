import { useState, useEffect, useRef } from 'react'

export default function CountUp({
  to,
  decimals = 0,
  suffix = '',
  duration = 1100,
  delay = 420,
}) {
  const prefersReduced =
    typeof window !== 'undefined' &&
    window.matchMedia?.('(prefers-reduced-motion: reduce)').matches

  const [value, setValue] = useState(prefersReduced ? to : 0)
  const hasRunRef = useRef(false)

  useEffect(() => {
    if (prefersReduced || hasRunRef.current) return
    hasRunRef.current = true

    let rafId = 0
    let startTime = 0

    const timeout = setTimeout(() => {
      startTime = performance.now()
      const step = now => {
        const progress = Math.min(1, (now - startTime) / duration)
        const eased = progress === 1 ? 1 : 1 - Math.pow(2, -10 * progress)
        setValue(to * eased)
        if (progress < 1) {
          rafId = requestAnimationFrame(step)
        }
      }
      rafId = requestAnimationFrame(step)
    }, delay)

    return () => {
      clearTimeout(timeout)
      if (rafId) cancelAnimationFrame(rafId)
    }
  }, [to, duration, delay, prefersReduced])

  const formatted = decimals > 0 ? value.toFixed(decimals) : Math.round(value).toString()
  return (
    <>
      {formatted}
      {suffix}
    </>
  )
}
