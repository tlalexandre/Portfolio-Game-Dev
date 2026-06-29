import { useState } from 'react'
import VideoPlayer from './VideoPlayer'

/**
 * Featured video + thumbnail strip. Used for projects with several clips
 * (Chroma mechanics, Juniper dev log).
 *
 * Props:
 *   clips — [{ src, poster, label, caption }]
 *   vertical — stack thumbnails under the player (default true). When false the
 *              caller supplies its own layout and just wants the featured frame.
 */
export default function VideoGallery({ clips = [] }) {
  const [active, setActive] = useState(0)
  if (clips.length === 0) return null
  const current = clips[active]

  return (
    <div style={{ display: 'flex', flexDirection: 'column', gap: 12, width: '100%', height: '100%' }}>
      {/* Featured player */}
      <div style={{ flex: 1, minHeight: 0, position: 'relative' }}>
        {/* key forces a fresh <video> on switch so the new clip starts at 0 */}
        <VideoPlayer key={current.src} src={current.src} poster={current.poster} cover={false} />
      </div>

      {/* Caption */}
      {current.caption && (
        <p style={{
          margin: 0,
          fontSize: 11,
          color: 'rgba(255,255,255,0.4)',
          lineHeight: 1.5,
          flexShrink: 0,
        }}>
          {current.caption}
        </p>
      )}

      {/* Thumbnail strip */}
      {clips.length > 1 && (
        <div style={{ display: 'flex', gap: 8, flexShrink: 0, flexWrap: 'wrap' }}>
          {clips.map((c, i) => {
            const on = i === active
            return (
              <button
                key={c.src}
                onClick={() => setActive(i)}
                style={{
                  flex: '1 1 0',
                  minWidth: 64,
                  padding: 0,
                  border: on ? '1px solid rgba(255,255,255,0.5)' : '1px solid rgba(255,255,255,0.12)',
                  borderRadius: 6,
                  overflow: 'hidden',
                  cursor: 'pointer',
                  background: '#05050a',
                  position: 'relative',
                  opacity: on ? 1 : 0.6,
                  transition: 'opacity 0.15s, border-color 0.15s',
                  aspectRatio: '16 / 9',
                }}
                onMouseEnter={e => { if (!on) e.currentTarget.style.opacity = '0.85' }}
                onMouseLeave={e => { if (!on) e.currentTarget.style.opacity = '0.6' }}
                title={c.label}
              >
                <img
                  src={c.poster}
                  alt={c.label}
                  style={{ width: '100%', height: '100%', objectFit: 'cover', display: 'block' }}
                />
                <span style={{
                  position: 'absolute',
                  bottom: 0, left: 0, right: 0,
                  padding: '6px 6px 4px',
                  fontSize: 8,
                  fontWeight: 600,
                  letterSpacing: '0.04em',
                  color: 'rgba(255,255,255,0.85)',
                  textAlign: 'left',
                  background: 'linear-gradient(to top, rgba(0,0,0,0.8), transparent)',
                  textTransform: 'uppercase',
                }}>
                  {c.label}
                </span>
              </button>
            )
          })}
        </div>
      )}
    </div>
  )
}
