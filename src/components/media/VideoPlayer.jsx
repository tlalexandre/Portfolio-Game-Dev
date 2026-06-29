import { useRef, useEffect, useState } from 'react'

/**
 * Self-contained muted video that autoplays (looping) only while it's on
 * screen, and pauses when scrolled away — keeps several clips on one page from
 * fighting for decode bandwidth.
 *
 * Props:
 *   src      — /videos/*.mp4 (served from public/)
 *   poster   — /videos/*.jpg first-frame still, shown before play
 *   rounded  — border radius (default 10)
 *   cover    — objectFit cover (true) vs contain (false, default)
 */
export default function VideoPlayer({ src, poster, rounded = 10, cover = false }) {
  const ref = useRef(null)
  const [muted, setMuted] = useState(true)

  useEffect(() => {
    const el = ref.current
    if (!el) return

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.play().catch(() => {}) // autoplay can reject before user gesture
        } else {
          el.pause()
        }
      },
      { threshold: 0.35 }
    )
    io.observe(el)
    return () => io.disconnect()
  }, [src])

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <video
        ref={ref}
        src={src}
        poster={poster}
        muted={muted}
        loop
        playsInline
        preload="metadata"
        style={{
          width: '100%',
          height: '100%',
          objectFit: cover ? 'cover' : 'contain',
          borderRadius: rounded,
          background: '#05050a',
          display: 'block',
        }}
      />

      {/* Mute toggle — clips are silent screen-caps but the control reassures */}
      <button
        onClick={() => {
          const el = ref.current
          if (!el) return
          el.muted = !el.muted
          setMuted(el.muted)
          el.play().catch(() => {})
        }}
        aria-label={muted ? 'Unmute' : 'Mute'}
        style={{
          position: 'absolute',
          bottom: 10,
          right: 10,
          width: 30,
          height: 30,
          borderRadius: '50%',
          border: '1px solid rgba(255,255,255,0.18)',
          background: 'rgba(0,0,0,0.55)',
          color: 'rgba(255,255,255,0.8)',
          cursor: 'pointer',
          fontSize: 13,
          lineHeight: 1,
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          backdropFilter: 'blur(4px)',
        }}
      >
        {muted ? '🔇' : '🔊'}
      </button>
    </div>
  )
}
