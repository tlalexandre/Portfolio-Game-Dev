import { useState, useEffect } from 'react'

/**
 * True when the viewport matches a "mobile" media query (default ≤ 768px wide).
 * Used to switch the full-screen project overlays from a side-by-side layout to
 * a stacked, single-column one. Updates live on resize / orientation change.
 */
export function useIsMobile(query = '(max-width: 768px)') {
  const get = () =>
    typeof window !== 'undefined' && window.matchMedia(query).matches

  const [isMobile, setIsMobile] = useState(get)

  useEffect(() => {
    const mq = window.matchMedia(query)
    const handler = (e) => setIsMobile(e.matches)
    setIsMobile(mq.matches)
    mq.addEventListener('change', handler)
    return () => mq.removeEventListener('change', handler)
  }, [query])

  return isMobile
}
