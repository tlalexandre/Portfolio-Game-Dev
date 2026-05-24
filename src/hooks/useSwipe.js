import { useEffect } from 'react'

const MIN_DISTANCE = 50

export function useSwipe(onSwipe) {
  useEffect(() => {
    let startX = 0
    let startY = 0

    const onTouchStart = (e) => {
      startX = e.touches[0].clientX
      startY = e.touches[0].clientY
    }

    const onTouchEnd = (e) => {
      const dx = e.changedTouches[0].clientX - startX
      const dy = e.changedTouches[0].clientY - startY
      const absDx = Math.abs(dx)
      const absDy = Math.abs(dy)

      if (Math.max(absDx, absDy) < MIN_DISTANCE) return

      if (absDx > absDy) {
        // Swipe left = navigate left (looking left), swipe right = navigate right
        onSwipe(dx < 0 ? 'left' : 'right')
      } else {
        onSwipe(dy < 0 ? 'up' : 'down')
      }
    }

    window.addEventListener('touchstart', onTouchStart, { passive: true })
    window.addEventListener('touchend', onTouchEnd, { passive: true })
    return () => {
      window.removeEventListener('touchstart', onTouchStart)
      window.removeEventListener('touchend', onTouchEnd)
    }
  }, [onSwipe])
}
