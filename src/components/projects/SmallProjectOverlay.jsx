import { useIsMobile } from '../../hooks/useIsMobile'
import VideoPlayer from '../media/VideoPlayer'
import VideoGallery from '../media/VideoGallery'

/**
 * Generic full-screen overlay for smaller projects.
 * Receives a `project` object with:
 *   name, subtitle, gradient, tags[], body[] (paragraphs), link?, linkLabel?
 *   video?  — { src, poster } single hero clip
 *   clips?  — [{ src, poster, label, caption }] gallery (takes precedence)
 */
export function SmallProjectOverlay({ onClose, project }) {
  const {
    name,
    subtitle,
    gradient,
    tags = [],
    body = [],
    link,
    linkLabel = '↗ View Project',
    video,
    clips,
  } = project

  const isMobile = useIsMobile()
  const hasMedia = !!(video || clips)

  return (
    <div style={{
      width: '100vw',
      height: '100vh',
      background: '#0a0a12',
      color: '#fff',
      fontFamily: 'system-ui, sans-serif',
      display: 'flex',
      flexDirection: 'column',
      overflow: 'hidden',
    }}>
      <style>{`
        .sp-text::-webkit-scrollbar { width: 4px; }
        .sp-text::-webkit-scrollbar-thumb { background: rgba(255,255,255,0.1); border-radius: 2px; }
        .sp-text::-webkit-scrollbar-track { background: transparent; }
        .sp-text { scrollbar-width: thin; scrollbar-color: rgba(255,255,255,0.1) transparent; }
      `}</style>

      {/* Header */}
      <header style={{
        height: '56px',
        flexShrink: 0,
        display: 'flex',
        alignItems: 'center',
        padding: isMobile ? '0 16px' : '0 32px',
        gap: isMobile ? '12px' : '20px',
        borderBottom: '1px solid rgba(255,255,255,0.07)',
        background: 'rgba(0,0,0,0.3)',
      }}>
        <button
          onClick={onClose}
          style={{ background: 'none', border: 'none', color: 'rgba(255,255,255,0.4)', fontSize: '13px', cursor: 'pointer', padding: 0, letterSpacing: '0.01em', flexShrink: 0 }}
          onMouseEnter={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.85)' }}
          onMouseLeave={e => { e.currentTarget.style.color = 'rgba(255,255,255,0.4)' }}
        >
          {isMobile ? '←' : '← Portfolio'}
        </button>
        <div style={{ width: '1px', height: '18px', background: 'rgba(255,255,255,0.1)', flexShrink: 0 }} />
        <p style={{ fontSize: '14px', fontWeight: '600', margin: 0, color: 'rgba(255,255,255,0.85)', letterSpacing: '-0.2px' }}>
          {name}
        </p>
      </header>

      {/* Body: image left 45% / text right 55% (stacked on mobile) */}
      <div style={{
        flex: 1,
        display: 'flex',
        flexDirection: isMobile ? 'column' : 'row',
        overflowX: 'hidden',
        overflowY: isMobile ? 'auto' : 'hidden',
        minHeight: 0,
      }}>

        {/* Hero */}
        <div style={{
          width: isMobile ? '100%' : '45%',
          height: isMobile ? (hasMedia ? '300px' : '140px') : 'auto',
          flexShrink: 0,
          background: gradient,
          position: 'relative',
          overflow: 'hidden',
          padding: hasMedia ? (isMobile ? '16px' : '24px') : 0,
          boxSizing: 'border-box',
        }}>
          {clips ? (
            <VideoGallery clips={clips} />
          ) : video ? (
            <div style={{ width: '100%', height: '100%' }}>
              <VideoPlayer src={video.src} poster={video.poster} cover={false} />
            </div>
          ) : (
            <div style={{ position: 'absolute', inset: 0, background: 'rgba(0,0,0,0.2)', pointerEvents: 'none' }} />
          )}
        </div>

        {/* Content */}
        <div
          className="sp-text"
          style={{
            flex: isMobile ? 'none' : 1,
            overflowY: isMobile ? 'visible' : 'auto',
            borderLeft: isMobile ? 'none' : '1px solid rgba(255,255,255,0.06)',
            borderTop: isMobile ? '1px solid rgba(255,255,255,0.06)' : 'none',
            padding: isMobile ? '28px 22px 56px' : '48px 52px',
            minWidth: 0,
            display: 'flex',
            flexDirection: 'column',
            gap: '24px',
          }}
        >
          {/* Subtitle + tags */}
          <div>
            {subtitle && (
              <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.28)', letterSpacing: '0.15em', textTransform: 'uppercase', margin: '0 0 12px' }}>
                {subtitle}
              </p>
            )}
            {tags.length > 0 && (
              <div style={{ display: 'flex', gap: '6px', flexWrap: 'wrap' }}>
                {tags.map(t => (
                  <span key={t} style={{ fontSize: '11px', padding: '3px 10px', borderRadius: '99px', border: '1px solid rgba(255,255,255,0.14)', color: 'rgba(255,255,255,0.4)' }}>
                    {t}
                  </span>
                ))}
              </div>
            )}
          </div>

          {/* Body paragraphs */}
          {body.map((para, i) => (
            <p key={i} style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.75, margin: 0 }}>
              {para}
            </p>
          ))}

          {/* External link */}
          {link && (
            <div style={{ marginTop: '8px' }}>
              <a
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  gap: '6px',
                  padding: '10px 22px',
                  borderRadius: '8px',
                  border: '1px solid rgba(255,255,255,0.22)',
                  color: '#fff',
                  fontSize: '13px',
                  fontWeight: '600',
                  textDecoration: 'none',
                  background: 'rgba(255,255,255,0.06)',
                  letterSpacing: '0.02em',
                  transition: 'background 0.15s, border-color 0.15s',
                }}
                onMouseEnter={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.12)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.38)' }}
                onMouseLeave={e => { e.currentTarget.style.background = 'rgba(255,255,255,0.06)'; e.currentTarget.style.borderColor = 'rgba(255,255,255,0.22)' }}
              >
                {linkLabel}
              </a>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}
