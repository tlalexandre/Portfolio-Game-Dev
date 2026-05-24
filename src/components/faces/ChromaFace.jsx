export default function ChromaFace({ isActive }) {
  return (
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        color: '#fff',
        fontFamily: 'system-ui, sans-serif',
        padding: '40px',
        gap: '12px',
      }}
    >
      <p style={{ fontSize: '11px', color: 'rgba(255,255,255,0.35)', letterSpacing: '0.2em', textTransform: 'uppercase' }}>
        Game Project
      </p>
      <h2 style={{ fontSize: '32px', fontWeight: '700', margin: 0, letterSpacing: '-1px' }}>
        Chroma
      </h2>
      <p style={{ fontSize: '14px', color: 'rgba(255,255,255,0.6)', lineHeight: 1.6, margin: 0 }}>
        A colour-mechanic puzzle platformer. Switch hues to reveal hidden platforms and paths.
      </p>
      <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap', marginTop: '8px' }}>
        {['Unity', 'C#', 'Shader Graph'].map(t => (
          <span key={t} style={{
            fontSize: '11px',
            padding: '4px 10px',
            borderRadius: '99px',
            border: '1px solid rgba(255,255,255,0.2)',
            color: 'rgba(255,255,255,0.5)',
          }}>{t}</span>
        ))}
      </div>
    </div>
  )
}
