import { useProgress } from '@react-three/drei'
import { useEffect, useState } from 'react'

/**
 * Full-screen loading veil shown while the 3D scene's models and textures
 * stream in (~several MB). Reads THREE.DefaultLoadingManager via drei's
 * useProgress, so it lives OUTSIDE the Canvas. Fades out once assets finish,
 * with a hard timeout fallback so it can never get stuck.
 */
export default function LoadingScreen() {
  const { progress, active } = useProgress()
  const [done, setDone]     = useState(false) // assets finished → start fade
  const [gone, setGone]     = useState(false) // fade complete → unmount

  // Finish when loading reports complete…
  useEffect(() => {
    if (!active && progress >= 100) setDone(true)
  }, [active, progress])

  // …or after a hard ceiling, so a stalled/empty manager never traps the user.
  useEffect(() => {
    const t = setTimeout(() => setDone(true), 6000)
    return () => clearTimeout(t)
  }, [])

  // Unmount shortly after the fade-out so it stops capturing anything.
  useEffect(() => {
    if (!done) return
    const t = setTimeout(() => setGone(true), 700)
    return () => clearTimeout(t)
  }, [done])

  if (gone) return null

  const pct = Math.min(100, Math.round(progress))

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        zIndex: 500,
        background: '#0a0a12',
        color: '#fff',
        fontFamily: 'system-ui, sans-serif',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '22px',
        opacity: done ? 0 : 1,
        pointerEvents: done ? 'none' : 'auto',
        transition: 'opacity 0.6s ease',
      }}
    >
      <h1 style={{ fontSize: '40px', fontWeight: 800, letterSpacing: '-2px', margin: 0 }}>
        Tanguy
      </h1>
      <p style={{ fontSize: '11px', letterSpacing: '0.22em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.4)', margin: 0 }}>
        Technical Designer
      </p>

      {/* Progress bar */}
      <div style={{ width: 180, height: 2, borderRadius: 2, background: 'rgba(255,255,255,0.1)', overflow: 'hidden', marginTop: 8 }}>
        <div style={{ width: `${pct}%`, height: '100%', background: 'rgba(255,255,255,0.7)', transition: 'width 0.3s ease' }} />
      </div>
      <p style={{ fontSize: '10px', letterSpacing: '0.18em', color: 'rgba(255,255,255,0.3)', margin: 0 }}>
        {pct}%
      </p>
    </div>
  )
}
