import { useEffect, useMemo, useState } from 'react'
import usePrefersReducedMotion from './usePrefersReducedMotion.js'

function clamp(n, min, max) {
  return Math.max(min, Math.min(max, n))
}

export default function useCountUp(target, active, options = {}) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const { durationMs = 900 } = options
  const to = useMemo(() => Number(target ?? 0), [target])
  const [value, setValue] = useState(prefersReducedMotion ? to : 0)

  useEffect(() => {
    if (!active) return
    if (prefersReducedMotion) {
      setValue(to)
      return
    }

    let raf = 0
    const start = performance.now()
    const from = 0

    const tick = (now) => {
      const t = clamp((now - start) / durationMs, 0, 1)
      const eased = 1 - Math.pow(1 - t, 3)
      setValue(from + (to - from) * eased)
      if (t < 1) raf = requestAnimationFrame(tick)
    }

    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [active, durationMs, prefersReducedMotion, to])

  return value
}

