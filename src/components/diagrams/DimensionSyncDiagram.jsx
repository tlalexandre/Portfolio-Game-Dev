/**
 * System-design diagram for Echoes of Home — how a single "toggle" input drives
 * the dual-camera render blend and keeps two physically separate geometries in
 * sync. Pure inline-styled HTML/SVG so it matches the overlay aesthetic and
 * needs no dependency.
 *
 * Colour language mirrors the rest of the app: Reality = cold blue, Alternate =
 * warm amber.
 */

const COLD = 'rgba(180,210,255,'
const WARM = 'rgba(255,210,120,'

function Node({ title, sub, accent, mono, style }) {
  return (
    <div style={{
      border: `1px solid ${accent ? accent + '0.35)' : 'rgba(255,255,255,0.12)'}`,
      background: accent ? accent + '0.06)' : 'rgba(255,255,255,0.03)',
      borderRadius: 8,
      padding: '9px 12px',
      textAlign: 'center',
      ...style,
    }}>
      <p style={{
        margin: 0,
        fontSize: 11,
        fontWeight: 600,
        color: accent ? accent + '0.92)' : 'rgba(255,255,255,0.82)',
        fontFamily: mono ? 'monospace' : 'inherit',
        letterSpacing: mono ? 0 : '0.01em',
      }}>{title}</p>
      {sub && (
        <p style={{ margin: '3px 0 0', fontSize: 9.5, color: 'rgba(255,255,255,0.4)', lineHeight: 1.4 }}>{sub}</p>
      )}
    </div>
  )
}

// Down-pointing connector with optional label
function Down({ label }) {
  return (
    <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 2, padding: '2px 0' }}>
      <div style={{ width: 1, height: 12, background: 'rgba(255,255,255,0.18)' }} />
      {label && <span style={{ fontSize: 8, color: 'rgba(255,255,255,0.3)', letterSpacing: '0.08em', textTransform: 'uppercase' }}>{label}</span>}
      <svg width="9" height="6" viewBox="0 0 9 6"><path d="M0 0 L4.5 6 L9 0" fill="rgba(255,255,255,0.28)" /></svg>
    </div>
  )
}

export default function DimensionSyncDiagram() {
  return (
    <div style={{
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 10,
      background: 'rgba(255,255,255,0.015)',
      padding: '18px 18px 20px',
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
    }}>
      <p style={{ margin: '0 0 14px', fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', fontWeight: 600, alignSelf: 'flex-start' }}>
        Glasses → Render → Solve
      </p>

      {/* Input */}
      <Node title="Glasses · Toggle" sub="single button press" style={{ width: 220 }} />
      <Down label="renders" />

      {/* The hidden layer is captured on demand */}
      <Node title="SceneCapture2D" sub="mirrors the player camera · renders the Past on demand" mono style={{ width: 280 }} />

      <Down />

      {/* The two geometries */}
      <div style={{ display: 'flex', alignItems: 'stretch', gap: 14, width: '100%', maxWidth: 470 }}>
        <div style={{ flex: 1, border: `1px solid ${COLD}0.3)`, background: `${COLD}0.05)`, borderRadius: 10, padding: '12px 14px' }}>
          <p style={{ margin: 0, fontSize: 11, fontWeight: 700, color: `${COLD}0.85)` }}>PRESENT</p>
          <p style={{ margin: '2px 0 8px', fontSize: 9, fontFamily: 'monospace', color: `${COLD}0.55)` }}>Z = 0</p>
          <p style={{ margin: 0, fontSize: 10, color: 'rgba(255,255,255,0.5)', lineHeight: 1.5 }}>
            Built level · the player collides here · decayed manor
          </p>
        </div>

        <div style={{ flex: 1, border: `1px solid ${WARM}0.3)`, background: `${WARM}0.05)`, borderRadius: 10, padding: '12px 14px' }}>
          <p style={{ margin: 0, fontSize: 11, fontWeight: 700, color: `${WARM}0.85)` }}>PAST</p>
          <p style={{ margin: '2px 0 8px', fontSize: 9, fontFamily: 'monospace', color: `${WARM}0.6)` }}>Z = −10,000</p>
          <p style={{ margin: 0, fontSize: 10, color: 'rgba(255,255,255,0.5)', lineHeight: 1.5 }}>
            Duplicated geometry · viewed through the Glasses · intact manor
          </p>
        </div>
      </div>

      {/* Sync band */}
      <div style={{ width: '100%', maxWidth: 470, marginTop: 10, display: 'flex', alignItems: 'center', gap: 8 }}>
        <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.12)' }} />
        <span style={{ fontSize: 8.5, color: 'rgba(255,255,255,0.4)', letterSpacing: '0.06em', whiteSpace: 'nowrap' }}>
          move objects in the Past → reshape the Present
        </span>
        <div style={{ flex: 1, height: 1, background: 'rgba(255,255,255,0.12)' }} />
      </div>

      <Down />
      <Node
        title="Every puzzle is solved from the difference between the two"
        style={{ width: '100%', maxWidth: 470 }}
      />
    </div>
  )
}
