import { useState, useEffect, useCallback, useRef } from 'react'

// Hardcoded per the brief — never compute dynamically
const NAV_MAP = {
  front:  { left: 'left',   right: 'right',  up: 'top',   down: 'bottom' },
  right:  { left: 'front',  right: 'back',   up: 'top',   down: 'bottom' },
  back:   { left: 'right',  right: 'left',   up: 'top',   down: 'bottom' },
  left:   { left: 'back',   right: 'front',  up: 'top',   down: 'bottom' },
  top:    { left: 'left',   right: 'right',  up: 'back',  down: 'front'  },
  bottom: { left: 'left',   right: 'right',  up: 'back',  down: 'front'  },
}

export { NAV_MAP }

const KEY_MAP = {
  ArrowLeft:  'right',
  ArrowRight: 'left',
  ArrowUp:    'down',
  ArrowDown:  'up',
}

export function useNavigation() {
  const [currentFace, setCurrentFace] = useState('front')
  const [isTransitioning, setIsTransitioning] = useState(false)
  const lockRef = useRef(false)

  const navigate = useCallback((direction) => {
    console.log(`[useNav] navigate() called with direction: ${direction}, currentFace: ${currentFace}, lockRef: ${lockRef.current}`);
    if (lockRef.current) {
      console.log(`[useNav] Lock is active, ignoring navigation`);
      return;
    }
    const nextFace = NAV_MAP[currentFace]?.[direction];
    console.log(`[useNav] NAV_MAP[${currentFace}][${direction}] = ${nextFace}`);
    if (!nextFace) {
      console.log(`[useNav] No nextFace found`);
      return;
    }

    lockRef.current = true;
    setIsTransitioning(true);
    setCurrentFace(nextFace);
    console.log(`[useNav] Transitioning to ${nextFace}`);
  }, [currentFace]);

  const unlock = useCallback(() => {
    lockRef.current = false
    setIsTransitioning(false)
  }, [])

  useEffect(() => {
    const onKeyDown = (e) => {
      const dir = KEY_MAP[e.key]
      if (dir) {
        e.preventDefault()
        navigate(dir)
      }
    }
    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [navigate])

  return { currentFace, isTransitioning, navigate, unlock, NAV_MAP }
}
