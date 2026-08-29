import { useEffect, useMemo, useState } from 'react'
import usePrefersReducedMotion from './usePrefersReducedMotion.js'

export default function useTypewriter(phrases, options = {}) {
  const prefersReducedMotion = usePrefersReducedMotion()
  const { typeMs = 55, deleteMs = 32, holdMs = 1200 } = options
  const safePhrases = useMemo(
    () => (Array.isArray(phrases) && phrases.length ? phrases : ['']),
    [phrases],
  )

  const [idx, setIdx] = useState(0)
  const [sub, setSub] = useState(0)
  const [deleting, setDeleting] = useState(false)

  useEffect(() => {
    if (prefersReducedMotion) return
    const current = safePhrases[idx] ?? ''
    const doneTyping = sub >= current.length
    const doneDeleting = sub <= 0

    let timeout = 0

    if (!deleting && doneTyping) {
      timeout = window.setTimeout(() => setDeleting(true), holdMs)
    } else if (deleting && doneDeleting) {
      timeout = window.setTimeout(() => {
        setDeleting(false)
        setIdx((v) => (v + 1) % safePhrases.length)
      }, 250)
    } else {
      timeout = window.setTimeout(
        () => setSub((v) => v + (deleting ? -1 : 1)),
        deleting ? deleteMs : typeMs,
      )
    }

    return () => window.clearTimeout(timeout)
  }, [deleteMs, deleting, holdMs, idx, prefersReducedMotion, safePhrases, sub, typeMs])

  const full = safePhrases[idx] ?? ''
  const text = prefersReducedMotion ? full : full.slice(0, sub)

  return { text, full, isTyping: !prefersReducedMotion }
}

