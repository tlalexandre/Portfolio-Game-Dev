/**
 * Chroma's first red room as a fast-read decision diagram: going straight for
 * the gap fails; reading the colour first (the red speed platform) clears it.
 * Shows colour as part of the level's language.
 */

const RED = '#ff4d5e'

function Node({ children, accent, fade }) {
  return (
    <div style={{
      padding: '7px 11px',
      borderRadius: 7,
      border: `1px solid ${accent ? RED + '55' : 'rgba(255,255,255,0.12)'}`,
      background: accent ? RED + '14' : 'rgba(255,255,255,0.03)',
      fontSize: 11,
      color: fade ? 'rgba(255,255,255,0.45)' : 'rgba(255,255,255,0.8)',
      whiteSpace: 'nowrap',
      flexShrink: 0,
    }}>
      {children}
    </div>
  )
}

const Arrow = () => (
  <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: 12, flexShrink: 0 }}>→</span>
)

function Lane({ label, outcome, ok, children }) {
  return (
    <div style={{
      border: `1px solid ${ok ? 'rgba(100,220,130,0.25)' : 'rgba(245,90,108,0.25)'}`,
      background: ok ? 'rgba(100,220,130,0.04)' : 'rgba(245,90,108,0.04)',
      borderRadius: 9,
      padding: '11px 13px',
      display: 'flex',
      flexDirection: 'column',
      gap: 9,
    }}>
      <p style={{ margin: 0, fontSize: 9, letterSpacing: '0.1em', textTransform: 'uppercase', color: ok ? 'rgba(100,220,130,0.75)' : 'rgba(245,90,108,0.75)', fontWeight: 600 }}>
        {label}
      </p>
      <div style={{ display: 'flex', alignItems: 'center', gap: 8, flexWrap: 'wrap' }}>
        {children}
      </div>
      <p style={{ margin: 0, fontSize: 10.5, color: 'rgba(255,255,255,0.45)' }}>
        {ok ? '✓ ' : '✗ '}{outcome}
      </p>
    </div>
  )
}

export default function ChromaRoomDiagram() {
  return (
    <div style={{
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 10,
      background: 'rgba(255,255,255,0.015)',
      padding: '18px',
      display: 'flex',
      flexDirection: 'column',
      gap: 12,
    }}>
      <p style={{ margin: 0, fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', fontWeight: 600 }}>
        The Red Room — read the colour first
      </p>

      <Lane label="Straight for the gap" outcome="the jump comes up short" ok={false}>
        <Node fade>Start</Node>
        <Arrow />
        <Node fade>Run right</Node>
        <Arrow />
        <Node fade>Gap too wide</Node>
      </Lane>

      <Lane label="Use the red platform" outcome="speed carries you across" ok={true}>
        <Node>Start</Node>
        <Arrow />
        <Node accent>Step on Red ▸ speed boost</Node>
        <Arrow />
        <Node>Run right</Node>
        <Arrow />
        <Node>Clear the gap</Node>
      </Lane>

      <p style={{ margin: 0, fontSize: 10.5, color: 'rgba(255,255,255,0.4)', fontStyle: 'italic', lineHeight: 1.5 }}>
        The colour isn't decoration — it's part of the language the player reads to solve the room.
      </p>
    </div>
  )
}
