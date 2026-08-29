import { useEffect, useRef, useState } from 'react'
import usePrefersReducedMotion from './usePrefersReducedMotion.js'

export default function useInView(options = {}) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const ref = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion) {
      setInView(true)
      return
    }

    const el = ref.current
    if (!el) return

    const io = new IntersectionObserver(
      (entries) => {
        const e = entries[0]
        if (e?.isIntersecting) {
          setInView(true)
          io.disconnect()
        }
      },
      { root: null, threshold: 0.15, rootMargin: '0px 0px -10% 0px', ...options },
    )

    io.observe(el)
    return () => io.disconnect()
  }, [options, prefersReducedMotion])

  return { ref, inView }
}

