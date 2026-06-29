/**
 * Chroma core mechanic — each colour the player absorbs grants a movement
 * ability. A fast-read map of the palette → traversal toolkit. Pure inline-
 * styled HTML so it matches the overlay aesthetic with no dependency.
 */

const ABILITIES = [
  { name: 'Red',     c: '#ff4d5e', ability: 'Faster run',       note: 'build and carry speed' },
  { name: 'Blue',    c: '#4d8cff', ability: 'Low gravity',      note: 'float higher, fall slower' },
  { name: 'Green',   c: '#4dd47a', ability: 'Double jump',      note: 'a second leap mid-air' },
  { name: 'Yellow',  c: '#ffd23d', ability: 'Bounce',           note: 'rebound off surfaces' },
  { name: 'Cyan',    c: '#3ad6e6', ability: 'Controlled glide', note: 'steer the fall, à la Celeste' },
  { name: 'Magenta', c: '#e85cd6', ability: 'To be decided',    note: 'still in design', tbd: true },
]

export default function ColourAbilityDiagram() {
  return (
    <div style={{
      border: '1px solid rgba(255,255,255,0.08)',
      borderRadius: 10,
      background: 'rgba(255,255,255,0.015)',
      padding: '18px',
      display: 'flex',
      flexDirection: 'column',
      gap: 14,
    }}>
      <p style={{ margin: 0, fontSize: 9, letterSpacing: '0.18em', textTransform: 'uppercase', color: 'rgba(255,255,255,0.3)', fontWeight: 600 }}>
        Touch a colour → gain its ability
      </p>

      <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
        {ABILITIES.map(a => (
          <div
            key={a.name}
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: 12,
              padding: '8px 10px',
              borderRadius: 8,
              border: `1px solid ${a.tbd ? 'rgba(255,255,255,0.07)' : a.c + '40'}`,
              background: a.tbd ? 'rgba(255,255,255,0.015)' : a.c + '12',
              opacity: a.tbd ? 0.55 : 1,
            }}
          >
            {/* Colour swatch */}
            <span style={{
              width: 22,
              height: 22,
              borderRadius: 6,
              background: a.c,
              flexShrink: 0,
              boxShadow: a.tbd ? 'none' : `0 0 10px ${a.c}66`,
              border: '1px solid rgba(255,255,255,0.18)',
            }} />

            {/* Colour name */}
            <span style={{ fontSize: 12, fontWeight: 700, color: a.c, minWidth: 64, flexShrink: 0 }}>
              {a.name}
            </span>

            <span style={{ color: 'rgba(255,255,255,0.25)', fontSize: 12, flexShrink: 0 }}>→</span>

            {/* Ability + note */}
            <span style={{ display: 'flex', flexDirection: 'column', gap: 1, minWidth: 0 }}>
              <span style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,0.85)' }}>{a.ability}</span>
              <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>{a.note}</span>
            </span>
          </div>
        ))}
      </div>

      <p style={{ margin: 0, fontSize: 10.5, color: 'rgba(255,255,255,0.4)', fontStyle: 'italic', lineHeight: 1.5 }}>
        Every ability is built to feed the movement system — in Chroma, colour is traversal.
      </p>
    </div>
  )
}
